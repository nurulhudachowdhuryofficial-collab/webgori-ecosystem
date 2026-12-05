"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Language, OrderItem, Product, StoreSite } from "@/lib/types";
import { getThemeTokens } from "@/lib/theme-styles";
import { LanguageMenu } from "./LanguageMenu";
import { CheckoutPanel } from "./CheckoutPanel";

export function StorefrontView({ initialSite }: { initialSite: StoreSite }) {
  const [site] = useState<StoreSite>(initialSite);
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "en");
  const [selectedCat, setSelectedCat] = useState<string>("all");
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
      text: `আসসালামু আলাইকুম! ${site.name}-এ স্বাগতম। আমাদের কোনো পণ্য বা ডেলিভারি সম্পর্কে প্রশ্ন থাকলে লিখুন!`,
    },
  ]);
  const [sendingChat, setSendingChat] = useState(false);

  const tokens = getThemeTokens(site.themes.home);
  const sessionIdRef = useRef<string>("");
  const startTimeRef = useRef<number>(Date.now());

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

  const filteredProducts =
    selectedCat === "all"
      ? site.products
      : site.products.filter((p) => p.category === selectedCat);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className={tokens.pageWrap}>
      {/* Flash Deal Top Bar when Flash or Editorial theme active */}
      {(tokens.layoutVariant === "flash" ||
        tokens.layoutVariant === "editorial") && (
        <div className="bg-[#1877F2] text-white text-center text-xs font-bold py-2 px-4">
          {lang === "bn"
            ? `⚡ স্পেশাল অফার চলছে! সারাদেশে ক্যাশ অন ডেলিভারি • হটলাইন: ${site.phone}`
            : `⚡ Special Offer Live! Nationwide Cash on Delivery • Call: ${site.phone}`}
        </div>
      )}

      {/* Storefront Sticky Header */}
      <header className={`sticky top-0 z-30 ${tokens.headerWrap}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link href={`/s/${site.slug}`} className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-lg ${
                tokens.isDark
                  ? "bg-white text-black"
                  : "bg-[#050505] text-white"
              }`}
            >
              {site.logoText.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-lg leading-tight">
                {lang === "bn" ? site.name : site.nameEn}
              </div>
              <div className="text-[11px] opacity-60">{site.phone}</div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {site.landingPages.filter((l) => l.status !== "archived")[0] && (
              <Link
                href={`/s/${site.slug}/lp/${site.landingPages[0].slug}`}
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === "bn" ? "স্পেশাল অফার পেজ" : "Special Funnel"}
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold ${tokens.secondaryBtn}`}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">
                {lang === "bn" ? "মেসেজ দিন" : "Live Help"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`relative inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm ${tokens.primaryBtn}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === "bn" ? "ব্যাগ" : "Bag"}</span>
              {totalItems > 0 && (
                <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#1877F2] text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <LanguageMenu
              lang={lang}
              onChange={setLang}
              dark={tokens.isDark || site.themes.home === "flash"}
            />
          </div>
        </div>
      </header>

      {/* Hero Section with Entrance Motion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`p-6 sm:p-10 lg:p-14 overflow-hidden ${tokens.heroWrap}`}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-cursive-accent text-2xl text-[#1877F2] block">
                {lang === "bn" ? "প্রিমিয়াম সিগনেচার কালেকশন" : "Signature Atelier Collection"}
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1]">
                {lang === "bn" ? (
                  site.bannerTitle
                ) : (
                  <>
                    {site.bannerTitleEn.split("Meets")[0]}
                    {site.bannerTitleEn.includes("Meets") && (
                      <span className="font-luxury-italic font-normal block text-4xl sm:text-6xl mt-1">
                        Meets{site.bannerTitleEn.split("Meets")[1]}
                      </span>
                    )}
                  </>
                )}
              </h1>
              <p className="text-sm sm:text-base opacity-80 leading-relaxed max-w-xl">
                {lang === "bn" ? site.bannerSubtitle : site.bannerSubtitleEn}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#catalog"
                  className={`px-6 py-3.5 text-sm inline-flex items-center gap-2 ${tokens.primaryBtn}`}
                >
                  <span>
                    {lang === "bn" ? site.bannerCta : site.bannerCtaEn}
                  </span>
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className={`px-5 py-3.5 text-sm inline-flex items-center gap-2 ${tokens.secondaryBtn}`}
                >
                  <Phone className="w-4 h-4" />
                  <span>{site.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={site.bannerImage}
                alt={site.name}
                className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Filter + Product Grid */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {lang === "bn" ? "আমাদের পণ্য ও সেবাসমূহ" : "Our Collection"}
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`px-4 py-2 text-xs font-bold transition ${
                selectedCat === "all" ? tokens.primaryBtn : tokens.secondaryBtn
              }`}
            >
              {lang === "bn" ? "সবগুলো" : "All"}
            </button>
            {site.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-xs font-bold transition ${
                  selectedCat === cat ? tokens.primaryBtn : tokens.secondaryBtn
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`overflow-hidden flex flex-col justify-between ${tokens.cardWrap}`}
            >
              <div>
                <Link
                  href={`/s/${site.slug}/p/${prod.slug}`}
                  className="block relative overflow-hidden group"
                >
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
                  />
                  {prod.badge && (
                    <span
                      className={`absolute top-3 left-3 text-[11px] font-bold px-3 py-1 ${tokens.badgeStyle}`}
                    >
                      {prod.badge}
                    </span>
                  )}
                </Link>

                <div className="p-5">
                  <div className="text-[11px] uppercase tracking-wider opacity-60 font-bold">
                    {prod.category}
                  </div>
                  <Link
                    href={`/s/${site.slug}/p/${prod.slug}`}
                    className="font-extrabold text-base sm:text-lg mt-1 block hover:underline line-clamp-2"
                  >
                    {lang === "bn" ? prod.name : prod.nameEn}
                  </Link>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-luxury-italic text-2xl font-bold">
                      ৳{prod.price.toLocaleString()}
                    </span>
                    {prod.compareAtPrice && (
                      <span className="text-xs line-through opacity-50">
                        ৳{prod.compareAtPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 grid grid-cols-2 gap-2">
                <Link
                  href={`/s/${site.slug}/p/${prod.slug}`}
                  className={`py-2.5 text-center text-xs ${tokens.secondaryBtn}`}
                >
                  {lang === "bn" ? "বিস্তারিত" : "Details"}
                </Link>
                <button
                  type="button"
                  onClick={() => addToCart(prod, true)}
                  className={`py-2.5 text-xs ${tokens.primaryBtn}`}
                >
                  {lang === "bn" ? "অর্ডার করুন" : "Buy Now"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Us & Store Footer */}
      <footer
        className={`mt-16 border-t ${
          tokens.isDark ? "border-white/10" : "border-black/10"
        } py-12`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-extrabold text-lg">
              {lang === "bn" ? site.name : site.nameEn}
            </div>
            <p className="mt-2 opacity-75 text-xs sm:text-sm leading-relaxed">
              {lang === "bn" ? site.aboutUs : site.aboutUsEn}
            </p>
          </div>
          <div>
            <div className="font-extrabold mb-2">
              {lang === "bn" ? "যোগাযোগ ও ঠিকানা" : "Contact Info"}
            </div>
            <p className="opacity-80 text-xs sm:text-sm">📞 {site.phone}</p>
            <p className="opacity-80 text-xs sm:text-sm mt-1">✉️ {site.email}</p>
            <p className="opacity-80 text-xs sm:text-sm mt-1">📍 {site.address}</p>
          </div>
          <div>
            <div className="font-extrabold mb-2">
              {lang === "bn" ? "সোশ্যাল মিডিয়া ও লিংক" : "Quick Links"}
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              {site.socialLinks.facebook && (
                <a
                  href={site.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Facebook
                </a>
              )}
              {site.socialLinks.instagram && (
                <a
                  href={site.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Instagram
                </a>
              )}
              <Link href="/" className="text-[#1877F2] hover:underline">
                Powered by Webgori
              </Link>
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
                  ? `আপনার অর্ডার ব্যাগ (${totalItems})`
                  : `Your Bag (${totalItems})`}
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

      {/* Customer Chat Modal (Connected directly to Merchant Inbox + Zimi Auto-Reply) */}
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
