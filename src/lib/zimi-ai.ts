import {
  BrandColorScheme,
  BusinessCategory,
  LandingPage,
  PlatformSettings,
  Product,
  StoreSite,
  ThemeId,
} from "./types";
import {
  buildCategoryStarterProducts,
  buildDefaultBrandedApp,
  buildDefaultEducationProfile,
  buildDefaultHealthcareProfile,
  COLOR_THEME_PACKS,
  getDefaultColorScheme,
  THEME_CATALOG,
} from "./presets";
import { normalizeSlug } from "./slug";

export interface ZimiHistoryItem {
  role: "user" | "zimi";
  text: string;
}

export interface ZimiActionResult {
  reply: string;
  actionsExecuted: string[];
  updatedSite: StoreSite;
  engineUsed?: "gemini_tools" | "groq_tools" | "openrouter_tools" | "smart_engine";
}

const THEME_KEYWORDS: { keywords: string[]; id: ThemeId; label: string }[] = [
  { keywords: ["glass", "গ্লাস", "কাঁচ"], id: "glass", label: "গ্লাস ইউআই (Glass UI)" },
  { keywords: ["minimal", "মিনিমাল", "সিম্পল"], id: "minimal", label: "আলট্রা মিনিমাল (Minimal)" },
  { keywords: ["wordpress", "editorial", "ওয়ার্ডপ্রেস", "ক্লাসিক"], id: "editorial", label: "ওয়ার্ডপ্রেস ক্লাসিক (Editorial)" },
  { keywords: ["noir", "dark", "luxury", "লাক্সারি", "ডার্ক"], id: "noir", label: "পিওর ব্ল্যাক লাক্সারি (Noir)" },
  { keywords: ["bento", "বেন্টো"], id: "bento", label: "মডার্ন বেন্টো (Bento)" },
  { keywords: ["brutalist", "bold", "বোল্ড", "নিও"], id: "brutalist", label: "বোল্ড নিও-স্টুডিও" },
  { keywords: ["organic", "অর্গানিক", "সফট"], id: "organic", label: "সফট অর্গানিক ক্রাফট" },
  { keywords: ["flash", "deal", "ডিল", "কনভার্সন"], id: "flash", label: "হাই-কনভার্সন ডিল থিম" },
];

const CATEGORY_KEYWORDS: {
  keywords: string[];
  id: BusinessCategory;
  label: string;
}[] = [
  { keywords: ["hospital", "diagnostic", "healthcare", "medical", "pathology", "doctor", "clinic", "হসপিটাল", "হাসপাতাল", "ডায়াগনস্টিক", "ডায়াগনস্টিক", "ডাক্তার", "ক্লিনিক", "চেম্বার", "হেলথকেয়ার", "চিকিৎসা"], id: "healthcare", label: "হসপিটাল, ডায়াগনস্টিক ও ক্লিনিক" },
  { keywords: ["school", "college", "madrasa", "madrasah", "education", "university", "institute", "স্কুল", "কলেজ", "মাদ্রাসা", "শিক্ষা", "বিশ্ববিদ্যালয়", "একাডেমি", "দাখিল", "আলিম", "হিফজ"], id: "education", label: "স্কুল, কলেজ ও মাদ্রাসা" },
  { keywords: ["hotel", "resort", "travel", "tour", "hospitality", "villa", "হোটেল", "রিসোর্ট", "ট্রাভেল", "ট্যুর", "ভ্রমণ"], id: "hospitality", label: "হোটেল, রিসোর্ট ও ট্রাভেল" },
  { keywords: ["realestate", "real estate", "property", "flat", "apartment", "plot", "land", "রিয়েল এস্টেট", "ফ্ল্যাট", "প্লট", "আবাসন", "প্রপার্টি"], id: "realestate", label: "রিয়েল এস্টেট ও প্রপার্টি" },
  { keywords: ["salon", "spa", "parlour", "parlor", "beauty", "gym", "fitness", "wellness", "স্যালন", "স্পা", "বিউটি", "পার্লার", "জিম", "ফিটনেস"], id: "wellness", label: "স্যালন, স্পা ও জিম" },
  { keywords: ["dentist", "dental", "ডেন্টিস্ট", "দাঁত", "ডেন্টাল"], id: "dentist", label: "ডেন্টিস্ট ও ডেন্টাল কেয়ার" },
  { keywords: ["agency", "marketing", "seo", "এজেন্সি", "মার্কেটিং", "এসইও"], id: "agency", label: "ডিজিটাল মার্কেটিং এজেন্সি" },
  { keywords: ["portfolio", "পোর্টফোলিও", "ফ্রিল্যান্সার"], id: "portfolio", label: "পোর্টফোলিও" },
  { keywords: ["restaurant", "food", "kitchen", "cafe", "রেস্টুরেন্ট", "ক্যাফে", "খাবার", "ফুড"], id: "restaurant", label: "রেস্টুরেন্ট ও ক্লাউড কিচেন" },
  { keywords: ["course", "service", "coaching", "law", "কোর্স", "সার্ভিস", "কনসালটেন্সি"], id: "services", label: "সার্ভিস ও কোর্স" },
  { keywords: ["ecommerce", "shop", "store", "watch", "panjabi", "fashion", "cosmetic", "ইকমার্স", "ই-কমার্স", "দোকান", "শপ", "ঘড়ি", "পাঞ্জাবি", "পোশাক", "কসমেটিকস"], id: "ecommerce", label: "ই-কমার্স স্টোর" },
];

const COLOR_KEYWORD_MAP: { keywords: string[]; presetId: string }[] = [
  { keywords: ["emerald", "green", "সবুজ", "পান্না"], presetId: "royal_emerald" },
  { keywords: ["rose", "pink", "গোলাপি", "রোজ", "কসমেটিকস", "cream"], presetId: "rose_cream" },
  { keywords: ["blue", "teal", "নীল", "আকাশি", "ক্লিনিক", "trust"], presetId: "trust_blue_teal" },
  { keywords: ["red", "crimson", "লাল", "অ্যাম্বার", "amber"], presetId: "warm_crimson_amber" },
  { keywords: ["indigo", "coral", "ইন্ডিগো", "কোরাল"], presetId: "indigo_coral" },
  { keywords: ["purple", "plum", "violet", "বেগুনি", "প্লাম"], presetId: "deep_plum_champagne" },
  { keywords: ["navy", "mint", "নেভি", "ওশান"], presetId: "ocean_navy_mint" },
  { keywords: ["orange", "saffron", "কমলা", "জাফরান", "সোনালী", "gold"], presetId: "saffron_terracotta" },
  { keywords: ["sapphire", "midnight", "স্যাফায়ার"], presetId: "midnight_sapphire" },
  { keywords: ["sage", "olive", "সেজ"], presetId: "sage_sand" },
  { keywords: ["berry", "magenta", "বেরি"], presetId: "berry_blush" },
  { keywords: ["forest", "copper", "ফরেস্ট"], presetId: "forest_copper" },
  { keywords: ["burgundy", "maroon", "মেরুন", "বারগান্ডি"], presetId: "royal_burgundy" },
  { keywords: ["chocolate", "brown", "চকলেট", "কফি", "বাদামি"], presetId: "chocolate_caramel" },
];

function parseBengaliOrEnglishNumber(text: string): number | null {
  const bnDigits = "০১২৩৪৫৬৭৮৯";
  const converted = text.replace(/[০-৯]/g, (d) =>
    String(bnDigits.indexOf(d))
  );
  const match = converted.match(/(\d{2,6})/);
  return match ? Number(match[1]) : null;
}

