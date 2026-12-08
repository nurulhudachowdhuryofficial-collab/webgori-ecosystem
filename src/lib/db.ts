import fs from "fs";
import path from "path";
import os from "os";
import bcrypt from "bcryptjs";
import { WebgoriDatabase } from "./types";
import {
  buildDefaultBrandedApp,
  buildDefaultHealthcareProfile,
  createNewStoreSite,
  DEFAULT_PLATFORM_SETTINGS,
  getDefaultColorScheme,
} from "./presets";

declare global {
  // eslint-disable-next-line no-var
  var __webgoriMemDb: WebgoriDatabase | undefined;
  // eslint-disable-next-line no-var
  var __webgoriLastCloudFetchAt: number | undefined;
}

export const SUPER_ADMIN_EMAIL = (
  process.env.SUPER_ADMIN_EMAIL || "admin@webgori.com"
)
  .toLowerCase()
  .trim();
export const SUPER_ADMIN_DEFAULT_PASSWORD =
  process.env.SUPER_ADMIN_PASSWORD || "Webgori@Admin2026";

function getSupabaseConfig(): { url: string; key: string } | null {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/$/, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  if (!url || !key) return null;
  return { url, key };
}

export function isCloudDbConfigured(): boolean {
  return Boolean(getSupabaseConfig());
}

function resolveDbPath(): string {
  const isVercel = Boolean(process.env.VERCEL);
  if (isVercel) {
    return path.join(os.tmpdir(), "webgori-db.json");
  }
  const dataDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    return path.join(dataDir, "webgori-db.json");
  } catch {
    return path.join(os.tmpdir(), "webgori-db.json");
  }
}

