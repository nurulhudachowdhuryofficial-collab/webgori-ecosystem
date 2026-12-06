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
  COLOR_THEME_PACKS,
  getDefaultColorScheme,
  THEME_CATALOG,
} from "./presets";
import { normalizeSlug } from "./slug";

export interface ZimiActionResult {
  reply: string;
  actionsExecuted: string[];
  updatedSite: StoreSite;
  engineUsed?: "gemini_tools" | "groq_tools" | "smart_engine";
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
  { keywords: ["dentist", "clinic", "doctor", "ডেন্টিস্ট", "ডাক্তার", "ক্লিনিক", "দাঁত"], id: "dentist", label: "ডেন্টিস্ট ও ক্লিনিক" },
  { keywords: ["agency", "marketing", "seo", "এজেন্সি", "মার্কেটিং", "এসইও"], id: "agency", label: "ডিজিটাল মার্কেটিং এজেন্সি" },
  { keywords: ["portfolio", "পোর্টফোলিও", "ফ্রিল্যান্সার"], id: "portfolio", label: "পোর্টফোলিও" },
  { keywords: ["restaurant", "food", "kitchen", "রেস্টুরেন্ট", "খাবার", "ফুড"], id: "restaurant", label: "রেস্টুরেন্ট ও ক্লাউড কিচেন" },
  { keywords: ["course", "service", "coaching", "কোর্স", "সার্ভিস", "কনসালটেন্সি"], id: "services", label: "সার্ভিস ও কোর্স" },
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
      "agency",
      "dentist",
      "portfolio",
      "restaurant",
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

    return {
      summary: `"${site.name}" (${cat}) ক্যাটাগরির সম্পূর্ণ ওয়েবসাইট, ব্যানার, প্রোডাক্ট ও মানানসই ব্র্যান্ড কালার সাজানো হয়েছে`,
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
      "Rebuild or configure the user's entire website for a specific business category (ecommerce, agency, dentist, portfolio, restaurant, services) with matching products, banner, and distinct brand color scheme.",
    parameters: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: [
            "ecommerce",
            "agency",
            "dentist",
            "portfolio",
            "restaurant",
            "services",
          ],
        },
        brandName: { type: "string", description: "Optional new brand/store name" },
        bannerTitle: { type: "string", description: "Optional custom Bangla hero headline" },
      },
      required: ["category"],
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

async function tryGeminiToolCalling(params: {
  apiKey: string;
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
}): Promise<ZimiActionResult | null> {
  const { apiKey, site, prompt, imageUrl } = params;
  const systemInstruction = `You are Zimi (জিমি), the super-intelligent AI website builder & business assistant for "${site.name}" (slug: ${site.slug}, category: ${site.category}) on the Webgori platform.
Understand natural Bangla, Banglish, and English.
ALWAYS call one or more of the provided tools whenever the user asks to build/change their website, change colors, switch theme, create a landing page, add a product, update delivery charge/banner/phone, or check orders/analytics.
If an image was attached by the user, prefer calling create_landing_page or add_product.
Always respond in warm, friendly, non-technical natural Bangla.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: imageUrl
                  ? `${prompt}\n[User attached a product image]`
                  : prompt,
              },
            ],
          },
        ],
        tools: [{ functionDeclarations: TOOL_SPECS }],
      }),
    }
  );

  if (!res.ok) return null;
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
      textReply = `✅ **জিমি AI (Gemini Tool-Calling) আপনার নির্দেশ সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে সব পরিবর্তন সাথে সাথে আপডেট হয়ে গেছে!`;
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
  return null;
}

async function tryGroqToolCalling(params: {
  apiKey: string;
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
}): Promise<ZimiActionResult | null> {
  const { apiKey, site, prompt, imageUrl } = params;
  const openAiTools = TOOL_SPECS.map((t) => ({
    type: "function",
    function: t,
  }));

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
          content: `You are Zimi (জিমি), the super-intelligent AI website builder for "${site.name}" (category: ${site.category}) on Webgori. Use tool calls whenever the user asks to build a site, change colors, switch theme, create a landing page, add a product, update settings, or see orders/analytics. Reply warmly in natural Bangla.`,
        },
        {
          role: "user",
          content: imageUrl
            ? `${prompt}\n[User attached a product image]`
            : prompt,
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
      reply = `✅ **জিমি AI (Groq Tool-Calling) আপনার কাজ সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে পরিবর্তনগুলো সাথে সাথে আপডেট হয়ে গেছে!`;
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
  platformSettings?: PlatformSettings;
}): Promise<ZimiActionResult> {
  const site: StoreSite = JSON.parse(JSON.stringify(params.site));
  const rawPrompt = params.prompt.trim();
  const lower = rawPrompt.toLowerCase();

  // 1. REAL LLM TOOL-CALLING FIRST (Gemini Free API -> Groq Free API)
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
      });
      if (groqResult) return groqResult;
    } catch {
      // Fallback gracefully
    }
  }

  // 2. UPGRADED BUILT-IN SMART ENGINE FALLBACK (works even without API key!)
  const actionsExecuted: string[] = [];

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
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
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
      // Fallback to Groq or built-in RAG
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
