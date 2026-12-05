"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Layers,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from "lucide-react";
import {
  CATEGORY_OPTIONS,
  PRICING_PLANS,
  THEME_CATALOG,
} from "@/lib/presets";
import { BusinessCategory, Language } from "@/lib/types";
import { ZimiRobotMascot } from "@/components/ZimiRobotMascot";
import { LanguageMenu } from "@/components/LanguageMenu";
import { playWebgoriSound } from "@/lib/sound-engine";

export default function WebgoriLandingPage() {
  const router = useRouter();
  // Primary theme = English ("en"), switchable anytime to Bangla ("bn") via 3-dot menu!
  const [lang, setLang] = useState<Language>("en");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userSiteSlug, setUserSiteSlug] = useState<string | null>(null);

  const [authMode, setAuthMode] = useState<
    "create" | "login" | "forgot" | "reset"
  >("create");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [ownerName] = useState("");
  const [siteName, setSiteName] = useState("");
  const [category, setCategory] = useState<BusinessCategory>("ecommerce");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((data) => {
        if (data?.authenticated) {
          setIsLoggedIn(true);
          setUserSiteSlug(data?.site?.slug || null);
        }
      })
      .catch(() => {});
  }, []);

  const handleCreateSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          name: ownerName || siteName || "Founder",
          siteName: siteName || "Maison Royale",
          category,
          email,
          phone,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
      } else {
        playWebgoriSound("milestone_fanfare");
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Login failed.");
      } else {
        playWebgoriSound("zimi_pulse");
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("Login error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "forgot_password", email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Email not found.");
      } else {
        if (data.resetTokenPreview) {
          setResetToken(data.resetTokenPreview);
        }
        setInfoMsg(
          lang === "bn"
            ? "আপনার ইমেইলে রিসেট টোকেন পাঠানো হয়েছে! নিচে নতুন পাসওয়ার্ড দিন।"
            : "Reset code sent to your email! Enter your new password below."
        );
        setAuthMode("reset");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset_password",
          email,
          token: resetToken,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Reset failed.");
      } else {
        setInfoMsg(data.message);
        setPassword(newPassword);
        setAuthMode("login");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#050505] subtle-grid relative">
      {/* Top Sticky Glassy White Header */}
      <header className="sticky top-0 z-40 glass-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[#050505] text-white flex items-center justify-center font-extrabold text-lg shadow-md group-hover:scale-105 transition">
              W
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-extrabold text-xl tracking-tight leading-none">
                  Webgori
                </span>
                <span className="font-cursive-accent text-base text-[#1877F2]">
                  Studio
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-400 font-semibold block mt-0.5">
                {lang === "bn" ? "ওয়েবগড়ি ইকোসিস্টেম" : "AI Commerce Architecture"}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600">
            <a href="#live-demos" className="hover:text-black transition">
              {lang === "bn" ? "লাইভ ডেমো সাইট" : "Live Demos"}
            </a>
            <a href="#categories" className="hover:text-black transition">
              {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
            </a>
            <a href="#themes" className="hover:text-black transition">
              {lang === "bn" ? "৮টি থিম" : "8 Themes"}
            </a>
            <a href="#zimi-ai" className="hover:text-black transition">
              {lang === "bn" ? "জিমি AI" : "Zimi 3D AI"}
            </a>
            <a href="#pricing" className="hover:text-black transition">
              {lang === "bn" ? "প্রাইসিং" : "Pricing"}
            </a>
          </nav>

          {/* Prominent High-Visibility Top Action Buttons + 3-Dot Language Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href="/download/webgori-studio.apk"
              download="Webgori-Studio-v1.0.apk"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white border border-black/15 text-xs sm:text-sm font-semibold text-[#050505] hover:bg-zinc-100 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Download APK</span>
            </a>

            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#050505] text-white text-xs sm:text-sm font-semibold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>{lang === "bn" ? "স্টুডিওতে যান" : "Open Studio"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setShowAuthModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#050505] text-white text-xs sm:text-sm font-semibold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>{lang === "bn" ? "স্টুডিওতে যান" : "Open Studio"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <LanguageMenu lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Section — $1M Editorial + Calligraphic Luxury Craftsmanship */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-white text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#1877F2] animate-pulse" />
              <span>
                {lang === "bn"
                  ? "১ মাসের ফ্রি ট্রায়াল • ০% অর্ডার কমিশন • ভয়েস AI বিল্ডার"
                  : "30-Day Free Trial  •  0% Commission  •  Voice AI Ecosystem"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.06] text-[#050505]">
              {lang === "bn" ? (
                <>
                  কয়েক সেকেন্ডেই গড়ে তুলুন{" "}
                  <span className="font-bangla-cursive font-normal text-5xl sm:text-6xl lg:text-[72px] text-[#050505] block mt-1">
                    আপনার স্বপ্নের{" "}
                    <span className="text-[#1877F2]">প্রিমিয়াম</span> ওয়েবসাইট
                  </span>
                </>
              ) : (
                <>
                  Architect Your{" "}
                  <span className="font-luxury-italic font-semibold text-5xl sm:text-7xl lg:text-[78px] tracking-tight block mt-0.5">
                    Signature{" "}
                    <span className="font-cursive-accent font-normal text-[#1877F2]">
                      Digital
                    </span>{" "}
                    Empire.
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl font-normal">
              {lang === "bn"
                ? "ই-কমার্স, এজেন্সি, ডেন্টিস্ট ক্লিনিক বা পোর্টফোলিও—১ ক্লিকে তৈরি করুন বিশ্বমানের ওয়েবসাইট। সাথে থাকছে আমাদের 3D রোবট এআই ‘জিমি’, ৮টি স্বতন্ত্র থিম, আনলিমিটেড ল্যান্ডিং পেজ, সার্ভার-সাইড CAPI ট্র্যাকিং এবং স্মার্ট ফেক-অর্ডার গার্ড।"
                : "Launch bespoke E-Commerce stores, Agencies, Clinics, or Portfolios in seconds. Engineered with Zimi 3D Voice AI, 8 distinct architectural themes, unlimited high-converting landing pages, server-side Meta CAPI & GA4, and frictionless fraud defense."}
            </p>

            {/* Dual Luxury CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#instant-create"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#050505] text-white font-semibold text-sm sm:text-base shadow-obsidian hover:bg-zinc-900 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "ফ্রিতে ওয়েবসাইট তৈরি করুন"
                    : "Start Building Free"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/s/obsidian-bd"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full glass-white font-semibold text-sm sm:text-base text-[#050505] hover:bg-white transition-all"
              >
                <span>
                  {lang === "bn"
                    ? "লাইভ ডেমো ওয়েবসাইট দেখুন"
                    : "Explore Live Demo Store"}
                </span>
                <ExternalLink className="w-4 h-4 text-[#1877F2]" />
              </Link>

              {userSiteSlug && (
                <Link
                  href={`/s/${userSiteSlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-semibold text-[#1877F2] hover:bg-[#1877F2]/5 transition"
                >
                  <span>Visit Your Site</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Refined Executive Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-3 max-w-xl">
              <div className="glass-white rounded-3xl p-4">
                <div className="font-luxury-italic text-3xl font-bold text-[#050505]">
                  8+ Themes
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "হোম, প্রোডাক্ট ও থ্যাংক ইউ পেজ"
                    : "Per-Page Independent UI"}
                </div>
              </div>
              <div className="glass-white rounded-3xl p-4">
                <div className="font-luxury-italic text-3xl font-bold text-[#050505]">
                  100% CAPI
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "ব্রাউজার + সার্ভার ট্র্যাকিং"
                    : "Deduplicated Ad Telemetry"}
                </div>
              </div>
              <div className="glass-white rounded-3xl p-4">
                <div className="font-luxury-italic text-3xl font-bold text-[#050505]">
                  30 Days
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "প্রথম মাস সম্পূর্ণ ফ্রি"
                    : "Complimentary Trial"}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Instant Creation Studio Card */}
          <motion.div
            id="instant-create"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="glass-white-strong rounded-[34px] p-6 sm:p-8 border border-black/10 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-cursive-accent text-lg text-[#1877F2] block">
                    {lang === "bn" ? "তাৎক্ষণিক স্টুডিও" : "Bespoke Launchpad"}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-[#050505]">
                    {lang === "bn"
                      ? "এখনই আপনার ওয়েবসাইট খুলুন"
                      : "Create Your Website"}
                  </h2>
                </div>
                <ZimiRobotMascot size="sm" />
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCreateSite} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    {lang === "bn"
                      ? "প্রতিষ্ঠান বা ওয়েবসাইটের নাম *"
                      : "Brand or Website Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "যেমন: রয়্যাল ফ্যাশন বিডি"
                        : "e.g. Maison Aurelia"
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/12 text-sm font-medium focus:outline-none focus:border-[#050505]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    {lang === "bn" ? "ব্যবসার ক্যাটাগরি *" : "Business Category *"}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as BusinessCategory)
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/12 text-sm font-medium focus:outline-none focus:border-[#050505]"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {lang === "bn" ? cat.nameBn : cat.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      {lang === "bn" ? "ইমেইল অ্যাড্রেস *" : "Email Address *"}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@brand.com"
                      className="w-full px-3.5 py-3 rounded-2xl bg-white border border-black/12 text-sm focus:outline-none focus:border-[#050505]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      {lang === "bn" ? "মোবাইল নাম্বার *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-3 rounded-2xl bg-white border border-black/12 text-sm focus:outline-none focus:border-[#050505]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    {lang === "bn"
                      ? "নিরাপদ পাসওয়ার্ড *"
                      : "Account Password (min 6 chars) *"}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/12 text-sm focus:outline-none focus:border-[#050505]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-[#050505] text-white font-semibold text-sm sm:text-base hover:bg-zinc-800 transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                >
                  <span>
                    {loading
                      ? lang === "bn"
                        ? "আপনার ওয়েবসাইট তৈরি হচ্ছে..."
                        : "Architecting Your Website..."
                      : lang === "bn"
                      ? "ওয়েবসাইট তৈরি করুন (১ মাস ফ্রি)"
                      : "Launch My Website (30 Days Free)"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between text-xs text-zinc-500">
                <span>
                  {lang === "bn"
                    ? "আগে থেকেই একাউন্ট আছে?"
                    : "Already own a workspace?"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuthModal(true);
                  }}
                  className="font-semibold text-[#050505] hover:text-[#1877F2] transition"
                >
                  {lang === "bn" ? "লগইন করুন →" : "Sign In to Studio →"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flagship Live Demo Website & Demo Landing Page Showcase */}
      <section id="live-demos" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="glass-obsidian rounded-[38px] p-7 sm:p-12 text-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-cursive-accent text-xl text-[#1877F2]">
                Live Crafted Showcases
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1">
                {lang === "bn"
                  ? "আমাদের প্ল্যাটফর্মে তৈরি লাইভ ডেমো ওয়েবসাইট ও ল্যান্ডিং পেজ দেখুন"
                  : "Experience What Webgori Builds Out of the Box"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
              {lang === "bn"
                ? "নিচের বাটনে ক্লিক করে সরাসরি আমাদের তৈরি করা সম্পূর্ণ ই-কমার্স স্টোর এবং হাই-কনভার্টিং ল্যান্ডিং পেজ ঘুরে দেখুন।"
                : "Inspect a live multi-page luxury store, dedicated sales funnel landing page, and 1-click post-purchase upsell flow."}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <Link
              href="/s/obsidian-bd"
              className="group rounded-3xl bg-white/[0.06] border border-white/12 p-6 hover:bg-white/[0.11] transition flex flex-col justify-between"
            >
              <div>
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"
                  alt="Obsidian Maison Demo Store"
                  className="w-full h-44 object-cover rounded-2xl mb-5 group-hover:scale-[1.02] transition"
                />
                <span className="text-[11px] uppercase tracking-widest text-[#1877F2] font-bold">
                  Full Demo Storefront
                </span>
                <h3 className="text-xl font-bold mt-1 flex items-baseline gap-2">
                  <span>Obsidian</span>
                  <span className="font-luxury-italic text-2xl font-normal">
                    Maison
                  </span>
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Complete luxury storefront with Glassy UI, slide-over bag, smart fraud shield & live AI support chat.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#1877F2]">
                <span>Open Live Demo Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </Link>

            <Link
              href="/s/obsidian-bd/lp/sapphire-chronograph"
              className="group rounded-3xl bg-white/[0.06] border border-white/12 p-6 hover:bg-white/[0.11] transition flex flex-col justify-between"
            >
              <div>
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
                  alt="Sapphire Chronograph Landing Page"
                  className="w-full h-44 object-cover rounded-2xl mb-5 group-hover:scale-[1.02] transition"
                />
                <span className="text-[11px] uppercase tracking-widest text-[#1877F2] font-bold">
                  High-Converting Funnel
                </span>
                <h3 className="text-xl font-bold mt-1">
                  Sapphire{" "}
                  <span className="font-luxury-italic text-2xl font-normal">
                    Chronograph
                  </span>{" "}
                  LP
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Dedicated 1-page sales funnel with urgency countdown, collector reviews & direct 1-step COD checkout.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#1877F2]">
                <span>Open Live Demo Landing Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </Link>

            <Link
              href="/s/obsidian-bd/p/obsidian-royal-panjabi"
              className="group rounded-3xl bg-white/[0.06] border border-white/12 p-6 hover:bg-white/[0.11] transition flex flex-col justify-between"
            >
              <div>
                <img
                  src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=900&q=85"
                  alt="Product & Upsell Flow"
                  className="w-full h-44 object-cover rounded-2xl mb-5 group-hover:scale-[1.02] transition"
                />
                <span className="text-[11px] uppercase tracking-widest text-[#1877F2] font-bold">
                  Product + Thank-You Upsell
                </span>
                <h3 className="text-xl font-bold mt-1">
                  Royal{" "}
                  <span className="font-luxury-italic text-2xl font-normal">
                    Panjabi
                  </span>{" "}
                  + Pajama Upsell
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Order this piece to experience our 1-click Thank-You Page matching Aligarh Pajama upsell!
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#1877F2]">
                <span>Test Product & Upsell Flow</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Multi-Category Showcase */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-cursive-accent text-xl text-[#1877F2]">
            {lang === "bn" ? "যেকোনো ব্যবসার জন্য" : "Tailored Ecosystems"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {lang === "bn" ? (
              "আপনার ক্যাটাগরি অনুযায়ী স্পেশাল আর্কিটেকচার"
            ) : (
              <>
                Six Industries.{" "}
                <span className="font-luxury-italic font-normal">
                  Infinite Bespoke Craft.
                </span>
              </>
            )}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORY_OPTIONS.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              onClick={() => {
                setCategory(cat.id);
                document
                  .getElementById("instant-create")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="cursor-pointer glass-white rounded-3xl p-7 hover:-translate-y-1 hover:border-black/20 transition-all group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#050505] text-white flex items-center justify-center mb-5 group-hover:bg-[#1877F2] transition">
                <Store className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050505]">
                {lang === "bn" ? cat.nameBn : cat.nameEn}
              </h3>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                {lang === "bn" ? cat.descBn : cat.descEn}
              </p>
              <div className="mt-5 text-xs font-semibold text-[#050505] inline-flex items-center gap-1.5 group-hover:text-[#1877F2]">
                <span>
                  {lang === "bn" ? "এই ক্যাটাগরিতে খুলুন" : "Launch Category"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Zimi 3D AI Showcase */}
      <section id="zimi-ai" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="glass-obsidian rounded-[38px] p-8 sm:p-14 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                <Mic className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Omnipotent Voice & Vision AI</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
                {lang === "bn" ? (
                  "পরিচিত হোন ‘জিমি’ (Zimi)-এর সাথে — মুখে বললেই বানিয়ে দেবে পুরো ওয়েবসাইট!"
                ) : (
                  <>
                    Meet{" "}
                    <span className="font-luxury-italic font-normal text-4xl sm:text-6xl">
                      Zimi
                    </span>{" "}
                    — Command Your Entire Business by Voice.
                  </>
                )}
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {lang === "bn"
                  ? "ভয়েসে বা লিখে বলুন নতুন ল্যান্ডিং পেজ বানাতে, থিম বদলাতে, কিংবা মেসেঞ্জার ও হোয়াটসঅ্যাপে Google Sheets দেখে কাস্টমারকে অটো-রিপ্লাই দিতে।"
                  : "Speak naturally in English or Bangla to switch page themes, generate photo-based sales funnels, inspect real-time revenue & load speed, or auto-reply to Messenger & WhatsApp inquiries trained on your Google Sheets."}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                {[
                  "“Build me a luxury watch store with Obsidian Noir UI”",
                  "“Create a landing page from this product photo at ৳1,490”",
                  "“How many orders came in today & how fast is page load?”",
                  "“Sync my Google Sheet catalog to Messenger auto-reply”",
                ].map((cmd, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 rounded-2xl bg-white/[0.08] border border-white/10 text-zinc-100"
                  >
                    🎙️ {cmd}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
              <div className="p-9 rounded-full bg-white/[0.04] border border-white/10 mb-4">
                <ZimiRobotMascot size="lg" listening />
              </div>
              <div className="font-luxury-italic text-3xl">Zimi 3D Agent</div>
              <div className="text-xs text-zinc-400 mt-1">
                Elevated at the center of your studio navigation bar
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Distinct Themes Preview */}
      <section id="themes" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-cursive-accent text-xl text-[#1877F2]">
            Multi-Theme Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {lang === "bn" ? (
              "৮টি সম্পূর্ণ ভিন্ন স্পেশাল থিম"
            ) : (
              <>
                Eight Radical Aesthetics.{" "}
                <span className="font-luxury-italic font-normal">
                  Zero Templates.
                </span>
              </>
            )}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2">
            Mix and match independent themes for your Home Page, Product Page, and Post-Purchase Upsell Thank You Page.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEME_CATALOG.map((th) => (
            <div
              key={th.id}
              className="glass-white rounded-3xl p-5 flex flex-col justify-between hover:-translate-y-1 transition"
            >
              <div>
                <div
                  className={`h-24 rounded-2xl mb-4 p-3 flex items-end ${th.previewBg} border border-black/10`}
                >
                  <div className="px-2.5 py-1 rounded-lg bg-black/85 text-white text-[11px] font-semibold">
                    {th.nameEn}
                  </div>
                </div>
                <h3 className="font-bold text-base text-[#050505]">
                  {lang === "bn" ? th.nameBn : th.nameEn}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  {lang === "bn" ? th.specialtyBn : th.specialtyEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Power Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-3 gap-5">
          <div className="glass-white rounded-3xl p-7">
            <ShieldCheck className="w-8 h-8 text-[#050505] mb-4" />
            <h3 className="text-lg font-bold">
              Frictionless Anti-Fake-Order Guard
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Zero slow OTPs for genuine buyers. Smart risk scoring combines courier delivery ratios (Steadfast/Pathao/RedX), velocity limits & instant incomplete-checkout capture.
            </p>
          </div>
          <div className="glass-white rounded-3xl p-7">
            <TrendingUp className="w-8 h-8 text-[#1877F2] mb-4" />
            <h3 className="text-lg font-bold">
              Server-Side CAPI & Ad Deduplication
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Native Meta Pixel + Conversions API (CAPI), Google GA4 + Server GTM, and TikTok Events API with shared event_id deduplication.
            </p>
          </div>
          <div className="glass-white rounded-3xl p-7">
            <Layers className="w-8 h-8 text-[#050505] mb-4" />
            <h3 className="text-lg font-bold">
              Unlimited AI Funnels & Smart Lifecycle
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Generate unlimited product funnels from a single photo. Unused pages notify you gracefully with a 1-click “Keep Page” option before cleanup.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-cursive-accent text-xl text-[#1877F2]">
            Transparent Membership
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {lang === "bn" ? (
              "প্রথম ১ মাস সম্পূর্ণ ফ্রি ট্রায়াল"
            ) : (
              <>
                Begin Complimentary.{" "}
                <span className="font-luxury-italic font-normal">
                  Scale Without Limits.
                </span>
              </>
            )}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.id === "pro";
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-7 flex flex-col justify-between transition ${
                  isPopular
                    ? "bg-[#050505] text-white shadow-obsidian ring-2 ring-[#1877F2]"
                    : "glass-white text-[#050505]"
                }`}
              >
                <div>
                  {(lang === "bn" ? plan.badgeBn : plan.badgeEn) && (
                    <span
                      className={`inline-block text-[11px] font-bold px-3 py-1 rounded-full mb-3 ${
                        isPopular
                          ? "bg-[#1877F2] text-white"
                          : "bg-black/5 text-zinc-800"
                      }`}
                    >
                      {lang === "bn" ? plan.badgeBn : plan.badgeEn}
                    </span>
                  )}
                  <h3 className="text-lg font-bold">
                    {lang === "bn" ? plan.nameBn : plan.nameEn}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-luxury-italic text-4xl font-bold">
                      ৳{plan.priceBdt}
                    </span>
                    <span
                      className={`text-xs ${
                        isPopular ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      {lang === "bn" ? plan.periodBn : plan.periodEn}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-xs sm:text-sm">
                    {(lang === "bn" ? plan.featuresBn : plan.featuresEn).map(
                      (f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPopular ? "text-[#1877F2]" : "text-[#050505]"
                            }`}
                          />
                          <span>{f}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <a
                  href="#instant-create"
                  className={`mt-7 w-full py-3.5 rounded-full font-semibold text-sm text-center block transition ${
                    isPopular
                      ? "bg-white text-[#050505] hover:bg-zinc-100"
                      : "bg-[#050505] text-white hover:bg-zinc-800"
                  }`}
                >
                  {lang === "bn" ? "শুরু করুন" : "Select Plan"}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-600">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#050505] text-white flex items-center justify-center font-extrabold">
              W
            </div>
            <span className="font-bold text-[#050505]">Webgori</span>
            <span className="font-cursive-accent text-base text-[#1877F2]">
              Studio
            </span>
            <span>• © {new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-medium">
            <Link href="/s/obsidian-bd" className="hover:text-black">
              Demo Website
            </Link>
            <Link
              href="/s/obsidian-bd/lp/sapphire-chronograph"
              className="hover:text-black"
            >
              Demo Landing Page
            </Link>
            <a
              href="/download/webgori-studio.apk"
              download
              className="hover:text-black"
            >
              Download APK
            </a>
            <Link href="/dashboard" className="hover:text-black">
              Merchant Studio
            </Link>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-white-strong rounded-3xl max-w-md w-full p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => {
                setShowAuthModal(false);
                setErrorMsg("");
                setInfoMsg("");
              }}
              className="absolute right-5 top-5 text-zinc-400 hover:text-black font-bold text-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-[#050505] text-white flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {authMode === "login"
                    ? "Sign In to Webgori Studio"
                    : authMode === "forgot"
                    ? "Reset Your Password"
                    : "Set New Password"}
                </h3>
                <p className="text-xs text-zinc-500">
                  Strict email-bound authentication enabled
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {errorMsg}
              </div>
            )}
            {infoMsg && (
              <div className="mb-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
                {infoMsg}
              </div>
            )}

            {authMode === "login" && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Registered Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-semibold text-sm hover:bg-zinc-800 transition"
                >
                  {loading ? "Verifying..." : "Sign In Securely"}
                </button>
                <div className="flex justify-between text-xs pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      setAuthMode("forgot");
                    }}
                    className="text-[#1877F2] font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("demo@webgori.com");
                      setPassword("Demo@1234");
                    }}
                    className="text-zinc-600 font-semibold hover:text-black"
                  >
                    Fill Demo Account
                  </button>
                </div>
              </form>
            )}

            {authMode === "forgot" && (
              <form onSubmit={handleForgot} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Enter Registered Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-semibold text-sm"
                >
                  {loading ? "Sending..." : "Send Reset Code"}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="w-full text-xs text-zinc-500 font-semibold"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}

            {authMode === "reset" && (
              <form onSubmit={handleReset} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Reset Code
                  </label>
                  <input
                    type="text"
                    required
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-semibold text-sm"
                >
                  Confirm New Password
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