// ============================================================
// SHARED TOOL EXECUTOR (Called by Gemini, Groq, or Smart Engine)
// ============================================================
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function runToolCall(site: StoreSite, name: string, args: Record<string, any>, imageUrl?: string): { summary: string; data?: string } {
  if (name === "build_website") {
    const rawCat = String(args.category || "ecommerce").toLowerCase();
    const validCats: BusinessCategory[] = [
      "ecommerce",
      "healthcare",
      "education",
      "hospitality",
      "restaurant",
      "realestate",
      "wellness",
      "agency",
      "dentist",
      "portfolio",
      "services",
    ];
    const cat: BusinessCategory = validCats.includes(rawCat as BusinessCategory)
      ? (rawCat as BusinessCategory)
      : "ecommerce";
    const starter = buildCategoryStarterProducts(cat);
    site.category = cat;
    site.categories = starter.categories;
    site.products = starter.products;
    site.bannerTitle = String(args.bannerTitle || starter.bannerTitle);
    site.bannerTitleEn = String(args.bannerTitleEn || starter.bannerTitleEn);
    site.bannerSubtitle = String(args.bannerSubtitle || starter.bannerSubtitle);
    site.bannerSubtitleEn = starter.bannerSubtitleEn;
    site.bannerImage = starter.bannerImage;
    site.colorScheme = getDefaultColorScheme(cat);

    if (args.brandName && String(args.brandName).trim().length > 1) {
      const bn = String(args.brandName).trim();
      site.name = bn;
      site.nameEn = bn;
      site.logoText = bn;
    }

    if (cat === "education") {
      site.educationProfile = buildDefaultEducationProfile(
        site.name,
        String(args.bannerSubtitle || args.bannerTitle || "")
      );
    }

    if (cat === "healthcare" || cat === "dentist") {
      site.healthcareProfile = buildDefaultHealthcareProfile(
        site.name,
        site.phone,
        String(args.bannerSubtitle || args.bannerTitle || "")
      );
    }

    site.brandedApp = buildDefaultBrandedApp(
      site.name,
      cat,
      site.colorScheme.primary
    );

    return {
      summary: `"${site.name}" (${cat}) ক্যাটাগরির সম্পূর্ণ ওয়েবসাইট, ব্যানার, ব্র্যান্ড কালার ও ব্র্যান্ডেড মোবাইল অ্যাপ (/s/${site.slug}/app) সাজানো হয়েছে`,
    };
  }

  if (name === "add_doctor") {
    if (!site.healthcareProfile) {
      site.healthcareProfile = buildDefaultHealthcareProfile(site.name, site.phone);
    }
    const docName = String(args.name || "ডা. নতুন বিশেষজ্ঞ").trim();
    const degree = String(args.degree || "MBBS, FCPS").trim();
    const specialty = String(args.specialty || "মেডিসিন বিশেষজ্ঞ").trim();
    const visitFee = Number(args.visitFee) || 800;
    const chamberSchedule = String(
      args.chamberSchedule || "শনি – বৃহস্পতি • বিকাল ৫টা – রাত ৯টা"
    ).trim();
    site.healthcareProfile.doctors.unshift({
      id: `doc_${Date.now().toString(36)}`,
      name: docName,
      degree,
      bmdcNumber: String(args.bmdcNumber || "BMDC Reg: A-55120"),
      specialty,
      chamberSchedule,
      visitFee,
      image:
        imageUrl ||
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=450&q=85",
      availableToday: true,
    });
    return {
      summary: `ডাক্তার প্রোফাইল "${docName}" (${specialty}, ফি ৳${visitFee}) যুক্ত হয়েছে`,
    };
  }

  if (name === "add_education_notice") {
    const title = String(args.title || "নতুন জরুরি একাডেমিক নোটিশ").trim();
    const badge = String(args.badge || "জরুরি নোটিশ").trim();
    const details = String(
      args.details || "বিস্তারিত তথ্যের জন্য অফিস কক্ষে বা ওয়েবসাইটে যোগাযোগ করুন।"
    ).trim();
    if (!site.educationProfile) {
      site.educationProfile = buildDefaultEducationProfile(site.name);
    }
    site.educationProfile.notices.unshift({
      id: `not_${Date.now().toString(36)}`,
      title,
      date: "এইমাত্র প্রকাশিত",
      badge,
      details,
    });
    return { summary: `শিক্ষা প্রতিষ্ঠানের নোটিশ বোর্ডে "${title}" যুক্ত হয়েছে` };
  }

  if (name === "clone_reference_website") {
    const refUrl = String(args.url || "").trim();
    const refBrand = String(args.brandName || site.name).trim();
    const refHeadline = String(args.bannerTitle || "").trim();
    const refSubtitle = String(args.bannerSubtitle || "").trim();
    const refPrimary = String(args.primaryColor || "").trim();
    const refBg = String(args.backgroundColor || "").trim();
    const refTheme = String(args.themeId || "bento").toLowerCase() as ThemeId;
    const validThemes: ThemeId[] = [
      "glass",
      "minimal",
      "editorial",
      "noir",
      "bento",
      "brutalist",
      "organic",
      "flash",
    ];
    if (refUrl) site.referenceUrl = refUrl;
    if (refBrand) {
      site.name = refBrand;
      site.logoText = refBrand;
    }
    if (refHeadline) {
      site.bannerTitle = refHeadline;
      site.bannerTitleEn = refHeadline;
    }
    if (refSubtitle) {
      site.bannerSubtitle = refSubtitle;
      site.bannerSubtitleEn = refSubtitle;
    }
    if (validThemes.includes(refTheme)) {
      site.themes.home = refTheme;
    }
    const baseColor = site.colorScheme || getDefaultColorScheme(site.category);
    site.colorScheme = {
      ...baseColor,
      presetId: "custom",
      primary: /^#[0-9a-fA-F]{6}$/.test(refPrimary) ? refPrimary : baseColor.primary,
      buttonBg: /^#[0-9a-fA-F]{6}$/.test(refPrimary) ? refPrimary : baseColor.buttonBg,
      background: /^#[0-9a-fA-F]{6}$/.test(refBg) ? refBg : baseColor.background,
    };
    return {
      summary: `রেফারেন্স ওয়েবসাইট (${refUrl || "Custom Design"}) অনুযায়ী লেআউট, হেডলাইন ও কালার স্টাইল আপনার সাইটে প্রয়োগ করা হয়েছে`,
    };
  }

  if (name === "change_colors") {
    const current: BrandColorScheme =
      site.colorScheme || getDefaultColorScheme(site.category);
    let next: BrandColorScheme = { ...current };

    if (args.presetId) {
      const pack = COLOR_THEME_PACKS.find(
        (p) =>
          p.id === String(args.presetId) ||
          p.nameEn.toLowerCase().includes(String(args.presetId).toLowerCase()) ||
          p.nameBn.includes(String(args.presetId))
      );
      if (pack) {
        next = { ...pack.colors };
      }
    }

    const hexRegex = /^#[0-9A-Fa-f]{6}$/;
    if (args.primary && hexRegex.test(String(args.primary))) {
      next.primary = String(args.primary);
      next.presetId = "custom";
    }
    if (args.secondary && hexRegex.test(String(args.secondary))) {
      next.secondary = String(args.secondary);
      next.presetId = "custom";
    }
    if (args.background && hexRegex.test(String(args.background))) {
      next.background = String(args.background);
      next.presetId = "custom";
    }
    if (args.buttonBg && hexRegex.test(String(args.buttonBg))) {
      next.buttonBg = String(args.buttonBg);
      next.presetId = "custom";
    }
    if (args.headerBg && hexRegex.test(String(args.headerBg))) {
      next.headerBg = String(args.headerBg);
      next.presetId = "custom";
    }
    if (args.footerBg && hexRegex.test(String(args.footerBg))) {
      next.footerBg = String(args.footerBg);
      next.presetId = "custom";
    }

    site.colorScheme = next;
    const packLabel =
      COLOR_THEME_PACKS.find((p) => p.id === next.presetId)?.nameBn ||
      `কাস্টম কালার (${next.primary} / ${next.buttonBg})`;
    return {
      summary: `ওয়েবসাইটের কালার থিম "${packLabel}"-এ পরিবর্তন করা হয়েছে`,
    };
  }

  if (name === "change_theme") {
    const validThemes: ThemeId[] = [
      "glass",
      "minimal",
      "editorial",
      "noir",
      "bento",
      "brutalist",
      "organic",
      "flash",
    ];
    const themeId = validThemes.includes(args.themeId as ThemeId)
      ? (args.themeId as ThemeId)
      : "glass";
    const page = String(args.page || "home");
    const themeLabel =
      THEME_CATALOG.find((t) => t.id === themeId)?.nameBn || themeId;

    if (page === "product") {
      site.themes.product = themeId;
      return { summary: `প্রোডাক্ট পেজের লেআউট থিম "${themeLabel}" করা হয়েছে` };
    }
    if (page === "thankYou") {
      site.themes.thankYou = themeId;
      return { summary: `থ্যাংক ইউ পেজের লেআউট থিম "${themeLabel}" করা হয়েছে` };
    }
    if (page === "all") {
      site.themes.home = themeId;
      site.themes.product = themeId;
      site.themes.thankYou = themeId;
      return { summary: `সব পেজের লেআউট থিম "${themeLabel}" করা হয়েছে` };
    }
    site.themes.home = themeId;
    return { summary: `হোম পেজের লেআউট থিম "${themeLabel}" করা হয়েছে` };
  }

  if (name === "create_landing_page") {
    const title = String(
      args.title || `${site.products[0]?.name || "স্পেশাল প্রোডাক্ট"} — ধামাকা অফার!`
    ).trim();
    const price = Number(args.price) || site.products[0]?.price || 1490;
    const compareAtPrice =
      Number(args.compareAtPrice) || Math.round(price * 1.35);
    const subtitle = String(
      args.subtitle ||
        "১০০% অরিজিনাল কোয়ালিটি গ্যারান্টি ও সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি সুবিধা!"
    );
    const slug = `${normalizeSlug(title)}-${Date.now().toString(36).slice(-4)}`;
    const heroImg =
      imageUrl ||
      String(args.heroImage || "") ||
      site.products[0]?.images[0] ||
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85";

    const benefits = Array.isArray(args.benefits) && args.benefits.length > 0
      ? args.benefits.map(String)
      : [
          "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি নিশ্চিতকরণ",
          "অগ্রিম ১ টাকাও লাগবে না — সম্পূর্ণ ক্যাশ অন ডেলিভারি সুবিধা",
          "সারাদেশে ২৪ থেকে ৭২ ঘণ্টায় এক্সপ্রেস হোম ডেলিভারি",
        ];

    const newLp: LandingPage = {
      id: `lp_${Date.now().toString(36)}`,
      slug,
      title,
      titleEn: String(args.titleEn || title),
      subtitle,
      subtitleEn: subtitle,
      heroImage: heroImg,
      productId: site.products[0]?.id,
      price,
      compareAtPrice,
      benefits,
      testimonials: [
        {
          name: "সাব্বির রহমান",
          location: "মিরপুর, ঢাকা",
          text: "মান সত্যিই অসাধারণ! যেমনটা ছবিতে দেখেছি ঠিক তেমনই পেয়েছি।",
          rating: 5,
        },
      ],
      faqs: [
        {
          q: "কীভাবে অর্ডার করবো?",
          a: "নিচের ফর্মে আপনার নাম, মোবাইল নাম্বার এবং পূর্ণ ঠিকানা লিখে অর্ডার কনফার্ম বাটনে চাপ দিন।",
        },
      ],
      urgencyMinutes: 35,
      views: 1,
      ordersCount: 0,
      lastVisitedAt: new Date().toISOString(),
      inactivityWarnedAt: null,
      keepConfirmed: true,
      status: "active",
      createdAt: new Date().toISOString(),
    };

    site.landingPages.unshift(newLp);
    return {
      summary: `নতুন ল্যান্ডিং পেজ "${newLp.title}" (৳${price}) তৈরি হয়েছে — লিংক: /s/${site.slug}/lp/${newLp.slug}`,
    };
  }

  if (name === "add_product") {
    const prodName = String(args.name || "নতুন স্পেশাল কালেকশন").trim();
    const price = Number(args.price) || 1290;
    const compareAtPrice =
      Number(args.compareAtPrice) || Math.round(price * 1.25);
    const category = String(args.category || site.categories[0] || "কালেকশন");
    const description = String(
      args.description ||
        `${prodName} — ১০০% প্রিমিয়াম কোয়ালিটি এবং দ্রুত হোম ডেলিভারি সুবিধা।`
    );

    const newProd: Product = {
      id: `prd_${Date.now().toString(36)}`,
      slug: `${normalizeSlug(prodName)}-${Date.now().toString(36).slice(-3)}`,
      name: prodName,
      nameEn: prodName,
      description,
      descriptionEn: description,
      price,
      compareAtPrice,
      category,
      images: [
        imageUrl ||
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      ],
      variants: [{ name: "Option", options: ["Standard", "Premium"] }],
      stock: Number(args.stock) || 50,
      lowStockThreshold: 5,
      productType: "physical",
      upsellProductIds: site.products[0] ? [site.products[0].id] : [],
      featured: true,
      badge: "নতুন",
    };

    if (!site.categories.includes(category)) {
      site.categories.push(category);
    }
    site.products.unshift(newProd);
    return {
      summary: `নতুন পণ্য "${newProd.name}" (৳${price}) ওয়েবসাইটে যুক্ত হয়েছে`,
    };
  }

  if (name === "update_store_settings") {
    const changes: string[] = [];
    if (args.bannerTitle) {
      site.bannerTitle = String(args.bannerTitle);
      site.bannerTitleEn = String(args.bannerTitle);
      changes.push(`ব্যানার শিরোনাম: "${site.bannerTitle}"`);
    }
    if (args.bannerSubtitle) {
      site.bannerSubtitle = String(args.bannerSubtitle);
      site.bannerSubtitleEn = String(args.bannerSubtitle);
      changes.push("ব্যানার সাব-টাইটেল আপডেট");
    }
    if (typeof args.insideDhakaCharge === "number") {
      site.deliveryCharges.insideDhaka = args.insideDhakaCharge;
      changes.push(`ঢাকায় ডেলিভারি ৳${args.insideDhakaCharge}`);
    }
    if (typeof args.outsideDhakaCharge === "number") {
      site.deliveryCharges.outsideDhaka = args.outsideDhakaCharge;
      changes.push(`ঢাকার বাইরে ডেলিভারি ৳${args.outsideDhakaCharge}`);
    }
    if (args.phone) {
      site.phone = String(args.phone);
      changes.push(`ফোন: ${site.phone}`);
    }
    if (args.whatsapp) {
      site.whatsapp = String(args.whatsapp);
      changes.push(`হোয়াটসঅ্যাপ: ${site.whatsapp}`);
    }
    return {
      summary:
        changes.length > 0
          ? `স্টোর সেটিংস আপডেট হয়েছে: ${changes.join(", ")}`
          : "স্টোর সেটিংস পরীক্ষা করা হয়েছে",
    };
  }

  if (name === "get_analytics_report") {
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayOrders = site.orders.filter((o) =>
      o.createdAt.startsWith(todayStr)
    );
    const totalRevenue = site.orders
      .filter((o) => o.orderStatus !== "cancelled")
      .reduce((s, o) => s + o.total, 0);
    const avgLoad =
      site.visits.length > 0
        ? Math.round(
            site.visits.reduce((s, v) => s + v.loadTimeMs, 0) /
              site.visits.length
          )
        : 390;
    const avgStay =
      site.visits.length > 0
        ? Math.round(
            site.visits.reduce((s, v) => s + v.stayDurationSec, 0) /
              site.visits.length
          )
        : 140;
    const incomplete = site.incompleteOrders.filter((i) => !i.recovered).length;

    return {
      summary: "লাইভ অর্ডার ও পারফরম্যান্স রিপোর্ট বিশ্লেষণ করা হয়েছে",
      data: JSON.stringify({
        storeName: site.name,
        todayOrders: todayOrders.length,
        totalOrders: site.orders.length,
        totalRevenueBdt: totalRevenue,
        incompleteOrders: incomplete,
        totalVisits: site.visits.length,
        avgLoadMs: avgLoad,
        avgStaySeconds: avgStay,
        totalProducts: site.products.length,
        totalLandingPages: site.landingPages.length,
      }),
    };
  }

  return { summary: `টুল "${name}" সম্পন্ন হয়েছে` };
}

