import { NextRequest, NextResponse } from "next/server";
import {
  getSessionCookieName,
  getSessionCookieOptions,
  getSuperAdminUser,
  hashPassword,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import {
  isCloudDbConfigured,
  readDbAsync,
  SUPER_ADMIN_DEFAULT_PASSWORD,
  writeDbAsync,
} from "@/lib/db";
import { cleanText, readJsonBody } from "@/lib/security";
import { sendSystemEmail } from "@/lib/mailer";
import { DEFAULT_PLATFORM_SETTINGS, PRICING_PLANS } from "@/lib/presets";
import { PlanId, PlatformSettings, UserAccount } from "@/lib/types";

function sanitizeUser(u: UserAccount) {
  const { passwordHash: _ph, resetTokenHash: _rt, ...safe } = u;
  void _ph;
  void _rt;
  return safe;
}

export async function GET() {
  const admin = await getSuperAdminUser();
  if (!admin) {
    return NextResponse.json(
      { error: "সুপার অ্যাডমিন অনুমতি নেই। অনুগ্রহ করে ফাউন্ডার একাউন্টে লগইন করুন।" },
      { status: 403 }
    );
  }

  const db = await readDbAsync();
  const payments = db.subscriptionPayments || [];
  const settings = db.platformSettings || DEFAULT_PLATFORM_SETTINGS;

  const totalOrders = db.sites.reduce((s, site) => s + site.orders.length, 0);
  const totalGmv = db.sites.reduce(
    (s, site) =>
      s +
      site.orders
        .filter((o) => o.orderStatus !== "cancelled")
        .reduce((os, o) => os + o.total, 0),
    0
  );
  const totalPlatformRevenue = payments
    .filter((p) => p.status === "approved")
    .reduce((s, p) => s + p.amountBdt, 0);
  const pendingPaymentsCount = payments.filter(
    (p) => p.status === "pending"
  ).length;

  const planDistribution: Record<PlanId, number> = {
    trial: 0,
    starter: 0,
    pro: 0,
    elite: 0,
  };
  for (const u of db.users) {
    planDistribution[u.planId] = (planDistribution[u.planId] || 0) + 1;
  }

  const usersWithSites = db.users.map((u) => {
    const site = db.sites.find((s) => s.ownerId === u.id);
    return {
      ...sanitizeUser(u),
      site: site
        ? {
            id: site.id,
            slug: site.slug,
            name: site.name,
            category: site.category,
            ordersCount: site.orders.length,
            productsCount: site.products.length,
            landingPagesCount: site.landingPages.length,
            revenue: site.orders
              .filter((o) => o.orderStatus !== "cancelled")
              .reduce((s, o) => s + o.total, 0),
          }
        : null,
    };
  });

  const usingDefaultPassword = await verifyPassword(
    SUPER_ADMIN_DEFAULT_PASSWORD,
    admin.passwordHash
  );

  return NextResponse.json({
    ok: true,
    admin: sanitizeUser(admin),
    usingDefaultPassword,
    dbMode: isCloudDbConfigured() ? "supabase_cloud" : "local_json",
    stats: {
      totalUsers: db.users.length,
      totalSites: db.sites.length,
      totalOrders,
      totalGmv,
      totalPlatformRevenue,
      pendingPaymentsCount,
      planDistribution,
    },
    users: usersWithSites,
    subscriptionPayments: payments,
    platformSettings: settings,
  });
}

export async function POST(req: NextRequest) {
  const admin = await getSuperAdminUser();
  if (!admin) {
    return NextResponse.json(
      { error: "সুপার অ্যাডমিন অনুমতি নেই।" },
      { status: 403 }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body = await readJsonBody<Record<string, any>>(req, 200_000);
  if (!body) {
    return NextResponse.json({ error: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }
  const action = String(body.action || "");
  const db = await readDbAsync();

  if (action === "change_admin_password") {
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");
    if (newPassword.length < 10) {
      return NextResponse.json(
        { error: "নতুন পাসওয়ার্ড কমপক্ষে ১০ অক্ষরের হতে হবে।" },
        { status: 400 }
      );
    }
    const targetAdmin = db.users.find((u) => u.id === admin.id);
    if (!targetAdmin) {
      return NextResponse.json({ error: "অ্যাডমিন পাওয়া যায়নি।" }, { status: 404 });
    }
    const okCurr = await verifyPassword(currentPassword, targetAdmin.passwordHash);
    if (!okCurr) {
      return NextResponse.json(
        { error: "বর্তমান পাসওয়ার্ড সঠিক নয়।" },
        { status: 400 }
      );
    }
    targetAdmin.passwordHash = await hashPassword(newPassword);
    targetAdmin.passwordVersion += 1;
    await writeDbAsync(db);
    const token = signSessionToken({
      userId: targetAdmin.id,
      email: targetAdmin.email,
      phone: targetAdmin.phone,
      passwordVersion: targetAdmin.passwordVersion,
    });
    const res = NextResponse.json({ ok: true, message: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!" });
    res.cookies.set(getSessionCookieName(), token, getSessionCookieOptions());
    return res;
  }

  if (action === "update_platform_settings") {
    const incoming = (body.settings || {}) as Record<string, unknown>;
    const current = { ...(db.platformSettings || DEFAULT_PLATFORM_SETTINGS) };
    const next: Record<string, unknown> = { ...current };
    for (const key of Object.keys(DEFAULT_PLATFORM_SETTINGS) as (keyof PlatformSettings)[]) {
      if (key in incoming) {
        if (typeof DEFAULT_PLATFORM_SETTINGS[key] === "boolean") {
          next[key] = Boolean(incoming[key]);
        } else {
          next[key] = cleanText(incoming[key], 300);
        }
      }
    }
    db.platformSettings = next as unknown as PlatformSettings;
    await writeDbAsync(db);
    return NextResponse.json({
      ok: true,
      platformSettings: db.platformSettings,
    });
  }

  if (action === "set_user_plan") {
    const targetUserId = String(body.userId || "");
    const planId = body.planId as PlanId | undefined;
    const extendDays = Number(body.extendDays || 0);
    const resetAiUsage = Boolean(body.resetAiUsage);
    const toggleSuspend =
      typeof body.suspended === "boolean" ? body.suspended : undefined;

    const target = db.users.find((u) => u.id === targetUserId);
    if (!target) {
      return NextResponse.json(
        { error: "ইউজার পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (planId && ["trial", "starter", "pro", "elite"].includes(planId)) {
      target.planId = planId;
    }

    if (extendDays > 0) {
      const baseTime = Math.max(
        Date.now(),
        new Date(target.trialEndsAt || Date.now()).getTime()
      );
      target.trialEndsAt = new Date(
        baseTime + extendDays * 24 * 60 * 60 * 1000
      ).toISOString();
    }

    if (resetAiUsage) {
      target.aiActionsUsed = 0;
    }

    if (
      typeof toggleSuspend === "boolean" &&
      target.role !== "super_admin"
    ) {
      target.suspended = toggleSuspend;
    }

    const site = db.sites.find((s) => s.ownerId === target.id);
    if (site && planId) {
      const planMeta = PRICING_PLANS.find((p) => p.id === planId);
      site.notifications.unshift({
        id: `notif_plan_${Date.now()}`,
        title: `🎉 আপনার প্ল্যান আপডেট হয়েছে: ${planMeta?.nameBn || planId.toUpperCase()}`,
        message: `Webgori অ্যাডমিন আপনার একাউন্টের প্ল্যান "${planMeta?.nameBn || planId}" চালু করেছেন।`,
        type: "milestone",
        read: false,
        soundType: "milestone_fanfare",
        createdAt: new Date().toISOString(),
      });
    }

    await writeDbAsync(db);
    return NextResponse.json({ ok: true, user: sanitizeUser(target) });
  }

  if (action === "approve_payment") {
    const paymentId = String(body.paymentId || "");
    const extendDays = Number(body.extendDays || 30);
    const payment = (db.subscriptionPayments || []).find(
      (p) => p.id === paymentId
    );
    if (!payment) {
      return NextResponse.json(
        { error: "পেমেন্ট রিকোয়েস্ট পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (payment.status !== "pending") {
      return NextResponse.json(
        { error: "এই পেমেন্ট রিকোয়েস্টটি ইতিমধ্যেই যাচাই করা হয়ে গেছে।" },
        { status: 409 }
      );
    }

    payment.status = "approved";
    payment.reviewedAt = new Date().toISOString();
    payment.adminNote = String(body.adminNote || "অনুমোদিত ও প্ল্যান চালু করা হয়েছে");

    const targetUser = db.users.find((u) => u.id === payment.userId);
    if (targetUser) {
      targetUser.planId = payment.planId;
      const baseTime = Math.max(
        Date.now(),
        new Date(targetUser.trialEndsAt || Date.now()).getTime()
      );
      targetUser.trialEndsAt = new Date(
        baseTime + extendDays * 24 * 60 * 60 * 1000
      ).toISOString();
      targetUser.aiActionsUsed = 0;

      const site = db.sites.find((s) => s.ownerId === targetUser.id);
      const planMeta = PRICING_PLANS.find((p) => p.id === payment.planId);
      if (site) {
        site.notifications.unshift({
          id: `notif_pay_ok_${Date.now()}`,
          title: `✅ পেমেন্ট অনুমোদিত! ${planMeta?.nameBn || payment.planId} চালু হয়েছে`,
          message: `আপনার ৳${payment.amountBdt} (TrxID: ${payment.trxId}) পেমেন্টটি অনুমোদিত হয়েছে এবং নতুন প্ল্যান +${extendDays} দিনের জন্য চালু হয়েছে।`,
          type: "milestone",
          read: false,
          soundType: "milestone_fanfare",
          createdAt: new Date().toISOString(),
        });
      }

      await writeDbAsync(db);

      await sendSystemEmail({
        toEmail: targetUser.email,
        subject: `✅ পেমেন্ট সফল! আপনার ${planMeta?.nameBn || payment.planId} চালু হয়েছে — Webgori`,
        type: "subscription_approved",
        bodyPreview: `ধন্যবাদ! আপনার ৳${payment.amountBdt} পেমেন্ট (TrxID: ${payment.trxId}) অনুমোদিত হয়েছে।`,
        bodyHtml: `<div style="font-family:sans-serif;padding:24px;background:#0a0a0a;color:#fff;border-radius:16px;"><h3>✅ পেমেন্ট অনুমোদিত ও প্ল্যান চালু!</h3><p>আপনার <strong>${planMeta?.nameBn || payment.planId}</strong> (৳${payment.amountBdt}) পেমেন্টটি সফলভাবে যাচাই হয়েছে। TrxID: <strong>${payment.trxId}</strong></p></div>`,
      });
    } else {
      await writeDbAsync(db);
    }

    return NextResponse.json({ ok: true, payment });
  }

  if (action === "reject_payment") {
    const paymentId = String(body.paymentId || "");
    const payment = (db.subscriptionPayments || []).find(
      (p) => p.id === paymentId
    );
    if (!payment) {
      return NextResponse.json(
        { error: "পেমেন্ট রিকোয়েস্ট পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    if (payment.status !== "pending") {
      return NextResponse.json(
        { error: "এই পেমেন্ট রিকোয়েস্টটি ইতিমধ্যেই যাচাই করা হয়ে গেছে।" },
        { status: 409 }
      );
    }

    payment.status = "rejected";
    payment.reviewedAt = new Date().toISOString();
    payment.adminNote = String(
      body.adminNote || "TrxID বা পেমেন্ট তথ্য সঠিক পাওয়া যায়নি। সাপোর্টে যোগাযোগ করুন।"
    );

    const site = db.sites.find((s) => s.ownerId === payment.userId);
    if (site) {
      site.notifications.unshift({
        id: `notif_pay_rej_${Date.now()}`,
        title: `⚠️ পেমেন্ট যাচাইকরণে সমস্যা হয়েছে (TrxID: ${payment.trxId})`,
        message: payment.adminNote,
        type: "warning",
        read: false,
        createdAt: new Date().toISOString(),
      });
    }

    await writeDbAsync(db);
    return NextResponse.json({ ok: true, payment });
  }

  return NextResponse.json({ error: "অজানা অ্যাকশন" }, { status: 400 });
}
