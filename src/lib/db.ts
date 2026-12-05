import fs from "fs";
import path from "path";
import os from "os";
import bcrypt from "bcryptjs";
import { WebgoriDatabase } from "./types";
import { createNewStoreSite } from "./presets";

declare global {
  // eslint-disable-next-line no-var
  var __webgoriMemDb: WebgoriDatabase | undefined;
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
  const demoOwnerId = "usr_demo_showcase";
  const demoSite = createNewStoreSite({
    ownerId: demoOwnerId,
    name: "Obsidian Maison",
    slug: "obsidian-bd",
    category: "ecommerce",
    email: "demo@webgori.com",
    phone: "01711000000",
  });
  demoSite.name = "Obsidian Maison BD";
  demoSite.nameEn = "Obsidian Maison";
  demoSite.logoText = "Obsidian";
  demoSite.defaultLanguage = "bn";
  demoSite.landingPages.unshift({
    id: "lp_flagship_watch",
    slug: "sapphire-chronograph",
    title: "অবসিডিয়ান স্যাফায়ার ক্রোনোগ্রাফ — লিমিটেড এডিশন অফার",
    titleEn: "The Obsidian Sapphire Chronograph — Collector's Edition",
    subtitle: "স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস, সুইস-অনুপ্রাণিত মিনিমাল ডায়াল এবং ২ বছরের ওয়ারেন্টি—সারাদেশে ক্যাশ অন ডেলিভারি।",
    subtitleEn: "Engineered from surgical-grade 316L stainless steel with domed sapphire crystal and 2-year international warranty. Pay only after inspecting at your doorstep.",
    heroImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    productId: "prd-ec-3",
    price: 3490,
    compareAtPrice: 4800,
    benefits: [
      "Scratch-Proof Domed Sapphire Crystal & Precision Quartz Movement",
      "Zero Advance Needed — Inspect First with Nationwide Cash on Delivery",
      "2-Year Official Warranty Card & Signature Matte-Black Gift Box Included",
    ],
    testimonials: [
      {
        name: "Arifur Rahman",
        location: "Gulshan, Dhaka",
        text: "Looks and feels like a $500 Swiss timepiece on the wrist. The matte black box presentation is extraordinary.",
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

  // Add realistic sample order to showcase analytics on the public demo store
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

  return {
    users: [
      {
        id: demoOwnerId,
        name: "ডেমো স্টোর ওনার",
        email: "demo@webgori.com",
        phone: "01711000000",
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
    sites: [demoSite],
    emails: [],
  };
}

export function readDb(): WebgoriDatabase {
  const dbPath = resolveDbPath();
  if (fs.existsSync(dbPath)) {
    try {
      const raw = fs.readFileSync(dbPath, "utf-8");
      const parsed = JSON.parse(raw) as WebgoriDatabase;
      global.__webgoriMemDb = parsed;
      return parsed;
    } catch {
      // Fallback to memory or seed
    }
  }
  if (global.__webgoriMemDb) {
    return global.__webgoriMemDb;
  }
  const seeded = buildSeedDatabase();
  writeDb(seeded);
  return seeded;
}

export function writeDb(db: WebgoriDatabase): void {
  global.__webgoriMemDb = db;
  const dbPath = resolveDbPath();
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // On read-only edge runtimes, global.__webgoriMemDb retains state
  }
}

export { normalizeSlug } from "./slug";
