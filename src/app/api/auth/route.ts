import { NextRequest, NextResponse } from "next/server";
import { normalizeSlug, readDbAsync, writeDbAsync } from "@/lib/db";
import {
  generateResetToken,
  getAuthenticatedUser,
  getSessionCookieName,
  getSessionCookieOptions,
  hashPassword,
  hashResetToken,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { getClientIp, rateLimit, readJsonBody } from "@/lib/security";
import { createNewStoreSite } from "@/lib/presets";
import { buildWelcomeEmailHtml, sendSystemEmail } from "@/lib/mailer";
import { BusinessCategory, PlanId, UserAccount } from "@/lib/types";
import { executeZimiCommand } from "@/lib/zimi-ai";

function sanitizeUser(u: UserAccount) {
  const { passwordHash: _ph, resetTokenHash: _rt, ...safe } = u;
  void _ph;
  void _rt;
  return safe;
}

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, user: null, site: null });
  }
  const db = await readDbAsync();
  const site = db.sites.find((s) => s.ownerId === user.id) || null;
  const emails = db.emails
    .filter((e) => e.toEmail.toLowerCase() === user.email.toLowerCase())
    .slice(0, 30);

  return NextResponse.json({
    authenticated: true,
    user: sanitizeUser(user),
    site,
    emails,
  });
}