function buildSeedDatabase(): WebgoriDatabase {
  const now = new Date();
  const trialEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const superAdminId = "usr_super_admin_founder";
  const demoOwnerId = "usr_demo_showcase";

  const demoSite = createNewStoreSite({
    ownerId: demoOwnerId,
    name: "Royal Atelier BD",
    slug: "obsidian-bd",
    category: "ecommerce",
    email: "demo@webgori.com",
    phone: "01711000000",
  });
  demoSite.name = "Royal Atelier BD";
  demoSite.nameEn = "Royal Atelier BD";
  demoSite.logoText = "Royal";
  demoSite.defaultLanguage = "bn";
  demoSite.colorScheme = getDefaultColorScheme("ecommerce");

  demoSite.landingPages.unshift({
    id: "lp_flagship_watch",
    slug: "sapphire-chronograph",
    title: "রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ — লিমিটেড এডিশন অফার",
    titleEn: "The Royal Sapphire Chronograph — Collector's Edition",
    subtitle:
      "স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস, সুইস-অনুপ্রাণিত মিনিমাল ডায়াল এবং ২ বছরের ওয়ারেন্টি—সারাদেশে ক্যাশ অন ডেলিভারি।",
    subtitleEn:
      "Engineered from surgical-grade 316L stainless steel with domed sapphire crystal and 2-year international warranty. Pay only after inspecting at your doorstep.",
    heroImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    productId: "prd-ec-3",
    price: 3490,
    compareAtPrice: 4800,
    benefits: [
      "Scratch-Proof Domed Sapphire Crystal & Precision Quartz Movement",
      "Zero Advance Needed — Inspect First with Nationwide Cash on Delivery",
      "2-Year Official Warranty Card & Signature Gift Box Included",
    ],
    testimonials: [
      {
        name: "Arifur Rahman",
        location: "Gulshan, Dhaka",
        text: "Looks and feels like a $500 Swiss timepiece on the wrist. The gift box presentation is extraordinary.",
        rating: 5,
      },
      {
        name: "Tanvir Hasan",
        location: "Chattogram",
        text: "Received within 24 hours via Steadfast. Crystal clarity and strap finish exceeded all expectations.",
        rating: 5,
      },
    ],
    faqs: [
      {
        q: "Do I need to pay anything in advance?",
        a: "No! Enjoy 100% Cash on Delivery across Bangladesh—open and check your timepiece upon delivery.",
      },
      {
        q: "Is the watch water-resistant and covered by warranty?",
        a: "Yes, 5ATM water-resistant and backed by our 2-year official movement replacement warranty.",
      },
    ],
    urgencyMinutes: 38,
    views: 142,
    ordersCount: 19,
    lastVisitedAt: now.toISOString(),
    inactivityWarnedAt: null,
    keepConfirmed: true,
    status: "active",
    createdAt: now.toISOString(),
  });

  demoSite.orders.push({
    id: "ord_demo_1001",
    orderNumber: "WG-1001",
    customerName: "মাহমুদুল হাসান",
    customerPhone: "01712345678",
    customerEmail: "mahmud@example.com",
    customerAddress: "বাসা ১২, রোড ৫, উত্তরা সেক্টর ৭, ঢাকা",
    deliveryArea: "inside_dhaka",
    deliveryCharge: 60,
    items: [
      {
        productId: demoSite.products[0].id,
        name: demoSite.products[0].name,
        price: demoSite.products[0].price,
        quantity: 1,
        variant: "L (42)",
        image: demoSite.products[0].images[0],
      },
    ],
    upsellAdded: false,
    subtotal: demoSite.products[0].price,
    discount: 0,
    total: demoSite.products[0].price + 60,
    paymentMethod: "cod",
    paymentStatus: "pending",
    orderStatus: "confirmed",
    courier: "steadfast",
    trackingCode: "SF-882941BD",
    riskScore: 12,
    riskLevel: "low",
    riskReasons: ["৯৪% সফল ডেলিভারি রেকর্ড (Steadfast & Pathao)"],
    courierSuccessRatio: 94,
    verifiedHuman: true,
    ipAddress: "103.112.54.10",
    deviceFingerprint: "fp_demo_verified",
    sourcePage: "/s/obsidian-bd",
    createdAt: now.toISOString(),
  });

  const founderSite = createNewStoreSite({
    ownerId: superAdminId,
    name: "Founder Flagship Store",
    slug: "founder-store",
    category: "ecommerce",
    email: SUPER_ADMIN_EMAIL,
    phone: "01711000000",
  });
  founderSite.colorScheme = getDefaultColorScheme("ecommerce");

  return {
    users: [
      {
        id: superAdminId,
        name: "Webgori Founder (Super Admin)",
        email: SUPER_ADMIN_EMAIL,
        phone: "01711000000",
        role: "super_admin",
        suspended: false,
        passwordHash: bcrypt.hashSync(SUPER_ADMIN_DEFAULT_PASSWORD, 10),
        passwordVersion: 1,
        planId: "elite",
        trialStartedAt: now.toISOString(),
        trialEndsAt: "2099-12-31T23:59:59.000Z",
        aiActionsUsed: 0,
        notificationsEnabled: true,
        customSoundEnabled: true,
        createdAt: now.toISOString(),
      },
      {
        id: demoOwnerId,
        name: "ডেমো স্টোর ওনার",
        email: "demo@webgori.com",
        phone: "01711000000",
        role: "merchant",
        suspended: false,
        passwordHash: bcrypt.hashSync("Demo@1234", 10),
        passwordVersion: 1,
        planId: "elite",
        trialStartedAt: now.toISOString(),
        trialEndsAt: trialEnd.toISOString(),
        aiActionsUsed: 2,
        notificationsEnabled: true,
        customSoundEnabled: true,
        createdAt: now.toISOString(),
      },
    ],
    sites: [demoSite, founderSite],
    emails: [],
    platformSettings: { ...DEFAULT_PLATFORM_SETTINGS },
    subscriptionPayments: [],
  };
}

