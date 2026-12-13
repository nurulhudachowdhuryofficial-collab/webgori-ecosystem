import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { readDbAsync, writeDbAsync } from "@/lib/db";
import { PRICING_PLANS } from "@/lib/presets";
import { executeZimiCommand } from "@/lib/zimi-ai";
import { rateLimit, readJsonBody } from "@/lib/security";

function extractGoogleResourceContentUrl(rawUrl: string): {
  exportUrl: string | null;
  kind: "google_sheet" | "google_doc" | "google_drive";
} {
  const sheetMatch = rawUrl.match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (sheetMatch?.[1]) {
    return {
      exportUrl: `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv`,
      kind: "google_sheet",
    };
  }
  const docMatch = rawUrl.match(/document\/d\/([a-zA-Z0-9-_]+)/);
  if (docMatch?.[1]) {
    return {
      exportUrl: `https://docs.google.com/document/d/${docMatch[1]}/export?format=txt`,
      kind: "google_doc",
    };
  }
  return { exportUrl: null, kind: "google_drive" };
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { error: "দয়া করে আগে আপনার একাউন্টে লগইন করুন।" },
      { status: 401 }
    );
  }

  if (!rateLimit(`ai:${user.id}`, 30, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "অনেকগুলো AI রিকোয়েস্ট হয়ে গেছে। কিছুক্ষণ পর আবার চেষ্টা করুন।" },
      { status: 429 }
    );
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body = await readJsonBody<Record<string, any>>(req, 6_000_000);
  if (!body) {
    return NextResponse.json({ error: "ছবি বা ডেটা অনেক বড় হয়ে গেছে।" }, { status: 413 });
  }
  const db = await readDbAsync();
  const siteIndex = db.sites.findIndex((s) => s.ownerId === user.id);
  const dbUser = db.users.find((u) => u.id === user.id)!;

  if (siteIndex === -1) {
    return NextResponse.json({ error: "ওয়েবসাইট পাওয়া যায়নি।" }, { status: 404 });
  }

  const site = db.sites[siteIndex];

  // Action A: Connect & Sync Google Sheets / Google Docs / Custom Knowledge Base for AI Inbox Training
  if (body.action === "sync_knowledge") {
    const title = String(body.title || "প্রোডাক্ট ও তথ্য শিট").trim();
    const url = String(body.url || "").trim();
    let syncedContent = String(body.manualContent || "").trim();
    let type: "google_sheet" | "google_doc" | "google_drive" | "custom_note" =
      "custom_note";

    if (url) {
      const parsed = extractGoogleResourceContentUrl(url);
      type = parsed.kind;
      if (parsed.exportUrl) {
        try {
          const res = await fetch(parsed.exportUrl, { cache: "no-store" });
          if (res.ok) {
            const text = await res.text();
            if (text && !text.trim().startsWith("<!DOCTYPE html")) {
              syncedContent = text.slice(0, 15000);
            }
          }
        } catch {
          // Keep fallback content if private sheet
        }
      }
      if (!syncedContent) {
        syncedContent = `সংযুক্ত লিংক: ${url} | স্টোরের সকল পণ্য (${site.products.map((p) => `${p.name}: ৳${p.price}`).join(", ")}) ও ডেলিভারি নীতিমালা সক্রিয় করা হয়েছে।`;
      }
    }

    site.aiConfig.knowledgeSources.unshift({
      id: `ks_${Date.now().toString(36)}`,
      title,
      type,
      url: url || "custom://note",
      syncedContent,
      lastSyncedAt: new Date().toISOString(),
    });

    await writeDbAsync(db);
    return NextResponse.json({ ok: true, site });
  }

  // Action B: Execute Omnipotent Zimi AI Voice/Text Prompt
  const planMeta =
    PRICING_PLANS.find((p) => p.id === dbUser.planId) || PRICING_PLANS[0];
  if (dbUser.role !== "super_admin" && dbUser.aiActionsUsed >= planMeta.aiLimit) {
    return NextResponse.json(
      {
        error: `আপনার বর্তমান "${planMeta.nameBn}" প্ল্যানের এআই ব্যবহারের সীমা শেষ হয়েছে। আনলিমিটেড এআই ব্যবহারের জন্য প্ল্যান আপগ্রেড করুন।`,
        limitReached: true,
      },
      { status: 403 }
    );
  }

  const prompt = String(body.prompt || "").trim().slice(0, 4000);
  if (!prompt && !body.imageUrl) {
    return NextResponse.json({ error: "প্রম্পট লিখুন বা ভয়েসে বলুন।" }, { status: 400 });
  }

  const safeHistory = Array.isArray(body.history)
    ? body.history.slice(-12).map((h: { role?: string; text?: string }) => ({
        role: (h.role === "user" ? "user" : "zimi") as "user" | "zimi",
        text: String(h.text || "").slice(0, 1500),
      }))
    : undefined;

  const result = await executeZimiCommand({
    site,
    prompt: prompt || "এই ছবি দিয়ে একটি ল্যান্ডিং পেজ বানিয়ে দাও",
    imageUrl: typeof body.imageUrl === "string" ? body.imageUrl : undefined,
    history: safeHistory,
    platformSettings: db.platformSettings,
  });

  dbUser.aiActionsUsed += 1;
  db.sites[siteIndex] = result.updatedSite;
  await writeDbAsync(db);

  return NextResponse.json({
    ok: true,
    reply: result.reply,
    actionsExecuted: result.actionsExecuted,
    engineUsed: result.engineUsed,
    site: result.updatedSite,
    aiActionsUsed: dbUser.aiActionsUsed,
    aiLimit: planMeta.aiLimit,
  });
}