export async function POST(req: NextRequest) {
  const body = await readJsonBody<Record<string, unknown>>(req, 200_000);
  if (!body) {
    return NextResponse.json({ error: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }
  const action = String(body.action || "");
  const ip = getClientIp(req);
  if (
    ["login", "register", "forgot_password", "reset_password"].includes(action) &&
    !rateLimit(`auth:${action}:${ip}`, action === "login" ? 10 : 5, 10 * 60 * 1000)
  ) {
    return NextResponse.json(
      { error: "অনেকবার চেষ্টা করা হয়েছে। নিরাপত্তার জন্য ১০ মিনিট পর আবার চেষ্টা করুন।" },
      { status: 429 }
    );
  }
  const db = await readDbAsync();

  if (action === "register") {
    const email = String(body.email || "").toLowerCase().trim();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");
    const name = String(body.name || "").trim() || "স্টোর ওনার";
    const siteName = (String(body.siteName || "").trim() || `${name} স্টোর`).slice(0, 80);
    const allowedCategories: BusinessCategory[] = [
      "ecommerce", "healthcare", "education", "hospitality", "restaurant",
      "realestate", "wellness", "agency", "dentist", "portfolio", "services",
    ];
    const category: BusinessCategory = allowedCategories.includes(
      body.category as BusinessCategory
    )
      ? (body.category as BusinessCategory)
      : "ecommerce";
    const customBrief = String(body.customBrief || "").trim().slice(0, 1500);

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "অনগ্রহ করে একটি সঠিক ইমেইল অ্যাড্রেস দিন।" },
        { status: 400 }
      );
    }
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "ইমেইল এবং সঠিক মোবাইল নাম্বার—দুইটাই দেওয়া বাধ্যতামূলক।" },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "নিরাপত্তার জন্য পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" },
        { status: 400 }
      );
    }

    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json(
        { error: "এই ইমেইল দিয়ে ইতিমধ্যে একটি একাউন্ট খোলা আছে। দয়া করে লগইন করুন।" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const now = new Date();
    const trialEnds = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const userId = `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

    const newUser: UserAccount = {
      id: userId,
      name,
      email,
      phone,
      passwordHash,
      passwordVersion: 1,
      planId: "trial",
      trialStartedAt: now.toISOString(),
      trialEndsAt: trialEnds.toISOString(),
      aiActionsUsed: 0,
      notificationsEnabled: true,
      customSoundEnabled: true,
      createdAt: now.toISOString(),
    };

    let baseSlug = normalizeSlug(String(body.slug || siteName));
    if (db.sites.some((s) => s.slug === baseSlug)) {
      baseSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 5)}`;
    }

    let newSite = createNewStoreSite({
      ownerId: userId,
      name: siteName,
      slug: baseSlug,
      category,
      email,
      phone,
      customBrief,
    });

    if (customBrief.length >= 6) {
      try {
        const aiTailored = await executeZimiCommand({
          site: newSite,
          prompt: `আমার ওয়েবসাইটের নাম "${siteName}" (ক্যাটাগরি: ${category})। আমি যেমনটা চাই: ${customBrief}`,
          platformSettings: db.platformSettings,
        });
        newSite = {
          ...aiTailored.updatedSite,
          id: newSite.id,
          ownerId: newSite.ownerId,
          slug: newSite.slug,
          customBrief,
        };
      } catch {
        // Keep starter site with customBrief
      }
    }

    db.users.push(newUser);
    db.sites.push(newSite);
    await writeDbAsync(db);

    const origin = req.headers.get("origin") || "http://localhost:3000";
    const siteUrl = `${origin}/s/${newSite.slug}`;

    await sendSystemEmail({
      toEmail: email,
      subject: `🎉 অভিনন্দন! আপনার "${siteName}" ওয়েবসাইটটি তৈরি হয়ে গেছে — Webgori`,
      type: "site_created",
      bodyPreview: `ধন্যবাদ! আপনার ${siteName} ওয়েবসাইট ও ১ মাসের ফ্রি ট্রায়াল চালু হয়েছে: ${siteUrl}`,
      bodyHtml: buildWelcomeEmailHtml({
        ownerName: name,
        siteName,
        siteUrl,
      }),
    });

    const token = signSessionToken({
      userId: newUser.id,
      email: newUser.email,
      phone: newUser.phone,
      passwordVersion: newUser.passwordVersion,
    });

    const res = NextResponse.json({
      ok: true,
      user: sanitizeUser(newUser),
      site: newSite,
    });
    res.cookies.set(getSessionCookieName(), token, getSessionCookieOptions());
    return res;
  }

  if (action === "login") {
    const email = String(body.email || "").toLowerCase().trim();
    const password = String(body.password || "");

    // Strict Email-Bound Authentication: ONLY exact registered email can log in
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user) {
      return NextResponse.json(
        { error: "এই ইমেইল দিয়ে কোনো একাউন্ট পাওয়া যায়নি। নির্দিষ্ট নিবন্ধিত ইমেইল দিন।" },
        { status: 401 }
      );
    }

    if (user.suspended) {
      return NextResponse.json(
        { error: "আপনার একাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে। অনুগ্রহ করে সাপোর্টে যোগাযোগ করুন।" },
        { status: 403 }
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।" },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      phone: user.phone,
      passwordVersion: user.passwordVersion,
    });

    const site = db.sites.find((s) => s.ownerId === user.id) || null;
    const res = NextResponse.json({
      ok: true,
      user: sanitizeUser(user),
      site,
    });
    res.cookies.set(getSessionCookieName(), token, getSessionCookieOptions());
    return res;
  }

  if (action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(getSessionCookieName());
    return res;
  }

  if (action === "forgot_password") {
    const email = String(body.email || "").toLowerCase().trim();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user) {
      return NextResponse.json(
        { error: "এই ইমেইল অ্যাড্রেসটি আমাদের সিস্টেমে নিবন্ধিত নেই।" },
        { status: 404 }
      );
    }

    if (user.role === "super_admin") {
      return NextResponse.json(
        {
          error:
            "নিরাপত্তার স্বার্থে সুপার অ্যাডমিন পাসওয়ার্ড পাবলিক ফর্ম থেকে রিসেট করা যাবে না। অনুগ্রহ করে Vercel Environment Variable (SUPER_ADMIN_PASSWORD) থেকে পরিবর্তন করুন।",
        },
        { status: 403 }
      );
    }

    const { rawToken, tokenHash } = generateResetToken();
    user.resetTokenHash = tokenHash;
    user.resetTokenExpiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    await writeDbAsync(db);

    await sendSystemEmail({
      toEmail: user.email,
      subject: "🔐 পাসওয়ার্ড রিসেট কোড — Webgori Security",
      type: "password_reset",
      bodyPreview: `আপনার পাসওয়ার্ড রিসেট সিকিউরিটি কোড: ${rawToken.slice(0, 8).toUpperCase()}`,
      bodyHtml: `<div style="font-family:sans-serif;padding:24px;background:#0a0a0a;color:#fff;border-radius:16px;"><h3>পাসওয়ার্ড রিসেট অনুরোধ</h3><p>আপনার রিসেট টোকেন: <strong style="font-size:18px;color:#60a5fa;">${rawToken}</strong> (১৫ মিনিট কার্যকর থাকবে)</p></div>`,
    });

    return NextResponse.json({
      ok: true,
      message: "আপনার ইমেইলে পাসওয়ার্ড রিসেট টোকেন পাঠানো হয়েছে।",
      ...(process.env.NODE_ENV !== "production" && !process.env.VERCEL
        ? { resetTokenPreview: rawToken }
        : {}),
    });
  }

  if (action === "reset_password") {
    const email = String(body.email || "").toLowerCase().trim();
    const token = String(body.token || "").trim();
    const newPassword = String(body.newPassword || "");

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" },
        { status: 400 }
      );
    }

    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (
      !user ||
      !user.resetTokenHash ||
      !user.resetTokenExpiresAt ||
      new Date(user.resetTokenExpiresAt).getTime() < Date.now() ||
      hashResetToken(token) !== user.resetTokenHash
    ) {
      return NextResponse.json(
        { error: "রিসেট টোকেনটি সঠিক নয় অথবা মেয়াদ শেষ হয়ে গেছে।" },
        { status: 400 }
      );
    }

    user.passwordHash = await hashPassword(newPassword);
    user.passwordVersion += 1;
    user.resetTokenHash = null;
    user.resetTokenExpiresAt = null;
    await writeDbAsync(db);

    return NextResponse.json({
      ok: true,
      message: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে! এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন।",
    });
  }

  const currentUser = await getAuthenticatedUser();
  if (!currentUser) {
    return NextResponse.json({ error: "অনুমতি নেই" }, { status: 401 });
  }

  const targetUser = db.users.find((u) => u.id === currentUser.id)!;

  if (action === "update_preferences") {
    if (typeof body.notificationsEnabled === "boolean") {
      targetUser.notificationsEnabled = body.notificationsEnabled;
    }
    if (typeof body.customSoundEnabled === "boolean") {
      targetUser.customSoundEnabled = body.customSoundEnabled;
    }
    await writeDbAsync(db);
    return NextResponse.json({ ok: true, user: sanitizeUser(targetUser) });
  }

  if (action === "upgrade_plan") {
    if (targetUser.role !== "super_admin") {
      return NextResponse.json(
        {
          error:
            "প্ল্যান আপগ্রেড করতে দয়া করে bKash / Nagad / ব্যাংক পেমেন্টের মাধ্যমে TrxID জমা দিন।",
        },
        { status: 403 }
      );
    }
    const nextPlan = body.planId as PlanId;
    if (["trial", "starter", "pro", "elite"].includes(nextPlan)) {
      targetUser.planId = nextPlan;
      await writeDbAsync(db);

      await sendSystemEmail({
        toEmail: targetUser.email,
        subject: `✅ আপনার Webgori প্ল্যান আপগ্রেড সম্পন্ন হয়েছে (${nextPlan.toUpperCase()})`,
        type: "trial_expiring",
        bodyPreview: `ধন্যবাদ! আপনার একাউন্ট এখন ${nextPlan.toUpperCase()} প্ল্যানে উন্নীত হয়েছে।`,
        bodyHtml: `<div style="font-family:sans-serif;padding:24px;background:#0a0a0a;color:#fff;border-radius:16px;"><h3>প্ল্যান আপগ্রেড সফল!</h3><p>আপনার সাবস্ক্রিপশন প্ল্যান: <strong>${nextPlan.toUpperCase()}</strong> সচল করা হয়েছে।</p></div>`,
      });
    }
    return NextResponse.json({ ok: true, user: sanitizeUser(targetUser) });
  }

  return NextResponse.json({ error: "অজানা অ্যাকশন" }, { status: 400 });
}