export function ensureDbDefaults(db: WebgoriDatabase): WebgoriDatabase {
  if (!db.platformSettings) {
    db.platformSettings = { ...DEFAULT_PLATFORM_SETTINGS };
  } else {
    db.platformSettings = {
      ...DEFAULT_PLATFORM_SETTINGS,
      ...db.platformSettings,
    };
  }

  if (!Array.isArray(db.subscriptionPayments)) {
    db.subscriptionPayments = [];
  }

  if (!Array.isArray(db.emails)) {
    db.emails = [];
  }

  // Ensure every site has a vibrant distinct brand colorScheme, bookings & brandedApp
  for (const site of db.sites) {
    if (!site.colorScheme || !site.colorScheme.primary) {
      site.colorScheme = getDefaultColorScheme(site.category);
    }
    if (!Array.isArray(site.bookings)) {
      site.bookings = [];
    }
    if (
      (site.category === "healthcare" || site.category === "dentist") &&
      !site.healthcareProfile
    ) {
      site.healthcareProfile = buildDefaultHealthcareProfile(
        site.name,
        site.phone,
        site.customBrief
      );
    }
    if (!site.brandedApp) {
      site.brandedApp = buildDefaultBrandedApp(
        site.name,
        site.category,
        site.colorScheme.primary
      );
    }
  }

  // Ensure Super Admin Founder account exists and has free lifetime elite access
  let admin = db.users.find(
    (u) =>
      u.role === "super_admin" ||
      u.email.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase()
  );
  if (!admin) {
    const now = new Date().toISOString();
    admin = {
      id: "usr_super_admin_founder",
      name: "Webgori Founder (Super Admin)",
      email: SUPER_ADMIN_EMAIL,
      phone: "01711000000",
      role: "super_admin",
      suspended: false,
      passwordHash: bcrypt.hashSync(SUPER_ADMIN_DEFAULT_PASSWORD, 10),
      passwordVersion: 1,
      planId: "elite",
      trialStartedAt: now,
      trialEndsAt: "2099-12-31T23:59:59.000Z",
      aiActionsUsed: 0,
      notificationsEnabled: true,
      customSoundEnabled: true,
      createdAt: now,
    };
    db.users.unshift(admin);
  } else {
    admin.role = "super_admin";
    if (!admin.planId) {
      admin.planId = "elite";
    }
    admin.suspended = false;
  }

  // Ensure Founder also has a store site for testing
  if (!db.sites.some((s) => s.ownerId === admin!.id)) {
    const founderSite = createNewStoreSite({
      ownerId: admin.id,
      name: "Founder Flagship Store",
      slug: "founder-store",
      category: "ecommerce",
      email: admin.email,
      phone: admin.phone,
    });
    db.sites.push(founderSite);
  }

  // Ensure flagship showcase demo sites exist for 1-click live previews on landing page
  const demoOwnerId =
    db.users.find((u) => u.email.toLowerCase() === "demo@webgori.com")?.id ||
    admin!.id;

  if (!db.sites.some((s) => s.slug === "evercare-dhaka")) {
    const healthDemo = createNewStoreSite({
      ownerId: demoOwnerId,
      name: "লাইফকেয়ার স্পেশালাইজড হসপিটাল",
      slug: "evercare-dhaka",
      category: "healthcare",
      email: "care@lifecarebd.com",
      phone: "01711-998877",
    });
    healthDemo.nameEn = "LifeCare Specialized Hospital & Diagnostics";
    healthDemo.logoText = "LifeCare";
    db.sites.push(healthDemo);
  }

  if (!db.sites.some((s) => s.slug === "al-amin-academy")) {
    const eduDemo = createNewStoreSite({
      ownerId: demoOwnerId,
      name: "আল-আমিন মডেল স্কুল ও মাদ্রাসা",
      slug: "al-amin-academy",
      category: "education",
      email: "info@alaminacademy.edu.bd",
      phone: "01819-445566",
      customBrief: "স্কুল ও দাখিল মাদ্রাসা",
    });
    eduDemo.nameEn = "Al-Amin Model School & Madrasa";
    eduDemo.logoText = "Al-Amin";
    db.sites.push(eduDemo);
  }

  if (!db.sites.some((s) => s.slug === "coral-bay-resort")) {
    const resortDemo = createNewStoreSite({
      ownerId: demoOwnerId,
      name: "কোরাল বে সি-ভিউ রিসোর্ট",
      slug: "coral-bay-resort",
      category: "hospitality",
      email: "stay@coralbayresort.com",
      phone: "01911-334455",
    });
    resortDemo.nameEn = "Coral Bay Luxury Sea-View Resort";
    resortDemo.logoText = "CoralBay";
    db.sites.push(resortDemo);
  }

  return db;
}

