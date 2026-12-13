import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { readDbAsync, writeDbAsync } from "@/lib/db";
import { DEFAULT_PLATFORM_SETTINGS, PRICING_PLANS } from "@/lib/presets";
import { sendSystemEmail } from "@/lib/mailer";
import { PlanId, SubscriptionPaymentRequest } from "@/lib/types";
import { cleanText, rateLimit, readJsonBody } from "@/lib/security";

export async function GET() {
  const db = await readDbAsync();
  const user = await getAuthenticatedUser();
  const s = db.platformSettings || DEFAULT_PLATFORM_SETTINGS;

  // Never expose API keys to clients
  const publicPlatformSettings = {
    bkashNumber: s.bkashNumber,
    bkashType: s.bkashType,
    nagadNumber: s.nagadNumber,
    nagadType: s.nagadType,
    rocketNumber: s.rocketNumber,
    bankName: s.bankName,
    bankAccountName: s.bankAccountName,
    bankAccountNumber: s.bankAccountNumber,
    bankBranch: s.bankBranch,
    sslcommerzStoreId: s.sslcommerzStoreId,
    sslcommerzActive: s.sslcommerzActive,
    supportWhatsapp: s.supportWhatsapp,
    supportMessenger: s.supportMessenger,
    supportEmail: s.supportEmail,
    apkDownloadUrl: s.apkDownloadUrl,
  };

  const myPayments = user
    ? (db.subscriptionPayments || []).filter((p) => p.userId === user.id)
    : [];

  return NextResponse.json({
    ok: true,
    platformSettings: publicPlatformSettings,
    myPayments,
  });
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { error: "অনুগ্রহ করে আগে লগইন করুন।" },
      { status: 401 }
    );
  }

  if (!rateLimit(`billing:${user.id}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।" },
      { status: 429 }
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body = await readJsonBody<Record<string, any>>(req, 50_000);
  if (!body) {
    return NextResponse.json({ error: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }
  const planId = body.planId as PlanId;
  const paymentMethod = String(body.paymentMethod || "bkash") as
    | "bkash"
    | "nagad"
    | "rocket"
    | "bank"
    | "sslcommerz";
  const senderNumber = cleanText(body.senderNumber, 40);
  const trxId = cleanText(body.trxId, 40).toUpperCase();

  const planMeta = PRICING_PLANS.find((p) => p.id === planId);
  if (!planMeta) {
    return NextResponse.json({ error: "সঠিক প্ল্যান নির্বাচন করুন।" }, { status: 400 });
  }

  const db = await readDbAsync();
  const dbUser = db.users.find((u) => u.id === user.id)!;
  const site = db.sites.find((s) => s.ownerId === user.id);

  // Founder / Super Admin gets any plan instantly for FREE!
  if (dbUser.role === "super_admin") {
    dbUser.planId = planId;
    await writeDbAsync(db);
    return NextResponse.json({
      ok: true,
      instantApproved: true,
      message: `👑 ফাউন্ডার কন্ট্রোল: আপনার জন্য "${planMeta.nameBn}" ফ্রিতে চালু হয়ে গেছে!`,
    });
  }

  if (planId === "trial") {
    return NextResponse.json(
      { error: "ফ্রি ট্রায়াল শুধুমাত্র নতুন একাউন্টের জন্য প্রযোজ্য।" },
      { status: 400 }
    );
  }

  if (senderNumber.length < 6) {
    return NextResponse.json(
      { error: "যে নাম্বার বা একাউন্ট থেকে টাকা পাঠিয়েছেন তা লিখুন।" },
      { status: 400 }
    );
  }

  if (trxId.length < 4) {
    return NextResponse.json(
      { error: "সঠিক ট্রানজেকশন আইডি (TrxID) লিখুন।" },
      { status: 400 }
    );
  }

  const duplicateTrx = (db.subscriptionPayments || []).find(
    (p) => p.trxId.toUpperCase() === trxId && p.status !== "rejected"
  );
  if (duplicateTrx) {
    return NextResponse.json(
      {
        error:
          "এই ট্রানজেকশন আইডি (TrxID) ইতিমধ্যেই জমা দেওয়া হয়েছে। অ্যাডমিন যাচাই করছেন।",
      },
      { status: 409 }
    );
  }

  const request: SubscriptionPaymentRequest = {
    id: `pay_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    userId: dbUser.id,
    userName: dbUser.name,
    userEmail: dbUser.email,
    userPhone: dbUser.phone,
    siteSlug: site?.slug || "",
    siteName: site?.name || dbUser.name,
    planId,
    amountBdt: planMeta.priceBdt,
    paymentMethod,
    senderNumber,
    trxId,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  db.subscriptionPayments = [request, ...(db.subscriptionPayments || [])];
  await writeDbAsync(db);

  await sendSystemEmail({
    toEmail: dbUser.email,
    subject: `⏳ আপনার পেমেন্ট রিকোয়েস্ট জমা হয়েছে (${planMeta.nameBn} — ৳${planMeta.priceBdt})`,
    type: "subscription_submitted",
    bodyPreview: `আমরা আপনার ${paymentMethod.toUpperCase()} পেমেন্ট (TrxID: ${trxId}) পেয়েছি। অ্যাডমিন যাচাই করে শীঘ্রই চালু করে দেবেন।`,
    bodyHtml: `<div style="font-family:sans-serif;padding:24px;background:#0a0a0a;color:#fff;border-radius:16px;"><h3>পেমেন্ট রিকোয়েস্ট গৃহীত হয়েছে</h3><p>প্ল্যান: <strong>${planMeta.nameBn}</strong> (৳${planMeta.priceBdt})<br/>মাধ্যম: <strong>${paymentMethod.toUpperCase()}</strong><br/>TrxID: <strong>${trxId}</strong></p><p>অ্যাডমিন ১-ক্লিকে অনুমোদন করলেই আপনার প্ল্যান অটোমেটিক চালু হয়ে যাবে!</p></div>`,
  });

  return NextResponse.json({
    ok: true,
    payment: request,
    message:
      "✅ আপনার পেমেন্ট তথ্য ও TrxID সফলভাবে জমা হয়েছে! অ্যাডমিন অনুমোদন করার সাথে সাথে আপনার নতুন প্ল্যান চালু হয়ে যাবে।",
  });
}
