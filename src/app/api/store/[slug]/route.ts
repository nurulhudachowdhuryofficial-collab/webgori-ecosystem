import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, sanitizePublicSite, writeDbAsync } from "@/lib/db";
import { evaluateOrderRisk, normalizeBdPhone } from "@/lib/fraud-engine";
import { buildFirstOrderEmailHtml, sendSystemEmail } from "@/lib/mailer";
import { generateCustomerInboxReply } from "@/lib/zimi-ai";
import { cleanText, getClientIp, rateLimit, readJsonBody } from "@/lib/security";
import { BookingRequest, Order, OrderItem, TrackingEventLog } from "@/lib/types";

function recordServerSideTracking(params: {
  site: Awaited<ReturnType<typeof readDbAsync>>["sites"][0];
  eventName: TrackingEventLog["eventName"];
  eventId?: string;
  value?: number;
}) {
  const { site, eventName, value } = params;
  const platforms: string[] = [];
  if (site.marketing.metaPixelId || site.marketing.metaCapiToken) {
    platforms.push("Meta Pixel + CAPI");
  }
  if (site.marketing.ga4MeasurementId || site.marketing.gtmContainerId) {
    platforms.push("Google GA4 + GTM");
  }
  if (site.marketing.tiktokPixelId || site.marketing.tiktokAccessToken) {
    platforms.push("TikTok Events API");
  }
  if (platforms.length === 0) {
    platforms.push("Webgori Built-in Pixel + Server Engine");
  }

  const log: TrackingEventLog = {
    id: `trk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    eventId:
      params.eventId ||
      `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    eventName,
    platforms,
    deduplicated: true,
    mode: site.marketing.serverSideEnabled ? "browser+server" : "browser_only",
    value,
    status: "delivered",
    timestamp: new Date().toISOString(),
  };

  site.marketing.eventLogs.unshift(log);
  if (site.marketing.eventLogs.length > 100) {
    site.marketing.eventLogs = site.marketing.eventLogs.slice(0, 100);
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) {
    return NextResponse.json({ error: "Store not found" }, { status: 404 });
  }

  const lpSlug = req.nextUrl.searchParams.get("lp");
  if (lpSlug) {
    const lp = site.landingPages.find((l) => l.slug === lpSlug);
    if (lp) {
      lp.views += 1;
      lp.lastVisitedAt = new Date().toISOString();
      if (lp.status === "warning") lp.status = "active";
      await writeDbAsync(db);
    }
  }

  return NextResponse.json({ site: sanitizePublicSite(site) });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body = await readJsonBody<Record<string, any>>(req, 300_000);
  if (!body) {
    return NextResponse.json({ error: "Invalid or oversized request" }, { status: 400 });
  }
  const action = String(body.action || "");
  const ipAddress = getClientIp(req);

  // Per-IP anti-spam limits (protects merchants' inbox + our AI quota)
  const limits: Record<string, [number, number]> = {
    place_order: [8, 10 * 60 * 1000],
    incomplete_order: [40, 10 * 60 * 1000],
    customer_chat: [20, 10 * 60 * 1000],
    submit_booking: [6, 10 * 60 * 1000],
    check_booking_status: [10, 10 * 60 * 1000],
    track_visit: [120, 10 * 60 * 1000],
    thank_you_upsell: [10, 10 * 60 * 1000],
  };
  const lim = limits[action];
  if (lim && !rateLimit(`store:${action}:${slug}:${ipAddress}`, lim[0], lim[1])) {
    return NextResponse.json(
      { error: "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।" },
      { status: 429 }
    );
  }

  const db = await readDbAsync();
  const site = db.sites.find((s) => s.slug === slug.toLowerCase());
  if (!site) {
    return NextResponse.json({ error: "স্টোর পাওয়া যায়নি।" }, { status: 404 });
  }


  // 1. Auto-capture Incomplete / Abandoned Checkout as soon as phone number is typed
  if (action === "incomplete_order") {
    const phone = normalizeBdPhone(String(body.customerPhone || ""));
    if (phone.length >= 10) {
      const existing = site.incompleteOrders.find(
        (i) => normalizeBdPhone(i.customerPhone) === phone && !i.recovered
      );
      if (existing) {
        existing.customerName = body.customerName || existing.customerName;
        existing.customerAddress = body.customerAddress || existing.customerAddress;
        existing.items = body.items || existing.items;
        existing.total = Number(body.total || existing.total);
        existing.updatedAt = new Date().toISOString();
      } else {
        site.incompleteOrders.unshift({
          id: `inc_${Date.now().toString(36)}`,
          customerName: String(body.customerName || "অসম্পূর্ণ ক্রেতা"),
          customerPhone: phone,
          customerAddress: String(body.customerAddress || ""),
          items: (body.items as OrderItem[]) || [],
          total: Number(body.total || 0),
          sourcePage: String(body.sourcePage || `/s/${site.slug}`),
          recovered: false,
          updatedAt: new Date().toISOString(),
        });
      }
      recordServerSideTracking({
        site,
        eventName: "InitiateCheckout",
        eventId: body.eventId,
        value: Number(body.total || 0),
      });
      await writeDbAsync(db);
    }
    return NextResponse.json({ ok: true });
  }

  // 2. Place Real Order with Frictionless Smart Anti-Fake-Order Engine
  if (action === "place_order") {
    const customerName = String(body.customerName || "").trim();
    const customerPhone = String(body.customerPhone || "").trim();
    const customerAddress = String(body.customerAddress || "").trim();
    const deliveryArea =
      (body.deliveryArea as Order["deliveryArea"]) || "inside_dhaka";
    const items = (body.items as OrderItem[]) || [];

    if (!customerName || !customerPhone || !customerAddress || items.length === 0) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে নাম, মোবাইল নাম্বার এবং পূর্ণ ঠিকানা পূরণ করুন।" },
        { status: 400 }
      );
    }

    const fraudResult = evaluateOrderRisk({
      site,
      customerName,
      customerPhone,
      customerAddress,
      ipAddress,
      deviceFingerprint: String(body.deviceFingerprint || "fp_browser"),
      verifiedHuman: Boolean(body.verifiedHuman),
    });

    if (!fraudResult.allowed) {
      return NextResponse.json(
        {
          error:
            fraudResult.reasons[0] ||
            "নিরাপত্তাজনিত কারণে এই অর্ডারটি গ্রহণ করা সম্ভব হয়নি।",
          blocked: true,
        },
        { status: 403 }
      );
    }

    if (fraudResult.requiresChallenge) {
      return NextResponse.json({
        ok: false,
        requiresChallenge: true,
        riskScore: fraudResult.riskScore,
        courierSuccessRatio: fraudResult.courierSuccessRatio,
        reasons: fraudResult.reasons,
      });
    }

    const deliveryCharge =
      deliveryArea === "inside_dhaka"
        ? site.deliveryCharges.insideDhaka
        : deliveryArea === "sub_dhaka"
        ? site.deliveryCharges.subDhaka
        : site.deliveryCharges.outsideDhaka;

    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );

    let discount = 0;
    const couponCode = String(body.couponCode || "")
      .trim()
      .toUpperCase();
    if (couponCode) {
      const matchedCoupon = site.coupons.find(
        (c) => c.active && c.code.toUpperCase() === couponCode
      );
      if (matchedCoupon && subtotal >= matchedCoupon.minOrder) {
        discount =
          matchedCoupon.discountType === "percent"
            ? Math.round((subtotal * matchedCoupon.value) / 100)
            : matchedCoupon.value;
      }
    }

    const total = Math.max(0, subtotal - discount) + deliveryCharge;
    const isFirstEverOrder = site.orders.length === 0;
    const orderNumber = `WG-${1001 + site.orders.length}`;

    const newOrder: Order = {
      id: `ord_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      orderNumber,
      customerName,
      customerPhone: normalizeBdPhone(customerPhone),
      customerEmail: String(body.customerEmail || ""),
      customerAddress,
      deliveryArea,
      deliveryCharge,
      items,
      upsellAdded: false,
      subtotal,
      discount,
      couponCode: discount > 0 ? couponCode : undefined,
      total,
      paymentMethod: body.paymentMethod || "cod",
      paymentStatus:
        body.paymentMethod === "advance_delivery" ? "partial_paid" : "pending",
      TransactionId: body.transactionId || undefined,
      orderStatus: "pending",
      courier: null,
      riskScore: fraudResult.riskScore,
      riskLevel: fraudResult.riskLevel,
      riskReasons: fraudResult.reasons,
      courierSuccessRatio: fraudResult.courierSuccessRatio,
      verifiedHuman: Boolean(body.verifiedHuman),
      ipAddress,
      deviceFingerprint: String(body.deviceFingerprint || "fp_browser"),
      sourcePage: String(body.sourcePage || `/s/${site.slug}`),
      createdAt: new Date().toISOString(),
    };

    // Deduct stock & mark incomplete order recovered
    for (const item of items) {
      const prod = site.products.find((p) => p.id === item.productId);
      if (prod && prod.stock >= item.quantity) {
        prod.stock -= item.quantity;
      }
    }

    if (body.lpSlug) {
      const lp = site.landingPages.find((l) => l.slug === body.lpSlug);
      if (lp) lp.ordersCount += 1;
    }

    site.incompleteOrders.forEach((inc) => {
      if (
        normalizeBdPhone(inc.customerPhone) ===
        normalizeBdPhone(customerPhone)
      ) {
        inc.recovered = true;
      }
    });

    site.orders.unshift(newOrder);

    // Push custom sound notification to merchant dashboard
    site.notifications.unshift({
      id: `notif_ord_${Date.now()}`,
      title: isFirstEverOrder
        ? `🥳 অভিনন্দন! প্রথম অর্ডার এসেছে (#${orderNumber})`
        : `🛍️ নতুন অর্ডার এসেছে (#${orderNumber} — ৳${total})`,
      message: `${customerName} (${customerPhone}) অর্ডার করেছেন। মোট ৳${total}।`,
      type: isFirstEverOrder ? "milestone" : "order",
      read: false,
      soundType: isFirstEverOrder ? "milestone_fanfare" : "order_chime",
      createdAt: new Date().toISOString(),
    });

    recordServerSideTracking({
      site,
      eventName: "Purchase",
      eventId: body.eventId,
      value: total,
    });

    await writeDbAsync(db);

    // Send First Order Milestone Email to store owner
    const owner = db.users.find((u) => u.id === site.ownerId);
    if (owner && isFirstEverOrder) {
      await sendSystemEmail({
        toEmail: owner.email,
        subject: `🥳 অভিনন্দন! আপনার "${site.name}" ওয়েবসাইটে প্রথম অর্ডার এসেছে!`,
        type: "first_order",
        bodyPreview: `প্রথম অর্ডার #${orderNumber} (${customerName} — ৳${total}) সফলভাবে সম্পন্ন হয়েছে!`,
        bodyHtml: buildFirstOrderEmailHtml({
          siteName: site.name,
          orderNumber,
          customerName,
          total,
        }),
      });
    }

    return NextResponse.json({ ok: true, order: newOrder });
  }

  // 3. 1-Click Post-Purchase Upsell on Thank You Page (e.g., Add Salwar/Pajama to Panjabi Order!)
  if (action === "thank_you_upsell") {
    const { orderId, upsellProductId } = body;
    const order = site.orders.find((o) => o.id === orderId);
    const upsellProduct = site.products.find((p) => p.id === upsellProductId);

    if (!order || !upsellProduct) {
      return NextResponse.json(
        { error: "অর্ডার বা পণ্য পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (!order.items.some((i) => i.productId === upsellProduct.id)) {
      order.items.push({
        productId: upsellProduct.id,
        name: upsellProduct.name,
        price: upsellProduct.price,
        quantity: 1,
        image: upsellProduct.images[0],
        isUpsell: true,
      });
      order.subtotal += upsellProduct.price;
      order.total += upsellProduct.price;
      order.upsellAdded = true;

      recordServerSideTracking({
        site,
        eventName: "Purchase",
        value: upsellProduct.price,
      });
      await writeDbAsync(db);
    }

    return NextResponse.json({ ok: true, order });
  }

  // 4. Deep Visit, Load Time, Stay Duration & Funnel Beacon
  if (action === "track_visit") {
    const sessionId = String(body.sessionId || `sess_${Date.now()}`);
    const existing = site.visits.find(
      (v) => v.sessionId === sessionId && v.path === body.path
    );
    if (existing) {
      existing.stayDurationSec = Math.max(
        existing.stayDurationSec,
        Number(body.stayDurationSec || 0)
      );
      if (body.addedToCart) existing.addedToCart = true;
      if (body.initiatedCheckout) existing.initiatedCheckout = true;
      if (body.ordered) existing.ordered = true;
    } else {
      site.visits.unshift({
        id: `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        sessionId,
        visitorId: String(body.visitorId || "v_guest"),
        path: String(body.path || `/s/${site.slug}`),
        pageTitle: String(body.pageTitle || site.name),
        loadTimeMs: Math.max(120, Math.min(8000, Number(body.loadTimeMs || 410))),
        stayDurationSec: Math.max(3, Number(body.stayDurationSec || 12)),
        addedToCart: Boolean(body.addedToCart),
        initiatedCheckout: Boolean(body.initiatedCheckout),
        ordered: Boolean(body.ordered),
        device: body.device === "desktop" ? "desktop" : "mobile",
        timestamp: new Date().toISOString(),
      });
      if (site.visits.length > 300) site.visits = site.visits.slice(0, 300);

      recordServerSideTracking({
        site,
        eventName: body.addedToCart ? "AddToCart" : "PageView",
        eventId: body.eventId,
      });
    }
    await writeDbAsync(db);
    return NextResponse.json({ ok: true });
  }

  // 5. Omnichannel Customer Message -> Unified Inbox + Zimi Auto-Reply
  if (action === "customer_chat") {
    const channel = (body.channel || "webchat") as
      | "messenger"
      | "whatsapp"
      | "instagram"
      | "webchat";
    const customerName = String(body.customerName || "ওয়েবসাইট ক্রেতা");
    const text = cleanText(body.text, 1000);
    if (!text) return NextResponse.json({ error: "খালি মেসেজ" }, { status: 400 });

    const visitorKey = cleanText(body.visitorKey, 64) || `ip_${ipAddress}`;
    let thread = site.inbox.find(
      (t) => t.customerHandle === `${channel}:${visitorKey}` && t.channel === channel
    );
    const now = new Date().toISOString();
    if (!thread) {
      thread = {
        id: `thr_${Date.now().toString(36)}`,
        channel,
        customerName,
        customerHandle: `${channel}:${visitorKey}`,
        unread: true,
        aiHandled: site.aiConfig.autoReplyEnabled,
        messages: [],
        updatedAt: now,
      };
      site.inbox.unshift(thread);
    }

    thread.messages.push({
      id: `m_${Date.now()}_c`,
      sender: "customer",
      text,
      timestamp: now,
    });
    thread.unread = true;
    thread.updatedAt = now;
    if (thread.messages.length > 60) thread.messages = thread.messages.slice(-60);
    if (site.inbox.length > 300) site.inbox = site.inbox.slice(0, 300);

    let aiReplyText: string | null = null;
    if (site.aiConfig.autoReplyEnabled) {
      aiReplyText = await generateCustomerInboxReply({
        site,
        customerMessage: text,
        platformSettings: db.platformSettings,
      });
      thread.messages.push({
        id: `m_${Date.now()}_ai`,
        sender: "ai",
        text: aiReplyText,
        timestamp: new Date().toISOString(),
      });
      thread.aiHandled = true;
    }

    await writeDbAsync(db);
    return NextResponse.json({ ok: true, aiReply: aiReplyText });
  }

  // 6. Submit Appointment / Home Sample / Admission / Room / Table / Visit Booking
  if (action === "submit_booking") {
    const customerName = String(body.customerName || "").trim();
    const customerPhone = normalizeBdPhone(String(body.customerPhone || ""));
    const doctorOrDepartment = String(body.doctorOrDepartment || "General").trim();
    const preferredDate = String(body.preferredDate || "আগামীকাল").trim();
    const allowedTypes: BookingRequest["type"][] = [
      "appointment", "home_sample", "admission", "room_booking",
      "table_reservation", "site_visit", "consultation",
    ];
    const type: BookingRequest["type"] = allowedTypes.includes(body.type)
      ? body.type
      : "appointment";

    if (!customerName || customerPhone.length < 10) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে আপনার নাম এবং সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।" },
        { status: 400 }
      );
    }

    if (!Array.isArray(site.bookings)) {
      site.bookings = [];
    }

    const prefixMap: Record<BookingRequest["type"], string> = {
      appointment: "APT",
      home_sample: "LAB",
      admission: "ADM",
      room_booking: "RM",
      table_reservation: "TBL",
      site_visit: "VST",
      consultation: "CNS",
    };
    const bookingNumber = `${prefixMap[type] || "BK"}-${101 + site.bookings.length}`;
    const newBooking: BookingRequest = {
      id: `bk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      bookingNumber,
      type,
      customerName,
      customerPhone,
      customerAgeOrClass: body.customerAgeOrClass
        ? cleanText(body.customerAgeOrClass, 60)
        : undefined,
      doctorOrDepartment,
      preferredDate,
      notes: body.notes ? String(body.notes).trim().slice(0, 400) : undefined,
      feeBdt: typeof body.feeBdt === "number" ? body.feeBdt : undefined,
      status: "pending",
      source: body.source === "branded_app" ? "branded_app" : "website",
      createdAt: new Date().toISOString(),
    };

    site.bookings.unshift(newBooking);
    if (site.bookings.length > 1000) site.bookings = site.bookings.slice(0, 1000);

    const typeLabelBn: Record<BookingRequest["type"], string> = {
      appointment: "নতুন ডাক্তার সিরিয়াল বুকিং",
      home_sample: "হোম স্যাম্পল কালেকশন বুকিং",
      admission: "নতুন অনলাইন ভর্তি আবেদন",
      room_booking: "নতুন রুম/প্যাকেজ বুকিং",
      table_reservation: "টেবিল রিজার্ভেশন",
      site_visit: "প্রপার্টি সাইট ভিজিট বুকিং",
      consultation: "কনসাল্টেশন বুকিং",
    };

    site.notifications.unshift({
      id: `notif_bk_${Date.now()}`,
      title: `🔔 ${typeLabelBn[type]} (${bookingNumber})`,
      message: `${customerName} (${customerPhone}) — ${doctorOrDepartment} • তারিখ: ${preferredDate}`,
      type: "order",
      read: false,
      soundType: "order_chime",
      createdAt: new Date().toISOString(),
    });

    await writeDbAsync(db);
    return NextResponse.json({
      ok: true,
      booking: {
        bookingNumber: newBooking.bookingNumber,
        type: newBooking.type,
        doctorOrDepartment: newBooking.doctorOrDepartment,
        preferredDate: newBooking.preferredDate,
        status: newBooking.status,
      },
    });
  }

  // 7. Track Serial / Admission Status (Privacy-Safe: Requires exact bookingNumber + phone)
  if (action === "check_booking_status") {
    const queryCode = String(body.bookingNumber || "").trim().toUpperCase();
    const queryPhone = normalizeBdPhone(String(body.customerPhone || ""));
    const bookings = Array.isArray(site.bookings) ? site.bookings : [];
    const matched = bookings.find(
      (b) =>
        b.bookingNumber.toUpperCase() === queryCode &&
        queryPhone.length >= 10 &&
        normalizeBdPhone(b.customerPhone) === queryPhone
    );
    if (!matched) {
      return NextResponse.json(
        { error: "সঠিক সিরিয়াল/বুকিং নাম্বার ও মোবাইল নাম্বার পাওয়া যায়নি।" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      ok: true,
      booking: {
        bookingNumber: matched.bookingNumber,
        type: matched.type,
        customerName: matched.customerName,
        doctorOrDepartment: matched.doctorOrDepartment,
        preferredDate: matched.preferredDate,
        status: matched.status,
        createdAt: matched.createdAt,
      },
    });
  }

  return NextResponse.json({ error: "Unknown store action" }, { status: 400 });
}
