import {
  BrandColorScheme,
  BrandedAppConfig,
  BusinessCategory,
  EducationProfile,
  HealthcareProfile,
  PlanId,
  PlatformSettings,
  Product,
  StoreSite,
  ThemeId,
} from "./types";

export const PLATFORM_CONFIG = {
  brandName: "Webgori",
  brandNameBn: "ওয়েবগড়ি",
  aiName: "Zimi",
  aiNameBn: "জিমি",
  supportWhatsapp: "+8801700000000",
  supportMessenger: "https://m.me/webgori",
  supportEmail: "support@webgori.com",
};

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  bkashNumber: "01711-000000",
  bkashType: "Personal",
  nagadNumber: "01711-000000",
  nagadType: "Personal",
  rocketNumber: "01711-000000",
  bankName: "City Bank / BRAC Bank",
  bankAccountName: "Webgori Official",
  bankAccountNumber: "1501-20304050-001",
  bankBranch: "Gulshan Branch, Dhaka",
  sslcommerzStoreId: "",
  sslcommerzActive: false,
  supportWhatsapp: "+8801700000000",
  supportMessenger: "https://m.me/webgori",
  supportEmail: "support@webgori.com",
  apkDownloadUrl: "/download/webgori-studio.apk",
  globalGeminiApiKey: "",
  globalGroqApiKey: "",
};

export interface ColorThemePack {
  id: string;
  nameBn: string;
  nameEn: string;
  bestForBn: string;
  colors: BrandColorScheme;
}

export const COLOR_THEME_PACKS: ColorThemePack[] = [
  {
    id: "royal_emerald",
    nameBn: "রাজকীয় পান্না ও গোল্ড",
    nameEn: "Royal Emerald & Gold",
    bestForBn: "পাঞ্জাবি, ফ্যাশন ও লাইফস্টাইল স্টোর",
    colors: {
      presetId: "royal_emerald",
      primary: "#065F46",
      secondary: "#D97706",
      background: "#F6FAF8",
      surface: "#FFFFFF",
      text: "#0F2922",
      buttonBg: "#065F46",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#064E3B",
      footerBg: "#042F2E",
      footerText: "#ECFDF5",
    },
  },
  {
    id: "rose_cream",
    nameBn: "রোজ ও ক্রিম বিউটি",
    nameEn: "Rose & Cream Beauty",
    bestForBn: "কসমেটিকস, স্কিনকেয়ার ও বুটিক",
    colors: {
      presetId: "rose_cream",
      primary: "#BE123C",
      secondary: "#EC4899",
      background: "#FFF8F9",
      surface: "#FFFFFF",
      text: "#3B0A1A",
      buttonBg: "#BE123C",
      buttonText: "#FFFFFF",
      headerBg: "#FFFDFD",
      headerText: "#881337",
      footerBg: "#4C0519",
      footerText: "#FFE4E6",
    },
  },
  {
    id: "trust_blue_teal",
    nameBn: "ট্রাস্ট ব্লু ও টিল",
    nameEn: "Trust Blue & Teal",
    bestForBn: "ডেন্টিস্ট, ডাক্তার ও হেলথ ক্লিনিক",
    colors: {
      presetId: "trust_blue_teal",
      primary: "#0284C7",
      secondary: "#0D9488",
      background: "#F0F9FF",
      surface: "#FFFFFF",
      text: "#0C2D48",
      buttonBg: "#0284C7",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#0369A1",
      footerBg: "#0C4A6E",
      footerText: "#E0F2FE",
    },
  },
  {
    id: "warm_crimson_amber",
    nameBn: "ওয়ার্ম ক্রিমসন ও অ্যাম্বার",
    nameEn: "Warm Crimson & Amber",
    bestForBn: "রেস্টুরেন্ট, ফুড ও ক্লাউড কিচেন",
    colors: {
      presetId: "warm_crimson_amber",
      primary: "#B91C1C",
      secondary: "#D97706",
      background: "#FFFBF5",
      surface: "#FFFFFF",
      text: "#2D120A",
      buttonBg: "#B91C1C",
      buttonText: "#FFFFFF",
      headerBg: "#FFFDF9",
      headerText: "#991B1B",
      footerBg: "#450A0A",
      footerText: "#FEF3C7",
    },
  },
  {
    id: "indigo_coral",
    nameBn: "ইন্ডিগো ও কোরাল স্টুডিও",
    nameEn: "Indigo & Coral",
    bestForBn: "ডিজিটাল এজেন্সি, মার্কেটিং ও টেক",
    colors: {
      presetId: "indigo_coral",
      primary: "#4338CA",
      secondary: "#F43F5E",
      background: "#F5F7FF",
      surface: "#FFFFFF",
      text: "#1E1B4B",
      buttonBg: "#4338CA",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#312E81",
      footerBg: "#1E1B4B",
      footerText: "#E0E7FF",
    },
  },
  {
    id: "deep_plum_champagne",
    nameBn: "ডিপ প্লাম ও শ্যাম্পেইন",
    nameEn: "Deep Plum & Champagne",
    bestForBn: "পোর্টফোলিও, পারফিউম ও ক্রিয়েটিভ ব্র্যান্ড",
    colors: {
      presetId: "deep_plum_champagne",
      primary: "#6D28D9",
      secondary: "#DB2777",
      background: "#FAF5FF",
      surface: "#FFFFFF",
      text: "#2E1065",
      buttonBg: "#6D28D9",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#4C1D95",
      footerBg: "#2E1065",
      footerText: "#F3E8FF",
    },
  },
  {
    id: "ocean_navy_mint",
    nameBn: "ওশান নেভি ও মিন্ট",
    nameEn: "Ocean Navy & Mint",
    bestForBn: "কোর্স, সার্ভিস ও কনসালটেন্সি",
    colors: {
      presetId: "ocean_navy_mint",
      primary: "#1D4ED8",
      secondary: "#10B981",
      background: "#F4F8FD",
      surface: "#FFFFFF",
      text: "#0F172A",
      buttonBg: "#1D4ED8",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#1E3A8A",
      footerBg: "#0F172A",
      footerText: "#E2E8F0",
    },
  },
  {
    id: "saffron_terracotta",
    nameBn: "জাফরান ও টেরাকোটা",
    nameEn: "Saffron & Terracotta",
    bestForBn: "শাড়ি, হস্তশিল্প ও দেশীয় ঐতিহ্য",
    colors: {
      presetId: "saffron_terracotta",
      primary: "#C2410C",
      secondary: "#EA580C",
      background: "#FFF9F2",
      surface: "#FFFFFF",
      text: "#431407",
      buttonBg: "#C2410C",
      buttonText: "#FFFFFF",
      headerBg: "#FFFDF9",
      headerText: "#9A3412",
      footerBg: "#431407",
      footerText: "#FFEDD5",
    },
  },
  {
    id: "midnight_sapphire",
    nameBn: "মিডনাইট স্যাফায়ার ও গোল্ড",
    nameEn: "Midnight Sapphire & Gold",
    bestForBn: "লাক্সারি ঘড়ি, গ্যাজেট ও জুয়েলারি",
    colors: {
      presetId: "midnight_sapphire",
      primary: "#1E3A8A",
      secondary: "#CA8A04",
      background: "#F4F6FB",
      surface: "#FFFFFF",
      text: "#0F172A",
      buttonBg: "#1E3A8A",
      buttonText: "#FFFFFF",
      headerBg: "#0F172A",
      headerText: "#F8FAFC",
      footerBg: "#0B132B",
      footerText: "#E2E8F0",
    },
  },
  {
    id: "sage_sand",
    nameBn: "সেজ ও স্যান্ড অর্গানিক",
    nameEn: "Sage & Sand Organic",
    bestForBn: "অর্গানিক ফুড, মধু, চা ও হারবাল",
    colors: {
      presetId: "sage_sand",
      primary: "#3F6212",
      secondary: "#84CC16",
      background: "#F9FAF5",
      surface: "#FFFFFF",
      text: "#1A2E05",
      buttonBg: "#3F6212",
      buttonText: "#FFFFFF",
      headerBg: "#FCFDF9",
      headerText: "#365314",
      footerBg: "#1A2E05",
      footerText: "#ECFCCB",
    },
  },
  {
    id: "berry_blush",
    nameBn: "বেরি ও ব্লাশ বুটিক",
    nameEn: "Berry & Blush",
    bestForBn: "থ্রি-পিস, লেডিস ফ্যাশন ও ব্যাগ",
    colors: {
      presetId: "berry_blush",
      primary: "#9D174D",
      secondary: "#F472B6",
      background: "#FDF2F8",
      surface: "#FFFFFF",
      text: "#500724",
      buttonBg: "#9D174D",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#831843",
      footerBg: "#500724",
      footerText: "#FCE7F3",
    },
  },
  {
    id: "forest_copper",
    nameBn: "ফরেস্ট ও কপার ক্রাফট",
    nameEn: "Forest & Copper",
    bestForBn: "লেদার জুতা, ওয়ালেট ও ফার্নিচার",
    colors: {
      presetId: "forest_copper",
      primary: "#14532D",
      secondary: "#B45309",
      background: "#F7F8F5",
      surface: "#FFFFFF",
      text: "#14261B",
      buttonBg: "#14532D",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#14532D",
      footerBg: "#052E16",
      footerText: "#DCFCE7",
    },
  },
  {
    id: "ocean_teal_coral",
    nameBn: "ওশান টিল ও কোরাল",
    nameEn: "Ocean Teal & Coral",
    bestForBn: "কিডস শপ, ট্রাভেল ও স্পোর্টস",
    colors: {
      presetId: "ocean_teal_coral",
      primary: "#0F766E",
      secondary: "#F97316",
      background: "#F0FDFA",
      surface: "#FFFFFF",
      text: "#134E4A",
      buttonBg: "#0F766E",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#115E59",
      footerBg: "#134E4A",
      footerText: "#CCFBF1",
    },
  },
  {
    id: "royal_burgundy",
    nameBn: "রয়্যাল বারগান্ডি ও আইভরি",
    nameEn: "Royal Burgundy & Ivory",
    bestForBn: "ব্রাইডাল, প্রিমিয়াম কালেকশন ও গিফট",
    colors: {
      presetId: "royal_burgundy",
      primary: "#7F1D1D",
      secondary: "#B45309",
      background: "#FDFBF7",
      surface: "#FFFFFF",
      text: "#2C0E0E",
      buttonBg: "#7F1D1D",
      buttonText: "#FFFFFF",
      headerBg: "#7F1D1D",
      headerText: "#FEF2F2",
      footerBg: "#3B0A0A",
      footerText: "#FEE2E2",
    },
  },
  {
    id: "chocolate_caramel",
    nameBn: "চকলেট ও ক্যারামেল",
    nameEn: "Chocolate & Caramel",
    bestForBn: "বেকারি, কফি শপ ও হোম ডেকোর",
    colors: {
      presetId: "chocolate_caramel",
      primary: "#78350F",
      secondary: "#D97706",
      background: "#FDF9F3",
      surface: "#FFFFFF",
      text: "#2D1606",
      buttonBg: "#78350F",
      buttonText: "#FFFFFF",
      headerBg: "#FFFFFF",
      headerText: "#78350F",
      footerBg: "#2D1606",
      footerText: "#FEF3C7",
    },
  },
];

