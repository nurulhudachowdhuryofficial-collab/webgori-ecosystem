"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CreditCard,
  ExternalLink,
  HelpCircle,
  ImagePlus,
  Layers,
  Paintbrush,
  Palette,
  Plus,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  COLOR_THEME_PACKS,
  getDefaultColorScheme,
  THEME_CATALOG,
} from "@/lib/presets";
import {
  BrandColorScheme,
  LandingPage,
  Product,
  StoreSite,
  ThemeId,
} from "@/lib/types";
import { normalizeSlug } from "@/lib/slug";

interface Props {
  site: StoreSite;
  onUpdateSite: (updates: Partial<StoreSite>) => Promise<void>;
  onCheckUnusedLandingPages: () => Promise<void>;
  onKeepLandingPage: (lpId: string) => Promise<void>;
  onAiCreateLandingPage: (prompt: string, imageUrl?: string) => Promise<void>;
}

export function ManageWebsiteTab({
  site,
  onUpdateSite,
  onCheckUnusedLandingPages,
  onKeepLandingPage,
  onAiCreateLandingPage,
}: Props) {
  const [subTab, setSubTab] = useState<
    "colors" | "themes" | "products" | "landing" | "payment_guard" | "info"
  >("colors");

  // Full Brand Color Scheme State (stays synced if Zimi AI updates colors)
  const [colors, setColors] = useState<BrandColorScheme>(
    site.colorScheme || getDefaultColorScheme(site.category)
  );
  const [savingColors, setSavingColors] = useState(false);

  useEffect(() => {
    if (site.colorScheme) {
      setColors(site.colorScheme);
    }
  }, [site.colorScheme]);

  // Client Payment & Fake-Order Guard State
  const [payCod, setPayCod] = useState(site.paymentMethods.cod);
  const [payAdvance, setPayAdvance] = useState(
    site.paymentMethods.advanceDeliveryOnly
  );
  const [payBkash, setPayBkash] = useState(site.paymentMethods.bkash);
  const [payBkashNum, setPayBkashNum] = useState(site.paymentMethods.bkashNumber);
  const [payNagad, setPayNagad] = useState(site.paymentMethods.nagad);
  const [payNagadNum, setPayNagadNum] = useState(site.paymentMethods.nagadNumber);
  const [paySsl, setPaySsl] = useState(site.paymentMethods.sslcommerz);
  const [guardEnabled, setGuardEnabled] = useState(
    site.antiFakeOrderConfig.enabled
  );
  const [guardCourierRatio, setGuardCourierRatio] = useState(
    site.antiFakeOrderConfig.courierRatioCheck
  );
  const [guardMinSuccess, setGuardMinSuccess] = useState(
    String(site.antiFakeOrderConfig.minCourierSuccessPercent)
  );
  const [guardVelocity, setGuardVelocity] = useState(
    String(site.antiFakeOrderConfig.velocityLimitPerHour)
  );
  const [savingPaymentGuard, setSavingPaymentGuard] = useState(false);

  // New Product Form State
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("1490");
  const [prodCompare, setProdCompare] = useState("1990");
  const [prodCat, setProdCat] = useState(site.categories[0] || "কালেকশন");
  const [prodImg, setProdImg] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodUpsellId, setProdUpsellId] = useState(site.products[0]?.id || "");
  const [newCategoryName, setNewCategoryName] = useState("");

  // New Landing Page State
  const [lpTitle, setLpTitle] = useState("");
  const [lpPrice, setLpPrice] = useState("1390");
  const [lpImage, setLpImage] = useState("");
  const [creatingAiLp, setCreatingAiLp] = useState(false);

  // Store Info State
  const [bannerTitle, setBannerTitle] = useState(site.bannerTitle);
  const [bannerSubtitle, setBannerSubtitle] = useState(site.bannerSubtitle);
  const [bannerImage, setBannerImage] = useState(site.bannerImage);
  const [phone, setPhone] = useState(site.phone);
  const [whatsapp, setWhatsapp] = useState(site.whatsapp);
  const [address, setAddress] = useState(site.address);
  const [aboutUs, setAboutUs] = useState(site.aboutUs);
  const [facebook, setFacebook] = useState(site.socialLinks.facebook);
  const [instagram, setInstagram] = useState(site.socialLinks.instagram);
  const [customDomain, setCustomDomain] = useState(site.customDomain || "");
  const [insideDhaka, setInsideDhaka] = useState(
    String(site.deliveryCharges.insideDhaka)
  );
  const [outsideDhaka, setOutsideDhaka] = useState(
    String(site.deliveryCharges.outsideDhaka)
  );
  const [savingInfo, setSavingInfo] = useState(false);

  const handleImageFileToDataUrl = (
    file: File,
    cb: (dataUrl: string) => void
  ) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") cb(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const setPageTheme = async (
    pageType: "home" | "product" | "thankYou",
    themeId: ThemeId
  ) => {
    await onUpdateSite({
      themes: {
        ...site.themes,
        [pageType]: themeId,
      },
    });
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const price = Number(prodPrice) || 990;
    const newProd: Product = {
      id: `prd_${Date.now().toString(36)}`,
      slug: `${normalizeSlug(prodName)}-${Date.now().toString(36).slice(-3)}`,
      name: prodName.trim(),
      nameEn: prodName.trim(),
      description:
        prodDesc.trim() ||
        `${prodName.trim()} — ১০০% অরিজিনাল কোয়ালিটি এবং দ্রুত হোম ডেলিভারি।`,
      descriptionEn: prodDesc.trim() || prodName.trim(),
      price,
      compareAtPrice: Number(prodCompare) || undefined,
      category: prodCat || site.categories[0] || "কালেকশন",
      images: [
        prodImg ||
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      ],
      variants: [{ name: "Size", options: ["M", "L", "XL"] }],
      stock: 50,
      lowStockThreshold: 5,
      productType: "physical",
      upsellProductIds: prodUpsellId ? [prodUpsellId] : [],
      featured: true,
      badge: "নতুন",
    };

    const categories = site.categories.includes(newProd.category)
      ? site.categories
      : [...site.categories, newProd.category];

    await onUpdateSite({
      categories,
      products: [newProd, ...site.products],
    });
    setProdName("");
    setProdDesc("");
    setProdImg("");
  };

  const handleManualCreateLp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lpTitle.trim()) return;
    const price = Number(lpPrice) || 1290;
    const newLp: LandingPage = {
      id: `lp_${Date.now().toString(36)}`,
      slug: `${normalizeSlug(lpTitle)}-${Date.now().toString(36).slice(-3)}`,
      title: lpTitle.trim(),
      titleEn: lpTitle.trim(),
      subtitle:
        "১০০% অরিজিনাল কোয়ালিটি গ্যারান্টি — সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি!",
      subtitleEn: "Authentic quality with nationwide Cash on Delivery.",
      heroImage:
        lpImage ||
        site.products[0]?.images[0] ||
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
      productId: site.products[0]?.id,
      price,
      compareAtPrice: Math.round(price * 1.3),
      benefits: [
        "পণ্য হাতে পেয়ে দেখে টাকা পরিশোধের সুবিধা",
        "ঢাকার ভেতরে ২৪ ঘণ্টা ও ঢাকার বাইরে ৪৮–৭২ ঘণ্টায় ডেলিভারি",
        "যেকোনো সমস্যায় সহজ রিটার্ন ও এক্সচেঞ্জ গ্যারান্টি",
      ],
      testimonials: [
        {
          name: "ফারহান সাদিক",
          location: "ঢাকা",
          text: "দারুণ কোয়ালিটি এবং দ্রুত সার্ভিস!",
          rating: 5,
        },
      ],
      faqs: [
        {
          q: "অগ্রিম টাকা দিতে হবে কি?",
          a: "না, সম্পূর্ণ ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারবেন।",
        },
      ],
      urgencyMinutes: 40,
      views: 0,
      ordersCount: 0,
      lastVisitedAt: new Date().toISOString(),
      inactivityWarnedAt: null,
      keepConfirmed: false,
      status: "active",
      createdAt: new Date().toISOString(),
    };

    await onUpdateSite({
      landingPages: [newLp, ...site.landingPages],
    });
    setLpTitle("");
    setLpImage("");
  };

  const handleSaveStoreInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingInfo(true);
    try {
      await onUpdateSite({
        bannerTitle,
        bannerTitleEn: bannerTitle,
        bannerSubtitle,
        bannerSubtitleEn: bannerSubtitle,
        bannerImage,
        phone,
        whatsapp,
        address,
        aboutUs,
        customDomain,
        socialLinks: {
          ...site.socialLinks,
          facebook,
          instagram,
        },
        deliveryCharges: {
          ...site.deliveryCharges,
          insideDhaka: Number(insideDhaka) || 60,
          outsideDhaka: Number(outsideDhaka) || 120,
        },
      });
    } finally {
      setSavingInfo(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Branded White-Label Patient / Student / Client Mobile App Quick Card */}
      <div className="glass-white rounded-3xl p-4 sm:p-5 border border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#050505] text-white flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5 text-[#1877F2]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-sm sm:text-base">
                আপনার নিজস্ব ব্র্যান্ডেড মোবাইল অ্যাপ (White-Label App)
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 text-[10px] font-extrabold">
                Pro / Empire রেডি
              </span>
            </div>
            <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">
              <strong>এখানে কী কাজ করে:</strong> আপনার রোগী, শিক্ষার্থী বা গ্রাহকরা আপনার নিজের নাম ও ব্র্যান্ড কালারে আলাদা মোবাইল অ্যাপ ইনস্টল করে ১-ট্যাপে সিরিয়াল/ভর্তি বুকিং ও স্ট্যাটাস ট্র্যাক করতে পারবে!
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href={`/s/${site.slug}/app`}
            target="_blank"
            className="px-4 py-2.5 rounded-2xl bg-[#050505] text-white text-xs font-extrabold inline-flex items-center gap-1.5 min-h-[42px]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>অ্যাপ প্রিভিউ দেখুন</span>
          </Link>
          <Link
            href={`/s/${site.slug}?edit=1`}
            target="_blank"
            className="px-4 py-2.5 rounded-2xl bg-[#1877F2] text-white text-xs font-extrabold inline-flex items-center gap-1.5 min-h-[42px]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>✨ Visual Edit</span>
          </Link>
        </div>
      </div>

      {/* Scroll Motion Signature Control */}
      <div className="glass-white rounded-3xl p-4 sm:p-5 border border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-extrabold text-sm sm:text-base">
            ✨ স্ক্রল অ্যানিমেশন (Scroll Motion)
          </h3>
          <p className="text-xs text-zinc-600 mt-0.5">
            <strong>এখানে কী কাজ করে:</strong> আপনার সাইট স্ক্রল করলে প্রিমিয়াম প্যারালাক্স, লুকবুক স্লাইডার ও টেক্সট অ্যানিমেশন কীভাবে চলবে তা বেছে নিন।
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {(
            [
              { id: "cinematic", label: "সিনেমাটিক (সেরা)" },
              { id: "calm", label: "শান্ত" },
              { id: "off", label: "বন্ধ" },
            ] as const
          ).map((opt) => {
            const active = (site.motionStyle || "cinematic") === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdateSite({ motionStyle: opt.id })}
                className={`px-4 py-2 min-h-[44px] rounded-2xl text-xs font-extrabold transition ${
                  active
                    ? "bg-[#050505] text-white shadow-md"
                    : "bg-white border border-black/10 text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "colors", label: "কালার ও ১৫টি থিম প্যাক", icon: Paintbrush },
          { id: "themes", label: "৮টি পেজ লেআউট", icon: Palette },
          { id: "products", label: "পণ্য ও ক্যাটাগরি", icon: ShoppingBag },
          { id: "landing", label: "ল্যান্ডিং পেজ", icon: Layers },
          { id: "payment_guard", label: "পেমেন্ট ও ফেক-অর্ডার গার্ড", icon: ShieldCheck },
          { id: "info", label: "ব্যানার, ডোমেইন ও তথ্য", icon: Settings2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setSubTab(
                  tab.id as
                    | "colors"
                    | "themes"
                    | "products"
                    | "landing"
                    | "payment_guard"
                    | "info"
                )
              }
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition ${
                active
                  ? "bg-[#050505] text-white shadow-md"
                  : "glass-white text-zinc-700 hover:bg-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 0. Full Brand Color Customizer + 15 Ready-Made Color Theme Packs */}
      {subTab === "colors" && (
        <div className="space-y-6">
          <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-[#1877F2] shrink-0 mt-0.5" />
            <div>
              <strong>এখানে কী করবেন:</strong> আপনার ওয়েবসাইটের কালার নিজের ব্র্যান্ড অনুযায়ী ১ ক্লিকে বদলান! নিচে ১৫টি রেডিমেড প্রিমিয়াম কালার প্যাক আছে অথবা কালার পিকার দিয়ে Primary, Secondary, Background, Button, Header এবং Footer-এর রং নিজের ইচ্ছামতো বেছে নিন। চাইলে Zimi AI-কে মুখে বলেও কালার বদলাতে পারবেন!
            </div>
          </div>

          {/* Live Mini Preview Strip */}
          <div
            className="rounded-3xl p-5 border border-black/10 shadow-sm space-y-3"
            style={{ backgroundColor: colors.background, color: colors.text }}
          >
            <div
              className="rounded-2xl px-4 py-3 flex items-center justify-between border border-black/10"
              style={{
                backgroundColor: colors.headerBg,
                color: colors.headerText,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 rounded-full text-white text-xs font-extrabold flex items-center justify-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  {site.logoText.slice(0, 1).toUpperCase()}
                </span>
                <span className="font-extrabold text-sm">{site.name}</span>
              </div>
              <span
                className="px-3 py-1 rounded-full text-[11px] font-bold"
                style={{
                  backgroundColor: colors.buttonBg,
                  color: colors.buttonText,
                }}
              >
                অর্ডার করুন →
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
              <span className="font-bold">
                লাইভ কালার প্রিভিউ —{" "}
                <span style={{ color: colors.secondary }}>অফার ব্যাজ ও হাইলাইট</span>
              </span>
              <span
                className="px-3 py-1 rounded-lg text-[11px] font-bold"
                style={{
                  backgroundColor: colors.footerBg,
                  color: colors.footerText,
                }}
              >
                ফুটার প্রিভিউ
              </span>
            </div>
          </div>

          {/* 15 Ready-Made 1-Click Color Theme Packs */}
          <div className="glass-white rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-lg font-extrabold">
                ১৫টি রেডিমেড কালার থিম প্যাক (১ ক্লিকে বদলান)
              </h3>
              <p className="text-xs text-zinc-500">
                আপনার ব্যবসার ধরন অনুযায়ী যেকোনো কালার প্যাকে ক্লিক করলেই সাথে সাথে লাইভ ওয়েবসাইটে সেট হয়ে যাবে!
              </p>
            </div>

            <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {COLOR_THEME_PACKS.map((pack) => {
                const selected = colors.presetId === pack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={async () => {
                      const next = { ...pack.colors };
                      setColors(next);
                      await onUpdateSite({ colorScheme: next });
                    }}
                    className={`text-left p-3.5 rounded-2xl border-2 transition ${
                      selected
                        ? "border-[#1877F2] bg-white shadow-md"
                        : "border-black/10 bg-white/80 hover:border-black/30"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <span
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: pack.colors.primary }}
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: pack.colors.secondary }}
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: pack.colors.background }}
                      />
                      <span
                        className="w-6 h-6 rounded-full border border-black/10"
                        style={{ backgroundColor: pack.colors.footerBg }}
                      />
                    </div>
                    <div className="font-extrabold text-xs text-[#050505] leading-snug">
                      {pack.nameBn}
                    </div>
                    <div className="text-[10px] text-zinc-500 mt-0.5 line-clamp-1">
                      {pack.bestForBn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full Custom Color Pickers */}
          <div className="glass-white rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold">
              কাস্টম কালার এডিটর (নিজের ইচ্ছামতো প্রতিটি অংশের রং বেছে নিন)
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {(
                [
                  { key: "primary", label: "Primary Color (মূল রং)" },
                  { key: "secondary", label: "Secondary Color (অফার/ব্যাজ)" },
                  { key: "background", label: "Background (ব্যাকগ্রাউন্ড)" },
                  { key: "buttonBg", label: "Button Color (বাটন রং)" },
                  { key: "headerBg", label: "Header Color (হেডার)" },
                  { key: "footerBg", label: "Footer Color (ফুটার)" },
                ] as { key: keyof BrandColorScheme; label: string }[]
              ).map((item) => (
                <label
                  key={item.key}
                  className="p-3 rounded-2xl bg-white border border-black/10 space-y-2 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-zinc-700">
                    {item.label}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={String(colors[item.key])}
                      onChange={(e) =>
                        setColors({
                          ...colors,
                          presetId: "custom",
                          [item.key]: e.target.value,
                        })
                      }
                      className="w-9 h-9 rounded-lg border-0 cursor-pointer"
                    />
                    <span className="text-[11px] font-mono font-bold text-zinc-600">
                      {String(colors[item.key]).toUpperCase()}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            <button
              type="button"
              disabled={savingColors}
              onClick={async () => {
                setSavingColors(true);
                try {
                  await onUpdateSite({ colorScheme: colors });
                } finally {
                  setSavingColors(false);
                }
              }}
              className="px-6 py-3 rounded-2xl bg-[#050505] text-white text-sm font-extrabold hover:bg-zinc-800 transition"
            >
              {savingColors
                ? "কালার সেভ হচ্ছে..."
                : "কাস্টম কালার লাইভ ওয়েবসাইটে সেভ করুন ✓"}
            </button>
          </div>
        </div>
      )}

      {/* 3.5 Client Payment & Smart Fake-Order Guard Setup */}
      {subTab === "payment_guard" && (
        <div className="space-y-6">
          <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-[#1877F2] shrink-0 mt-0.5" />
            <div>
              <strong>এখানে কী বসাবেন এবং কীভাবে কাজ করে:</strong> আপনার ক্রেতারা অর্ডার করার সময় কীভাবে টাকা দেবে (ক্যাশ অন ডেলিভারি, আপনার বিকাশ/নগদ নাম্বার বা SSLCommerz) তা এখান থেকে চালু করুন। নিচে স্মার্ট ফেক-অর্ডার গার্ড চালু থাকলে ভুয়া অর্ডার অটোমেটিক শনাক্ত হয়ে ব্লক হবে এবং আসল ক্রেতারা কোনো OTP ঝামেলা ছাড়াই অর্ডার করতে পারবে!
            </div>
          </div>

          <div className="glass-white rounded-3xl p-6 space-y-5">
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#1877F2]" />
              <span>আপনার স্টোরের পেমেন্ট মাধ্যম (bKash / Nagad / COD / SSLCommerz)</span>
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <label className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center gap-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={payCod}
                  onChange={(e) => setPayCod(e.target.checked)}
                />
                <span>💵 Cash on Delivery (হাতে পেয়ে টাকা)</span>
              </label>

              <label className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center gap-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={payAdvance}
                  onChange={(e) => setPayAdvance(e.target.checked)}
                />
                <span>🚚 শুধু ডেলিভারি চার্জ অগ্রিম</span>
              </label>

              <label className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center gap-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={paySsl}
                  onChange={(e) => setPaySsl(e.target.checked)}
                />
                <span>🏦 SSLCommerz (কার্ড/মোবাইল ব্যাংকিং)</span>
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-200 space-y-2">
                <label className="flex items-center gap-2 text-xs font-extrabold text-pink-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={payBkash}
                    onChange={(e) => setPayBkash(e.target.checked)}
                  />
                  <span>🩷 আমার bKash নাম্বার চালু করুন</span>
                </label>
                <input
                  type="text"
                  value={payBkashNum}
                  onChange={(e) => setPayBkashNum(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-pink-300 bg-white text-sm font-bold"
                />
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-2">
                <label className="flex items-center gap-2 text-xs font-extrabold text-orange-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={payNagad}
                    onChange={(e) => setPayNagad(e.target.checked)}
                  />
                  <span>🧡 আমার Nagad নাম্বার চালু করুন</span>
                </label>
                <input
                  type="text"
                  value={payNagadNum}
                  onChange={(e) => setPayNagadNum(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-orange-300 bg-white text-sm font-bold"
                />
              </div>
            </div>
          </div>

          <div className="glass-white rounded-3xl p-6 space-y-5">
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>স্মার্ট ফেক-অর্ডার গার্ড (Smart Anti-Fake-Order Shield)</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center gap-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={guardEnabled}
                  onChange={(e) => setGuardEnabled(e.target.checked)}
                />
                <span>🛡️ ফেক-অর্ডার সুরক্ষা সক্রিয় রাখুন</span>
              </label>

              <label className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center gap-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={guardCourierRatio}
                  onChange={(e) => setGuardCourierRatio(e.target.checked)}
                />
                <span>🚚 কুরিয়ার (Steadfast/Pathao/RedX) সাকসেস রেশিও চেক</span>
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  ন্যূনতম কুরিয়ার ডেলিভারি সাকসেস রেট (%)
                </label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={guardMinSuccess}
                  onChange={(e) => setGuardMinSuccess(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  একই নাম্বার/ডিভাইস থেকে প্রতি ঘণ্টায় সর্বোচ্চ অর্ডার লিমিট
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guardVelocity}
                  onChange={(e) => setGuardVelocity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>

            <button
              type="button"
              disabled={savingPaymentGuard}
              onClick={async () => {
                setSavingPaymentGuard(true);
                try {
                  await onUpdateSite({
                    paymentMethods: {
                      cod: payCod,
                      advanceDeliveryOnly: payAdvance,
                      bkash: payBkash,
                      bkashNumber: payBkashNum,
                      nagad: payNagad,
                      nagadNumber: payNagadNum,
                      sslcommerz: paySsl,
                    },
                    antiFakeOrderConfig: {
                      ...site.antiFakeOrderConfig,
                      enabled: guardEnabled,
                      courierRatioCheck: guardCourierRatio,
                      minCourierSuccessPercent: Number(guardMinSuccess) || 65,
                      velocityLimitPerHour: Number(guardVelocity) || 3,
                    },
                  });
                } finally {
                  setSavingPaymentGuard(false);
                }
              }}
              className="px-6 py-3 rounded-2xl bg-[#050505] text-white text-sm font-extrabold hover:bg-zinc-800 transition"
            >
              {savingPaymentGuard
                ? "সেভ হচ্ছে..."
                : "পেমেন্ট ও ফেক-অর্ডার সেটিংস সেভ করুন ✓"}
            </button>
          </div>
        </div>
      )}

      {/* 1. Independent Multi-Page 8-Theme Selector */}
      {subTab === "themes" && (
        <div className="space-y-8">
          {(
            [
              {
                key: "home",
                title: "১. হোম পেজের থিম নির্বাচন করুন (Home Page Theme)",
                desc: "আপনার মূল ওয়েবসাইটের হোম পেজ কোন ডিজাইনে দেখাবে তা বেছে নিন",
              },
              {
                key: "product",
                title: "২. প্রোডাক্ট / সার্ভিস পেজের আলাদা থিম (Product Page Theme)",
                desc: "হোম পেজের চেয়ে সম্পূর্ণ ভিন্ন থিম চাইলে প্রোডাক্ট পেজের জন্য আলাদা বেছে নিন",
              },
              {
                key: "thankYou",
                title: "৩. থ্যাংক ইউ ও ১-ক্লিক আপসেল পেজের থিম (Thank You Theme)",
                desc: "অর্ডার কনফার্ম হওয়ার পর ক্রেতা যে পেজে ম্যাচিং আপসেল প্রোডাক্ট দেখবে তার থিম",
              },
            ] as const
          ).map((section) => (
            <div key={section.key} className="glass-white rounded-3xl p-6 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold">{section.title}</h3>
                <p className="text-xs text-zinc-500">{section.desc}</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {THEME_CATALOG.map((th) => {
                  const selected = site.themes[section.key] === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setPageTheme(section.key, th.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition ${
                        selected
                          ? "border-[#1877F2] bg-white shadow-md"
                          : "border-black/10 bg-white/70 hover:border-black/30"
                      }`}
                    >
                      <div
                        className={`h-14 rounded-xl mb-3 p-2 flex items-center justify-between ${th.previewBg} border border-black/10`}
                      >
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/80 text-white">
                          {th.nameEn}
                        </span>
                        {selected && (
                          <span className="w-5 h-5 rounded-full bg-[#1877F2] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div className="font-extrabold text-sm text-[#050505]">
                        {th.nameBn}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">
                        {th.specialtyBn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Products, Categories & Post-Purchase Upsells */}
      {subTab === "products" && (
        <div className="space-y-6">
          {/* Category Quick Adder */}
          <div className="glass-white rounded-3xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {site.categories.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 rounded-xl bg-black/5 text-xs font-bold"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="নতুন ক্যাটাগরির নাম"
                className="px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
              <button
                type="button"
                onClick={async () => {
                  if (!newCategoryName.trim()) return;
                  await onUpdateSite({
                    categories: [...site.categories, newCategoryName.trim()],
                  });
                  setNewCategoryName("");
                }}
                className="px-3.5 py-2 rounded-xl bg-[#050505] text-white text-xs font-bold"
              >
                + ক্যাটাগরি যোগ
              </button>
            </div>
          </div>

          {/* Add Product Form */}
          <form
            onSubmit={handleAddProduct}
            className="glass-white rounded-3xl p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold">
              নতুন পণ্য বা সার্ভিস যোগ করুন (থ্যাংক ইউ আপসেলসহ)
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="পণ্যের নাম (যেমন: সিল্ক পাঞ্জাবি) *"
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
              <input
                type="number"
                required
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                placeholder="বিক্রয় মূল্য (৳) *"
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
              <input
                type="number"
                value={prodCompare}
                onChange={(e) => setProdCompare(e.target.value)}
                placeholder="রেগুলার মূল্য (ছাড়ের আগে ৳)"
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <select
                value={prodCat}
                onChange={(e) => setProdCat(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white font-semibold"
              >
                {site.categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select
                value={prodUpsellId}
                onChange={(e) => setProdUpsellId(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs sm:text-sm bg-white font-semibold"
              >
                <option value="">থ্যাংক ইউ পেজে কোন পণ্য আপসেল দেখাবেন?</option>
                {site.products.map((p) => (
                  <option key={p.id} value={p.id}>
                    সাথে সাজেস্ট করবে: {p.name} (৳{p.price})
                  </option>
                ))}
              </select>

              <label className="px-3.5 py-2.5 rounded-xl border border-dashed border-zinc-400 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer bg-white hover:bg-zinc-50">
                <ImagePlus className="w-4 h-4 text-[#1877F2]" />
                <span>{prodImg ? "ছবি যুক্ত হয়েছে ✓" : "পণ্যের ছবি আপলোড করুন"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageFileToDataUrl(f, setProdImg);
                  }}
                />
              </label>
            </div>

            <textarea
              rows={2}
              value={prodDesc}
              onChange={(e) => setProdDesc(e.target.value)}
              placeholder="পণ্যের বিবরণ লিখুন..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
            />

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#050505] text-white text-sm font-bold inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>পণ্যটি ওয়েবসাইটে যোগ করুন</span>
            </button>
          </form>

          {/* Existing Products List */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {site.products.map((p) => (
              <div
                key={p.id}
                className="glass-white rounded-3xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-16 h-16 rounded-2xl object-cover shrink-0"
                  />
                  <div>
                    <div className="font-extrabold text-sm line-clamp-2">
                      {p.name}
                    </div>
                    <div className="text-sm font-extrabold text-[#1877F2] mt-0.5">
                      ৳{p.price} • স্টক: {p.stock}
                    </div>
                    {p.upsellProductIds.length > 0 && (
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        ✨ থ্যাংক ইউ আপসেল সক্রিয়
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-black/5 text-xs">
                  <Link
                    href={`/s/${site.slug}/p/${p.slug}`}
                    target="_blank"
                    className="font-bold text-[#1877F2] inline-flex items-center gap-1"
                  >
                    <span>পেজ দেখুন</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSite({
                        products: site.products.filter((x) => x.id !== p.id),
                      })
                    }
                    className="text-red-500 font-bold inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>মুছুন</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Unlimited Landing Pages + AI Photo Builder + Inactivity Auto-Cleanup */}
      {subTab === "landing" && (
        <div className="space-y-6">
          <div className="glass-white rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">
                  নতুন হাই-কনভার্টিং ল্যান্ডিং পেজ তৈরি করুন (Create New)
                </h3>
                <p className="text-xs text-zinc-500">
                  ছবি আপলোড করে ম্যানুয়ালি অথবা সরাসরি জিমি AI-কে দিয়ে ১ ক্লিকে ল্যান্ডিং পেজ বানিয়ে নিন!
                </p>
              </div>
              <button
                type="button"
                onClick={onCheckUnusedLandingPages}
                className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
              >
                অব্যবহৃত ল্যান্ডিং পেজ চেক করুন
              </button>
            </div>

            <form onSubmit={handleManualCreateLp} className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={lpTitle}
                onChange={(e) => setLpTitle(e.target.value)}
                placeholder="ল্যান্ডিং পেজের শিরোনাম বা পণ্যের নাম *"
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
              <input
                type="number"
                required
                value={lpPrice}
                onChange={(e) => setLpPrice(e.target.value)}
                placeholder="অফার মূল্য (৳) *"
                className="px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
              <label className="px-3.5 py-2.5 rounded-xl border border-dashed border-zinc-400 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer bg-white">
                <ImagePlus className="w-4 h-4 text-[#1877F2]" />
                <span>{lpImage ? "পণ্যের ছবি যুক্ত ✓" : "পণ্যের ছবি দিন"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageFileToDataUrl(f, setLpImage);
                  }}
                />
              </label>

              <div className="sm:col-span-3 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#050505] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>ক্রিয়েট নিউ ল্যান্ডিং পেজ</span>
                </button>

                <button
                  type="button"
                  disabled={creatingAiLp}
                  onClick={async () => {
                    setCreatingAiLp(true);
                    try {
                      await onAiCreateLandingPage(
                        `${lpTitle || "প্রিমিয়াম কালেকশন"} ${lpPrice} টাকায় ল্যান্ডিং পেজ বানাও`,
                        lpImage || undefined
                      );
                      setLpTitle("");
                      setLpImage("");
                    } finally {
                      setCreatingAiLp(false);
                    }
                  }}
                  className="px-5 py-3 rounded-xl bg-[#1877F2] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {creatingAiLp
                      ? "জিমি AI তৈরি করছে..."
                      : "জিমি AI দিয়ে অটো বানিয়ে নিন"}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Landing Pages List */}
          <div className="grid sm:grid-cols-2 gap-4">
            {site.landingPages
              .filter((l) => l.status !== "archived")
              .map((lp) => (
                <div
                  key={lp.id}
                  className={`rounded-3xl p-5 border space-y-3 ${
                    lp.status === "warning"
                      ? "bg-amber-50/90 border-amber-300"
                      : "glass-white border-black/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={lp.heroImage}
                        alt={lp.title}
                        className="w-16 h-16 rounded-2xl object-cover shrink-0"
                      />
                      <div>
                        <div className="font-extrabold text-sm sm:text-base">
                          {lp.title}
                        </div>
                        <div className="text-xs text-zinc-600 mt-0.5">
                          মূল্য: <strong>৳{lp.price}</strong> • ভিউ: {lp.views} • অর্ডার:{" "}
                          {lp.ordersCount}
                        </div>
                      </div>
                    </div>
                  </div>

                  {lp.status === "warning" && (
                    <div className="p-3 rounded-2xl bg-white border border-amber-300 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                        <AlertCircle className="w-4 h-4" />
                        <span>
                          সতর্কবার্তা: এই ল্যান্ডিং পেজটি ব্যবহৃত হচ্ছে না — আমরা শীঘ্রই এটি কেটে দেবো।
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onKeepLandingPage(lp.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#050505] text-white text-xs font-bold"
                        >
                          না, এটি কাটবেন না (রাখুন)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateSite({
                              landingPages: site.landingPages.filter(
                                (x) => x.id !== lp.id
                              ),
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-bold"
                        >
                          এখনই কেটে দিন
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-black/10 text-xs">
                    <Link
                      href={`/s/${site.slug}/lp/${lp.slug}`}
                      target="_blank"
                      className="font-bold text-[#1877F2] inline-flex items-center gap-1"
                    >
                      <span>লাইভ ল্যান্ডিং পেজ দেখুন</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateSite({
                          landingPages: site.landingPages.filter(
                            (x) => x.id !== lp.id
                          ),
                        })
                      }
                      className="text-red-500 font-bold"
                    >
                      মুছুন
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. Store Banner, Contact, About Us, Social & Custom Domain */}
      {subTab === "info" && (
        <form
          onSubmit={handleSaveStoreInfo}
          className="glass-white rounded-3xl p-6 space-y-4"
        >
          <h3 className="text-lg font-extrabold">
            ব্যানার, যোগাযোগ, কাস্টম ডোমেইন ও ডেলিভারি চার্জ কাস্টমাইজেশন
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">
                উপরের মূল ব্যানার শিরোনাম (Hero Banner Title)
              </label>
              <input
                type="text"
                value={bannerTitle}
                onChange={(e) => setBannerTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                ব্যানারের সাব-টাইটেল
              </label>
              <input
                type="text"
                value={bannerSubtitle}
                onChange={(e) => setBannerSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">ফোন নাম্বার</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                হোয়াটসঅ্যাপ নাম্বার
              </label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                কাস্টম ডোমেইন (ঐচ্ছিক, যেমন: myshop.com)
              </label>
              <input
                type="text"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder="yourdomain.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">
                ঢাকায় ডেলিভারি (৳)
              </label>
              <input
                type="number"
                value={insideDhaka}
                onChange={(e) => setInsideDhaka(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                ঢাকার বাইরে ডেলিভারি (৳)
              </label>
              <input
                type="number"
                value={outsideDhaka}
                onChange={(e) => setOutsideDhaka(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                Facebook পেজ লিংক
              </label>
              <input
                type="text"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                Instagram লিংক
              </label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">
              আমাদের সম্পর্কে (About Us)
            </label>
            <textarea
              rows={3}
              value={aboutUs}
              onChange={(e) => setAboutUs(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="px-4 py-2.5 rounded-xl border border-dashed border-zinc-400 text-xs font-bold cursor-pointer bg-white inline-flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-[#1877F2]" />
              <span>ব্যানার ছবি পরিবর্তন করুন</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleImageFileToDataUrl(f, setBannerImage);
                }}
              />
            </label>

            <button
              type="submit"
              disabled={savingInfo}
              className="px-6 py-3 rounded-xl bg-[#050505] text-white text-sm font-bold hover:bg-zinc-800"
            >
              {savingInfo ? "সেভ হচ্ছে..." : "সকল পরিবর্তন সেভ করুন ✓"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
