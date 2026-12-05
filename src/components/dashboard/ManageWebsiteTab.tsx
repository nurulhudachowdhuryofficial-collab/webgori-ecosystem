"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  ExternalLink,
  ImagePlus,
  Layers,
  Palette,
  Plus,
  Settings2,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { THEME_CATALOG } from "@/lib/presets";
import { LandingPage, Product, StoreSite, ThemeId } from "@/lib/types";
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
    "themes" | "products" | "landing" | "info"
  >("themes");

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
      {/* Sub-Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "themes", label: "৮টি স্পেশাল থিম", icon: Palette },
          { id: "products", label: "পণ্য ও ক্যাটাগরি", icon: ShoppingBag },
          { id: "landing", label: "আনলিমিটেড ল্যান্ডিং পেজ", icon: Layers },
          { id: "info", label: "ব্যানার ও ওয়েবসাইট তথ্য", icon: Settings2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setSubTab(tab.id as "themes" | "products" | "landing" | "info")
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