export function getDefaultColorScheme(
  category: BusinessCategory
): BrandColorScheme {
  const map: Record<BusinessCategory, string> = {
    ecommerce: "royal_emerald",
    healthcare: "trust_blue_teal",
    education: "midnight_sapphire",
    hospitality: "ocean_teal_coral",
    restaurant: "warm_crimson_amber",
    realestate: "forest_copper",
    wellness: "rose_cream",
    dentist: "trust_blue_teal",
    agency: "indigo_coral",
    portfolio: "deep_plum_champagne",
    services: "ocean_navy_mint",
  };
  const found =
    COLOR_THEME_PACKS.find((p) => p.id === map[category]) ||
    COLOR_THEME_PACKS[0];
  return { ...found.colors };
}

export interface ThemeMeta {
  id: ThemeId;
  nameBn: string;
  nameEn: string;
  specialtyBn: string;
  specialtyEn: string;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
}

export const THEME_CATALOG: ThemeMeta[] = [
  {
    id: "glass",
    nameBn: "গ্লাস ইউআই স্টুডিও",
    nameEn: "Glassy White Studio",
    specialtyBn: "স্বচ্ছ কাঁচের মতো লেয়ার, পিওর ব্ল্যাক বাটন ও অ্যাপল-স্টাইল প্রিমিয়াম ভাব",
    specialtyEn: "Frosted translucent layers, crisp blur & obsidian contrast",
    previewBg: "bg-gradient-to-br from-zinc-100 via-white to-slate-100",
    previewCard: "bg-white/80 backdrop-blur-xl border border-black/10 rounded-3xl shadow-glass",
    previewAccent: "#000000",
  },
  {
    id: "minimal",
    nameBn: "আলট্রা মিনিমাল সুইস",
    nameEn: "Ultra-Minimalist",
    specialtyBn: "পরিষ্কার সাদা জায়গা, চিকন বর্ডার এবং আধুনিক মিনিমাল গ্রিড",
    specialtyEn: "Generous whitespace, hairline borders & Swiss editorial clarity",
    previewBg: "bg-white",
    previewCard: "bg-white border border-zinc-200 rounded-none",
    previewAccent: "#0A0A0A",
  },
  {
    id: "editorial",
    nameBn: "ওয়ার্ডপ্রেস ক্লাসিক প্রো",
    nameEn: "WordPress Editorial",
    specialtyBn: "উপরে ক্যাটাগরি বার, ট্রাস্ট ব্যাজ এবং চিরচেনা বিশ্বস্ত মেগা-স্টোর লুক",
    specialtyEn: "Classic structured store header, category bar & rich trust strips",
    previewBg: "bg-slate-50",
    previewCard: "bg-white border border-slate-200 rounded-xl shadow-sm",
    previewAccent: "#1877F2",
  },
  {
    id: "noir",
    nameBn: "পিওর ব্ল্যাক লাক্সারি",
    nameEn: "Obsidian Luxury Noir",
    specialtyBn: "ঘড়ি, পারফিউম ও প্রিমিয়াম ব্র্যান্ডের জন্য ডার্ক গ্লাস রাজকীয় ডিজাইন",
    specialtyEn: "Pure #050505 obsidian dark canvas with silver-glass elevation",
    previewBg: "bg-zinc-950 text-white",
    previewCard: "bg-zinc-900/90 border border-white/10 rounded-2xl text-white",
    previewAccent: "#FFFFFF",
  },
  {
    id: "bento",
    nameBn: "মডার্ন বেন্টো গ্রিড",
    nameEn: "Modern Bento UI",
    specialtyBn: "আধুনিক বেন্টো বক্স কার্ড, গোলাকার কোণা ও স্মার্ট গ্যাজেট ভাইব",
    specialtyEn: "Asymmetric modular Bento cards with tactile micro-elevation",
    previewBg: "bg-zinc-100",
    previewCard: "bg-white border border-zinc-200/80 rounded-[28px] shadow-sm",
    previewAccent: "#000000",
  },
  {
    id: "brutalist",
    nameBn: "বোল্ড নিও-স্টুডিও",
    nameEn: "Bold Neo-Studio",
    specialtyBn: "গাঢ় কালো বর্ডার ও হার্ড শ্যাডো—ইয়ুথ ফ্যাশন ও এজেন্সির জন্য দারুণ",
    specialtyEn: "Crisp 2px solid black frames & offset architectural shadows",
    previewBg: "bg-neutral-50",
    previewCard: "bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000]",
    previewAccent: "#000000",
  },
  {
    id: "organic",
    nameBn: "সফট অর্গানিক ক্রাফট",
    nameEn: "Soft Artisan Craft",
    specialtyBn: "নরম আইভরি রঙ ও কোমল ডিজাইন—স্কিনকেয়ার, খাবার ও ক্লিনিকের জন্য সেরা",
    specialtyEn: "Warm stone palette & gentle curves for wellness, food & clinics",
    previewBg: "bg-stone-50",
    previewCard: "bg-white/95 border border-stone-200 rounded-3xl shadow-sm",
    previewAccent: "#1C1917",
  },
  {
    id: "flash",
    nameBn: "হাই-কনভার্সন ডিল স্টোর",
    nameEn: "High-Conversion BD Express",
    specialtyBn: "দ্রুত অর্ডার বাটন, স্টক মিটার ও ক্যাশ অন ডেলিভারি হাই-সেলস ডিজাইন",
    specialtyEn: "Built for maximum BD COD conversions with urgency & instant buy",
    previewBg: "bg-white",
    previewCard: "bg-white border-2 border-zinc-900/15 rounded-2xl shadow-md",
    previewAccent: "#1877F2",
  },
];

export interface PricingPlanMeta {
  id: PlanId;
  nameBn: string;
  nameEn: string;
  priceBdt: number;
  periodBn: string;
  periodEn: string;
  badgeBn?: string;
  badgeEn?: string;
  aiLimit: number;
  featuresBn: string[];
  featuresEn: string[];
}

export const PRICING_PLANS: PricingPlanMeta[] = [
  {
    id: "trial",
    nameBn: "১ মাসের ফ্রি ট্রায়াল",
    nameEn: "1-Month Free Trial",
    priceBdt: 0,
    periodBn: "প্রথম ১ মাস সম্পূর্ণ ফ্রি",
    periodEn: "First 30 days free",
    badgeBn: "শুরু করার জন্য সেরা",
    badgeEn: "Start Free",
    aiLimit: 15,
    featuresBn: [
      "১ মাসের ফ্রি ওয়েবসাইট ও কোর ড্যাশবোর্ড",
      "বেসিক Zimi AI বিল্ডার (১৫টি এআই কমান্ড)",
      "সকল ক্যাটাগরির ওয়েবসাইট তৈরির সুবিধা",
      "০% অর্ডার কমিশন ও ক্যাশ অন ডেলিভারি",
      "ফ্রি সাবডোমেইন লিংক ও SSL সিকিউরিটি",
    ],
    featuresEn: [
      "Full 30-day live website & core dashboard",
      "Basic Zimi AI Builder (15 AI actions)",
      "All 6 business categories supported",
      "0% transaction fee & COD checkout",
      "Free instant store link & SSL security",
    ],
  },
  {
    id: "starter",
    nameBn: "স্টার্টার প্ল্যান",
    nameEn: "Starter Plan",
    priceBdt: 499,
    periodBn: "/ প্রতি মাস",
    periodEn: "/ month",
    aiLimit: 60,
    featuresBn: [
      "বেসিক Zimi AI বিল্ডার ও ভয়েস কমান্ড",
      "আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি যোগ করা",
      "আনলিমিটেড ল্যান্ডিং পেজ তৈরি (অটো-ক্লিনআপ সতর্কবার্তাসহ)",
      "কাস্টম ডোমেইন কানেকশন ও কুরিয়ার বুকিং",
      "স্মার্ট ফেক-অর্ডার গার্ড ও ইনকমপ্লিট অর্ডার সেভ",
    ],
    featuresEn: [
      "Basic Zimi AI Builder & Voice Commands",
      "Unlimited products & categories",
      "Unlimited landing pages (with inactivity alert)",
      "Custom domain support & 1-click courier booking",
      "Smart anti-fake-order guard & incomplete order capture",
    ],
  },
  {
    id: "pro",
    nameBn: "প্রো প্ল্যান",
    nameEn: "Pro Plan",
    priceBdt: 999,
    periodBn: "/ প্রতি মাস",
    periodEn: "/ month",
    badgeBn: "সবচেয়ে জনপ্রিয় ⭐",
    badgeEn: "Most Popular ⭐",
    aiLimit: 500,
    featuresBn: [
      "সম্পূর্ণ পাওয়ারফুল Zimi AI বিল্ডার (ভয়েস + ছবিসহ ল্যান্ডিং পেজ)",
      "হসপিটাল/স্কুলের জন্য আলাদা ব্র্যান্ডেড Patient/Student মোবাইল অ্যাপ",
      "ডিপ রিয়েল-টাইম ড্যাশবোর্ড (লোড টাইম, থাকার সময়, ফানেল)",
      "সার্ভার-সাইড ট্র্যাকিং (Meta CAPI, GA4, TikTok Events API)",
      "মেসেঞ্জার ও হোয়াটসঅ্যাপ ইউনিফায়েড ইনবক্স + AI অটো-রিপ্লাই",
    ],
    featuresEn: [
      "Full Zimi AI Builder (Voice + Photo-to-Landing-Page)",
      "White-Label Branded Patient / Student Mobile App (/app)",
      "Deep Real-Time Analytics (load speed, stay duration, funnel)",
      "Server-Side Tracking (Meta CAPI, GA4, TikTok Events API)",
      "Unified Messenger & WhatsApp Inbox + AI Auto-Reply",
    ],
  },
  {
    id: "elite",
    nameBn: "ভেরি গুড / এম্পায়ার (Empire)",
    nameEn: "Very Good (Empire Elite)",
    priceBdt: 2000,
    periodBn: "/ প্রতি মাস (অনলি)",
    periodEn: "/ month only",
    badgeBn: "A to Z সব আনলিমিটেড",
    badgeEn: "A-to-Z Everything",
    aiLimit: 99999,
    featuresBn: [
      "আমাদের ইকোসিস্টেমের A to Z ১০০% সব ফিচার আনলিমিটেড",
      "আনলিমিটেড ব্র্যান্ডেড Patient/Student/VIP মোবাইল অ্যাপ + APK গাইড",
      "আনলিমিটেড Zimi AI ভয়েস এজেন্ট + Google Docs/Sheets RAG ট্রেনিং",
      "থ্যাংক ইউ পেজ ১-ক্লিক আপসেল ও অ্যাডভান্সড কুরিয়ার ফ্রড শিল্ড",
      "ভিআইপি প্রায়োরিটি স্পিড ও অব্যবহৃত ল্যান্ডিং পেজ কখনো কাটবে না",
    ],
    featuresEn: [
      "100% A-to-Z unrestricted access to every platform feature",
      "Unlimited White-Label Patient/Student/VIP Mobile App + PWA",
      "Unlimited Zimi AI Voice & Google Docs/Sheets RAG Training",
      "Thank You 1-Click Upsells & Advanced Courier Fraud Shield",
      "VIP priority engine & permanent landing page retention",
    ],
  },
];

