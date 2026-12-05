import {
  BusinessCategory,
  LandingPage,
  Product,
  StoreSite,
  ThemeId,
} from "./types";
import { buildCategoryStarterProducts, THEME_CATALOG } from "./presets";
import { normalizeSlug } from "./slug";

export interface ZimiActionResult {
  reply: string;
  actionsExecuted: string[];
  updatedSite: StoreSite;
}

const THEME_KEYWORDS: { keywords: string[]; id: ThemeId; label: string }[] = [
  { keywords: ["glass", "গ্লাস", "কাঁচ"], id: "glass", label: "গ্লাস ইউআই (Glass UI)" },
  { keywords: ["minimal", "মিনিমাল", "সিম্পল"], id: "minimal", label: "আলট্রা মিনিমাল (Minimal)" },
  { keywords: ["wordpress", "editorial", "ওয়ার্ডপ্রেস", "ক্লাসিক"], id: "editorial", label: "ওয়ার্ডপ্রেস ক্লাসিক (Editorial)" },
  { keywords: ["noir", "black", "dark", "luxury", "কালো", "লাক্সারি", "ডার্ক"], id: "noir", label: "পিওর ব্ল্যাক লাক্সারি (Noir)" },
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
  { keywords: ["ecommerce", "shop", "store", "watch", "panjabi", "fashion", "ইকমার্স", "ই-কমার্স", "দোকান", "শপ", "ঘড়ি", "পাঞ্জাবি", "পোশাক"], id: "ecommerce", label: "ই-কমার্স স্টোর" },
];

function parseBengaliOrEnglishNumber(text: string): number | null {
  const bnDigits = "০১২৩৪৫৬৭৮৯";
  const converted = text.replace(/[০-৯]/g, (d) =>
    String(bnDigits.indexOf(d))
  );
  const match = converted.match(/(\d{2,6})/);
  return match ? Number(match[1]) : null;
}

