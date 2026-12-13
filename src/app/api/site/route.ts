import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { normalizeSlug, readDbAsync, writeDbAsync } from "@/lib/db";
import {
  buildUnusedLandingPageEmailHtml,
  sendSystemEmail,
} from "@/lib/mailer";
import { StoreSite } from "@/lib/types";
import { readJsonBody } from "@/lib/security";

export async function PATCH(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "অনুমতি নেই। লগইন করুন।" }, { status: 401 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body = await readJsonBody<Record<string, any>>(req, 1_500_000);
  if (!body) {
    return NextResponse.json({ error: "ডেটা অনেক বড় বা সঠিক নয়।" }, { status: 413 });
  }
  const db = await readDbAsync();
  const siteIndex = db.sites.findIndex((s) => s.ownerId === user.id);
  if (siteIndex === -1) {
    return NextResponse.json({ error: "ওয়েবসাইট পাওয়া যায়নি।" }, { status: 404 });
  }

  const site = db.sites[siteIndex];

  // Special action: Simulate / Run Inactivity Auto-Cleanup Check on Landing Pages
  if (body.specialAction === "check_unused_landing_pages") {
    const origin = req.headers.get("origin") || "http://localhost:3000";
    let warnedCount = 0;
    for (const lp of site.landingPages) {
      if (lp.keepConfirmed || lp.status === "archived") continue;
      if (lp.views <= 2 || body.forceWarnLpId === lp.id) {
        lp.status = "warning";
        lp.inactivityWarnedAt = new Date().toISOString();
        warnedCount++;

        site.notifications.unshift({
          id: `notif_lp_${Date.now()}_${lp.id}`,
          title: `⚠️ অব্যবহৃত ল্যান্ডিং পেজ সতর্কবার্তা: "${lp.title}"`,
          message:
            "এই ল্যান্ডিং পেজটি ব্যবহৃত হচ্ছে না। আপনি না রাখলে এটি শীঘ্রই কেটে দেওয়া হবে। রাখতে চাইলে নিচের বাটনে চাপুন।",
          type: "warning",
          read: false,
          actionLabel: "হ্যাঁ, পেজটি রাখুন (কাটবেন না)",
          actionLandingPageId: lp.id,
          soundType: "zimi_pulse",
          createdAt: new Date().toISOString(),
        });

        await sendSystemEmail({
          toEmail: user.email,
          subject: `⚠️ আপনার "${lp.title}" ল্যান্ডিং পেজটি ব্যবহৃত হচ্ছে না — Webgori`,
          type: "unused_landing_page",
          bodyPreview: `"${lp.title}" ব্যবহৃত হচ্ছে না। রাখতে চাইলে ড্যাশবোর্ডে গিয়ে কনফার্ম করুন।`,
          bodyHtml: buildUnusedLandingPageEmailHtml({
            siteName: site.name,
            lpTitle: lp.title,
            dashboardUrl: `${origin}/dashboard?tab=landing`,
          }),
        });
      }
    }
    await writeDbAsync(db);
    return NextResponse.json({ ok: true, warnedCount, site });
  }

  if (body.specialAction === "keep_landing_page") {
    const lpId = String(body.lpId || "");
    const lp = site.landingPages.find((l) => l.id === lpId);
    if (lp) {
      lp.keepConfirmed = true;
      lp.status = "active";
      lp.inactivityWarnedAt = null;
      lp.lastVisitedAt = new Date().toISOString();
    }
    site.notifications = site.notifications.map((n) =>
      n.actionLandingPageId === lpId ? { ...n, read: true, actionLabel: undefined } : n
    );
    await writeDbAsync(db);
    return NextResponse.json({ ok: true, site });
  }

  if (body.specialAction === "update_booking_status") {
    const { bookingId, status } = body;
    const validStatuses = ["pending", "confirmed", "completed", "cancelled"];
    if (Array.isArray(site.bookings) && validStatuses.includes(status)) {
      const bk = site.bookings.find((b) => b.id === bookingId);
      if (bk) {
        bk.status = status;
      }
      await writeDbAsync(db);
    }
    return NextResponse.json({ ok: true, site });
  }

  if (body.specialAction === "book_courier") {
    const { orderId, courier } = body;
    const order = site.orders.find((o) => o.id === orderId);
    if (order) {
      order.courier = courier;
      order.orderStatus = "shipped";
      const prefix =
        courier === "steadfast"
          ? "SF"
          : courier === "pathao"
          ? "PT"
          : courier === "redx"
          ? "RX"
          : "PF";
      order.trackingCode = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}BD`;
    }
    await writeDbAsync(db);
    return NextResponse.json({ ok: true, site });
  }

  // Merge standard StoreSite updates safely
  const updates = body.updates as Partial<StoreSite> | undefined;
  if (updates) {
    if (updates.slug && updates.slug !== site.slug) {
      const clean = normalizeSlug(updates.slug);
      const conflict = db.sites.some(
        (s) => s.id !== site.id && s.slug === clean
      );
      if (conflict) {
        return NextResponse.json(
          { error: "এই সাবডোমেইন নামটি ইতিমধ্যে অন্য একজন ব্যবহার করছেন।" },
          { status: 409 }
        );
      }
      updates.slug = clean;
    }

    const safeUpdates = { ...updates } as Record<string, unknown>;
    delete safeUpdates.id;
    delete safeUpdates.ownerId;
    delete safeUpdates.createdAt;
    db.sites[siteIndex] = {
      ...site,
      ...(safeUpdates as Partial<StoreSite>),
      id: site.id,
      ownerId: site.ownerId,
      createdAt: site.createdAt,
    };
    await writeDbAsync(db);
  }

  return NextResponse.json({ ok: true, site: db.sites[siteIndex] });
}