export const CATEGORY_OPTIONS: {
  id: BusinessCategory;
  nameBn: string;
  nameEn: string;
  descBn: string;
  descEn: string;
  defaultThemes: { home: ThemeId; product: ThemeId; thankYou: ThemeId };
}[] = [
  {
    id: "ecommerce",
    nameBn: "ই-কমার্স ও অনলাইন শপ",
    nameEn: "E-Commerce Store",
    descBn: "পোশাক, পাঞ্জাবি, ঘড়ি, কসমেটিকস, গ্যাজেট বা যেকোনো পণ্যের পূর্ণাঙ্গ অনলাইন স্টোর",
    descEn: "Complete online store for fashion, watches, gadgets, beauty & physical/digital goods",
    defaultThemes: { home: "glass", product: "flash", thankYou: "glass" },
  },
  {
    id: "healthcare",
    nameBn: "হসপিটাল, ডায়াগনস্টিক ও ক্লিনিক",
    nameEn: "Hospital, Diagnostic & Clinic",
    descBn: "ডাক্তার তালিকা, ১-ট্যাপ সিরিয়াল বুকিং, টেস্ট প্রাইস লিস্ট, ইমার্জেন্সি কল ও ব্র্যান্ডেড পেশেন্ট অ্যাপ",
    descEn: "Hospital & diagnostic portal with doctors, 1-tap serial booking, pathology list & Branded Patient App",
    defaultThemes: { home: "organic", product: "glass", thankYou: "minimal" },
  },
  {
    id: "education",
    nameBn: "স্কুল, কলেজ ও মাদ্রাসা",
    nameEn: "School, College & Madrasa",
    descBn: "শিক্ষা প্রতিষ্ঠানের নোটিশ বোর্ড, অনলাইন ভর্তি, ক্লাস রুটিন, শিক্ষক তালিকা ও স্টুডেন্ট অ্যাপ",
    descEn: "Complete academic website for schools, colleges & madrasas with notice board, admissions & Student App",
    defaultThemes: { home: "editorial", product: "glass", thankYou: "minimal" },
  },
  {
    id: "hospitality",
    nameBn: "হোটেল, রিসোর্ট ও ট্রাভেল",
    nameEn: "Hotel, Resort & Travel",
    descBn: "রুম ও সুইট বুকিং, ট্যুর প্যাকেজ, ফটো গ্যালারি এবং ইনস্ট্যান্ট হোয়াটসঅ্যাপ কনসিয়ার্জ",
    descEn: "Luxury resort & travel booking site with suites, tour packages & instant concierge",
    defaultThemes: { home: "bento", product: "glass", thankYou: "organic" },
  },
  {
    id: "restaurant",
    nameBn: "রেস্টুরেন্ট, ক্যাফে ও ক্লাউড কিচেন",
    nameEn: "Restaurant & Cloud Kitchen",
    descBn: "ভিজ্যুয়াল ফুড মেনু, কম্বো অফার, টেবিল রিজার্ভেশন ও দ্রুত হোম ডেলিভারি অর্ডার",
    descEn: "Digital menu, combo upsells, table reservation & fast local food delivery ordering",
    defaultThemes: { home: "bento", product: "flash", thankYou: "organic" },
  },
  {
    id: "realestate",
    nameBn: "রিয়েল এস্টেট ও প্রপার্টি",
    nameEn: "Real Estate & Property",
    descBn: "আবাসন প্রজেক্ট, ফ্ল্যাট/প্লট ডিটেইলস, ফ্লোর প্ল্যান এবং সাইট ভিজিট বুকিং ওয়েবসাইট",
    descEn: "Property showcase with apartment/plot specs, floor plans & instant site-visit booking",
    defaultThemes: { home: "minimal", product: "editorial", thankYou: "minimal" },
  },
  {
    id: "wellness",
    nameBn: "স্যালন, স্পা, বিউটি পার্লার ও জিম",
    nameEn: "Salon, Spa, Beauty & Gym",
    descBn: "বিউটি সার্ভিস মেনু, ফিটনেস মেম্বারশিপ প্যাকেজ ও অনলাইন অ্যাপয়েন্টমেন্ট বুকিং",
    descEn: "Premium salon, spa & fitness club website with service packages & appointment booking",
    defaultThemes: { home: "organic", product: "glass", thankYou: "glass" },
  },
  {
    id: "agency",
    nameBn: "ডিজিটাল মার্কেটিং ও এজেন্সি",
    nameEn: "Digital Agency & Studio",
    descBn: "এসইও, ফেসবুক অ্যাডস, ওয়েব ডিজাইন ও এজেন্সি সার্ভিস প্যাকেজ বিক্রির ওয়েবসাইট",
    descEn: "High-converting agency site with service packages, case studies & client onboarding",
    defaultThemes: { home: "noir", product: "bento", thankYou: "minimal" },
  },
  {
    id: "dentist",
    nameBn: "ডেন্টিস্ট ও ডেন্টাল কেয়ার",
    nameEn: "Dentist & Dental Care",
    descBn: "ডেন্টাল চেম্বার, ট্রিটমেন্ট প্যাকেজ ও অনলাইন অ্যাপয়েন্টমেন্ট বুকিং ওয়েবসাইট",
    descEn: "Modern dental clinic website with treatment catalog, doctor profile & appointment booking",
    defaultThemes: { home: "organic", product: "glass", thankYou: "minimal" },
  },
  {
    id: "portfolio",
    nameBn: "পোর্টফোলিও ও পার্সোনাল ব্র্যান্ড",
    nameEn: "Creator & Pro Portfolio",
    descBn: "ফ্রিল্যান্সার, ডিজাইনার, ডেভেলপার ও কনটেন্ট ক্রিয়েটরদের প্রিমিয়াম পোর্টফোলিও",
    descEn: "Sleek personal showcase with projects, skills & instant hire packages",
    defaultThemes: { home: "minimal", product: "brutalist", thankYou: "glass" },
  },
  {
    id: "services",
    nameBn: "সার্ভিস, কোর্স ও কনসালটেন্সি",
    nameEn: "Services & Coaching",
    descBn: "অনলাইন কোর্স, ল-ফার্ম, আইটি সার্ভিস বা যেকোনো প্রফেশনাল সার্ভিস ওয়েবসাইট",
    descEn: "Sell professional services, consultations & digital courses effortlessly",
    defaultThemes: { home: "editorial", product: "glass", thankYou: "bento" },
  },
];

export function buildDefaultEducationProfile(
  name: string,
  brief?: string
): EducationProfile {
  const combined = `${name} ${brief || ""}`.toLowerCase();
  const isMadrasa = /মাদ্রাসা|madrasa|madrasah|দাখিল|আলিম|হিফজ|কওমি|আলিয়া|ইসলামিক/i.test(
    combined
  );
  const isCollege = /কলেজ|college|hsc|এইচএসসি/i.test(combined);
  const isCoaching = /কোচিং|coaching|academy|একাডেমি/i.test(combined);

  const institutionType: EducationProfile["institutionType"] = isMadrasa
    ? "madrasa"
    : isCollege
    ? "college"
    : isCoaching
    ? "coaching"
    : "school";

  return {
    institutionType,
    eiinNumber: isMadrasa ? "134820" : isCollege ? "108452" : "109245",
    establishedYear: "2008",
    admissionOpen: true,
    admissionHeadline: isMadrasa
      ? "নতুন শিক্ষাবর্ষে নূরানী, হিফজ, দাখিল ও আলিম বিভাগে ভর্তি চলছে"
      : isCollege
      ? "একাদশ-দ্বাদশ শ্রেণি (বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা) ভর্তি চলছে"
      : "নতুন শিক্ষাবর্ষে প্লে থেকে দশম শ্রেণি পর্যন্ত অনলাইন ভর্তি চলছে",
    stats: {
      students: "১,৪৫০+",
      teachers: "৪৮+",
      passRate: "৯৯.২%",
      years: "১৮+ বছর",
    },
    notices: [
      {
        id: "not-1",
        title: isMadrasa
          ? "নতুন শিক্ষাবর্ষে হিফজ ও দাখিল বিভাগে অনলাইন ভর্তি ফরম পূরণ শুরু"
          : "নতুন শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন ও লটারির সময়সূচি প্রকাশ",
        date: "আজ প্রকাশিত",
        badge: "ভর্তি চলছে",
        details:
          "আগ্রহী শিক্ষার্থী ও অভিভাবকগণ সরাসরি ওয়েবসাইট থেকে ভর্তি ফরম সংগ্রহ ও আবেদন জমা দিতে পারবেন।",
      },
      {
        id: "not-2",
        title: "অর্ধবার্ষিক পরীক্ষার সময়সূচি ও নতুন ক্লাস রুটিন ২০২৬",
        date: "২ দিন আগে",
        badge: "পরীক্ষার রুটিন",
        details:
          "আগামী মাসের ১০ তারিখ থেকে সকাল ৯:৩০ মিনিটে সকল শ্রেণির পরীক্ষা শুরু হবে।",
      },
      {
        id: "not-3",
        title: "অভিভাবক সমাবেশ ও বৃত্তিপ্রাপ্ত শিক্ষার্থীদের সংবর্ধনা অনুষ্ঠান",
        date: "৫ দিন আগে",
        badge: "জরুরি নোটিশ",
        details:
          "আগামী শনিবার সকাল ১০টায় প্রতিষ্ঠানের অডিটোরিয়ামে অভিভাবক সমাবেশ অনুষ্ঠিত হবে।",
      },
    ],
    teachers: [
      {
        id: "tch-1",
        name: isMadrasa ? "মাওলানা আব্দুর রহমান" : "প্রফেসর ড. মাহবুবুল আলম",
        designation: isMadrasa ? "অধ্যক্ষ (মুহতামিম)" : "অধ্যক্ষ / প্রধান শিক্ষক",
        subject: isMadrasa ? "তাফসির ও হাদিস" : "শিক্ষা প্রশাসন ও নেতৃত্ব",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: "tch-2",
        name: isMadrasa ? "হাফেজ মাওলানা সাইফুল ইসলাম" : "ফারজানা ইয়াসমিন",
        designation: isMadrasa ? "প্রধান শিক্ষক (হিফজ বিভাগ)" : "সিনিয়র প্রভাষক",
        subject: isMadrasa ? "হিফজুল কুরআন ও তাজবিদ" : "গণিত ও আইসিটি",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      },
      {
        id: "tch-3",
        name: "মোঃ তানভীর আহমেদ",
        designation: "সহকারী শিক্ষক",
        subject: "ইংরেজি ও বিজ্ঞান",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      },
    ],
  };
}