async function fetchFromSupabase(): Promise<WebgoriDatabase | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/webgori_state?id=eq.main&select=data`,
      {
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as { data?: WebgoriDatabase }[];
    if (rows?.[0]?.data && Array.isArray(rows[0].data.users)) {
      return ensureDbDefaults(rows[0].data);
    }
    return null;
  } catch {
    return null;
  }
}

async function saveToSupabase(db: WebgoriDatabase): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg) return false;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/webgori_state`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        id: "main",
        data: db,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function readDb(): WebgoriDatabase {
  const dbPath = resolveDbPath();
  if (fs.existsSync(dbPath)) {
    try {
      const raw = fs.readFileSync(dbPath, "utf-8");
      const parsed = ensureDbDefaults(JSON.parse(raw) as WebgoriDatabase);
      global.__webgoriMemDb = parsed;
      return parsed;
    } catch {
      // Fallback to memory or seed
    }
  }
  if (global.__webgoriMemDb) {
    return ensureDbDefaults(global.__webgoriMemDb);
  }
  const seeded = ensureDbDefaults(buildSeedDatabase());
  writeDb(seeded);
  return seeded;
}

export function writeDb(db: WebgoriDatabase): void {
  const normalized = ensureDbDefaults(db);
  global.__webgoriMemDb = normalized;
  const dbPath = resolveDbPath();
  try {
    fs.writeFileSync(dbPath, JSON.stringify(normalized, null, 2), "utf-8");
  } catch {
    // On read-only runtimes, global.__webgoriMemDb retains state
  }
  if (isCloudDbConfigured()) {
    void saveToSupabase(normalized);
  }
}

export async function readDbAsync(): Promise<WebgoriDatabase> {
  if (isCloudDbConfigured()) {
    const remote = await fetchFromSupabase();
    if (remote) {
      global.__webgoriMemDb = remote;
      global.__webgoriLastCloudFetchAt = Date.now();
      try {
        fs.writeFileSync(
          resolveDbPath(),
          JSON.stringify(remote, null, 2),
          "utf-8"
        );
      } catch {
        // ignore local fs write failure on serverless
      }
      return remote;
    }
    // First-time bootstrap into Supabase
    const localOrSeed = readDb();
    await saveToSupabase(localOrSeed);
    return localOrSeed;
  }
  return readDb();
}

export async function writeDbAsync(db: WebgoriDatabase): Promise<void> {
  const normalized = ensureDbDefaults(db);
  global.__webgoriMemDb = normalized;
  try {
    fs.writeFileSync(
      resolveDbPath(),
      JSON.stringify(normalized, null, 2),
      "utf-8"
    );
  } catch {
    // ignore local fs write failure on serverless
  }
  if (isCloudDbConfigured()) {
    await saveToSupabase(normalized);
  }
}

export function sanitizePublicSite(
  site: WebgoriDatabase["sites"][number]
): WebgoriDatabase["sites"][number] {
  return {
    ...site,
    orders: [],
    incompleteOrders: [],
    bookings: [],
    inbox: [],
    visits: [],
    notifications: [],
    aiConfig: {
      ...site.aiConfig,
      geminiApiKey: undefined,
      groqApiKey: undefined,
      knowledgeSources: [],
    },
    marketing: {
      ...site.marketing,
      metaCapiToken: "",
      ga4ApiSecret: "",
      tiktokAccessToken: "",
      eventLogs: [],
    },
  };
}

export { normalizeSlug } from "./slug";
