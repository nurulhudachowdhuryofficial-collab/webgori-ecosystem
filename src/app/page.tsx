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
  Zap,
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
  const [lang, setLang] = useState<Language>("bn");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userSiteSlug, setUserSiteSlug] = useState<string | null>(null);

  // Builder / Auth state
  const [authMode, setAuthMode] = useState<
    "create" | "login" | "forgot" | "reset"
  >("create");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [ownerName, setOwnerName] = useState("");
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
          name: ownerName || siteName || "উদ্যোক্তা",
          siteName: siteName || "আমার প্রিমিয়াম স্টোর",
          category,
          email,
          phone,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "কিছু একটা সমস্যা হয়েছে।");
      } else {
        playWebgoriSound("milestone_fanfare");
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("সার্ভারে সংযোগ দেওয়া যায়নি। আবার চেষ্টা করুন।");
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
        setErrorMsg(data.error || "লগইন ব্যর্থ হয়েছে।");
      } else {
        playWebgoriSound("zimi_pulse");
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("লগইন করার সময় সমস্যা হয়েছে।");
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
        setErrorMsg(data.error || "ইমেইল পাওয়া যায়নি।");
      } else {
        if (data.resetTokenPreview) {
          setResetToken(data.resetTokenPreview);
        }
        setInfoMsg(
          "আপনার ইমেইলে রিসেট টোকেন পাঠানো হয়েছে! নিচে নতুন পাসওয়ার্ড দিন।"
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
        setErrorMsg(data.error || "রিসেট ব্যর্থ হয়েছে।");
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
    <div className="min-h-screen bg-[#F8F9FB] text-[#050505] subtle-grid relative">
      {/* Top Sticky Glassy White Header */}
      <header className="sticky top-0 z-40 glass-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-[#050505] text-white flex items-center justify-center font-extrabold text-lg shadow-md group-hover:scale-105 transition">
              W
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight block leading-none">
                Webgori
              </span>
              <span className="text-[11px] text-zinc-500 font-medium">
                {lang === "bn" ? "ওয়েবগড়ি ইকোসিস্টেম" : "AI Web Ecosystem"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-zinc-700">
            <a href="#categories" className="hover:text-black transition">
              {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
            </a>
            <a href="#themes" className="hover:text-black transition">
              {lang === "bn" ? "৮টি স্পেশাল থিম" : "8 Pro Themes"}
            </a>
            <a href="#zimi-ai" className="hover:text-black transition">
              {lang === "bn" ? "জিমি 3D এআই" : "Zimi 3D AI"}
            </a>
            <a href="#pricing" className="hover:text-black transition">
              {lang === "bn" ? "প্রাইসিং" : "Pricing"}
            </a>
            <Link
              href="/s/obsidian-bd"
              className="inline-flex items-center gap-1 text-[#1877F2] hover:underline"
            >
              {lang === "bn" ? "লাইভ ডেমো স্টোর" : "Live Demo Store"}
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </nav>

          {/* Prominent High-Visibility Top Action Buttons + 3-Dot Language Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/download/webgori-studio.apk"
              download="Webgori-Studio-v1.0.apk"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-white border border-black/15 text-xs sm:text-sm font-bold text-[#050505] hover:bg-zinc-100 shadow-sm transition"
            >
              <Download className="w-4 h-4 text-[#1877F2]" />
              <span>{lang === "bn" ? "Download APK" : "Download APK"}</span>
            </a>

            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#050505] text-white text-xs sm:text-sm font-bold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>{lang === "bn" ? "স্টুডিওতে যান" : "Open Studio"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setShowAuthModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#050505] text-white text-xs sm:text-sm font-bold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>
                  {lang === "bn" ? "স্টুডিওতে যান" : "Launch Studio"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <LanguageMenu lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-white text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#1877F2] animate-pulse" />
              <span>
                {lang === "bn"
                  ? "১ মাসের ফ্রি ট্রায়াল • ০% অর্ডার কমিশন • ভয়েস AI বিল্ডার"
                  : "1-Month Free Trial • 0% Order Fee • Voice AI Website Builder"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.13] text-[#050505]">
              {lang === "bn" ? (
                <>
                  মাত্র কয়েক সেকেন্ডেই তৈরি করে ফেলুন{" "}
                  <span className="underline decoration-[#1877F2]/40 decoration-4 underline-offset-8">
                    আপনার স্বপ্নের ওয়েবসাইট
                  </span>
                </>
              ) : (
                <>
                  Build Your Complete{" "}
                  <span className="underline decoration-[#1877F2]/40 decoration-4 underline-offset-8">
                    Business Ecosystem
                  </span>{" "}
                  in Seconds
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              {lang === "bn"
                ? "ই-কমার্স, এজেন্সি, ডেন্টিস্ট ক্লিনিক বা পোর্টফোলিও—যেকোনো ক্যাটাগরির প্রিমিয়াম ওয়েবসাইট খুলুন ১ ক্লিকে। সাথে পাচ্ছেন আমাদের কিউট 3D রোবট এআই ‘জিমি’ (Zimi), ৮টি স্পেশাল থিম, আনলিমিটেড ল্যান্ডিং পেজ, ডিপ সার্ভার-সাইড ট্র্যাকিং (Meta CAPI / GA4 / TikTok) এবং ফেক-অর্ডার গার্ড!"
                : "Launch an E-Commerce store, Agency, Clinic, or Portfolio in one click. Powered by Zimi 3D Voice AI, 8 architectural themes, unlimited landing pages, server-side CAPI tracking, and frictionless anti-fake-order protection."}
            </p>

            {/* Above-the-fold Dual Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#instant-create"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-[#050505] text-white font-bold text-sm sm:text-base shadow-obsidian hover:bg-zinc-900 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles className="w-5 h-5 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "ফ্রিতে ওয়েবসাইট তৈরি করুন"
                    : "Create Website Free"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/download/webgori-studio.apk"
                download="Webgori-Studio-v1.0.apk"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl glass-white font-bold text-sm sm:text-base text-[#050505] hover:bg-white transition-all"
              >
                <Download className="w-5 h-5 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "অ্যান্ড্রয়েড অ্যাপ ডাউনলোড (APK)"
                    : "Download Android APK"}
                </span>
              </a>

              {userSiteSlug && (
                <Link
                  href={`/s/${userSiteSlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl text-sm font-bold text-[#1877F2] hover:bg-[#1877F2]/5 transition"
                >
                  <span>আপনার লাইভ সাইট দেখুন</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Trust Stats Bar */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 max-w-xl">
              <div className="glass-white rounded-2xl p-3.5">
                <div className="text-xl sm:text-2xl font-extrabold text-[#050505]">
                  ৮টি+
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  {lang === "bn"
                    ? "হোম, প্রোডাক্ট ও থ্যাংক ইউ থিম"
                    : "Distinct Page Themes"}
                </div>
              </div>
              <div className="glass-white rounded-2xl p-3.5">
                <div className="text-xl sm:text-2xl font-extrabold text-[#050505]">
                  ১০০%
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  {lang === "bn"
                    ? "Meta CAPI ও সার্ভার ট্র্যাকিং"
                    : "Server-Side CAPI & GA4"}
                </div>
              </div>
              <div className="glass-white rounded-2xl p-3.5">
                <div className="text-xl sm:text-2xl font-extrabold text-[#050505]">
                  ৳০
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  {lang === "bn"
                    ? "প্রথম ১ মাস সম্পূর্ণ ফ্রি ট্রায়াল"
                    : "First 30 Days Free Trial"}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Instant Website Creation Card */}
          <motion.div
            id="instant-create"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="glass-white-strong rounded-[28px] p-6 sm:p-8 border border-black/10 relative overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1877F2]">
                    {lang === "bn" ? "তাৎক্ষণিক সেটআপ" : "Instant Setup"}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#050505]">
                    {lang === "bn"
                      ? "এখনই আপনার ওয়েবসাইট খুলুন"
                      : "Create Your Website Now"}
                  </h2>
                </div>
                <ZimiRobotMascot size="sm" />
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCreateSite} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "আপনার ওয়েবসাইট বা প্রতিষ্ঠানের নাম *"
                      : "Website / Business Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "যেমন: রয়্যাল ফ্যাশন বিডি"
                        : "e.g. Royal Fashion BD"
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm font-medium focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "ওয়েবসাইটের ক্যাটাগরি নির্বাচন করুন *"
                      : "Select Website Category *"}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as BusinessCategory)
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm font-semibold focus:outline-none focus:border-[#1877F2]"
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
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {lang === "bn" ? "ইমেইল অ্যাড্রেস *" : "Email Address *"}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#1877F2]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {lang === "bn" ? "মোবাইল নাম্বার *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#1877F2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "নিরাপদ পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *"
                      : "Secure Password (min 6 chars) *"}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#050505] text-white font-bold text-sm sm:text-base hover:bg-zinc-800 transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                >
                  <span>
                    {loading
                      ? lang === "bn"
                        ? "আপনার ওয়েবসাইট তৈরি হচ্ছে..."
                        : "Creating your website..."
                      : lang === "bn"
                      ? "ক্রিয়েট ওয়েবসাইট (১ মাস ফ্রি ট্রায়াল)"
                      : "Create Website (1-Month Free Trial)"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-4 pt-4 border-t border-black/10 flex items-center justify-between text-xs text-zinc-600">
                <span>
                  {lang === "bn"
                    ? "আগে থেকেই একাউন্ট আছে?"
                    : "Already have a website?"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuthModal(true);
                  }}
                  className="font-bold text-[#1877F2] hover:underline"
                >
                  {lang === "bn" ? "লগইন করুন →" : "Sign In →"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Multi-Category Showcase */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1877F2]">
            {lang === "bn" ? "যেকোনো ব্যবসার জন্য প্রস্তুত" : "Multi-Category Engine"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "bn"
              ? "যা তা ওয়েবসাইট নয় — আপনার ক্যাটাগরি অনুযায়ী স্পেশাল ডিজাইন"
              : "Tailored Architecture for Every Business Category"}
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
              className="cursor-pointer glass-white rounded-3xl p-6 hover:-translate-y-1 hover:border-black/25 transition-all group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#050505] text-white flex items-center justify-center mb-4 group-hover:bg-[#1877F2] transition">
                <Store className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-[#050505]">
                {lang === "bn" ? cat.nameBn : cat.nameEn}
              </h3>
              <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                {lang === "bn" ? cat.descBn : cat.descEn}
              </p>
              <div className="mt-4 text-xs font-bold text-[#050505] inline-flex items-center gap-1 group-hover:text-[#1877F2]">
                <span>
                  {lang === "bn"
                    ? "এই ক্যাটাগরিতে সাইট খুলুন"
                    : "Select Category"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Zimi 3D AI Showcase */}
      <section id="zimi-ai" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="glass-obsidian rounded-[36px] p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold">
                <Mic className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "ভয়েস ও টেক্সট সর্বশক্তিমান AI বিল্ডার"
                    : "Omnipotent Voice + Text AI Agent"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                {lang === "bn"
                  ? "পরিচিত হোন ‘জিমি’ (Zimi)-এর সাথে — মুখে বললেই বানিয়ে দেবে পুরো ওয়েবসাইট!"
                  : "Meet Zimi — Speak in Bangla or English & Watch Your Store Build Itself"}
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {lang === "bn"
                  ? "ম্যানুয়ালি যা করা যায়, আমাদের কালো 3D রোবট জিমি তার সবকিছু একাই করতে পারে! ভয়েসে বলুন নতুন ল্যান্ডিং পেজ বানাতে, পণ্যের ছবি দিয়ে দাম সেট করতে, থিম বদলাতে, আজকে কয়টা অর্ডার এসেছে জানতে, কিংবা মেসেঞ্জার ও হোয়াটসঅ্যাপ ইনবক্সে Google Sheets দেখে কাস্টমারকে অটো-রিপ্লাই দিতে।"
                  : "Everything you can do manually in the dashboard, Zimi executes via voice or text—generating landing pages from product photos, switching themes, reporting analytics, and auto-replying to Messenger & WhatsApp using your Google Docs/Sheets."}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                {[
                  "“হ্যালো জিমি, লাক্সারি ঘড়ির একটা স্টোর বানাও”",
                  "“এই ছবি দিয়ে ১৪৯০ টাকায় ল্যান্ডিং পেজ বানিয়ে দাও”",
                  "“আজকে কয়টা অর্ডার এসেছে ও লোড স্পিড কেমন?”",
                  "“Google Sheet দেখে মেসেঞ্জারে কাস্টমারের উত্তর দাও”",
                ].map((cmd, i) => (
                  <div
                    key={i}
                    className="px-4 py-3 rounded-2xl bg-white/10 border border-white/10 font-medium text-zinc-100"
                  >
                    🎙️ {cmd}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
              <div className="p-8 rounded-full bg-white/5 border border-white/10 mb-4">
                <ZimiRobotMascot size="lg" listening />
              </div>
              <div className="text-lg font-extrabold">জিমি (Zimi 3D AI)</div>
              <div className="text-xs text-zinc-400 mt-1">
                নেভিগেশন বারের ঠিক মাঝখানে সবসময় আপনার নির্দেশের অপেক্ষায়
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Distinct Themes Preview */}
      <section id="themes" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1877F2]">
            {lang === "bn"
              ? "হোম, প্রোডাক্ট ও থ্যাংক ইউ পেজের আলাদা থিম"
              : "Independent Multi-Page Theme Engine"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "bn"
              ? "৮টি সম্পূর্ণ ভিন্ন স্পেশাল থিম + থ্যাংক ইউ পেজ ১-ক্লিক আপসেল"
              : "8 Distinct Architectural Themes + 1-Click Thank You Upsells"}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2">
            {lang === "bn"
              ? "যেমন কেউ পাঞ্জাবি কিনলে থ্যাংক ইউ পেজে অটোমেটিক দেখাবে—‘সাথে ম্যাচিং সেলোয়ার/পায়জামাও নিতে পারেন’!"
              : "Choose independent themes for Home, Product Detail, and Thank You pages with built-in post-purchase upsells."}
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
                  <div className="px-2.5 py-1 rounded-lg bg-black/80 text-white text-[11px] font-bold">
                    {th.nameEn}
                  </div>
                </div>
                <h3 className="font-extrabold text-base text-[#050505]">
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

      {/* CoreBD Power Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-5">
          <div className="glass-white rounded-3xl p-6">
            <ShieldCheck className="w-8 h-8 text-[#050505] mb-3" />
            <h3 className="text-lg font-extrabold">
              স্মার্ট ফেক-অর্ডার গার্ড (Zero-Delay)
            </h3>
            <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
              আসল ক্রেতাকে স্লো OTP দিয়ে বিরক্ত না করেই Steadfast/Pathao/RedX ডেলিভারি রেশিও, ডিভাইস ফিঙ্গারপ্রিন্ট ও ইনকমপ্লিট অর্ডার অটো-সেভ দিয়ে ফেক অর্ডার প্রতিরোধ।
            </p>
          </div>
          <div className="glass-white rounded-3xl p-6">
            <TrendingUp className="w-8 h-8 text-[#1877F2] mb-3" />
            <h3 className="text-lg font-extrabold">
              ডিপ ব্রাউজার + সার্ভার-সাইড ট্র্যাকিং
            </h3>
            <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
              Meta Pixel + Conversions API (CAPI), Google GA4 + GTM Server-Side এবং TikTok Events API—যাতে আপনার অ্যাডের কনভার্সন ও ROAS বাড়ে দ্বিগুণ।
            </p>
          </div>
          <div className="glass-white rounded-3xl p-6">
            <Layers className="w-8 h-8 text-[#050505] mb-3" />
            <h3 className="text-lg font-extrabold">
              আনলিমিটেড ল্যান্ডিং পেজ + স্মার্ট ক্লিনআপ
            </h3>
            <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
              যত খুশি ল্যান্ডিং পেজ তৈরি করুন। কোনো পেজ অব্যবহৃত থাকলে আগে নোটিফিকেশন ও ইমেইল পাঠিয়ে জিজ্ঞেস করবে আপনি পেজটি রাখতে চান কি না!
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1877F2]">
            {lang === "bn" ? "সহজ ও স্বচ্ছ প্রাইসিং" : "Transparent BDT Pricing"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            {lang === "bn"
              ? "প্রথম ১ মাস সম্পূর্ণ ফ্রি — এরপর আপনার প্রয়োজন অনুযায়ী প্ল্যান"
              : "Start 1 Month Free — Scale Without Per-Order Commissions"}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.id === "pro";
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition ${
                  isPopular
                    ? "bg-[#050505] text-white shadow-obsidian ring-2 ring-[#1877F2]"
                    : "glass-white text-[#050505]"
                }`}
              >
                <div>
                  {plan.badgeBn && (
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
                  <h3 className="text-lg font-extrabold">
                    {lang === "bn" ? plan.nameBn : plan.nameEn}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold">
                      ৳{plan.priceBdt}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isPopular ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      {lang === "bn" ? plan.periodBn : plan.periodEn}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm">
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
                  className={`mt-6 w-full py-3 rounded-xl font-bold text-sm text-center block transition ${
                    isPopular
                      ? "bg-white text-[#050505] hover:bg-zinc-100"
                      : "bg-[#050505] text-white hover:bg-zinc-800"
                  }`}
                >
                  {lang === "bn" ? "শুরু করুন" : "Get Started"}
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean Premium Footer */}
      <footer className="border-t border-black/10 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-600">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#050505] text-white flex items-center justify-center font-extrabold">
              W
            </div>
            <span className="font-bold text-[#050505]">
              Webgori (ওয়েবগড়ি) Ecosystem
            </span>
            <span>• © {new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-semibold">
            <Link href="/s/obsidian-bd" className="hover:text-black">
              লাইভ ডেমো স্টোর
            </Link>
            <a href="/download/webgori-studio.apk" download className="hover:text-black">
              Download APK
            </a>
            <Link href="/dashboard" className="hover:text-black">
              মার্চেন্ট ড্যাশবোর্ড
            </Link>
          </div>
        </div>
      </footer>

      {/* Strict Email-Bound Login & Forgot/Reset Password Modal */}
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
                <h3 className="text-lg font-extrabold">
                  {authMode === "login"
                    ? "আপনার স্টুডিওতে লগইন করুন"
                    : authMode === "forgot"
                    ? "পাসওয়ার্ড রিসেট করুন"
                    : "নতুন পাসওয়ার্ড সেট করুন"}
                </h3>
                <p className="text-xs text-zinc-500">
                  শুধুমাত্র আপনার নিবন্ধিত নির্দিষ্ট ইমেইল দিয়েই লগইন করা যাবে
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
                  <label className="block text-xs font-bold mb-1">
                    নিবন্ধিত ইমেইল অ্যাড্রেস
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    পাসওয়ার্ড
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#050505] text-white font-bold text-sm hover:bg-zinc-800 transition"
                >
                  {loading ? "যাচাই করা হচ্ছে..." : "নিরাপদ লগইন করুন"}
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
                    পাসওয়ার্ড ভুলে গেছেন? (Forgot Password)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("demo@webgori.com");
                      setPassword("Demo@1234");
                    }}
                    className="text-zinc-600 font-semibold hover:text-black"
                  >
                    ডেমো লগইন তথ্য ভরুন
                  </button>
                </div>
              </form>
            )}

            {authMode === "forgot" && (
              <form onSubmit={handleForgot} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    আপনার নিবন্ধিত ইমেইল দিন
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#050505] text-white font-bold text-sm"
                >
                  {loading ? "পাঠানো হচ্ছে..." : "রিসেট কোড পাঠান"}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="w-full text-xs text-zinc-500 font-semibold"
                >
                  ← লগইনে ফিরে যান
                </button>
              </form>
            )}

            {authMode === "reset" && (
              <form onSubmit={handleReset} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    রিসেট টোকেন (ইমেইলে পাঠানো কোড)
                  </label>
                  <input
                    type="text"
                    required
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    নতুন পাসওয়ার্ড দিন
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="নতুন পাসওয়ার্ড"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#050505] text-white font-bold text-sm"
                >
                  পাসওয়ার্ড পরিবর্তন সম্পন্ন করুন
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