export function buildDefaultHealthcareProfile(
  name: string,
  phone = "01711-000999",
  brief?: string
): HealthcareProfile {
  const combined = `${name} ${brief || ""}`.toLowerCase();
  const isDiagnostic = /diagnostic|ডায়াগনস্টিক|ল্যাব|lab|pathology/i.test(combined);
  const isDental = /dental|dentist|ডেন্টাল|দাঁত/i.test(combined);
  const isClinic = /clinic|ক্লিনিক|চেম্বার|chamber/i.test(combined);

  const facilityType: HealthcareProfile["facilityType"] = isDental
    ? "dental"
    : isDiagnostic
    ? "diagnostic"
    : isClinic
    ? "clinic"
    : "hospital";

  return {
    facilityType,
    emergencyPhone: phone,
    ambulancePhone: phone,
    departments: [
      "মেডিসিন ও হৃদরোগ (Cardiology)",
      "গাইনি ও প্রসূতিবিদ্যা (Gynecology)",
      "শিশু ও নবজাতক (Pediatrics)",
      "ডেন্টাল ও ম্যাক্সিলোফেসিয়াল",
      "ডায়াগনস্টিক ও প্যাথলজি ল্যাব",
    ],
    stats: {
      doctors: "৪৫+ বিশেষজ্ঞ",
      patientsServed: "১,২০,০০০+",
      departments: "১২টি বিভাগ",
      emergency: "২৪/৭ খোলা",
    },
    doctors: [
      {
        id: "doc-1",
        name: "অধ্যাপক ডা. মাহমুদুল হাসান",
        degree: "MBBS, FCPS (Medicine), MD (Cardiology)",
        bmdcNumber: "BMDC Reg: A-48219",
        specialty: "মেডিসিন ও হৃদরোগ বিশেষজ্ঞ",
        chamberSchedule: "শনি – বৃহস্পতি • বিকাল ৪টা – রাত ৯টা",
        visitFee: 1000,
        image:
          "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=450&q=85",
        availableToday: true,
      },
      {
        id: "doc-2",
        name: "ডা. ফারজানা তাবাসসুম",
        degree: "MBBS, FCPS (Gynae & Obs)",
        bmdcNumber: "BMDC Reg: A-59310",
        specialty: "গাইনি, প্রসূতি ও বন্ধ্যাত্ব বিশেষজ্ঞ",
        chamberSchedule: "শনি – বুধ • সকাল ১০টা – দুপুর ২টা",
        visitFee: 800,
        image:
          "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=450&q=85",
        availableToday: true,
      },
      {
        id: "doc-3",
        name: "ডা. তানভীর আহমেদ চৌধুরী",
        degree: "BDS, MS (Oral & Dental Surgery)",
        bmdcNumber: "BMDC Reg: D-11482",
        specialty: "ডেন্টাল ইমপ্ল্যান্ট ও রুট ক্যানাল বিশেষজ্ঞ",
        chamberSchedule: "রবি – বৃহস্পতি • বিকাল ৫টা – রাত ১০টা",
        visitFee: 700,
        image:
          "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=450&q=85",
        availableToday: true,
      },
      {
        id: "doc-4",
        name: "ডা. নুসরাত জাহান মীম",
        degree: "MBBS, DCH, FCPS (Pediatrics)",
        bmdcNumber: "BMDC Reg: A-64021",
        specialty: "নবজাতক ও শিশু রোগ বিশেষজ্ঞ",
        chamberSchedule: "প্রতিদিন • সন্ধ্যা ৬টা – রাত ৯:৩০টা",
        visitFee: 800,
        image:
          "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=450&q=85",
        availableToday: true,
      },
    ],
    diagnosticTests: [
      {
        id: "tst-1",
        name: "কমপ্লিট ব্লাড কাউন্ট (CBC + ESR)",
        department: "হেমাটোলজি ল্যাব",
        price: 450,
        reportTime: "৪ ঘণ্টার মধ্যে রিপোর্ট",
        homeSampleAvailable: true,
      },
      {
        id: "tst-2",
        name: "ফুল বডি হেলথ চেকআপ প্যাকেজ (১৬টি টেস্ট)",
        department: "প্রিভেন্টিভ প্যাকেজ",
        price: 3490,
        reportTime: "একই দিনে ডিজিটাল রিপোর্ট",
        homeSampleAvailable: true,
      },
      {
        id: "tst-3",
        name: "ডিজিটাল ECG ও ইকোকার্ডিওগ্রাম",
        department: "কার্ডিওলজি ডায়াগনস্টিক",
        price: 1800,
        reportTime: "২ ঘণ্টার মধ্যে রিপোর্ট",
        homeSampleAvailable: false,
      },
      {
        id: "tst-4",
        name: "লিপিড প্রোফাইল + ডায়াবেটিস (HbA1c)",
        department: "বায়োকেমিস্ট্রি ল্যাব",
        price: 1250,
        reportTime: "৬ ঘণ্টার মধ্যে রিপোর্ট",
        homeSampleAvailable: true,
      },
      {
        id: "tst-5",
        name: "৪ডি আল্ট্রাসনোগ্রাম (Whole Abdomen)",
        department: "রেডিওলজি ও ইমেজিং",
        price: 1600,
        reportTime: "তাৎক্ষণিক রিপোর্ট",
        homeSampleAvailable: false,
      },
    ],
  };
}

export function buildDefaultBrandedApp(
  name: string,
  category: BusinessCategory,
  primaryColor?: string
): BrandedAppConfig {
  const isHealth = category === "healthcare" || category === "dentist";
  const isEdu = category === "education";
  return {
    enabled: true,
    appName: isHealth
      ? `${name} Patient App`
      : isEdu
      ? `${name} Student App`
      : `${name} Official App`,
    shortName: name.split(/\s+/)[0].slice(0, 12) || "App",
    tagline: isHealth
      ? "১-ট্যাপে ডাক্তার সিরিয়াল, ল্যাব টেস্ট ও ইমার্জেন্সি সাপোর্ট"
      : isEdu
      ? "লাইভ নোটিশ, ভর্তি আবেদন, ক্লাস রুটিন ও অভিভাবক পোর্টাল"
      : "দ্রুত বুকিং, এক্সক্লুসিভ অফার ও সরাসরি সাপোর্ট অ্যাপ",
    audience: isHealth ? "patient" : isEdu ? "student" : "client",
    accentColor: primaryColor,
  };
}