export async function executeZimiCommand(params: {
  site: StoreSite;
  prompt: string;
  imageUrl?: string;
}): Promise<ZimiActionResult> {
  const site: StoreSite = JSON.parse(JSON.stringify(params.site));
  const rawPrompt = params.prompt.trim();
  const lower = rawPrompt.toLowerCase();
  const actionsExecuted: string[] = [];

  // 1. Analytics / Orders / Performance query
  if (
    /কয়টা অর্ডার|কয়টা অর্ডার|অর্ডার কয়টা|অর্ডার এসেছে|how many order|performance|পারফরম্যান্স|পারফরমেন্স|ড্যাশবোর্ড|ভিজিটর|লোড| রিপোর্ট|sales|বিক্রি/i.test(
      rawPrompt
    )
  ) {
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayOrders = site.orders.filter((o) =>
      o.createdAt.startsWith(todayStr)
    );
    const totalRevenue = site.orders.reduce((s, o) => s + o.total, 0);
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

    return {
      reply: `📊 **আপনার "${site.name}" ওয়েবসাইটের লাইভ রিপোর্ট:**\n- **আজকের নতুন অর্ডার:** ${todayOrders.length}টি (সর্বমোট অর্ডার: ${site.orders.length}টি)\n- **মোট বিক্রি:** ৳${totalRevenue.toLocaleString()}\n- **অসম্পূর্ণ (Incomplete) অর্ডার:** ${site.incompleteOrders.filter((i) => !i.recovered).length}টি\n- **মোট ভিজিটর সেশন:** ${site.visits.length}জন\n- **গড় লোড স্পিড:** মাত্র ${(avgLoad / 1000).toFixed(2)} সেকেন্ড (${avgLoad}ms — সুপার ফাস্ট!)\n- **ভিজিটর গড়ে থাকছে:** ${Math.floor(avgStay / 60)} মিনিট ${avgStay % 60} সেকেন্ড।\n\nআপনি চাইলে আমাকে ভয়েসে বা লিখে বলতে পারেন নতুন ল্যান্ডিং পেজ বানাতে, থিম বদলাতে বা নতুন পণ্য যোগ করতে!`,
      actionsExecuted: ["ড্যাশবোর্ড ও অর্ডার পারফরম্যান্স বিশ্লেষণ করা হয়েছে"],
      updatedSite: site,
    };
  }

  // 2. Landing Page creation (with optional uploaded product photo!)
  if (
    Boolean(params.imageUrl) ||
    /ল্যান্ডিং পেজ|landing page|ফানেল|funnel/i.test(rawPrompt)
  ) {
    const detectedPrice =
      parseBengaliOrEnglishNumber(rawPrompt) ||
      site.products[0]?.price ||
      1490;
    const cleanTitle = rawPrompt
      .replace(/ল্যান্ডিং পেজ|বানাও|বানিয়ে দাও|তৈরি করো|create a|landing page|for|at|\d+|[০-৯]+|টাকা|bdt/gi, "")
      .trim();
    const lpTitle =
      cleanTitle.length > 3
        ? `${cleanTitle} — স্পেশাল ধামাকা অফার!`
        : `${site.products[0]?.name || "প্রিমিয়াম স্পেশাল প্রোডাক্ট"} — সীমিত সময়ের অফার!`;
    const slug = `${normalizeSlug(cleanTitle || "ai-offer")}-${Date.now().toString(36).slice(-4)}`;
    const heroImg =
      params.imageUrl ||
      site.products[0]?.images[0] ||
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85";

    const newLp: LandingPage = {
      id: `lp_${Date.now().toString(36)}`,
      slug,
      title: lpTitle,
      titleEn: cleanTitle.length > 3 ? `${cleanTitle} — Exclusive Flash Deal` : "Exclusive Special Offer",
      subtitle:
        "১০০% প্রিমিয়াম কোয়ালিটি গ্যারান্টি, সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি—পণ্য হাতে পেয়ে দেখে মূল্য পরিশোধ করুন!",
      subtitleEn:
        "100% authentic quality guarantee with fast nationwide Cash on Delivery.",
      heroImage: heroImg,
      productId: site.products[0]?.id,
      price: detectedPrice,
      compareAtPrice: Math.round(detectedPrice * 1.35),
      benefits: [
        "১০০% অরিজিনাল ও প্রিমিয়াম কোয়ালিটি নিশ্চিতকরণ",
        "অগ্রিম ১ টাকাও লাগবে না — সম্পূর্ণ ক্যাশ অন ডেলিভারি সুবিধা",
        "সারাদেশে ২৪ থেকে ৭২ ঘণ্টায় এক্সপ্রেস হোম ডেলিভারি",
      ],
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
    actionsExecuted.push(`নতুন ল্যান্ডিং পেজ তৈরি হয়েছে (/s/${site.slug}/lp/${newLp.slug}) — মূল্য ৳${detectedPrice}`);

    return {
      reply: `✨ আমি আপনার জন্য একটি হাই-কনভার্টিং নতুন **ল্যান্ডিং পেজ** তৈরি করে লাইভ করে দিয়েছি!\n- **শিরোনাম:** ${newLp.title}\n- **অফার মূল্য:** ৳${newLp.price} (রেগুলার মূল্য: ৳${newLp.compareAtPrice})\n- **লিংক:** \`/s/${site.slug}/lp/${newLp.slug}\`\n\nআপনি **ল্যান্ডিং পেজ** ট্যাব থেকে যেকোনো লেখা, ছবি বা দাম নিজের মতো এডিটও করতে পারবেন!`,
      actionsExecuted,
      updatedSite: site,
    };
  }

  // 3. Theme Switching (Home, Product, Thank You, or All)
  for (const tk of THEME_KEYWORDS) {
    if (tk.keywords.some((kw) => lower.includes(kw))) {
      const targetProduct = /প্রোডাক্ট|product/i.test(rawPrompt);
      const targetThankYou = /থ্যাংক|thank/i.test(rawPrompt);
      const targetHome = /হোম|home/i.test(rawPrompt);

      if (targetProduct) {
        site.themes.product = tk.id;
        actionsExecuted.push(`প্রোডাক্ট পেজের থিম "${tk.label}" করা হয়েছে`);
      } else if (targetThankYou) {
        site.themes.thankYou = tk.id;
        actionsExecuted.push(`থ্যাংক ইউ পেজের থিম "${tk.label}" করা হয়েছে`);
      } else if (targetHome) {
        site.themes.home = tk.id;
        actionsExecuted.push(`হোম পেজের থিম "${tk.label}" করা হয়েছে`);
      } else {
        site.themes.home = tk.id;
        actionsExecuted.push(`ওয়েবসাইটের মূল থিম "${tk.label}"-এ পরিবর্তন করা হয়েছে`);
      }
      break;
    }
  }

  // 4. Full Website Category / Store Rebuild via AI Prompt
  if (
    /ওয়েবসাইট বানাও|ওয়েবসাইট বানাও|স্টোর বানাও|সাইট বানাও|build.*website|build.*store|create.*website|create.*store/i.test(
      rawPrompt
    )
  ) {
    const matchedCat =
      CATEGORY_KEYWORDS.find((ck) =>
        ck.keywords.some((kw) => lower.includes(kw))
      ) || CATEGORY_KEYWORDS[5];

    const starter = buildCategoryStarterProducts(matchedCat.id);
    site.category = matchedCat.id;
    site.categories = starter.categories;
    site.products = starter.products;
    site.bannerTitle = starter.bannerTitle;
    site.bannerTitleEn = starter.bannerTitleEn;
    site.bannerSubtitle = starter.bannerSubtitle;
    site.bannerSubtitleEn = starter.bannerSubtitleEn;
    site.bannerImage = starter.bannerImage;

    // Extract custom brand name if mentioned
    const nameMatch = rawPrompt.match(/(?:নামে|called|named)\s+([^\s,.]+)/i);
    if (nameMatch?.[1]) {
      site.name = nameMatch[1];
      site.nameEn = nameMatch[1];
      site.logoText = nameMatch[1];
    }

    actionsExecuted.push(
      `"${matchedCat.label}" ক্যাটাগরির পূর্ণাঙ্গ ওয়েবসাইট, ব্যানার ও প্রোডাক্ট সাজানো হয়েছে`
    );
  }

  // 5. Add New Product via AI
  if (/প্রোডাক্ট যোগ|পণ্য যোগ|add product|নতুন প্রোডাক্ট|নতুন পণ্য/i.test(rawPrompt)) {
    const price = parseBengaliOrEnglishNumber(rawPrompt) || 1290;
    const cleanedName = rawPrompt
      .replace(/প্রোডাক্ট যোগ করো|পণ্য যোগ করো|নতুন প্রোডাক্ট|নতুন পণ্য|add product|টাকায়|টাকায়|টাকা|\d+|[০-৯]+|bdt/gi, "")
      .trim() || "স্পেশাল নতুন কালেকশন";

    const newProd: Product = {
      id: `prd_${Date.now().toString(36)}`,
      slug: `${normalizeSlug(cleanedName)}-${Date.now().toString(36).slice(-3)}`,
      name: cleanedName,
      nameEn: cleanedName,
      description: `${cleanedName} — প্রিমিয়াম কোয়ালিটি এবং দ্রুত হোম ডেলিভারি সুবিধা।`,
      descriptionEn: `${cleanedName} — Authentic quality with fast delivery.`,
      price,
      compareAtPrice: Math.round(price * 1.25),
      category: site.categories[0] || "কালেকশন",
      images: [
        params.imageUrl ||
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      ],
      variants: [{ name: "Option", options: ["Standard", "Premium"] }],
      stock: 50,
      lowStockThreshold: 5,
      productType: "physical",
      upsellProductIds: site.products[0] ? [site.products[0].id] : [],
      featured: true,
      badge: "নতুন",
    };
    site.products.unshift(newProd);
    actionsExecuted.push(`নতুন পণ্য "${newProd.name}" (৳${price}) ওয়েবসাইটে যুক্ত হয়েছে`);
  }

  // 6. Banner / Delivery Charge / Phone updates
  if (/ব্যানার|হেডলাইন|banner|headline/i.test(rawPrompt) && actionsExecuted.length === 0) {
    const quoted = rawPrompt.match(/["'“”](.+?)["'“”]/);
    const nextBanner =
      quoted?.[1] ||
      rawPrompt
        .replace(/ব্যানার|হেডলাইন|পরিবর্তন|চেঞ্জ|করো|দাও|update|change|banner|text|to/gi, "")
        .trim();
    if (nextBanner.length > 2) {
      site.bannerTitle = nextBanner;
      site.bannerTitleEn = nextBanner;
      actionsExecuted.push(`হোম ব্যানারের শিরোনাম আপডেট করা হয়েছে: "${nextBanner}"`);
    }
  }

  if (/ডেলিভারি চার্জ|delivery charge/i.test(rawPrompt)) {
    const charge = parseBengaliOrEnglishNumber(rawPrompt);
    if (charge !== null) {
      if (/বাইরে|outside/i.test(rawPrompt)) {
        site.deliveryCharges.outsideDhaka = charge;
        actionsExecuted.push(`ঢাকার বাইরে ডেলিভারি চার্জ ৳${charge} করা হয়েছে`);
      } else {
        site.deliveryCharges.insideDhaka = charge;
        actionsExecuted.push(`ঢাকার ভেতরে ডেলিভারি চার্জ ৳${charge} করা হয়েছে`);
      }
    }
  }

  if (actionsExecuted.length > 0) {
    return {
      reply: `✅ **জিমি (Zimi) আপনার নির্দেশ সফলভাবে সম্পন্ন করেছে:**\n${actionsExecuted.map((a) => `- ${a}`).join("\n")}\n\nআপনার লাইভ ওয়েবসাইটে পরিবর্তনগুলো সাথে সাথে আপডেট হয়ে গেছে! আর কিছু পরিবর্তন করতে চান?`,
      actionsExecuted,
      updatedSite: site,
    };
  }

  // Optional External Free LLM upgrade if merchant/env configured API Key (Gemini / Groq / OpenRouter)
  const geminiKey = site.aiConfig.geminiApiKey || process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are Zimi (জিমি), the cute intelligent AI assistant of Webgori website builder for store "${site.name}". Answer concisely in natural Bangla. User asked: ${rawPrompt}`,
                  },
                ],
              },
            ],
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return { reply: text, actionsExecuted: [], updatedSite: site };
        }
      }
    } catch {
      // Fallback to built-in assistant guide
    }
  }

  const availableThemeNames = THEME_CATALOG.map((t) => t.nameBn).join(", ");
  return {
    reply: `হ্যালো! আমি **জিমি (Zimi)** 🤖 — আপনার **${site.name}** ইকোসিস্টেমের সর্বশক্তিমান এআই সহকারী।\n\nআপনি আমাকে ভয়েসে বা লিখে সরাসরি যেকোনো কাজ করতে বলতে পারেন, যেমন:\n- *"আমার জন্য লাক্সারি ঘড়ির ওয়েবসাইট বানাও"*\n- *"হোম পেজে পিওর ব্ল্যাক লাক্সারি থিম দাও"* (${availableThemeNames})\n- *"১৪৯০ টাকায় প্রিমিয়াম পাঞ্জাবি নতুন পণ্য যোগ করো"*\n- *"১২৯০ টাকায় একটি স্পেশাল ল্যান্ডিং পেজ বানাও"* (ছবি আপলোড করেও বলতে পারেন!)\n- *"আজকে কয়টা অর্ডার এসেছে এবং পারফরম্যান্স কেমন?"*`,
    actionsExecuted: [],
    updatedSite: site,
  };
}

/**
 * Generates an accurate customer auto-reply for Messenger, WhatsApp & Storefront Chat
 * using the merchant's Custom Training Instructions + Live Product Catalog + Synced Google Docs/Sheets RAG!
 */
export async function generateCustomerInboxReply(params: {
  site: StoreSite;
  customerMessage: string;
}): Promise<string> {
  const { site, customerMessage } = params;
  const lower = customerMessage.toLowerCase();

  // Search synced Google Sheets / Google Docs knowledge base first
  const ragSnippets = site.aiConfig.knowledgeSources
    .map((ks) => ks.syncedContent)
    .join("\n");

  // Match any product mentioned by customer
  const matchedProduct = site.products.find(
    (p) =>
      lower.includes(p.name.toLowerCase()) ||
      lower.includes(p.nameEn.toLowerCase()) ||
      p.name
        .split(/\s+/)
        .some((w) => w.length > 3 && lower.includes(w.toLowerCase()))
  );

  // External Gemini / Groq RAG if configured
  const groqKey = site.aiConfig.groqApiKey || process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const catalogText = site.products
        .map((p) => `- ${p.name} (${p.nameEn}): ৳${p.price}, Stock: ${p.stock}`)
        .join("\n");
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `You are customer support AI for "${site.name}". Rules: ${site.aiConfig.customInstructions}\nDelivery: Inside Dhaka ৳${site.deliveryCharges.insideDhaka}, Outside Dhaka ৳${site.deliveryCharges.outsideDhaka}.\nProducts:\n${catalogText}\nExtra Google Docs/Sheets Info:\n${ragSnippets.slice(0, 3000)}`,
            },
            { role: "user", content: customerMessage },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const txt = data?.choices?.[0]?.message?.content;
        if (txt) return txt;
      }
    } catch {
      // Fallback to built-in RAG engine
    }
  }

  // Check if question matches a line inside synced Google Sheet / Doc
  if (ragSnippets.trim().length > 0) {
    const lines = ragSnippets
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const relevantLine = lines.find((line) =>
      customerMessage
        .split(/\s+/)
        .some((word) => word.length > 3 && line.toLowerCase().includes(word.toLowerCase()))
    );
    if (relevantLine) {
      return `আসসালামু আলাইকুম! আমাদের "${site.name}" তথ্যানুযায়ী: ${relevantLine}। ডেলিভারি চার্জ ঢাকার ভেতরে ৳${site.deliveryCharges.insideDhaka} এবং ঢাকার বাইরে ৳${site.deliveryCharges.outsideDhaka}। অর্ডার করতে আপনার নাম, ঠিকানা ও ফোন নাম্বারটি দিন!`;
    }
  }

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