const TOOL_SPECS = [
  {
    name: "build_website",
    description:
      "Rebuild or configure the user's entire website for a specific business category (ecommerce, healthcare for hospital/diagnostic/clinic/doctor, education for school/college/madrasa, hospitality for hotel/resort/travel, restaurant, realestate, wellness for salon/spa/gym, agency, dentist, portfolio, services) with matching catalog, banner, distinct brand color scheme, and Branded Mobile App.",
    parameters: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: [
            "ecommerce",
            "healthcare",
            "education",
            "hospitality",
            "restaurant",
            "realestate",
            "wellness",
            "agency",
            "dentist",
            "portfolio",
            "services",
          ],
        },
        brandName: { type: "string", description: "Optional new brand/store/hospital/institution name" },
        bannerTitle: { type: "string", description: "Optional custom Bangla hero headline" },
        bannerSubtitle: { type: "string", description: "Optional custom subtitle" },
      },
      required: ["category"],
    },
  },
  {
    name: "add_doctor",
    description:
      "Add a specialist doctor profile with degree, specialty, chamber schedule and visit fee to a Hospital, Diagnostic, or Clinic website.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", description: "Doctor full name" },
        degree: { type: "string", description: "Medical degrees e.g. MBBS, FCPS" },
        specialty: { type: "string", description: "Specialty e.g. Medicine, Cardiology, Dental" },
        visitFee: { type: "number", description: "Visit fee in BDT" },
        chamberSchedule: { type: "string", description: "Chamber hours" },
      },
      required: ["name", "specialty"],
    },
  },
  {
    name: "add_education_notice",
    description:
      "Add an academic notice (admission, exam routine, holiday, result) to a School, College, or Madrasa website notice board.",
    parameters: {
      type: "object",
      properties: {
        title: { type: "string", description: "Notice headline in Bangla or English" },
        badge: { type: "string", description: "Short badge like ভর্তি চলছে, পরীক্ষার রুটিন, জরুরি নোটিশ" },
        details: { type: "string", description: "Full notice details" },
      },
      required: ["title"],
    },
  },
  {
    name: "clone_reference_website",
    description:
      "Adapt and rebuild the user's website to match the visual vibe, layout theme, color palette, and messaging structure of a reference website URL the user provided.",
    parameters: {
      type: "object",
      properties: {
        url: { type: "string", description: "Reference website URL" },
        brandName: { type: "string", description: "Keep user's brand name or adapted name" },
        bannerTitle: { type: "string", description: "Inspired hero headline" },
        bannerSubtitle: { type: "string", description: "Inspired subtitle" },
        primaryColor: { type: "string", description: "Hex primary color like #0F172A" },
        backgroundColor: { type: "string", description: "Hex background color like #FFFFFF" },
        themeId: {
          type: "string",
          enum: ["glass", "minimal", "editorial", "noir", "bento", "brutalist", "organic", "flash"],
        },
      },
      required: ["url"],
    },
  },
  {
    name: "change_colors",
    description:
      "Change the client website's color theme using one of the 15 ready-made presets OR custom hex colors for primary, secondary, background, buttonBg, headerBg, footerBg.",
    parameters: {
      type: "object",
      properties: {
        presetId: {
          type: "string",
          description:
            "One of: royal_emerald, rose_cream, trust_blue_teal, warm_crimson_amber, indigo_coral, deep_plum_champagne, ocean_navy_mint, saffron_terracotta, midnight_sapphire, sage_sand, berry_blush, forest_copper, ocean_teal_coral, royal_burgundy, chocolate_caramel",
        },
        primary: { type: "string", description: "Hex color like #065F46" },
        secondary: { type: "string", description: "Hex color like #D97706" },
        background: { type: "string", description: "Hex color like #FFF8F9" },
        buttonBg: { type: "string", description: "Hex color for CTA buttons" },
        headerBg: { type: "string", description: "Hex color for header" },
        footerBg: { type: "string", description: "Hex color for footer" },
      },
    },
  },
  {
    name: "change_theme",
    description:
      "Switch layout style theme (glass, minimal, editorial, noir, bento, brutalist, organic, flash) for home, product, thankYou, or all pages.",
    parameters: {
      type: "object",
      properties: {
        themeId: {
          type: "string",
          enum: [
            "glass",
            "minimal",
            "editorial",
            "noir",
            "bento",
            "brutalist",
            "organic",
            "flash",
          ],
        },
        page: {
          type: "string",
          enum: ["home", "product", "thankYou", "all"],
        },
      },
      required: ["themeId"],
    },
  },
  {
    name: "create_landing_page",
    description:
      "Create a high-converting sales landing page for a product/offer with title, price, subtitle, and benefits.",
    parameters: {
      type: "object",
      properties: {
        title: { type: "string" },
        price: { type: "number" },
        compareAtPrice: { type: "number" },
        subtitle: { type: "string" },
        benefits: { type: "array", items: { type: "string" } },
      },
      required: ["title", "price"],
    },
  },
  {
    name: "add_product",
    description: "Add a new product or service to the store catalog.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string" },
        price: { type: "number" },
        compareAtPrice: { type: "number" },
        category: { type: "string" },
        description: { type: "string" },
        stock: { type: "number" },
      },
      required: ["name", "price"],
    },
  },
  {
    name: "update_store_settings",
    description:
      "Update store banner title/subtitle, delivery charges (inside/outside Dhaka), phone, or WhatsApp number.",
    parameters: {
      type: "object",
      properties: {
        bannerTitle: { type: "string" },
        bannerSubtitle: { type: "string" },
        insideDhakaCharge: { type: "number" },
        outsideDhakaCharge: { type: "number" },
        phone: { type: "string" },
        whatsapp: { type: "string" },
      },
    },
  },
  {
    name: "get_analytics_report",
    description:
      "Fetch live store orders, revenue, incomplete checkouts, visitor count, load speed, and stay duration.",
    parameters: {
      type: "object",
      properties: {},
    },
  },
];