export function buildCategoryStarterProducts(category: BusinessCategory): {
  categories: string[];
  products: Product[];
  bannerTitle: string;
  bannerTitleEn: string;
  bannerSubtitle: string;
  bannerSubtitleEn: string;
  bannerImage: string;
  bannerCta: string;
  bannerCtaEn: string;
} {
  if (category === "healthcare") {
    return {
      categories: ["হেলথ চেকআপ প্যাকেজ", "ডায়াগনস্টিক টেস্ট", "হোম কেয়ার ও কনসাল্টেশন"],
      bannerTitle: "আধুনিক চিকিৎসা সেবা, বিশেষজ্ঞ ডাক্তার ও ২৪/৭ ইমার্জেন্সি কেয়ার",
      bannerTitleEn: "World-Class Specialists, Diagnostics & 24/7 Emergency Care",
      bannerSubtitle: "অনলাইনে ১-ট্যাপে ডাক্তারের সিরিয়াল নিন, বাসা থেকে ব্লাড স্যাম্পল কালেকশন বুক করুন এবং ডিজিটাল রিপোর্ট পান।",
      bannerSubtitleEn: "Book specialist appointments in 1 tap, schedule home pathology sample collection, and get same-day digital lab reports.",
      bannerImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "ডাক্তার ও প্যাকেজ দেখুন",
      bannerCtaEn: "Book Appointment",
      products: [
        {
          id: "prd-hc-1",
          slug: "executive-full-body-checkup",
          name: "এক্সিকিউটিভ ফুল বডি হেলথ চেকআপ (১৬টি টেস্ট)",
          nameEn: "Executive Full Body Health Checkup (16 Tests)",
          description: "CBC, লিপিড প্রোফাইল, লিভার, কিডনি, ডায়াবেটিস (HbA1c), ECG ও বিশেষজ্ঞ ডাক্তার কনসাল্টেশনসহ কমপ্লিট প্যাকেজ।",
          descriptionEn: "Comprehensive 16-test preventive health screening including CBC, Lipid, Liver, Kidney, HbA1c, ECG & specialist consultation.",
          price: 3490,
          compareAtPrice: 5200,
          category: "হেলথ চেকআপ প্যাকেজ",
          images: ["https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Collection", options: ["Hospital Visit", "Home Sample Collection"] }],
          stock: 200,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: ["prd-hc-2"],
          featured: true,
          badge: "সবচেয়ে জনপ্রিয়",
        },
        {
          id: "prd-hc-2",
          slug: "home-blood-sample-package",
          name: "হোম ব্লাড স্যাম্পল কালেকশন ও ডায়াবেটিস প্যানেল",
          nameEn: "Home Blood Sample & Diabetes Care Panel",
          description: "আমাদের সার্টিফায়েড টেকনোলজিস্ট আপনার বাসায় গিয়ে নিরাপদে স্যাম্পল সংগ্রহ করবে এবং ৬ ঘণ্টায় ডিজিটাল রিপোর্ট দেবে।",
          descriptionEn: "Certified phlebotomist collects samples from your home with 6-hour verified digital lab reporting.",
          price: 1250,
          compareAtPrice: 1800,
          category: "ডায়াগনস্টিক টেস্ট",
          images: ["https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Slot", options: ["Morning (7AM–11AM)", "Afternoon (3PM–7PM)"] }],
          stock: 150,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "হোম সার্ভিস",
        },
        {
          id: "prd-hc-3",
          slug: "cardiac-screening-package",
          name: "হৃদরোগ ও কার্ডিয়াক স্ক্রিনিং প্যাকেজ",
          nameEn: "Complete Cardiac Screening & Echo Package",
          description: "ডিজিটাল ECG, কালার ডপলার ইকোকার্ডিওগ্রাম, ট্রপোনিন-আই ও কার্ডিওলজিস্ট ভিজিট।",
          descriptionEn: "Digital ECG, Color Doppler Echocardiogram, Lipid Profile & senior Cardiologist consultation.",
          price: 2950,
          compareAtPrice: 4000,
          category: "হেলথ চেকআপ প্যাকেজ",
          images: ["https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 100,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "কার্ডিয়াক কেয়ার",
        },
        {
          id: "prd-hc-4",
          slug: "mother-child-care-package",
          name: "মা ও শিশু সুরক্ষা চেকআপ প্যাকেজ",
          nameEn: "Maternity & Pediatric Wellness Package",
          description: "গাইনি বিশেষজ্ঞ পরামর্শ, ৪ডি আল্ট্রাসনোগ্রাম ও প্রয়োজনীয় রক্ত পরীক্ষা একসাথে।",
          descriptionEn: "Gynecology consultation, 4D Ultrasonogram and essential antenatal screening.",
          price: 2400,
          compareAtPrice: 3200,
          category: "হোম কেয়ার ও কনসাল্টেশন",
          images: ["https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 100,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "মাতৃসেবা",
        },
      ],
    };
  }

  if (category === "hospitality") {
    return {
      categories: ["প্রিমিয়াম রুম ও সুইট", "হানিমুন ও কাপল প্যাকেজ", "গ্রুপ ও ফ্যামিলি ট্যুর"],
      bannerTitle: "প্রকৃতির কোলে বিলাসবহুল অবকাশ যাপন ও রিসোর্ট বুকিং",
      bannerTitleEn: "Escape to Serene Luxury Suites & Curated Getaways",
      bannerSubtitle: "সি-ভিউ ইনফিনিটি পুল, প্রাইভেট ভিলা, কমপ্লিমেন্টারি বাফেট ব্রেকফাস্ট এবং ১-ট্যাপ ইনস্ট্যান্ট রুম রিজার্ভেশন।",
      bannerSubtitleEn: "Private villas, infinity pools, curated local dining, and instant check-in concierge.",
      bannerImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "রুম ও প্যাকেজ দেখুন",
      bannerCtaEn: "Explore Suites",
      products: [
        {
          id: "prd-hs-1",
          slug: "ocean-view-pool-villa",
          name: "ওশান ভিউ প্রাইভেট পুল ভিলা (১ রাত + ব্রেকফাস্ট)",
          nameEn: "Ocean View Private Pool Villa (1 Night + Breakfast)",
          description: "প্রাইভেট সুইমিং পুল, সি-ভিউ ব্যালকনি, ২ জনের বাফেট ব্রেকফাস্ট ও এয়ারপোর্ট পিকআপ সুবিধা।",
          descriptionEn: "Private plunge pool, panoramic sea balcony, complimentary buffet breakfast for two & airport transfer.",
          price: 12500,
          compareAtPrice: 16000,
          category: "প্রিমিয়াম রুম ও সুইট",
          images: ["https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Guests", options: ["2 Adults", "Family (2+2)"] }],
          stock: 12,
          lowStockThreshold: 2,
          productType: "digital",
          upsellProductIds: ["prd-hs-2"],
          featured: true,
          badge: "সিগনেচার ভিলা",
        },
        {
          id: "prd-hs-2",
          slug: "honeymoon-retreat-package",
          name: "রোমান্টিক হানিমুন প্যাকেজ (২ রাত ৩ দিন)",
          nameEn: "Romantic Honeymoon Escape (2 Nights 3 Days)",
          description: "ক্যান্ডেললাইট ডিনার, রুম ডেকোরেশন, কাপল স্পা ও আনলিমিটেড পুল অ্যাক্সেস।",
          descriptionEn: "Candlelight beachfront dinner, floral suite setup, couple spa session & late checkout.",
          price: 22900,
          compareAtPrice: 28000,
          category: "হানিমুন ও কাপল প্যাকেজ",
          images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 8,
          lowStockThreshold: 2,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "হানিমুন অফার",
        },
        {
          id: "prd-hs-3",
          slug: "deluxe-hill-suite",
          name: "ডিলাক্স হিল-ভিউ সুইট রুম",
          nameEn: "Deluxe Hill-View Suite",
          description: "সবুজ পাহাড়ের মনোরম ভিউ, কিং-সাইজ বেড, হাই-স্পিড ওয়াইফাই ও সকালের নাস্তা।",
          descriptionEn: "Panoramic green valley views, king bedding, high-speed Wi-Fi and breakfast included.",
          price: 6800,
          compareAtPrice: 8500,
          category: "প্রিমিয়াম রুম ও সুইট",
          images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 20,
          lowStockThreshold: 3,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "বেস্ট ভ্যালু",
        },
      ],
    };
  }

  if (category === "realestate") {
    return {
      categories: ["রেডি ফ্ল্যাট", "আবাসিক প্লট", "কমার্শিয়াল স্পেস"],
      bannerTitle: "আগামী প্রজন্মের জন্য নিরাপদ ও আধুনিক স্বপ্নের আবাসন",
      bannerTitleEn: "Architectural Residences & Prime Investment Properties",
      bannerSubtitle: "রাজউক অনুমোদিত রেডি অ্যাপার্টমেন্ট, লেক-ভিউ প্লট এবং সহজ ব্যাংক লোন সুবিধায় সরাসরি সাইট ভিজিট বুক করুন।",
      bannerSubtitleEn: "RAJUK-approved luxury apartments, prime residential plots & commercial towers with flexible payment plans.",
      bannerImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "প্রজেক্টগুলো দেখুন",
      bannerCtaEn: "View Properties",
      products: [
        {
          id: "prd-re-1",
          slug: "gulshan-south-luxury-condo",
          name: "গুলশান সাউথ লেক-ভিউ ২,৪৫০ স্কয়ার ফিট রেডি ফ্ল্যাট",
          nameEn: "Gulshan South 2,450 Sq.Ft Lake-View Ready Condo",
          description: "৪ বেডরুম, ৪ বাথরুম, রুফটপ সুইমিং পুল, জিম ও ২৪/৭ সিকিউরিটি। বুকিং মানি দিয়ে সরাসরি ফ্ল্যাট ভিজিট করুন।",
          descriptionEn: "4 Bed, 4 Bath luxury residence with rooftop infinity pool, gym, and 24/7 biometric security.",
          price: 50000,
          compareAtPrice: 75000,
          category: "রেডি ফ্ল্যাট",
          images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Floor", options: ["5th Floor", "9th Floor (Lake View)"] }],
          stock: 6,
          lowStockThreshold: 1,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "বুকিং মানি",
        },
        {
          id: "prd-re-2",
          slug: "bashundhara-residential-plot",
          name: "বসুন্ধরা আবাসিক এলাকা — ৫ কাঠা কর্নার প্লট",
          nameEn: "Bashundhara R/A — 5 Katha Corner Residential Plot",
          description: "১০০% নিষ্কণ্টক জমি, রেডি রেজিস্ট্রেশন ও প্রশস্ত রাস্তা। সাইট ভিজিট একদম ফ্রি।",
          descriptionEn: "Ready-to-register 5 Katha south-facing corner plot with wide paved approach road.",
          price: 25000,
          compareAtPrice: 40000,
          category: "আবাসিক প্লট",
          images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 10,
          lowStockThreshold: 2,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "রেডি প্লট",
        },
      ],
    };
  }

  if (category === "wellness") {
    return {
      categories: ["ব্রাইডাল ও মেকওভার", "স্পা ও স্কিনকেয়ার", "জিম ও ফিটনেস"],
      bannerTitle: "নিজেকে নতুনভাবে সাজিয়ে তুলুন — প্রিমিয়াম বিউটি, স্পা ও ফিটনেস স্টুডিও",
      bannerTitleEn: "Elevate Your Glow — Bespoke Salon, Spa & Wellness Studio",
      bannerSubtitle: "অর্গানিক ফেসিয়াল, সিগনেচার ব্রাইডাল মেকওভার, রিল্যাক্সিং স্পা ও পার্সোনাল ফিটনেস ট্রেনিং বুক করুন ১ ট্যাপে।",
      bannerSubtitleEn: "Organic facials, signature bridal artistry, holistic spa therapy, and personal wellness coaching.",
      bannerImage: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "সার্ভিস ও প্যাকেজ দেখুন",
      bannerCtaEn: "Book Session",
      products: [
        {
          id: "prd-wl-1",
          slug: "hydra-glow-signature-facial",
          name: "হাইড্রা-গ্লো সিগনেচার ফেসিয়াল ও স্কিন থেরাপি",
          nameEn: "Hydra-Glow Signature Facial & Skin Therapy",
          description: "ডিপ পোর ক্লিনজিং, কোলাজেন সিরাম ও এলইডি গ্লো ট্রিটমেন্ট — প্রথম সেশনেই দৃশ্যমান উজ্জ্বলতা।",
          descriptionEn: "Deep pore detoxification, collagen infusion & LED radiance therapy for instant glass-skin glow.",
          price: 2200,
          compareAtPrice: 3200,
          category: "স্পা ও স্কিনকেয়ার",
          images: ["https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Duration", options: ["60 Mins", "90 Mins Deluxe"] }],
          stock: 40,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: ["prd-wl-2"],
          featured: true,
          badge: "টপ রেটেড",
        },
        {
          id: "prd-wl-2",
          slug: "signature-bridal-makeover",
          name: "সিগনেচার রয়্যাল ব্রাইডাল মেকওভার প্যাকেজ",
          nameEn: "Signature Royal Bridal Makeover Package",
          description: "এইচডি এয়ারব্রাশ মেকআপ, হেয়ারস্টাইলিং, শাড়ি ড্রেপিং ও প্রি-ব্রাইডাল স্কিন প্রিপ।",
          descriptionEn: "HD Airbrush Bridal Makeup, custom hairstyling, draping & pre-bridal skin prep.",
          price: 14500,
          compareAtPrice: 18500,
          category: "ব্রাইডাল ও মেকওভার",
          images: ["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 15,
          lowStockThreshold: 2,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "ব্রাইডাল স্পেশাল",
        },
        {
          id: "prd-wl-3",
          slug: "monthly-vip-fitness-membership",
          name: "ভিআইপি ফিটনেস ও জিম মেম্বারশিপ (মাসিক)",
          nameEn: "VIP Fitness Club Monthly Membership",
          description: "আধুনিক কার্ডিও ও স্ট্রেন্থ ইকুইপমেন্ট, পার্সোনাল ট্রেইনার গাইডেন্স এবং ডায়েট চার্ট।",
          descriptionEn: "Full gym access, personal trainer onboarding, sauna & customized nutrition plan.",
          price: 2800,
          compareAtPrice: 3500,
          category: "জিম ও ফিটনেস",
          images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 60,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "ফিটনেস ক্লাব",
        },
      ],
    };
  }

  if (category === "agency") {
    return {
      categories: ["SEO & Growth", "Meta & Google Ads", "Brand & Web"],
      bannerTitle: "আপনার ব্র্যান্ডকে নিয়ে যান গুগল ও সোশ্যাল মিডিয়ার শীর্ষে",
      bannerTitleEn: "Scale Your Brand with Data-Driven Performance Marketing",
      bannerSubtitle: "সার্ভার-সাইড ট্র্যাকিং, প্রিমিয়াম কন্টেন্ট এবং হাই-রিটার্ন অ্যাড ক্যাম্পেইন এক ছাদের নিচে।",
      bannerSubtitleEn: "Full-funnel SEO, Meta CAPI performance ads, and conversion-engineered web experiences.",
      bannerImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "সার্ভিস প্যাকেজ দেখুন",
      bannerCtaEn: "Explore Packages",
      products: [
        {
          id: "prd-ag-1",
          slug: "performance-ads-retainer",
          name: "ফুল-ফানেল মেটা ও গুগল অ্যাডস প্যাকেজ",
          nameEn: "Full-Funnel Meta & Google Ads Growth Retainer",
          description: "সার্ভার-সাইড CAPI সেটআপ, ক্রিয়েটিভ স্ট্র্যাটেজি এবং ডেইলি ROAS অপ্টিমাইজেশনসহ পূর্ণাঙ্গ ক্যাম্পেইন ম্যানেজমেন্ট।",
          descriptionEn: "Complete campaign management with Meta CAPI setup, ad creatives, and daily ROAS scaling.",
          price: 15000,
          compareAtPrice: 22000,
          category: "Meta & Google Ads",
          images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Duration", options: ["Monthly", "Quarterly (-15%)"] }],
          stock: 50,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: ["prd-ag-2"],
          featured: true,
          badge: "সেরা প্যাকেজ",
        },
        {
          id: "prd-ag-2",
          slug: "server-side-capi-ga4-setup",
          name: "সার্ভার-সাইড পিক্সেল, CAPI ও GA4 ডিপ সেটআপ",
          nameEn: "Server-Side CAPI, GA4 & GTM Deep Tracking Setup",
          description: "ব্রাউজার ও সার্ভার ডিডুপ্লিকেশনসহ ১০০% নিখুঁত অ্যাড ডেটা ট্র্যাকিং সেটআপ।",
          descriptionEn: "100% accurate browser + server event deduplication setup for Meta, Google, and TikTok.",
          price: 4990,
          compareAtPrice: 7500,
          category: "Meta & Google Ads",
          images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 99,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
          badge: "জনপ্রিয় আপসেল",
        },
        {
          id: "prd-ag-3",
          slug: "technical-seo-authority",
          name: "কমপ্লিট এসইও (SEO) র‍্যাংকিং বুস্টার",
          nameEn: "Complete Technical & Local SEO Authority Plan",
          description: "গুগলের প্রথম পাতায় আপনার ওয়েবসাইট র‍্যাংক করার পূর্ণাঙ্গ অন-পেজ ও ব্যাকলিংক সার্ভিস।",
          descriptionEn: "Rank #1 on Google with technical audits, keyword architecture, and authority building.",
          price: 12500,
          compareAtPrice: 18000,
          category: "SEO & Growth",
          images: ["https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 30,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: ["prd-ag-2"],
          featured: true,
        },
      ],
    };
  }

  if (category === "education") {
    return {
      categories: [
        "অনলাইন ভর্তি ফরম",
        "একাডেমিক বিভাগ",
        "কোর্স ও কোচিং",
        "ইউনিফর্ম ও বই",
      ],
      bannerTitle: "আদর্শ শিক্ষা, নৈতিকতা ও আধুনিক প্রযুক্তির সমন্বয়ে উজ্জ্বল ভবিষ্যৎ",
      bannerTitleEn: "Shaping Bright Futures with Modern Education & Values",
      bannerSubtitle:
        "ডিজিটাল ক্লাসরুম, অভিজ্ঞ শিক্ষকমণ্ডলী, নিয়মিত নোটিশ বোর্ড এবং ঘরে বসেই অনলাইন ভর্তি ও ফি পরিশোধের সুবিধা।",
      bannerSubtitleEn:
        "Smart classrooms, dedicated faculty, live notice board, and effortless online admission & fee payment.",
      bannerImage:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "অনলাইন ভর্তি আবেদন",
      bannerCtaEn: "Apply for Admission",
      products: [
        {
          id: "prd-ed-1",
          slug: "online-admission-form-2026",
          name: "অনলাইন ভর্তি আবেদন ফরম ও প্রসপেক্টাস ২০২৬",
          nameEn: "Online Admission Application Form & Prospectus 2026",
          description:
            "নতুন শিক্ষাবর্ষে সকল শ্রেণি ও বিভাগে অনলাইন ভর্তি আবেদন ফরম, ভর্তি পরীক্ষার প্রবেশপত্র ও সিলেবাস।",
          descriptionEn:
            "Complete digital admission application form, admit card generation, and syllabus guide.",
          price: 300,
          compareAtPrice: 500,
          category: "অনলাইন ভর্তি ফরম",
          images: [
            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=85",
          ],
          variants: [
            {
              name: "বিভাগ / শ্রেণি",
              options: [
                "প্রাথমিক / নূরানী",
                "মাধ্যমিক / দাখিল",
                "উচ্চ মাধ্যমিক / আলিম",
              ],
            },
          ],
          stock: 500,
          lowStockThreshold: 20,
          productType: "digital",
          upsellProductIds: ["prd-ed-2"],
          featured: true,
          badge: "ভর্তি চলছে",
        },
        {
          id: "prd-ed-2",
          slug: "monthly-tuition-fee-portal",
          name: "মাসিক বেতন ও একাডেমিক ফি পেমেন্ট",
          nameEn: "Monthly Tuition & Academic Fee",
          description:
            "বিকাশ, নগদ বা অনলাইনে শিক্ষার্থীর মাসিক বেতন পরিশোধ ও তাৎক্ষণিক ডিজিটাল রশিদ সংগ্রহ করুন।",
          descriptionEn:
            "Pay monthly student tuition online via bKash/Nagad with instant digital receipt.",
          price: 1200,
          category: "একাডেমিক বিভাগ",
          images: [
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
          ],
          variants: [
            {
              name: "শিফট",
              options: ["প্রভাতী (Morning)", "দিবা (Day)", "আবাসিক (Residential)"],
            },
          ],
          stock: 999,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: ["prd-ed-3"],
          featured: true,
        },
        {
          id: "prd-ed-3",
          slug: "ict-spoken-english-special-batch",
          name: "বিশেষ আইসিটি, আরবি ও স্পোকেন ইংলিশ ল্যাব কোর্স",
          nameEn: "Special ICT, Arabic & Spoken English Lab",
          description:
            "শিক্ষার্থীদের দক্ষতা বৃদ্ধির জন্য সাপ্তাহিক প্র্যাকটিক্যাল ল্যাব ও স্মার্ট স্কিল ডেভেলপমেন্ট প্রোগ্রাম।",
          descriptionEn:
            "Weekly hands-on computer lab and language mastery program for students.",
          price: 1500,
          compareAtPrice: 2200,
          category: "কোর্স ও কোচিং",
          images: [
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
          ],
          variants: [
            { name: "ব্যাচ", options: ["সকালের ব্যাচ", "বিকালের ব্যাচ"] },
          ],
          stock: 120,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: ["prd-ed-1"],
          featured: true,
          badge: "জনপ্রিয়",
        },
      ],
    };
  }

  if (category === "dentist") {
    return {
      categories: ["Cosmetic Dentistry", "Checkup & Cleaning", "Orthodontics"],
      bannerTitle: "আধুনিক প্রযুক্তিতে ব্যথামুক্ত ও ঝকঝকে সুন্দর হাসির নিশ্চয়তা",
      bannerTitleEn: "Precision Pain-Free Dental Care for Your Brightest Smile",
      bannerSubtitle: "অভিজ্ঞ ডেন্টাল স্পেশালিস্ট, ১০০% জীবাণুমুক্ত পরিবেশ এবং অনলাইনে তাৎক্ষণিক সিরিয়াল বুকিং।",
      bannerSubtitleEn: "Experienced specialists, international sterilization standards, and instant online slot booking.",
      bannerImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "অ্যাপয়েন্টমেন্ট নিন",
      bannerCtaEn: "Book Appointment",
      products: [
        {
          id: "prd-dn-1",
          slug: "laser-teeth-whitening",
          name: "লেজার টিথ হোয়াইটেনিং ও পলিশিং সেশন",
          nameEn: "Laser Teeth Whitening & Ultrasonic Polish",
          description: "মাত্র ৪৫ মিনিটে দাঁতের হলদে ভাব দূর করে উজ্জ্বল প্রাকৃতিক হাসি ফিরিয়ে আনুন।",
          descriptionEn: "45-minute pain-free laser whitening session with enamel protection.",
          price: 4500,
          compareAtPrice: 6500,
          category: "Cosmetic Dentistry",
          images: ["https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Preferred Time", options: ["Morning (10AM-1PM)", "Evening (5PM-9PM)"] }],
          stock: 40,
          lowStockThreshold: 5,
          productType: "physical",
          upsellProductIds: ["prd-dn-2"],
          featured: true,
          badge: "স্পেশাল অফার",
        },
        {
          id: "prd-dn-2",
          slug: "digital-dental-checkup-kit",
          name: "ফুল মাউথ ডিজিটাল এক্স-রে ও সেনসিটিভ কেয়ার কিট",
          nameEn: "Digital X-Ray Checkup + Premium Care Kit",
          description: "চেকআপের সাথে বাসায় ব্যবহারের জন্য সুইস সফট ব্রাশ ও এনামেল সিরাম কিট।",
          descriptionEn: "Complete digital scan paired with a take-home Swiss soft brush & serum kit.",
          price: 1200,
          compareAtPrice: 1800,
          category: "Checkup & Cleaning",
          images: ["https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 60,
          lowStockThreshold: 5,
          productType: "physical",
          upsellProductIds: [],
          featured: true,
        },
      ],
    };
  }

  if (category === "portfolio") {
    return {
      categories: ["UI/UX & Web", "Brand Identity", "Consultation"],
      bannerTitle: "ডিজাইন ও প্রযুক্তির ছোঁয়ায় গড়ে তুলি অনন্য ডিজিটাল অভিজ্ঞতা",
      bannerTitleEn: "Crafting Iconic Digital Products & Timeless Brand Systems",
      bannerSubtitle: "দেশি ও আন্তর্জাতিক স্টার্টআপের জন্য প্রিমিয়াম ওয়েব, অ্যাপ এবং ব্র্যান্ড ডিজাইন পোর্টফোলিও।",
      bannerSubtitleEn: "Selected works, design systems, and direct project booking for ambitious founders.",
      bannerImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "প্রজেক্ট বুক করুন",
      bannerCtaEn: "Hire / Book Sprint",
      products: [
        {
          id: "prd-pf-1",
          slug: "startup-design-sprint",
          name: "৭ দিনের প্রিমিয়াম UI/UX ও ব্র্যান্ড স্প্রিন্ট",
          nameEn: "7-Day Complete Startup Brand & UI/UX Sprint",
          description: "লোগো, ডিজাইন সিস্টেম এবং হাই-কনভার্টিং ওয়েবসাইট ডিজাইন মাত্র ৭ দিনে।",
          descriptionEn: "Brand identity, Figma design system, and high-converting landing UI in 7 days.",
          price: 25000,
          compareAtPrice: 35000,
          category: "UI/UX & Web",
          images: ["https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 10,
          lowStockThreshold: 2,
          productType: "digital",
          upsellProductIds: ["prd-pf-2"],
          featured: true,
        },
        {
          id: "prd-pf-2",
          slug: "1-on-1-strategy-session",
          name: "১ ঘণ্টার ওয়ান-টু-ওয়ান প্রোডাক্ট ও গ্রোথ রিভিউ",
          nameEn: "60-Min 1-on-1 Product & Conversion Audit",
          description: "আপনার ওয়েবসাইট বা ব্যবসার কনভার্সন বাড়ানোর লাইভ অডিট ও অ্যাকশন প্ল্যান।",
          descriptionEn: "Live teardown and actionable roadmap to double your site conversion rate.",
          price: 2500,
          compareAtPrice: 4000,
          category: "Consultation",
          images: ["https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 30,
          lowStockThreshold: 5,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
        },
      ],
    };
  }

  if (category === "restaurant") {
    return {
      categories: ["Signature Platter", "Artisan Burgers", "Drinks & Sides"],
      bannerTitle: "গরম গরম শেফ-স্পেশাল স্বাদ এখন সরাসরি আপনার দরজায়",
      bannerTitleEn: "Chef-Crafted Gourmet Flavors Delivered Piping Hot",
      bannerSubtitle: "তাজা উপাদান, খাঁটি মশলা এবং ৩০ মিনিটে দ্রুত হোম ডেলিভারি।",
      bannerSubtitleEn: "Freshly grilled platters, signature sauces, and 30-minute express delivery.",
      bannerImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "খাবার অর্ডার করুন",
      bannerCtaEn: "Order Fresh Now",
      products: [
        {
          id: "prd-rs-1",
          slug: "smoked-beef-platter",
          name: "স্মোকড বিফ রিবস ও জাফরানি পোলাও প্লাটার",
          nameEn: "Smoked Beef Ribs & Saffron Rice Platter",
          description: "নরম স্মোকড বিফ, জাফরানি রাইস, গার্লিক সস এবং গ্রিলড ভেজিটেবল।",
          descriptionEn: "Slow-smoked tender beef ribs served with saffron rice and house garlic glaze.",
          price: 690,
          compareAtPrice: 850,
          category: "Signature Platter",
          images: ["https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85"],
          variants: [{ name: "Spice Level", options: ["Mild", "Medium Spicy", "Naga Hot"] }],
          stock: 80,
          lowStockThreshold: 10,
          productType: "physical",
          upsellProductIds: ["prd-rs-2"],
          featured: true,
          badge: "বেস্টসেলার",
        },
        {
          id: "prd-rs-2",
          slug: "mint-berry-mojito",
          name: "চিলড মিন্ট বেরি মোহিতো ও চিজি ওয়েজেস কম্বো",
          nameEn: "Chilled Mint Berry Mojito & Cheesy Wedges",
          description: "প্লাটারের সাথে একদম পারফেক্ট ঠান্ডা মোহিতো ও ক্রিস্পি পটেটো ওয়েজেস।",
          descriptionEn: "Refreshing mint berry cooler paired with crispy herb-seasoned wedges.",
          price: 240,
          compareAtPrice: 320,
          category: "Drinks & Sides",
          images: ["https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 100,
          lowStockThreshold: 10,
          productType: "physical",
          upsellProductIds: [],
          featured: true,
        },
      ],
    };
  }

  if (category === "services") {
    return {
      categories: ["Masterclass", "Business Setup", "Templates"],
      bannerTitle: "দক্ষতা ও সঠিক গাইডলাইনে গড়ে তুলুন আপনার সফল ক্যারিয়ার ও ব্যবসা",
      bannerTitleEn: "Master High-Income Skills & Launch Your Business Faster",
      bannerSubtitle: "প্র্যাকটিক্যাল প্রজেক্ট, লাইভ মেন্টরশিপ এবং রেডি বিজনেস টুলকিট।",
      bannerSubtitleEn: "Practical bootcamps, 1-on-1 consulting, and ready-to-deploy business toolkits.",
      bannerImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
      bannerCta: "এখনই শুরু করুন",
      bannerCtaEn: "Enroll / Book Now",
      products: [
        {
          id: "prd-sv-1",
          slug: "ecommerce-scaling-bootcamp",
          name: "ই-কমার্স ও ডিজিটাল মার্কেটিং মাস্টারক্লাস",
          nameEn: "E-Commerce & Server-Side Marketing Bootcamp",
          description: "শূন্য থেকে লাভজনক অনলাইন ব্র্যান্ড গড়ার সম্পূর্ণ প্র্যাকটিক্যাল কোর্স ও মেন্টরশিপ।",
          descriptionEn: "Step-by-step live cohort to launch and scale a profitable online brand.",
          price: 3990,
          compareAtPrice: 6500,
          category: "Masterclass",
          images: ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 100,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: ["prd-sv-2"],
          featured: true,
        },
        {
          id: "prd-sv-2",
          slug: "ad-creative-playbook",
          name: "৫০টি হাই-কনভার্টিং অ্যাড স্ক্রিপ্ট ও ফানেল টেমপ্লেট",
          nameEn: "50 High-Converting Ad Scripts & Funnel Pack",
          description: "রেডিমেড ফেসবুক ও টিকটক অ্যাড হুক এবং ল্যান্ডিং পেজ কপিরাইটিং বুক।",
          descriptionEn: "Plug-and-play Bangla & English ad hooks and landing page copy templates.",
          price: 790,
          compareAtPrice: 1500,
          category: "Templates",
          images: ["https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85"],
          variants: [],
          stock: 500,
          lowStockThreshold: 10,
          productType: "digital",
          upsellProductIds: [],
          featured: true,
        },
      ],
    };
  }

  // Default: E-Commerce (Rich 5-Category, 8-Product Authentic Retail Brand Store)
  return {
    categories: [
      "Panjabi & Menswear",
      "Luxury Watches",
      "Perfume & Oud",
      "Leather & Footwear",
      "Essentials & Tailoring",
    ],
    bannerTitle: "ঈদ ও সিজনাল স্পেশাল — Signature Panjabi ও Watch কালেকশন",
    bannerTitleEn: "Timeless Atelier Craftsmanship Meets Modern Everyday Luxury",
    bannerSubtitle: "১০০% অরিজিনাল ফেব্রিক ও প্রিমিয়াম গ্যারান্টি — সারাদেশে দ্রুত Cash on Delivery সুবিধা।",
    bannerSubtitleEn: "Curated luxury timepieces, signature Egyptian cotton menswear & nationwide Cash on Delivery.",
    bannerImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1500&q=85",
    bannerCta: "কালেকশন দেখুন",
    bannerCtaEn: "Shop Collection",
    products: [
      {
        id: "prd-ec-1",
        slug: "obsidian-royal-panjabi",
        name: "Obsidian পিওর কটন এমব্রয়ডারি পাঞ্জাবি",
        nameEn: "Obsidian Pure Egyptian Cotton Embroidered Panjabi",
        description: "১০০% প্রিমিয়াম ইজিপশিয়ান সুতি কাপড়ে নিখুঁত কলার এমব্রয়ডারি কাজ। গরমে পরতে ভীষণ আরামদায়ক ও রাজকীয় টেইলরড ফিট।",
        descriptionEn: "Crafted from breathable 100% Egyptian cotton with subtle tonal collar embroidery and tailored luxury fit.",
        price: 2290,
        compareAtPrice: 2990,
        category: "Panjabi & Menswear",
        images: [
          "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Size", options: ["M (40)", "L (42)", "XL (44)", "XXL (46)"] }],
        stock: 45,
        lowStockThreshold: 8,
        productType: "physical",
        upsellProductIds: ["prd-ec-2"],
        featured: true,
        badge: "Best Seller",
      },
      {
        id: "prd-ec-2",
        slug: "matching-stitch-salwar-pajama",
        name: "ম্যাচিং প্রিমিয়াম স্টিচ সেলোয়ার / আলিগড় পায়জামা",
        nameEn: "Matching Tailored Combed-Cotton Aligarh Pajama",
        description: "পাঞ্জাবির সাথে শতভাগ ম্যাচিং সফট কটন সেলোয়ার ও আলিগড় পায়জামা—আরামদায়ক ওয়েস্টব্যান্ড ও প্রিমিয়াম ফিনিশিং।",
        descriptionEn: "Ultra-comfortable combed cotton tailored Aligarh Pajama crafted to complete your Panjabi ensemble.",
        price: 690,
        compareAtPrice: 990,
        category: "Essentials & Tailoring",
        images: [
          "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Size", options: ["M", "L", "XL", "XXL"] }],
        stock: 70,
        lowStockThreshold: 10,
        productType: "physical",
        upsellProductIds: [],
        featured: true,
        badge: "Combo Match",
      },
      {
        id: "prd-ec-3",
        slug: "minimal-sapphire-chronograph",
        name: "Obsidian স্যাফায়ার গ্লাস Chronograph ঘড়ি",
        nameEn: "Obsidian Sapphire Crystal Chronograph",
        description: "স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস, জাপানিজ কোয়ার্টজ মুভমেন্ট এবং ২ বছরের অফিসিয়াল ওয়ারেন্টি কার্ডসহ।",
        descriptionEn: "Domed scratch-resistant sapphire crystal, minimalist dial, 5ATM water resistance & 2-year warranty.",
        price: 3490,
        compareAtPrice: 4800,
        category: "Luxury Watches",
        images: [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Strap", options: ["Matte Black Mesh", "Brushed Silver"] }],
        stock: 28,
        lowStockThreshold: 5,
        productType: "physical",
        upsellProductIds: ["prd-ec-4"],
        featured: true,
        badge: "2Y Warranty",
      },
      {
        id: "prd-ec-4",
        slug: "handcrafted-leather-wallet",
        name: "Handcrafted ফুল-গ্রেইন লেদার ওয়ালেট",
        nameEn: "Handcrafted Full-Grain Obsidian Leather Bifold",
        description: "১০০% আসল কাউহাইড লেদারে তৈরি স্লিম RFID-সুরক্ষিত প্রিমিয়াম ওয়ালেট ও গিফট বক্স।",
        descriptionEn: "Slim RFID-shielded full-grain cowhide wallet presented in a signature matte black gift box.",
        price: 1190,
        compareAtPrice: 1650,
        category: "Leather & Footwear",
        images: [
          "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Color", options: ["Obsidian Black", "Espresso Brown"] }],
        stock: 55,
        lowStockThreshold: 8,
        productType: "physical",
        upsellProductIds: [],
        featured: true,
        badge: "Gift Ready",
      },
      {
        id: "prd-ec-5",
        slug: "royal-oud-extrait-parfum",
        name: "Royal Oud ইম্পোর্টেড লং-লাস্টিং পারফিউম (100ml)",
        nameEn: "Royal Arabian Oud Extrait de Parfum (100ml)",
        description: "২৪ ঘণ্টা স্থায়ী প্রিমিয়াম অ্যারাবিয়ান উদ, অ্যাম্বার ও স্যান্ডালউড নোটস—রাজকীয় পার্সোনালিটির জন্য।",
        descriptionEn: "24-hour long-lasting niche blend of aged Cambodian Oud, warm amber, and velvet sandalwood.",
        price: 1890,
        compareAtPrice: 2600,
        category: "Perfume & Oud",
        images: [
          "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Bottle", options: ["50ml", "100ml Signature"] }],
        stock: 38,
        lowStockThreshold: 6,
        productType: "physical",
        upsellProductIds: ["prd-ec-4"],
        featured: true,
        badge: "Top Rated",
      },
      {
        id: "prd-ec-6",
        slug: "ivory-jacquard-festive-panjabi",
        name: "Ivory জ্যাকার্ড টেক্সচারড প্রিমিয়াম পাঞ্জাবি",
        nameEn: "Ivory Jacquard Textured Festive Panjabi",
        description: "সফট জ্যাকার্ড বুনন ও মিনিমাল মেটালিক বাটন—জুম্মা, দাওয়াত বা ফেস্টিভ আয়োজনের জন্য অনন্য।",
        descriptionEn: "Subtle self-textured ivory jacquard weave finished with custom matte-gunmetal buttons.",
        price: 2490,
        compareAtPrice: 3200,
        category: "Panjabi & Menswear",
        images: [
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Size", options: ["M (40)", "L (42)", "XL (44)"] }],
        stock: 32,
        lowStockThreshold: 5,
        productType: "physical",
        upsellProductIds: ["prd-ec-2"],
        featured: true,
        badge: "Festive Pick",
      },
      {
        id: "prd-ec-7",
        slug: "midnight-automatic-steel-watch",
        name: "Midnight অটোমেটিক মেটালিক ডায়াল ঘড়ি",
        nameEn: "Midnight Automatic Skeleton-Back Timepiece",
        description: "স্টেইনলেস স্টিল বডি, ডিপ ব্লু-ব্ল্যাক সানরে ডায়াল এবং প্রিমিয়াম লকিং চেইন।",
        descriptionEn: "Brushed 316L steel bracelet paired with a deep midnight sunray dial and luminous hands.",
        price: 4290,
        compareAtPrice: 5900,
        category: "Luxury Watches",
        images: [
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Dial", options: ["Midnight Black", "Royal Navy"] }],
        stock: 19,
        lowStockThreshold: 4,
        productType: "physical",
        upsellProductIds: ["prd-ec-5"],
        featured: true,
        badge: "Limited",
      },
      {
        id: "prd-ec-8",
        slug: "italian-suede-penny-loafers",
        name: "হ্যান্ডস্টিচড প্রিমিয়াম লেদার লোফার শু",
        nameEn: "Hand-Stitched Italian Suede Penny Loafers",
        description: "নরম কুশন ইনসোল ও অ্যান্টি-স্লিপ সোল—ফরমাল ও ক্যাজুয়াল পাঞ্জাবি উভয়ের সাথে দারুণ মানানসই।",
        descriptionEn: "Supple suede leather uppers with memory-foam cushioned footbed for all-day comfort.",
        price: 2890,
        compareAtPrice: 3800,
        category: "Leather & Footwear",
        images: [
          "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "EU Size", options: ["40", "41", "42", "43", "44"] }],
        stock: 24,
        lowStockThreshold: 5,
        productType: "physical",
        upsellProductIds: ["prd-ec-4"],
        featured: true,
      },
    ],
  };
}

export function createNewStoreSite(params: {
  ownerId: string;
  name: string;
  slug: string;
  category: BusinessCategory;
  email: string;
  phone: string;
  customBrief?: string;
}): StoreSite {
  const starter = buildCategoryStarterProducts(params.category);
  const catMeta =
    CATEGORY_OPTIONS.find((c) => c.id === params.category) || CATEGORY_OPTIONS[0];
  const now = new Date().toISOString();
  const cleanBrief = params.customBrief?.trim();

  return {
    id: `site_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    ownerId: params.ownerId,
    slug: params.slug,
    customDomain: "",
    name: params.name,
    nameEn: params.name,
    tagline: cleanBrief ? cleanBrief.slice(0, 90) : starter.bannerTitle,
    taglineEn: starter.bannerTitleEn,
    category: params.category,
    logoText: params.name,
    bannerTitle: starter.bannerTitle,
    bannerTitleEn: starter.bannerTitleEn,
    bannerSubtitle: cleanBrief ? cleanBrief : starter.bannerSubtitle,
    bannerSubtitleEn: starter.bannerSubtitleEn,
    bannerImage: starter.bannerImage,
    bannerCta: starter.bannerCta,
    bannerCtaEn: starter.bannerCtaEn,
    aboutUs: cleanBrief
      ? `${params.name} — ${cleanBrief}`
      : `${params.name} একটি আধুনিক ও বিশ্বস্ত প্রতিষ্ঠান। আমরা সর্বোচ্চ মানের সেবা ও আসল পণ্য গ্রাহকদের হাতে দ্রুত পৌঁছে দিতে প্রতিশ্রুতিবদ্ধ।`,
    aboutUsEn: `${params.name} is committed to delivering authentic quality, transparent pricing, and exceptional customer care across every order.`,
    phone: params.phone,
    whatsapp: params.phone,
    email: params.email,
    address: "ঢাকা, বাংলাদেশ",
    socialLinks: {
      facebook: `https://facebook.com/${params.slug}`,
      instagram: `https://instagram.com/${params.slug}`,
      youtube: "",
      tiktok: "",
    },
    deliveryCharges: {
      insideDhaka: 60,
      subDhaka: 90,
      outsideDhaka: 120,
    },
    paymentMethods: {
      cod: true,
      advanceDeliveryOnly: true,
      bkash: true,
      bkashNumber: params.phone,
      nagad: true,
      nagadNumber: params.phone,
      sslcommerz: false,
    },
    antiFakeOrderConfig: {
      enabled: true,
      courierRatioCheck: true,
      minCourierSuccessPercent: 65,
      velocityLimitPerHour: 3,
      conditionalChallengeOnHighRisk: true,
    },
    blockedPhones: [],
    blockedIps: [],
    coupons: [
      {
        code: "WELCOME10",
        discountType: "percent",
        value: 10,
        minOrder: 500,
        active: true,
      },
    ],
    themes: { ...catMeta.defaultThemes },
    colorScheme: getDefaultColorScheme(params.category),
    educationProfile:
      params.category === "education"
        ? buildDefaultEducationProfile(params.name, cleanBrief)
        : undefined,
    healthcareProfile:
      params.category === "healthcare" || params.category === "dentist"
        ? buildDefaultHealthcareProfile(params.name, params.phone, cleanBrief)
        : undefined,
    brandedApp: buildDefaultBrandedApp(
      params.name,
      params.category,
      getDefaultColorScheme(params.category).primary
    ),
    bookings: [],
    customBrief: cleanBrief || undefined,
    inlineEdits: {},
    categories: starter.categories,
    products: starter.products,
    landingPages: [
      {
        id: `lp_${Date.now().toString(36)}`,
        slug: "special-offer",
        title: `${starter.products[0].name} — সীমিত সময়ের বিশেষ অফার!`,
        titleEn: `${starter.products[0].nameEn} — Limited Flash Offer!`,
        subtitle: starter.products[0].description,
        subtitleEn: starter.products[0].descriptionEn,
        heroImage: starter.products[0].images[0],
        productId: starter.products[0].id,
        price: starter.products[0].price,
        compareAtPrice: starter.products[0].compareAtPrice,
        benefits: [
          "১০০% অরিজিনাল কোয়ালিটি গ্যারান্টি — হাতে পেয়ে দেখে মূল্য পরিশোধের সুবিধা",
          "সারাদেশে ২৪–৭২ ঘণ্টায় দ্রুত হোম ডেলিভারি (Steadfast / Pathao / RedX)",
          "সাইজ বা মানে কোনো সমস্যা হলে সহজ এক্সচেঞ্জ সুবিধা",
        ],
        testimonials: [
          {
            name: "তানভীর আহমেদ",
            location: "ধানমন্ডি, ঢাকা",
            text: "ছবির চেয়েও বাস্তবে কোয়ালিটি অনেক বেশি প্রিমিয়াম! ডেলিভারিও খুব দ্রুত পেয়েছি।",
            rating: 5,
          },
          {
            name: "নুসরাত জাহান",
            location: "চট্টগ্রাম",
            text: "প্যাকেজিং এবং সার্ভিস অসাধারণ ছিল। আবারও অর্ডার করবো ইনশাআল্লাহ।",
            rating: 5,
          },
        ],
        faqs: [
          {
            q: "অর্ডার করার জন্য কি অগ্রিম টাকা দিতে হবে?",
            a: "না! আপনি সম্পূর্ণ ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে মূল্য পরিশোধ করতে পারবেন।",
          },
          {
            q: "ডেলিভারি পেতে কতদিন সময় লাগবে?",
            a: "ঢাকার ভেতরে ২৪ ঘণ্টা এবং ঢাকার বাইরে ৪৮–৭২ ঘণ্টার মধ্যে ডেলিভারি পাবেন।",
          },
        ],
        urgencyMinutes: 45,
        views: 18,
        ordersCount: 2,
        lastVisitedAt: now,
        inactivityWarnedAt: null,
        keepConfirmed: false,
        status: "active",
        createdAt: now,
      },
    ],
    orders: [],
    incompleteOrders: [],
    visits: [
      {
        id: "vis_seed_1",
        sessionId: "sess_seed_1",
        visitorId: "v_101",
        path: `/s/${params.slug}`,
        pageTitle: "Home Page",
        loadTimeMs: 420,
        stayDurationSec: 145,
        addedToCart: true,
        initiatedCheckout: true,
        ordered: false,
        device: "mobile",
        timestamp: now,
      },
      {
        id: "vis_seed_2",
        sessionId: "sess_seed_2",
        visitorId: "v_102",
        path: `/s/${params.slug}/p/${starter.products[0].slug}`,
        pageTitle: starter.products[0].nameEn,
        loadTimeMs: 380,
        stayDurationSec: 192,
        addedToCart: true,
        initiatedCheckout: false,
        ordered: false,
        device: "desktop",
        timestamp: now,
      },
    ],
    marketing: {
      metaPixelId: "",
      metaCapiToken: "",
      metaTestEventCode: "",
      metaDomainVerify: "",
      ga4MeasurementId: "",
      ga4ApiSecret: "",
      gtmContainerId: "",
      gtmServerUrl: "",
      tiktokPixelId: "",
      tiktokAccessToken: "",
      tiktokTestCode: "",
      customHeadScript: "",
      serverSideEnabled: true,
      eventLogs: [],
    },
    aiConfig: {
      assistantName: "Zimi",
      autoReplyEnabled: true,
      tone: "friendly_bn",
      customInstructions:
        "সবসময় আন্তরিক ও ভদ্রভাবে সালাম দিয়ে বাংলায় উত্তর দেবে। পণ্যের দাম, স্টক ও ডেলিভারি চার্জ (ঢাকায় ৬০ টাকা, ঢাকার বাইরে ১২০ টাকা) সঠিকভাবে জানাবে।",
      messengerConnected: true,
      messengerPageName: `${params.name} Official`,
      whatsappConnected: true,
      whatsappNumber: params.phone,
      instagramConnected: false,
      knowledgeSources: [],
    },
    inbox: [
      {
        id: "thr_welcome_1",
        channel: "messenger",
        customerName: "রাকিব হাসান",
        customerHandle: "fb.com/rakib.hasan",
        unread: true,
        aiHandled: true,
        updatedAt: now,
        messages: [
          {
            id: "msg_1",
            sender: "customer",
            text: `আসসালামু আলাইকুম, ${starter.products[0].name}-এর দাম কত এবং ঢাকার বাইরে ডেলিভারি চার্জ কত?`,
            timestamp: now,
          },
          {
            id: "msg_2",
            sender: "ai",
            text: `ওয়ালাইকুম আসসালাম! জি ধন্যবাদ মেসেজ দেওয়ার জন্য। আমাদের "${starter.products[0].name}"-এর অফার মূল্য মাত্র ৳${starter.products[0].price} এবং ঢাকার বাইরে হোম ডেলিভারি চার্জ ৳১২০ (ক্যাশ অন ডেলিভারি সুবিধা রয়েছে)। আপনার সাইজ ও ঠিকানাটি বললে এখনই অর্ডার কনফার্ম করে দিতে পারি!`,
            timestamp: now,
          },
        ],
      },
    ],
    notifications: [
      {
        id: `notif_${Date.now()}`,
        title: "🎉 অভিনন্দন! আপনার ওয়েবসাইট লাইভ হয়েছে",
        message: `${params.name} সফলভাবে তৈরি হয়েছে। ১ মাসের ফ্রি ট্রায়াল চালু হয়েছে!`,
        type: "milestone",
        read: false,
        soundType: "milestone_fanfare",
        createdAt: now,
      },
    ],
    defaultLanguage: "bn",
    createdAt: now,
  };
}
