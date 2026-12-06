"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { Language, OrderItem, Product, StoreSite } from "@/lib/types";
import { getDefaultColorScheme } from "@/lib/presets";
import { getThemeTokens } from "@/lib/theme-styles";
import { LanguageMenu } from "./LanguageMenu";
import { CheckoutPanel } from "./CheckoutPanel";

export function StorefrontView({ initialSite }: { initialSite: StoreSite }) {
  const [site] = useState<StoreSite>(initialSite);
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "bn");
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [flashSecs, setFlashSecs] = useState(3 * 3600 + 42 * 60 + 19);

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Customer Chat connected to Merchant Unified Inbox + Zimi AI
  const [chatOpen, setChatOpen] = useState(false);
  const [chatName, setChatName] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState<
    { sender: "customer" | "ai"; text: string }[]
  >([
    {
      sender: "ai",
      text: `আসসালামু আলাইকুম! ${site.name}-এ স্বাগতম। আমাদের কোনো Product বা Delivery সম্পর্কে জানতে লিখুন!`,
    },
  ]);
  const [sendingChat, setSendingChat] = useState(false);

  const tokens = getThemeTokens(site.themes.home);
  const cs = site.colorScheme || getDefaultColorScheme(site.category);
  const sessionIdRef = useRef<string>("");
  const startTimeRef = useRef<number>(Date.now());

  // Build 3 dynamic retail campaign banner slides from the brand's catalog
  const heroSlides = [
    {
      tag: lang === "bn" ? "NEW SEASON COLLECTION" : "SIGNATURE ATELIER",
      title: lang === "bn" ? site.bannerTitle : site.bannerTitleEn,
      sub: lang === "bn" ? site.bannerSubtitle : site.bannerSubtitleEn,
      image: site.bannerImage,
      cta: lang === "bn" ? site.bannerCta : site.bannerCtaEn,
      offerBadge: "UP TO 30% OFF",
    },
    ...(site.products[0]
      ? [
          {
            tag: site.products[0].category.toUpperCase(),
            title:
              lang === "bn" ? site.products[0].name : site.products[0].nameEn,
            sub:
              lang === "bn"
                ? site.products[0].description
                : site.products[0].descriptionEn,
            image: site.products[0].images[0],
            cta: lang === "bn" ? "এখনই অর্ডার করুন" : "Shop Featured Piece",
            offerBadge: `ONLY ৳${site.products[0].price}`,
          },
        ]
      : []),
    ...(site.products[2]
      ? [
          {
            tag: site.products[2].category.toUpperCase(),
            title:
              lang === "bn" ? site.products[2].name : site.products[2].nameEn,
            sub:
              lang === "bn"
                ? site.products[2].description
                : site.products[2].descriptionEn,
            image: site.products[2].images[0],
            cta: lang === "bn" ? "কালেকশন দেখুন" : "Explore Timepieces",
            offerBadge: `LIMITED EDITION`,
          },
        ]
      : []),
  ];

  // Auto-advance Hero Banner Slider + Flash Deal Timer
  useEffect(() => {
    const sTimer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % heroSlides.length);
    }, 4500);
    const fTimer = setInterval(() => {
      setFlashSecs((s) => (s > 0 ? s - 1 : 7200));
    }, 1000);
    return () => {
      clearInterval(sTimer);
      clearInterval(fTimer);
    };
  }, [heroSlides.length]);

  // Real Performance Load Speed + Stay Duration Telemetry Beacon
  useEffect(() => {
    const sid = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    sessionIdRef.current = sid;
    startTimeRef.current = Date.now();

    const navEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    const loadTimeMs = navEntry
      ? Math.max(180, Math.round(navEntry.domContentLoadedEventEnd || 360))
      : 360;

    const sendBeaconPing = (addedToCart = false) => {
      const staySec = Math.max(
        4,
        Math.round((Date.now() - startTimeRef.current) / 1000)
      );
      fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "track_visit",
          sessionId: sid,
          path: `/s/${site.slug}`,
          pageTitle: site.name,
          loadTimeMs,
          stayDurationSec: staySec,
          addedToCart,
          device: window.innerWidth < 768 ? "mobile" : "desktop",
        }),
      }).catch(() => {});
    };

    sendBeaconPing(false);
    const interval = setInterval(() => sendBeaconPing(false), 15000);
    return () => clearInterval(interval);
  }, [site.slug, site.name]);

  const addToCart = (prod: Product, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === prod.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === prod.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: prod.id,
          name: lang === "bn" ? prod.name : prod.nameEn,
          price: prod.price,
          quantity: 1,
          variant: prod.variants[0]?.options[0],
          image: prod.images[0],
        },
      ];
    });
    if (openDrawer) setCartOpen(true);

    fetch(`/api/store/${site.slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_visit",
        sessionId: sessionIdRef.current,
        path: `/s/${site.slug}`,
        pageTitle: site.name,
        addedToCart: true,
        stayDurationSec: Math.round((Date.now() - startTimeRef.current) / 1000),
      }),
    }).catch(() => {});
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSendCustomerChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatInput("");
    setChatMsgs((prev) => [...prev, { sender: "customer", text }]);
    setSendingChat(true);
    try {
      const res = await fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "customer_chat",
          channel: "webchat",
          customerName: chatName || "ওয়েবসাইট ভিজিটর",
          text,
        }),
      });
      const data = await res.json();
      if (data.aiReply) {
        setChatMsgs((prev) => [...prev, { sender: "ai", text: data.aiReply }]);
      }
    } finally {
      setSendingChat(false);
    }
  };

  // Build visual category cards with representative product photo & count
  const categoryShowcase = site.categories.map((catName) => {
    const catProds = site.products.filter((p) => p.category === catName);
    return {
      name: catName,
      count: catProds.length,
      image:
        catProds[0]?.images[0] ||
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    };
  });

  const filteredProducts = site.products.filter((p) => {
    const matchCat = selectedCat === "all" || p.category === selectedCat;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const activeSlide = heroSlides[slideIdx] || heroSlides[0];

  const hrs = Math.floor(flashSecs / 3600);
  const mins = Math.floor((flashSecs % 3600) / 60);
  const secs = flashSecs % 60;

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: tokens.isDark ? "#070709" : cs.background,
        color: tokens.isDark ? "#FFFFFF" : cs.text,
      }}
    >
      {/* 1. Retail Top Offer & Hotline Bar */}
      <div
        className="text-white text-[11px] sm:text-xs py-2 px-4 border-b border-white/10"
        style={{ backgroundColor: cs.primary }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="font-medium">
            🚚 সারাদেশে দ্রুত <strong>Cash on Delivery</strong> • কোড{" "}
            <span
              className="px-1.5 py-0.5 rounded text-white font-bold"
              style={{ backgroundColor: cs.secondary }}
            >
              WELCOME10
            </span>{" "}
            দিলেই ১০% ছাড়!
          </div>
          <div className="hidden sm:flex items-center gap-4 opacity-90">
            <a href={`tel:${site.phone}`} className="hover:underline">
              📞 Hotline: {site.phone}
            </a>
            <span>• ১০০% অরিজিনাল গ্যারান্টি</span>
          </div>
        </div>
      </div>

      {/* 2. Authentic Retail Brand Header with Search Bar + Wishlist + Cart */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-xl transition-colors"
        style={{
          backgroundColor: tokens.isDark ? "rgba(9,9,13,0.95)" : cs.headerBg,
          color: tokens.isDark ? "#FFFFFF" : cs.headerText,
          borderColor: tokens.isDark
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            href={`/s/${site.slug}`}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-luxury-italic text-xl font-bold text-white shadow-sm"
              style={{ backgroundColor: cs.primary }}
            >
              {site.logoText.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-xl tracking-tight leading-none">
                {lang === "bn" ? site.name : site.nameEn}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] opacity-65 mt-0.5">
                Official Brand Store
              </div>
            </div>
          </Link>

          {/* Center Live Product Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "পণ্য খুঁজুন (যেমন: Panjabi, Watch, Oud)..."
                  : "Search collection, watches, menswear..."
              }
              className={`w-full pl-10 pr-4 py-2.5 rounded-full text-xs sm:text-sm border focus:outline-none ${
                tokens.isDark
                  ? "bg-white/10 border-white/15 text-white placeholder:text-zinc-400"
                  : "bg-zinc-100/90 border-zinc-200 text-zinc-900 placeholder:text-zinc-500 focus:bg-white focus:border-black"
              }`}
            />
          </div>

          {/* Right Retail Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {site.landingPages.filter((l) => l.status !== "archived")[0] && (
              <Link
                href={`/s/${site.slug}/lp/${site.landingPages[0].slug}`}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-red-500/10 text-red-600 hover:bg-red-500/20 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Flash Funnel</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className={`p-2.5 rounded-full border transition ${
                tokens.isDark
                  ? "border-white/15 hover:bg-white/10"
                  : "border-zinc-200 hover:bg-zinc-100"
              }`}
              title="Live Support"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition hover:opacity-90 shadow-sm"
              style={{
                backgroundColor: cs.buttonBg,
                color: cs.buttonText,
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>
                {totalItems > 0 ? `৳${cartSubtotal.toLocaleString()}` : "Bag"}
              </span>
              <span
                className="px-1.5 py-0.5 text-[10px] rounded-full text-white"
                style={{ backgroundColor: cs.secondary }}
              >
                {totalItems}
              </span>
            </button>

            <LanguageMenu
              lang={lang}
              onChange={setLang}
              dark={tokens.isDark}
            />
          </div>
        </div>

        {/* 3. Dedicated Retail Mega Category Navigation Bar */}
        <div
          className={`border-t ${
            tokens.isDark
              ? "border-white/10 bg-white/[0.02]"
              : "border-zinc-100 bg-zinc-50/80"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs sm:text-sm font-semibold">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`px-4 py-1.5 rounded-full shrink-0 transition ${
                selectedCat === "all" ? "font-bold shadow-sm" : "hover:bg-black/5 opacity-80"
              }`}
              style={
                selectedCat === "all"
                  ? { backgroundColor: cs.primary, color: "#FFFFFF" }
                  : undefined
              }
            >
              All Collection ({site.products.length})
            </button>
            {site.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  document
                    .getElementById("catalog")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`px-4 py-1.5 rounded-full shrink-0 transition ${
                  selectedCat === cat ? "font-bold shadow-sm" : "hover:bg-black/5 opacity-80"
                }`}
                style={
                  selectedCat === cat
                    ? { backgroundColor: cs.primary, color: "#FFFFFF" }
                    : undefined
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 4. Full-Bleed Auto-Sliding Retail Campaign Hero Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden h-[380px] sm:h-[470px] bg-zinc-950 text-white shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

              <div className="absolute inset-0 flex items-center px-6 sm:px-14">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="max-w-xl space-y-4"
                >
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="px-3 py-1 rounded-full text-white text-[11px] font-bold tracking-wider"
                      style={{ backgroundColor: cs.secondary }}
                    >
                      {activeSlide.offerBadge}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-200 font-semibold">
                      {activeSlide.tag}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight">
                    {activeSlide.title}
                  </h1>

                  <p className="text-xs sm:text-base text-zinc-200 line-clamp-2 leading-relaxed">
                    {activeSlide.sub}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href="#catalog"
                      className="px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm hover:opacity-90 transition shadow-lg"
                      style={{
                        backgroundColor: cs.buttonBg,
                        color: cs.buttonText,
                      }}
                    >
                      {activeSlide.cta} →
                    </a>
                    <a
                      href={`tel:${site.phone}`}
                      className="px-5 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-white/25 transition"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Order by Call</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Arrows & Dots */}
          <div className="absolute bottom-5 right-6 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (i) => (i - 1 + heroSlides.length) % heroSlides.length
                )
              }
              className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % heroSlides.length)}
              className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 sm:left-14 flex gap-2 z-10">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  slideIdx === idx ? "w-8 bg-white" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Visual "Shop by Category" Image Row (Real E-Commerce Brand Experience!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="font-cursive-accent text-xl text-[#1877F2]">
              Curated Departments
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === "bn"
                ? "ক্যাটাগরি অনুযায়ী শপিং করুন (Shop by Category)"
                : "Shop by Category"}
            </h2>
          </div>
          {selectedCat !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className="text-xs font-bold text-[#1877F2] hover:underline"
            >
              সব ক্যাটাগরি দেখুন ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categoryShowcase.map((cat, idx) => {
            const active = selectedCat === cat.name;
            return (
              <motion.button
                key={cat.name}
                type="button"
                whileHover={{ y: -5 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => {
                  setSelectedCat(cat.name);
                  document
                    .getElementById("catalog")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative rounded-2xl overflow-hidden h-36 text-left border-2 transition ${
                  active
                    ? "border-[#1877F2] ring-2 ring-[#1877F2]/30"
                    : "border-transparent"
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
                  <div className="font-bold text-sm leading-tight">
                    {cat.name}
                  </div>
                  <div className="text-[11px] text-zinc-300 mt-0.5">
                    {cat.count} Items →
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 6. Flash Deal Banner Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div
          className="rounded-2xl text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-md"
          style={{
            background: `linear-gradient(90deg, ${cs.footerBg}, ${cs.primary}, ${cs.footerBg})`,
          }}
        >
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-extrabold animate-pulse">
              ⚡ FLASH DEAL
            </span>
            <span className="font-bold text-sm sm:text-base">
              আজকের স্পেশাল অফার! সব প্রোডাক্টে স্পেশাল ছাড় ও দ্রুত হোম ডেলিভারি
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <Clock className="w-4 h-4 text-[#1877F2]" />
            <span>Ends In:</span>
            <span className="px-2 py-1 rounded bg-white text-black font-mono">
              {String(hrs).padStart(2, "0")}h
            </span>
            <span>:</span>
            <span className="px-2 py-1 rounded bg-white text-black font-mono">
              {String(mins).padStart(2, "0")}m
            </span>
            <span>:</span>
            <span className="px-2 py-1 rounded bg-white text-black font-mono">
              {String(secs).padStart(2, "0")}s
            </span>
          </div>
        </div>
      </section>

      {/* 7. Authentic Retail Product Grid */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {selectedCat === "all"
                ? lang === "bn"
                  ? "ট্রেন্ডিং ও বেস্টসেলার কালেকশন"
                  : "Trending & Featured Arrivals"
                : selectedCat}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Showing {filteredProducts.length} authentic products
            </p>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পণ্য খুঁজুন..."
              className="w-full px-4 py-2.5 rounded-full border border-zinc-300 text-sm bg-zinc-50 text-black"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((prod, idx) => {
            const discountPct =
              prod.compareAtPrice && prod.compareAtPrice > prod.price
                ? Math.round(
                    ((prod.compareAtPrice - prod.price) / prod.compareAtPrice) *
                      100
                  )
                : null;
            const wished = wishlist.includes(prod.id);

            return (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className={`group rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between border transition-all ${
                  tokens.isDark
                    ? "bg-zinc-900 border-white/10 hover:border-white/30"
                    : "bg-white border-zinc-200/90 hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                <div>
                  <div className="relative overflow-hidden">
                    <Link href={`/s/${site.slug}/p/${prod.slug}`}>
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-48 sm:h-64 object-cover group-hover:scale-105 transition duration-500"
                      />
                    </Link>

                    {/* Discount & Specialty Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {discountPct && (
                        <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] sm:text-[11px] font-extrabold">
                          -{discountPct}% OFF
                        </span>
                      )}
                      {prod.badge && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-white text-[10px] font-bold"
                          style={{ backgroundColor: cs.primary }}
                        >
                          {prod.badge}
                        </span>
                      )}
                    </div>

                    {/* Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(prod.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-zinc-800 flex items-center justify-center shadow hover:scale-110 transition"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          wished ? "fill-red-500 text-red-500" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-[11px] opacity-65 font-semibold">
                      <span className="truncate">{prod.category}</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-500 font-bold">
                        <Star className="w-3 h-3 fill-current" /> 4.9
                      </span>
                    </div>

                    <Link
                      href={`/s/${site.slug}/p/${prod.slug}`}
                      className="font-bold text-sm sm:text-base mt-1.5 block hover:text-[#1877F2] transition line-clamp-2 min-h-[40px]"
                    >
                      {lang === "bn" ? prod.name : prod.nameEn}
                    </Link>

                    {/* Quick Variant Preview */}
                    {prod.variants[0] && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {prod.variants[0].options.slice(0, 4).map((opt) => (
                          <span
                            key={opt}
                            className={`text-[10px] px-2 py-0.5 rounded border ${
                              tokens.isDark
                                ? "border-white/15 text-zinc-300"
                                : "border-zinc-200 text-zinc-600"
                            }`}
                          >
                            {opt}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-luxury-italic text-xl sm:text-2xl font-bold">
                        ৳{prod.price.toLocaleString()}
                      </span>
                      {prod.compareAtPrice && (
                        <span className="text-xs line-through opacity-45">
                          ৳{prod.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-4 sm:pb-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(prod, false)}
                    title="Add to Bag"
                    className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition ${
                      tokens.isDark
                        ? "border-white/20 hover:bg-white/10"
                        : "border-zinc-300 hover:bg-zinc-100"
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(prod, true)}
                    className="flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition hover:opacity-90 shadow-sm"
                    style={{
                      backgroundColor: cs.buttonBg,
                      color: cs.buttonText,
                    }}
                  >
                    {lang === "bn" ? "অর্ডার করুন" : "Order Now"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 8. Retail Brand Trust & Delivery Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-3xl border ${
            tokens.isDark
              ? "bg-zinc-900/70 border-white/10"
              : "bg-zinc-50 border-zinc-200/80"
          }`}
        >
          {[
            {
              icon: Truck,
              title: "Express Home Delivery",
              desc: "ঢাকায় ২৪ ঘণ্টা ও সারাদেশে ৪৮–৭২ ঘণ্টায় ডেলিভারি",
            },
            {
              icon: ShieldCheck,
              title: "100% Authentic Quality",
              desc: "পণ্য হাতে পেয়ে দেখে টাকা পরিশোধের সুবিধা",
            },
            {
              icon: RefreshCw,
              title: "7-Day Easy Exchange",
              desc: "সাইজ বা যেকোনো সমস্যায় দ্রুত পরিবর্তন সুবিধা",
            },
            {
              icon: Phone,
              title: "Dedicated Support",
              desc: `সরাসরি কল বা হোয়াটসঅ্যাপ: ${site.phone}`,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-start gap-3.5">
                <div
                  className="w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0"
                  style={{ backgroundColor: cs.primary }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className="text-xs opacity-70 mt-0.5">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Full Multi-Column E-Commerce Brand Footer */}
      <footer
        className="mt-8 border-t border-white/10 py-14"
        style={{
          backgroundColor: cs.footerBg,
          color: cs.footerText,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="font-extrabold text-xl text-white">
              {lang === "bn" ? site.name : site.nameEn}
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              {lang === "bn" ? site.aboutUs : site.aboutUsEn}
            </p>
          </div>

          <div>
            <div className="font-bold text-white mb-3">Shop Categories</div>
            <ul className="space-y-2 text-xs text-zinc-400">
              {site.categories.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCat(c);
                      window.scrollTo({ top: 500, behavior: "smooth" });
                    }}
                    className="hover:text-white transition"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-bold text-white mb-3">Customer Care</div>
            <p className="text-xs text-zinc-400">📞 Hotline: {site.phone}</p>
            <p className="text-xs text-zinc-400 mt-1.5">✉️ {site.email}</p>
            <p className="text-xs text-zinc-400 mt-1.5">📍 {site.address}</p>
          </div>

          <div className="space-y-3">
            <div className="font-bold text-white">
              Delivery & Payment Partners
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
              {["Cash on Delivery", "bKash", "Nagad", "SSLCommerz"].map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-1 rounded-md bg-white/10 text-white"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-400">
              <span>🚚 Steadfast</span> • <span>Pathao</span> •{" "}
              <span>RedX</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide-over Bag & Express Checkout Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#F8F9FB] text-zinc-900 w-full max-w-lg h-full overflow-y-auto p-5 sm:p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <h3 className="text-xl font-extrabold">
                {lang === "bn"
                  ? `আপনার শপিং ব্যাগ (${totalItems})`
                  : `Shopping Bag (${totalItems})`}
              </h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-xl hover:bg-black/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-16 text-zinc-500 text-sm">
                আপনার ব্যাগে এখনো কোনো পণ্য যোগ করা হয়নি।
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-black/10"
                    >
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover"
                          />
                        )}
                        <div>
                          <div className="font-bold text-sm">{item.name}</div>
                          <div className="text-xs text-zinc-500">
                            ৳{item.price} × {item.quantity}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setCart((prev) =>
                            prev.filter((i) => i.productId !== item.productId)
                          )
                        }
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <CheckoutPanel
                  site={site}
                  items={cart}
                  lang={lang}
                  sourcePage={`/s/${site.slug}`}
                  onSuccess={() => setCart([])}
                />
              </>
            )}
          </div>
        </div>
      )}

      {/* Customer Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white text-zinc-900 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-black/10">
            <div className="bg-[#050505] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <div className="font-extrabold text-sm">{site.name} সাপোর্ট</div>
                <div className="text-[11px] text-zinc-400">
                  Zimi AI দ্বারা তাৎক্ষণিক উত্তর সক্রিয়
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-3 max-h-72 overflow-y-auto bg-zinc-50">
              {chatMsgs.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl text-xs sm:text-sm max-w-[85%] ${
                    m.sender === "customer"
                      ? "ml-auto bg-[#050505] text-white"
                      : "bg-white border border-zinc-200 text-zinc-800"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {sendingChat && (
                <div className="text-xs text-zinc-400">টাইপ করছে...</div>
              )}
            </div>

            <form
              onSubmit={handleSendCustomerChat}
              className="p-3 bg-white border-t border-zinc-200 space-y-2"
            >
              <input
                type="text"
                value={chatName}
                onChange={(e) => setChatName(e.target.value)}
                placeholder="আপনার নাম (ঐচ্ছিক)"
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-xs"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="আপনার প্রশ্ন লিখুন..."
                  className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#050505] text-white font-bold text-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