const GEMINI_FREE_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
];

function isSafePublicUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith(".local")
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface ReferenceSiteBlueprint {
  url: string;
  title: string;
  description: string;
  headings: string[];
  themeColor?: string;
  inferredCategory: BusinessCategory;
  inferredTheme: ThemeId;
}

async function analyzeReferenceUrl(
  rawUrl: string
): Promise<ReferenceSiteBlueprint | null> {
  const safe = isSafePublicUrl(rawUrl);
  if (!safe) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    const res = await fetch(safe.toString(), {
      signal: controller.signal,
      headers: {
        "User-Agent": "WebgoriZimiAnalyzer/2.0 (+https://webgori-ecosystem.vercel.app)",
        Accept: "text/html,application/xhtml+xml",
      },
      cache: "no-store",
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const html = (await res.text()).slice(0, 180000);
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
    const themeColorMatch = html.match(
      /<meta[^>]+name=["']theme-color["'][^>]+content=["'](#[0-9a-fA-F]{6})["']/i
    );
    const hexColors = Array.from(
      new Set(html.match(/#[0-9a-fA-F]{6}/g) || [])
    ).filter(
      (c) =>
        c.toLowerCase() !== "#ffffff" &&
        c.toLowerCase() !== "#000000" &&
        c.toLowerCase() !== "#f8fafc"
    );
    const headingMatches = [...html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)]
      .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
      .filter((h) => h.length > 3 && h.length < 140)
      .slice(0, 6);

    const title = (titleMatch?.[1] || safe.hostname)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100);
    const description = (descMatch?.[1] || "").trim().slice(0, 220);
    const combinedText = `${title} ${description} ${headingMatches.join(" ")}`.toLowerCase();

    let inferredCategory: BusinessCategory = "ecommerce";
    for (const c of CATEGORY_KEYWORDS) {
      if (c.keywords.some((k) => combinedText.includes(k))) {
        inferredCategory = c.id;
        break;
      }
    }
    const inferredTheme: ThemeId =
      /dark|luxury|studio|agency|black/i.test(combinedText)
        ? "noir"
        : /school|college|madrasa|news|blog|editorial/i.test(combinedText)
        ? "editorial"
        : /minimal|clean|simple/i.test(combinedText)
        ? "minimal"
        : "bento";

    return {
      url: safe.toString(),
      title,
      description,
      headings: headingMatches,
      themeColor: themeColorMatch?.[1] || hexColors[0],
      inferredCategory,
      inferredTheme,
    };
  } catch {
    return null;
  }
}

async function extractImageInlinePart(
  imageUrl?: string
): Promise<{ inlineData: { mimeType: string; data: string } } | null> {
  if (!imageUrl) return null;
  const dataUriMatch = imageUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (dataUriMatch) {
    return {
      inlineData: {
        mimeType: dataUriMatch[1],
        data: dataUriMatch[2],
      },
    };
  }
  const safe = isSafePublicUrl(imageUrl);
  if (!safe) return null;
  try {
    const res = await fetch(safe.toString(), { cache: "no-store" });
    if (!res.ok) return null;
    const mimeType = res.headers.get("content-type")?.split(";")[0] || "image/jpeg";
    if (!mimeType.startsWith("image/")) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > 4 * 1024 * 1024) return null;
    return {
      inlineData: {
        mimeType,
        data: buf.toString("base64"),
      },
    };
  } catch {
    return null;
  }
}

async function tryGeminiToolCalling(params: {
  apiKey: string;
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
  history?: ZimiHistoryItem[];
  referenceBlueprint?: ReferenceSiteBlueprint | null;
}): Promise<ZimiActionResult | null> {
  const { apiKey, site, prompt, imageUrl, history, referenceBlueprint } = params;
  const systemInstruction = `You are Zimi (জিমি), an ultra-intelligent, warm, ChatGPT/Gemini-level AI assistant AND omnipotent website builder inside the Webgori platform for "${site.name}" (slug: ${site.slug}, category: ${site.category}).
Capabilities:
1. GENERAL CHAT & SOFTWARE EXPERT: Users can chat with you about ANYTHING — business ideas, marketing, coding, software guidance, daily questions, Bangla/English/Banglish conversation. Give thorough, genuinely helpful, accurate, human-like answers!
2. OMNIPOTENT WEBSITE BUILDER: Whenever the user asks to build/change their website (including Hospital/Diagnostic/Clinic via category="healthcare", School/College/Madrasa via category="education", Hotel/Resort via category="hospitality", Real Estate via category="realestate", Salon/Spa/Gym via category="wellness"), change colors, switch theme, create a landing page, add a product, add a doctor, add a school notice, clone a reference website URL, update delivery charges/banner/phone, or check live orders/analytics — IMMEDIATELY call the appropriate tool(s).
3. VISION (PRODUCT PHOTO): If the user attached a photo, CAREFULLY INSPECT the image to identify the exact product, design, target buyer, and realistic BDT price, then call create_landing_page (or add_product / build_website) with rich, persuasive Bangla copy tailored to what you see in the photo!
4. REFERENCE URL CLONING: If a reference website blueprint is provided below, call clone_reference_website (and build_website if category differs) to replicate its design vibe, color palette, and messaging structure for the user's brand.
Match the user's language (natural Bangla, Banglish, or English). Never sound robotic.`;

  const contents: Array<{ role: string; parts: Array<Record<string, unknown>> }> = [];
  if (Array.isArray(history)) {
    for (const h of history.slice(-10)) {
      if (!h.text?.trim()) continue;
      contents.push({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.text.slice(0, 1500) }],
      });
    }
  }

  let enrichedPrompt = prompt;
  if (referenceBlueprint) {
    enrichedPrompt += `\n\n[ANALYZED REFERENCE WEBSITE BLUEPRINT]\nURL: ${referenceBlueprint.url}\nTitle: ${referenceBlueprint.title}\nDescription: ${referenceBlueprint.description}\nHeadings: ${referenceBlueprint.headings.join(" | ")}\nDetected Theme Color: ${referenceBlueprint.themeColor || "none"}\nInferred Category: ${referenceBlueprint.inferredCategory}\nInferred Layout Theme: ${referenceBlueprint.inferredTheme}`;
  }

  const userParts: Array<Record<string, unknown>> = [{ text: enrichedPrompt }];
  const imgPart = await extractImageInlinePart(imageUrl);
  if (imgPart) {
    userParts.push(imgPart);
  } else if (imageUrl) {
    userParts[0] = { text: `${enrichedPrompt}\n[User attached a product image]` };
  }

  contents.push({ role: "user", parts: userParts });

  for (const model of GEMINI_FREE_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
            tools: [{ functionDeclarations: TOOL_SPECS }],
          }),
        }
      );

      if (!res.ok) continue;
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const actionsExecuted: string[] = [];
      const analyticsSnippets: string[] = [];
      let textReply = "";

      for (const part of parts) {
        if (part.functionCall) {
          const fnName = String(part.functionCall.name);
          const fnArgs = (part.functionCall.args || {}) as Record<string, unknown>;
          const outcome = runToolCall(site, fnName, fnArgs, imageUrl);
          actionsExecuted.push(outcome.summary);
          if (outcome.data) analyticsSnippets.push(outcome.data);
        }
        if (part.text) {
          textReply += part.text;
        }
      }

      if (actionsExecuted.length > 0) {
        if (analyticsSnippets.length > 0 && !textReply.trim()) {
          const stats = JSON.parse(analyticsSnippets[0]);
          textReply = `📊 **আপনার "${stats.storeName}" ওয়েবসাইটের লাইভ রিপোর্ট:**\n- **আজকের নতুন অর্ডার:** ${stats.todayOrders}টি (সর্বমোট: ${stats.totalOrders}টি)\n- **মোট বিক্রি:** ৳${Number(stats.totalRevenueBdt).toLocaleString()}\n- **অসম্পূর্ণ অর্ডার:** ${stats.incompleteOrders}টি\n- **ভিজিটর সেশন:** ${stats.totalVisits}জন • **গড় লোড স্পিড:** ${(stats.avgLoadMs / 1000).toFixed(2)} সেকেন্ড`;
        } else if (!textReply.trim()) {
          textReply = `✅ **জিমি AI আপনার নির্দেশ সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে সব পরিবর্তন সাথে সাথে আপডেট হয়ে গেছে!`;
        }
        return {
          reply: textReply.trim(),
          actionsExecuted,
          updatedSite: site,
          engineUsed: "gemini_tools",
        };
      }

      if (textReply.trim()) {
        return {
          reply: textReply.trim(),
          actionsExecuted: [],
          updatedSite: site,
          engineUsed: "gemini_tools",
        };
      }
    } catch {
      continue;
    }
  }
  return null;
}

