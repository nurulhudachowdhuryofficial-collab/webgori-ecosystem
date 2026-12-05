import {
  BusinessCategory,
  PlanId,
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
      "ডিপ রিয়েল-টাইম ড্যাশবোর্ড (লোড টাইম, থাকার সময়, ফানেল)",
      "সার্ভার-সাইড ট্র্যাকিং (Meta CAPI, GA4, TikTok Events API)",
      "মেসেঞ্জার ও হোয়াটসঅ্যাপ ইউনিফায়েড ইনবক্স + AI অটো-রিপ্লাই",
      "হোম, প্রোডাক্ট ও থ্যাংক ইউ পেজের ৮টি আলাদা থিম",
    ],
    featuresEn: [
      "Full Zimi AI Builder (Voice + Photo-to-Landing-Page)",
      "Deep Real-Time Analytics (load speed, stay duration, funnel)",
      "Server-Side Tracking (Meta CAPI, GA4, TikTok Events API)",
      "Unified Messenger & WhatsApp Inbox + AI Auto-Reply",
      "All 8 independent themes for Home, Product & Thank You",
    ],
  },
  {
    id: "elite",
    nameBn: "ভেরি গুড (Very Good)",
    nameEn: "Very Good (All-In Elite)",
    priceBdt: 2000,
    periodBn: "/ প্রতি মাস (অনলি)",
    periodEn: "/ month only",
    badgeBn: "A to Z সব আনলিমিটেড",
    badgeEn: "A-to-Z Everything",
    aiLimit: 99999,
    featuresBn: [
      "আমাদের ইকোসিস্টেমের A to Z ১০০% সব ফিচার আনলিমিটেড",
      "আনলিমিটেড Zimi AI ভয়েস এজেন্ট ও কাস্টম ট্রেনিং",
      "Google Docs, Sheets ও Drive লিংক দিয়ে ডিপ AI ট্রেনিং",
      "থ্যাংক ইউ পেজ ১-ক্লিক আপসেল ও অ্যাডভান্সড কুরিয়ার ফ্রড শিল্ড",
      "ভিআইপি প্রায়োরিটি স্পিড ও অব্যবহৃত ল্যান্ডিং পেজ কখনো কাটবে না",
    ],
    featuresEn: [
      "100% A-to-Z unrestricted access to every platform feature",
      "Unlimited Zimi AI Voice & Text Ecosystem Agent",
      "Deep Google Docs, Sheets & Drive RAG AI Training",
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
    id: "agency",
    nameBn: "ডিজিটাল মার্কেটিং ও এজেন্সি",
    nameEn: "Digital Agency & Studio",
    descBn: "এসইও, ফেসবুক অ্যাডস, ওয়েব ডিজাইন ও এজেন্সি সার্ভিস প্যাকেজ বিক্রির ওয়েবসাইট",
    descEn: "High-converting agency site with service packages, case studies & client onboarding",
    defaultThemes: { home: "noir", product: "bento", thankYou: "minimal" },
  },
  {
    id: "dentist",
    nameBn: "ডেন্টিস্ট ও হেলথ ক্লিনিক",
    nameEn: "Dentist & Medical Clinic",
    descBn: "ডাক্তার চেম্বার, ডেন্টাল কেয়ার ও অনলাইন অ্যাপয়েন্টমেন্ট বুকিং ওয়েবসাইট",
    descEn: "Modern clinic website with treatment catalog, doctor profile & appointment booking",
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
    id: "restaurant",
    nameBn: "রেস্টুরেন্ট ও ক্লাউড কিচেন",
    nameEn: "Restaurant & Cloud Kitchen",
    descBn: "খাবারের মেনু, কম্বো অফার ও দ্রুত হোম ডেলিভারি অর্ডার নেওয়ার ওয়েবসাইট",
    descEn: "Digital menu, combo upsells & fast local food delivery ordering",
    defaultThemes: { home: "bento", product: "flash", thankYou: "organic" },
  },
  {
    id: "services",
    nameBn: "সার্ভিস, কোর্স ও কনসালটেন্সি",
    nameEn: "Services & Coaching",
    descBn: "অনলাইন কোর্স, আইটি সার্ভিস, ইন্টেরিয়র বা যেকোনো প্রফেশনাল সার্ভিস ওয়েবসাইট",
    descEn: "Sell professional services, consultations & digital courses effortlessly",
    defaultThemes: { home: "editorial", product: "glass", thankYou: "bento" },
  },
];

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

  // Default: E-Commerce (Primary English Luxury + Seamless Bangla)
  return {
    categories: ["Heritage Menswear", "Luxury Timepieces", "Essentials & Tailoring"],
    bannerTitle: "আভিজাত্য ও আধুনিকতার নিখুঁত ছোঁয়া আপনার প্রতিটি স্টাইলে",
    bannerTitleEn: "Timeless Atelier Craftsmanship Meets Modern Everyday Luxury",
    bannerSubtitle: "১০০% প্রিমিয়াম ফেব্রিক ও অরিজিনাল কালেকশন—সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি।",
    bannerSubtitleEn: "Curated luxury timepieces, signature Egyptian cotton menswear & nationwide Cash on Delivery.",
    bannerImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1500&q=85",
    bannerCta: "কালেকশন দেখুন",
    bannerCtaEn: "Explore Maison Collection",
    products: [
      {
        id: "prd-ec-1",
        slug: "obsidian-royal-panjabi",
        name: "অবসিডিয়ান পিওর কটন এমব্রয়ডারি পাঞ্জাবি",
        nameEn: "Obsidian Pure Egyptian Cotton Embroidered Panjabi",
        description: "১০০% প্রিমিয়াম ইজিপশিয়ান সুতি কাপড়ে নিখুঁত হাতের ও মেশিন এমব্রয়ডারি কাজ। গরমে পরতে ভীষণ আরামদায়ক ও রাজকীয় ফিট।",
        descriptionEn: "Crafted from breathable 100% Egyptian cotton with subtle tonal collar embroidery and tailored luxury fit.",
        price: 2290,
        compareAtPrice: 2990,
        category: "Heritage Menswear",
        images: [
          "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Size", options: ["M (40)", "L (42)", "XL (44)", "XXL (46)"] }],
        stock: 45,
        lowStockThreshold: 8,
        productType: "physical",
        upsellProductIds: ["prd-ec-2"],
        featured: true,
        badge: "Signature Piece",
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
        badge: "Matching Pair",
      },
      {
        id: "prd-ec-3",
        slug: "minimal-sapphire-chronograph",
        name: "মিনিমাল স্যাফায়ার গ্লাস স্টেইনলেস ঘড়ি",
        nameEn: "Obsidian Sapphire Crystal Chronograph",
        description: "স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস, জাপানিজ কোয়ার্টজ মুভমেন্ট এবং ২ বছরের অফিসিয়াল ওয়ারেন্টি।",
        descriptionEn: "Domed scratch-resistant sapphire crystal, Swiss-inspired minimalist dial, 5ATM water resistance & 2-year warranty.",
        price: 3490,
        compareAtPrice: 4800,
        category: "Luxury Timepieces",
        images: [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Strap", options: ["Matte Black Mesh", "Brushed Silver"] }],
        stock: 28,
        lowStockThreshold: 5,
        productType: "physical",
        upsellProductIds: ["prd-ec-4"],
        featured: true,
        badge: "2-Year Warranty",
      },
      {
        id: "prd-ec-4",
        slug: "handcrafted-leather-wallet",
        name: "হ্যান্ডক্রাফটেড ফুল-গ্রেইন লেদার ওয়ালেট",
        nameEn: "Handcrafted Full-Grain Obsidian Leather Bifold",
        description: "১০০% আসল কাউহাইড লেদারে তৈরি স্লিম RFID-সুরক্ষিত প্রিমিয়াম ওয়ালেট ও গিফট বক্স।",
        descriptionEn: "Slim RFID-shielded full-grain Italian cowhide wallet presented in a signature matte black gift box.",
        price: 1190,
        compareAtPrice: 1650,
        category: "Essentials & Tailoring",
        images: [
          "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
        ],
        variants: [{ name: "Color", options: ["Obsidian Black", "Espresso Brown"] }],
        stock: 55,
        lowStockThreshold: 8,
        productType: "physical",
        upsellProductIds: [],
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
}): StoreSite {
  const starter = buildCategoryStarterProducts(params.category);
  const catMeta =
    CATEGORY_OPTIONS.find((c) => c.id === params.category) || CATEGORY_OPTIONS[0];
  const now = new Date().toISOString();

  return {
    id: `site_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    ownerId: params.ownerId,
    slug: params.slug,
    customDomain: "",
    name: params.name,
    nameEn: params.name,
    tagline: starter.bannerTitle,
    taglineEn: starter.bannerTitleEn,
    category: params.category,
    logoText: params.name,
    bannerTitle: starter.bannerTitle,
    bannerTitleEn: starter.bannerTitleEn,
    bannerSubtitle: starter.bannerSubtitle,
    bannerSubtitleEn: starter.bannerSubtitleEn,
    bannerImage: starter.bannerImage,
    bannerCta: starter.bannerCta,
    bannerCtaEn: starter.bannerCtaEn,
    aboutUs: `${params.name} একটি আধুনিক ও বিশ্বস্ত প্রতিষ্ঠান। আমরা সর্বোচ্চ মানের সেবা ও আসল পণ্য গ্রাহকদের হাতে দ্রুত পৌঁছে দিতে প্রতিশ্রুতিবদ্ধ।`,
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
    defaultLanguage: "en",
    createdAt: now,
  };
}