async function tryGroqToolCalling(params: {
  apiKey: string;
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
  history?: ZimiHistoryItem[];
  referenceBlueprint?: ReferenceSiteBlueprint | null;
}): Promise<ZimiActionResult | null> {
  const { apiKey, site, prompt, imageUrl, history, referenceBlueprint } = params;
  const openAiTools = TOOL_SPECS.map((t) => ({
    type: "function",
    function: t,
  }));

  const historyMessages = (history || []).slice(-10).map((h) => ({
    role: h.role === "user" ? "user" : "assistant",
    content: h.text.slice(0, 1500),
  }));

  let userContent = imageUrl
    ? `${prompt}\n[User attached a product image]`
    : prompt;
  if (referenceBlueprint) {
    userContent += `\n[Reference Website Blueprint: URL=${referenceBlueprint.url}, Title=${referenceBlueprint.title}, Color=${referenceBlueprint.themeColor || "auto"}, Category=${referenceBlueprint.inferredCategory}, Theme=${referenceBlueprint.inferredTheme}]`;
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are Zimi (জিমি), a ChatGPT/Gemini-level general AI assistant AND omnipotent website builder for "${site.name}" (category: ${site.category}) on Webgori. You can answer ANY general question, business advice, or software support naturally in Bangla, Banglish, or English. Whenever the user asks to build/update their website (including School/College/Madrasa via category="education"), clone a reference URL, change colors, switch theme, create a landing page, add a product, or see orders/analytics, call the provided tools.`,
        },
        ...historyMessages,
        {
          role: "user",
          content: userContent,
        },
      ],
      tools: openAiTools,
      tool_choice: "auto",
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  const msg = data?.choices?.[0]?.message;
  if (!msg) return null;

  const actionsExecuted: string[] = [];
  const analyticsSnippets: string[] = [];

  if (Array.isArray(msg.tool_calls)) {
    for (const tc of msg.tool_calls) {
      const fnName = tc?.function?.name;
      let fnArgs: Record<string, unknown> = {};
      try {
        fnArgs = JSON.parse(tc?.function?.arguments || "{}");
      } catch {
        fnArgs = {};
      }
      if (fnName) {
        const outcome = runToolCall(site, fnName, fnArgs, imageUrl);
        actionsExecuted.push(outcome.summary);
        if (outcome.data) analyticsSnippets.push(outcome.data);
      }
    }
  }

  let reply = String(msg.content || "").trim();
  if (actionsExecuted.length > 0 && !reply) {
    if (analyticsSnippets.length > 0) {
      const stats = JSON.parse(analyticsSnippets[0]);
      reply = `📊 **আপনার "${stats.storeName}" ওয়েবসাইটের লাইভ রিপোর্ট:**\n- **আজকের নতুন অর্ডার:** ${stats.todayOrders}টি (সর্বমোট: ${stats.totalOrders}টি)\n- **মোট বিক্রি:** ৳${Number(stats.totalRevenueBdt).toLocaleString()}\n- **অসম্পূর্ণ অর্ডার:** ${stats.incompleteOrders}টি\n- **ভিজিটর সেশন:** ${stats.totalVisits}জন • **গড় লোড স্পিড:** ${(stats.avgLoadMs / 1000).toFixed(2)} সেকেন্ড`;
    } else {
      reply = `✅ **জিমি AI আপনার কাজ সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে পরিবর্তনগুলো সাথে সাথে আপডেট হয়ে গেছে!`;
    }
  }

  if (!reply && actionsExecuted.length === 0) return null;
  return {
    reply,
    actionsExecuted,
    updatedSite: site,
    engineUsed: "groq_tools",
  };
}

export async function executeZimiCommand(params: {
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
  history?: ZimiHistoryItem[];
  platformSettings?: PlatformSettings;
}): Promise<ZimiActionResult> {
  const site: StoreSite = JSON.parse(JSON.stringify(params.site));
  const rawPrompt = params.prompt.trim();
  const lower = rawPrompt.toLowerCase();

  // Detect any reference URL in the user's message so both LLM and Smart Engine can clone/inspire from it!
  const urlMatch = rawPrompt.match(/https?:\/\/[^\s"'<>]+/i);
  const referenceBlueprint = urlMatch?.[0]
    ? await analyzeReferenceUrl(urlMatch[0])
    : null;

  // 1. REAL LLM TOOL-CALLING FIRST (Gemini Free Multimodal API -> Groq Free API)
  const geminiKey =
    site.aiConfig.geminiApiKey ||
    params.platformSettings?.globalGeminiApiKey ||
    process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const llmResult = await tryGeminiToolCalling({
        apiKey: geminiKey,
        site,
        prompt: rawPrompt,
        imageUrl: params.imageUrl,
        history: params.history,
        referenceBlueprint,
      });
      if (llmResult) return llmResult;
    } catch {
      // Fallback gracefully
    }
  }

  const groqKey =
    site.aiConfig.groqApiKey ||
    params.platformSettings?.globalGroqApiKey ||
    process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const groqResult = await tryGroqToolCalling({
        apiKey: groqKey,
        site,
        prompt: rawPrompt,
        imageUrl: params.imageUrl,
        history: params.history,
        referenceBlueprint,
      });
      if (groqResult) return groqResult;
    } catch {
      // Fallback gracefully
    }
  }

  // 2. UPGRADED BUILT-IN SMART ENGINE FALLBACK (works even without API key!)
  const actionsExecuted: string[] = [];

  // Reference URL Cloning (works even without API key!)
  if (referenceBlueprint) {
    if (referenceBlueprint.inferredCategory !== site.category) {
      const built = runToolCall(site, "build_website", {
        category: referenceBlueprint.inferredCategory,
        brandName: site.name,
      });
      actionsExecuted.push(built.summary);
    }
    const cloned = runToolCall(site, "clone_reference_website", {
      url: referenceBlueprint.url,
      brandName: site.name,
      bannerTitle: referenceBlueprint.headings[0] || referenceBlueprint.title,
      bannerSubtitle: referenceBlueprint.description || site.bannerSubtitle,
      primaryColor: referenceBlueprint.themeColor,
      themeId: referenceBlueprint.inferredTheme,
    });
    actionsExecuted.push(cloned.summary);
    return {
      reply: `🌐 **রেফারেন্স ওয়েবসাইট (${referenceBlueprint.url}) অ্যানালাইসিস সম্পন্ন!**\n\nআমি ওই সাইটের ডিজাইন স্টাইল, হেডিং (${referenceBlueprint.headings[0] || referenceBlueprint.title}) এবং কালার প্যালেট অনুযায়ী আপনার **${site.name}** ওয়েবসাইটটি নতুনভাবে সাজিয়ে দিয়েছি।\n\nআরও কিছু বদলাতে চাইলে আমাকে বলুন অথবা সরাসরি সাইটের যেকোনো লেখায় ক্লিক করে (Framer Edit Mode) বদলে ফেলুন!`,
      actionsExecuted,
      updatedSite: site,
      engineUsed: "smart_engine",
    };
  }

  // Education Notice creation via Smart Engine
  if (/নোটিশ|notice|ভর্তি|admission|রুটিন|routine/i.test(rawPrompt) && /যোগ|দাও|add|publish|প্রকাশ/i.test(rawPrompt)) {
    const out = runToolCall(site, "add_education_notice", {
      title: rawPrompt.replace(/নোটিশ যোগ করো|add notice|যোগ করো/gi, "").trim() || "নতুন জরুরি একাডেমিক নোটিশ",
      badge: /ভর্তি|admission/i.test(rawPrompt) ? "ভর্তি চলছে" : /রুটিন|routine/i.test(rawPrompt) ? "পরীক্ষার রুটিন" : "জরুরি নোটিশ",
    });
    actionsExecuted.push(out.summary);
  }

  // Analytics / Orders / Performance
  if (
    /কয়টা অর্ডার|কয়টা অর্ডার|অর্ডার কয়টা|অর্ডার এসেছে|how many order|performance|পারফরম্যান্স|পারফরমেন্স|ড্যাশবোর্ড|ভিজিটর|লোড|রিপোর্ট|sales|বিক্রি/i.test(
      rawPrompt
    )
  ) {
    const out = runToolCall(site, "get_analytics_report", {});
    const stats = JSON.parse(out.data || "{}");
    return {
      reply: `📊 **আপনার "${stats.storeName}" ওয়েবসাইটের লাইভ রিপোর্ট:**\n- **আজকের নতুন অর্ডার:** ${stats.todayOrders}টি (সর্বমোট অর্ডার: ${stats.totalOrders}টি)\n- **মোট বিক্রি:** ৳${Number(stats.totalRevenueBdt).toLocaleString()}\n- **অসম্পূর্ণ (Incomplete) অর্ডার:** ${stats.incompleteOrders}টি\n- **মোট ভিজিটর সেশন:** ${stats.totalVisits}জন\n- **গড় লোড স্পিড:** মাত্র ${(stats.avgLoadMs / 1000).toFixed(2)} সেকেন্ড (${stats.avgLoadMs}ms)\n- **ভিজিটর গড়ে থাকছে:** ${Math.floor(stats.avgStaySeconds / 60)} মিনিট ${stats.avgStaySeconds % 60} সেকেন্ড।`,
      actionsExecuted: [out.summary],
      updatedSite: site,
      engineUsed: "smart_engine",
    };
  }

  const wantsAddProduct =
    /প্রোডাক্ট যোগ|পণ্য যোগ|add product|নতুন প্রোডাক্ট|নতুন পণ্য/i.test(rawPrompt);

  // Landing Page creation (don't hijack explicit "add product" requests with an image)
  if (
    /ল্যান্ডিং পেজ|landing page|ফানেল|funnel/i.test(rawPrompt) ||
    (Boolean(params.imageUrl) && !wantsAddProduct)
  ) {
    const detectedPrice =
      parseBengaliOrEnglishNumber(rawPrompt) ||
      site.products[0]?.price ||
      1490;
    const cleanTitle = rawPrompt
      .replace(
        /ল্যান্ডিং পেজ|বানাও|বানিয়ে দাও|তৈরি করো|create a|landing page|for|at|\d+|[০-৯]+|টাকা|bdt/gi,
        ""
      )
      .trim();
    const lpTitle =
      cleanTitle.length > 3
        ? `${cleanTitle} — স্পেশাল ধামাকা অফার!`
        : `${site.products[0]?.name || "প্রিমিয়াম স্পেশাল প্রোডাক্ট"} — সীমিত সময়ের অফার!`;
    const out = runToolCall(
      site,
      "create_landing_page",
      { title: lpTitle, price: detectedPrice },
      params.imageUrl
    );
    actionsExecuted.push(out.summary);
    return {
      reply: `✨ আমি আপনার জন্য একটি হাই-কনভার্টিং নতুন **ল্যান্ডিং পেজ** তৈরি করে লাইভ করে দিয়েছি!\n- ${out.summary}\n\nআপনি **Manage Website -> ল্যান্ডিং পেজ** ট্যাব থেকে যেকোনো লেখা, ছবি বা দাম এডিটও করতে পারবেন!`,
      actionsExecuted,
      updatedSite: site,
      engineUsed: "smart_engine",
    };
  }

  // Full Website Rebuild FIRST so subsequent color/theme requests are NOT overwritten
  if (
    /ওয়েবসাইট বানাও|ওয়েবসাইট বানাও|স্টোর বানাও|সাইট বানাও|build.*website|build.*store|create.*website|create.*store/i.test(
      rawPrompt
    )
  ) {
    const matchedCat =
      CATEGORY_KEYWORDS.find((ck) =>
        ck.keywords.some((kw) => lower.includes(kw))
      ) || CATEGORY_KEYWORDS[5];
    const nameMatch = rawPrompt.match(/(?:নামে|called|named)\s+([^\s,.]+)/i);
    const out = runToolCall(site, "build_website", {
      category: matchedCat.id,
      brandName: nameMatch?.[1],
    });
    actionsExecuted.push(out.summary);
  }

  // Color Theme / Brand Color Switching
  if (/কালার|রং|রঙ|color|colour|palette|প্যালেট|rose|emerald|crimson|indigo|blue|green|red|pink|purple|gold|teal|orange|লাল|নীল|সবুজ|গোলাপি|বেগুনি|সোনালী|কমলা/i.test(rawPrompt)) {
    const hexMatch = rawPrompt.match(/#[0-9A-Fa-f]{6}/g);
    if (hexMatch && hexMatch.length > 0) {
      const out = runToolCall(site, "change_colors", {
        primary: hexMatch[0],
        buttonBg: hexMatch[0],
        secondary: hexMatch[1] || undefined,
      });
      actionsExecuted.push(out.summary);
    } else {
      const matchedColor = COLOR_KEYWORD_MAP.find((cm) =>
        cm.keywords.some((kw) => lower.includes(kw))
      );
      if (matchedColor) {
        const out = runToolCall(site, "change_colors", {
          presetId: matchedColor.presetId,
        });
        actionsExecuted.push(out.summary);
      }
    }
  }

  // Layout Theme Switching
  for (const tk of THEME_KEYWORDS) {
    if (tk.keywords.some((kw) => lower.includes(kw))) {
      const page = /প্রোডাক্ট|product/i.test(rawPrompt)
        ? "product"
        : /থ্যাংক|thank/i.test(rawPrompt)
        ? "thankYou"
        : "home";
      const out = runToolCall(site, "change_theme", { themeId: tk.id, page });
      actionsExecuted.push(out.summary);
      break;
    }
  }

  // Add Product
  if (wantsAddProduct) {
    const price = parseBengaliOrEnglishNumber(rawPrompt) || 1290;
    const cleanedName =
      rawPrompt
        .replace(
          /প্রোডাক্ট যোগ করো|পণ্য যোগ করো|নতুন প্রোডাক্ট|নতুন পণ্য|add product|টাকায়|টাকায়|টাকা|\d+|[০-৯]+|bdt/gi,
          ""
        )
        .trim() || "স্পেশাল নতুন কালেকশন";
    const out = runToolCall(
      site,
      "add_product",
      { name: cleanedName, price },
      params.imageUrl
    );
    actionsExecuted.push(out.summary);
  }

  // Banner / Delivery Charge
  if (
    /ব্যানার|হেডলাইন|banner|headline/i.test(rawPrompt) &&
    actionsExecuted.length === 0
  ) {
    const quoted = rawPrompt.match(/["'“”](.+?)["'“”]/);
    const nextBanner =
      quoted?.[1] ||
      rawPrompt
        .replace(
          /ব্যানার|হেডলাইন|পরিবর্তন|চেঞ্জ|করো|দাও|update|change|banner|text|to/gi,
          ""
        )
        .trim();
    if (nextBanner.length > 2) {
      const out = runToolCall(site, "update_store_settings", {
        bannerTitle: nextBanner,
      });
      actionsExecuted.push(out.summary);
    }
  }

  if (/ডেলিভারি চার্জ|delivery charge/i.test(rawPrompt)) {
    const charge = parseBengaliOrEnglishNumber(rawPrompt);
    if (charge !== null) {
      const out = runToolCall(
        site,
        "update_store_settings",
        /বাইরে|outside/i.test(rawPrompt)
          ? { outsideDhakaCharge: charge }
          : { insideDhakaCharge: charge }
      );
      actionsExecuted.push(out.summary);
    }
  }

  if (actionsExecuted.length > 0) {
    return {
      reply: `✅ **জিমি (Zimi) আপনার নির্দেশ সফলভাবে সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে পরিবর্তনগুলো সাথে সাথে আপডেট হয়ে গেছে! আর কিছু পরিবর্তন করতে চান?`,
      actionsExecuted,
      updatedSite: site,
      engineUsed: "smart_engine",
    };
  }

  const availableThemeNames = THEME_CATALOG.map((t) => t.nameBn).join(", ");
  return {
    reply: `হ্যালো! আমি **জিমি (Zimi)** 🤖 — আপনার **${site.name}** ওয়েবসাইটের এআই সহকারী।\n\nআপনি আমাকে ভয়েসে বা লিখে সরাসরি যেকোনো কাজ করতে বলতে পারেন, যেমন:\n- *"ওয়েবসাইটের কালার Rose & Cream / লাল-সোনালী / নীল করে দাও"*\n- *"আমার জন্য রেস্টুরেন্ট / ক্লিনিক / ফ্যাশন ওয়েবসাইট বানাও"*\n- *"হোম পেজে বেন্টো বা গ্লাস থিম দাও"* (${availableThemeNames})\n- *"১৪৯০ টাকায় প্রিমিয়াম পাঞ্জাবি নতুন পণ্য যোগ করো"*\n- *"১২৯০ টাকায় একটি স্পেশাল ল্যান্ডিং পেজ বানাও"*\n- *"আজকে কয়টা অর্ডার এসেছে এবং পারফরম্যান্স কেমন?"*`,
    actionsExecuted: [],
    updatedSite: site,
    engineUsed: "smart_engine",
  };
}

/**
 * Generates an accurate customer auto-reply for Messenger, WhatsApp & Storefront Chat
 * using Custom Training Instructions + Live Product Catalog + Synced Google Docs/Sheets RAG + Gemini/Groq!
 */
export async function generateCustomerInboxReply(params: {
  site: StoreSite;
  customerMessage: string;
  platformSettings?: PlatformSettings;
}): Promise<string> {
  const { site, customerMessage, platformSettings } = params;
  const lower = customerMessage.toLowerCase();

  const ragSnippets = site.aiConfig.knowledgeSources
    .map((ks) => `[${ks.title}]: ${ks.syncedContent}`)
    .join("\n");

  const catalogText = site.products
    .map((p) => `- ${p.name} (${p.nameEn}): ৳${p.price}, Stock: ${p.stock}`)
    .join("\n");

  const systemContext = `You are customer support AI for "${site.name}".
Merchant Rules: ${site.aiConfig.customInstructions}
Delivery Charges: Inside Dhaka ৳${site.deliveryCharges.insideDhaka}, Sub-Dhaka ৳${site.deliveryCharges.subDhaka}, Outside Dhaka ৳${site.deliveryCharges.outsideDhaka}.
Live Products:\n${catalogText}
Synced Google Docs/Sheets Info:\n${ragSnippets.slice(0, 4000)}
Reply warmly, accurately, and concisely in natural Bangla.`;

  // Try Gemini Free API first
  const geminiKey =
    site.aiConfig.geminiApiKey ||
    platformSettings?.globalGeminiApiKey ||
    process.env.GEMINI_API_KEY;
  if (geminiKey) {
    for (const model of GEMINI_FREE_MODELS) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemContext }] },
              contents: [{ role: "user", parts: [{ text: customerMessage }] }],
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt) return txt.trim();
        }
      } catch {
        continue;
      }
    }
  }

  // Try Groq Free API next
  const groqKey =
    site.aiConfig.groqApiKey ||
    platformSettings?.globalGroqApiKey ||
    process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemContext },
            { role: "user", content: customerMessage },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const txt = data?.choices?.[0]?.message?.content;
        if (txt) return txt.trim();
      }
    } catch {
      // Fallback to built-in RAG
    }
  }

  // Built-in Google Sheet / Doc RAG match
  if (ragSnippets.trim().length > 0) {
    const lines = ragSnippets
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const relevantLine = lines.find((line) =>
      customerMessage
        .split(/\s+/)
        .some(
          (word) =>
            word.length > 3 && line.toLowerCase().includes(word.toLowerCase())
        )
    );
    if (relevantLine) {
      return `আসসালামু আলাইকুম! আমাদের "${site.name}" তথ্যানুযায়ী: ${relevantLine}। ডেলিভারি চার্জ ঢাকার ভেতরে ৳${site.deliveryCharges.insideDhaka} এবং ঢাকার বাইরে ৳${site.deliveryCharges.outsideDhaka}। অর্ডার করতে আপনার নাম, ঠিকানা ও ফোন নাম্বারটি দিন!`;
    }
  }

  const matchedProduct = site.products.find(
    (p) =>
      lower.includes(p.name.toLowerCase()) ||
      lower.includes(p.nameEn.toLowerCase()) ||
      p.name
        .split(/\s+/)
        .some((w) => w.length > 3 && lower.includes(w.toLowerCase()))
  );

  if (matchedProduct) {
    return `আসসালামু আলাইকুম! আমাদের **"${matchedProduct.name}"** বর্তমানে স্টকে আছে (${matchedProduct.stock}টি অবশিষ্ট)। এর অফার মূল্য মাত্র **৳${matchedProduct.price}**। ঢাকার ভেতরে ডেলিভারি ৳${site.deliveryCharges.insideDhaka} এবং ঢাকার বাইরে ৳${site.deliveryCharges.outsideDhaka} (ক্যাশ অন ডেলিভারি)। আপনি কি অর্ডারটি কনফার্ম করতে চান?`;
  }

  if (/ডেলিভারি|delivery|চার্জ|কুরিয়ার/i.test(customerMessage)) {
    return `আসসালামু আলাইকুম! আমাদের ডেলিভারি চার্জ ঢাকার ভেতরে মাত্র ৳${site.deliveryCharges.insideDhaka}, সাব-ঢাকায় ৳${site.deliveryCharges.subDhaka} এবং ঢাকার বাইরে সারাদেশে ৳${site.deliveryCharges.outsideDhaka}। পণ্য হাতে পেয়ে দেখে টাকা পরিশোধ করতে পারবেন!`;
  }

  const topItems = site.products
    .slice(0, 3)
    .map((p) => `${p.name} (৳${p.price})`)
    .join(", ");

  return `আসসালামু আলাইকুম! **${site.name}**-এ আপনাকে স্বাগতম। আমাদের জনপ্রিয় কালেকশনগুলো হলো: ${topItems}। ঢাকার ভেতরে ডেলিভারি ৳${site.deliveryCharges.insideDhaka} এবং ঢাকার বাইরে ৳${site.deliveryCharges.outsideDhaka}। কোন পণ্যটি সম্পর্কে বিস্তারিত জানতে চান বলুন, আমি সাথে সাথে সাহায্য করছি!`;
}
