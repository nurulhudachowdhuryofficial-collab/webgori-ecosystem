"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Download,
  ExternalLink,
  GraduationCap,
  Home,
  Layers,
  Lock,
  Mic,
  MicOff,
  Palmtree,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  Tag,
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

const ROTATING_HERO_PHRASES = [
  {
    enScript: "Dream E-Commerce",
    enSerif: "Brand.",
    bnSub: "প্রিমিয়াম অনলাইন শপ ও Fashion Store",
  },
  {
    enScript: "Modern Hospital",
    enSerif: "& Patient App.",
    bnSub: "ডাক্তার সিরিয়াল, ল্যাব টেস্ট ও ব্র্যান্ডেড মোবাইল অ্যাপ",
  },
  {
    enScript: "Smart School",
    enSerif: "& Madrasa.",
    bnSub: "অনলাইন ভর্তি, নোটিশ বোর্ড ও স্টুডেন্ট অ্যাপ",
  },
  {
    enScript: "Luxury Resort",
    enSerif: "& Travel.",
    bnSub: "রুম বুকিং, ট্যুর প্যাকেজ ও ইনস্ট্যান্ট কনসিয়ার্জ",
  },
  {
    enScript: "High-Converting",
    enSerif: "Sales Funnel.",
    bnSub: "আনলিমিটেড AI Landing Page মুহূর্তেই",
  },
];

const LIVE_DEMO_TABS = [
  {
    id: "ecommerce" as const,
    labelBn: "ই-কমার্স শপ",
    labelEn: "E-Commerce",
    icon: Store,
    badge: "Royal Emerald • 0% Commission",
    title: "Royal Atelier BD",
    subtitle:
      "স্লাইডিং অফার ব্যানার, ছবিসহ মেগা ক্যাটাগরি, ফ্ল্যাশ ডিল, ১-ক্লিক ল্যান্ডিং পেজ ও থ্যাংক-ইউ আপসেল।",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/obsidian-bd",
    secondaryUrl: "/s/obsidian-bd/lp/sapphire-chronograph",
    secondaryLabel: "লাইভ সেলস ফানেল দেখুন",
    highlights: ["ক্যাশ অন ডেলিভারি ও ফ্রড গার্ড", "Steadfast / Pathao ১-ক্লিক", "১৫টি ১-ক্লিক কালার প্যাক"],
  },
  {
    id: "healthcare" as const,
    labelBn: "হসপিটাল ও অ্যাপ",
    labelEn: "Hospital & App",
    icon: Stethoscope,
    badge: "Trust Blue • White-Label Patient App",
    title: "লাইফকেয়ার স্পেশালাইজড হসপিটাল",
    subtitle:
      "বিশেষজ্ঞ ডাক্তার তালিকা, ১-ট্যাপ অনলাইন সিরিয়াল, প্যাথলজি টেস্ট প্রাইস লিস্ট, ২৪/৭ অ্যাম্বুলেন্স ও আলাদা পেশেন্ট মোবাইল অ্যাপ!",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/evercare-dhaka",
    secondaryUrl: "/s/evercare-dhaka/app",
    secondaryLabel: "Branded Patient App দেখুন",
    highlights: ["১-ট্যাপ ডাক্তার সিরিয়াল বুকিং", "হোম স্যাম্পল কালেকশন", "আলাদা ইনস্টলেবল Patient App"],
  },
  {
    id: "education" as const,
    labelBn: "স্কুল / মাদ্রাসা",
    labelEn: "School / Madrasa",
    icon: GraduationCap,
    badge: "Midnight Sapphire • Student Portal",
    title: "আল-আমিন মডেল স্কুল ও মাদ্রাসা",
    subtitle:
      "EIIN হেডার, লাইভ নোটিশ বোর্ড, অনলাইন ভর্তি ফরম, সম্মানিত শিক্ষকমণ্ডলী এবং অভিভাবকদের জন্য আলাদা স্টুডেন্ট অ্যাপ।",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/al-amin-academy",
    secondaryUrl: "/s/al-amin-academy/app",
    secondaryLabel: "Student App দেখুন",
    highlights: ["অনলাইন ভর্তি আবেদন ও অ্যালার্ট", "ডাইনামিক নোটিশ বোর্ড", "অভিভাবক ও স্টুডেন্ট অ্যাপ"],
  },
  {
    id: "hospitality" as const,
    labelBn: "রিসোর্ট ও হোটেল",
    labelEn: "Resort & Hotel",
    icon: Palmtree,
    badge: "Ocean Teal • Instant Concierge",
    title: "কোরাল বে সি-ভিউ রিসোর্ট",
    subtitle:
      "প্রাইভেট পুল ভিলা, হানিমুন প্যাকেজ, ফটো গ্যালারি এবং সরাসরি চেক-ইন/চেক-আউট রুম রিজার্ভেশন সিস্টেম।",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/coral-bay-resort",
    secondaryUrl: "/s/coral-bay-resort/app",
    secondaryLabel: "Guest App দেখুন",
    highlights: ["রুম ও ভিলা প্যাকেজ বুকিং", "কাপল ও ফ্যামিলি ট্যুর ডিল", "হোয়াটসঅ্যাপ ভিআইপি কনসিয়ার্জ"],
  },
];

const HEADER_ROTATING_BADGES = [
  "✨ Voice-এ বললেই তৈরি হয়ে যাবে আপনার Full Website!",
  "🚀 Meta Pixel + Server-Side CAPI & GA4 Built-In",
  "🛡️ Smart Fraud Shield — আসল ক্রেতার Zero OTP ঝামেলা",
  "🎁 প্রথম ১ মাস সম্পূর্ণ Free Trial • 0% Commission",
];

const MARQUEE_ITEMS = [
  "✦ Zimi 3D Voice AI Builder",
  "✦ 8 Bespoke Page Themes",
  "✦ Unlimited AI Landing Pages",
  "✦ Meta Pixel + Conversions API (CAPI)",
  "✦ Google GA4 & Server GTM",
  "✦ TikTok Events API",
  "✦ Steadfast • Pathao • RedX 1-Click",
  "✦ Smart Courier Fraud Ratio Check",
  "✦ 1-Click Thank You Page Upsell",
  "✦ Messenger & WhatsApp AI Inbox",
];

export default function WebgoriLandingPage() {
  const router = useRouter();
  // Primary Default = Smart Bangla + English Mix ("bn")!
  const [lang, setLang] = useState<Language>("bn");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [headerBadgeIdx, setHeaderBadgeIdx] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userSiteSlug, setUserSiteSlug] = useState<string | null>(null);

  const [authMode, setAuthMode] = useState<
    "create" | "login" | "forgot" | "reset"
  >("create");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [ownerName] = useState("");
  const [siteName, setSiteName] = useState("");
  const [category, setCategory] = useState<BusinessCategory>("ecommerce");
  const [customBrief, setCustomBrief] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [activeDemoTab, setActiveDemoTab] = useState<
    "ecommerce" | "healthcare" | "education" | "hospitality"
  >("healthcare");
  const [voiceBriefActive, setVoiceBriefActive] = useState(false);

  const toggleVoiceBrief = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setInfoMsg("ভয়েস ইনপুট ব্যবহার করতে Chrome ব্রাউজার ব্যবহার করুন।");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = "bn-BD";
    rec.interimResults = false;
    rec.continuous = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      const text = event.results?.[0]?.[0]?.transcript || "";
      if (text) {
        setCustomBrief((prev) => (prev ? `${prev} ${text}` : text));
      }
    };
    rec.onend = () => setVoiceBriefActive(false);
    rec.onerror = () => setVoiceBriefActive(false);
    setVoiceBriefActive(true);
    rec.start();
  };

  // Dynamic rotating hero & header text intervals
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setPhraseIdx((i) => (i + 1) % ROTATING_HERO_PHRASES.length);
    }, 3100);
    const badgeTimer = setInterval(() => {
      setHeaderBadgeIdx((i) => (i + 1) % HEADER_ROTATING_BADGES.length);
    }, 3600);
    return () => {
      clearInterval(heroTimer);
      clearInterval(badgeTimer);
    };
  }, []);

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
          siteName: siteName || "Royal Lifestyle BD",
          category,
          customBrief,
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
      setErrorMsg("Server-এ সংযোগ দেওয়া যায়নি। আবার চেষ্টা করুন।");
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
        setErrorMsg(data.error || "Login ব্যর্থ হয়েছে।");
      } else {
        playWebgoriSound("zimi_pulse");
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("Login করার সময় সমস্যা হয়েছে।");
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
          "আপনার Email-এ Reset Code পাঠানো হয়েছে! নিচে নতুন Password দিন।"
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
        setErrorMsg(data.error || "Reset ব্যর্থ হয়েছে।");
      } else {
        setInfoMsg(data.message);
        setPassword(newPassword);
        setAuthMode("login");
      }
    } finally {
      setLoading(false);
    }
  };

  const currentHero = ROTATING_HERO_PHRASES[phraseIdx];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#050505] subtle-grid relative overflow-x-hidden pb-24 lg:pb-0">
      {/* Top Animated Dynamic Announcement Bar */}
      <div className="bg-[#050505] text-white h-9 flex items-center justify-center px-4 overflow-hidden border-b border-white/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={headerBadgeIdx}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-xs font-medium tracking-wide text-center"
          >
            {HEADER_ROTATING_BADGES[headerBadgeIdx]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Top Sticky Glassy White Header with Animated Sub-Tagline */}
      <header className="sticky top-0 z-40 glass-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: -6, scale: 1.08 }}
              className="w-10 h-10 rounded-2xl bg-[#050505] text-white flex items-center justify-center font-extrabold text-lg shadow-md"
            >
              W
            </motion.div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-extrabold text-xl tracking-tight leading-none">
                  Webgori
                </span>
                <span className="font-cursive-accent text-lg text-[#1877F2]">
                  Studio
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-500 font-semibold block mt-0.5">
                {lang === "bn" ? "ওয়েবগড়ি • AI Ecosystem" : "AI Commerce Architecture"}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-zinc-700">
            <a href="#live-demos" className="hover:text-[#1877F2] transition">
              {lang === "bn" ? "Live ডেমো স্টোর" : "Live Demos"}
            </a>
            <a href="#categories" className="hover:text-[#1877F2] transition">
              {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
            </a>
            <a href="#themes" className="hover:text-[#1877F2] transition">
              {lang === "bn" ? "৮টি Pro Theme" : "8 Themes"}
            </a>
            <a href="#zimi-ai" className="hover:text-[#1877F2] transition">
              {lang === "bn" ? "জিমি 3D AI" : "Zimi 3D AI"}
            </a>
            <a href="#pricing" className="hover:text-[#1877F2] transition">
              {lang === "bn" ? "প্রাইসিং" : "Pricing"}
            </a>
          </nav>

          {/* Prominent High-Visibility Top Action Buttons + 3-Dot Language Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="/download/webgori-studio.apk"
              download="Webgori-Studio-v1.0.apk"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white border border-black/15 text-xs sm:text-sm font-bold text-[#050505] hover:bg-zinc-100 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Download APK</span>
            </motion.a>

            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#050505] text-white text-xs sm:text-sm font-bold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>{lang === "bn" ? "Studio-তে যান" : "Open Studio"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setShowAuthModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#050505] text-white text-xs sm:text-sm font-bold hover:bg-zinc-800 shadow-lg transition"
              >
                <span>{lang === "bn" ? "Studio-তে যান" : "Open Studio"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            )}

            <LanguageMenu lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Section — Kinetic Morphing Bangla+English Luxury Typography */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-14">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-white text-xs sm:text-sm font-semibold"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#1877F2] animate-ping absolute" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#1877F2] relative" />
              <span>
                {lang === "bn"
                  ? "১ মাস Free Trial • 0% Commission • ভয়েস দিলেই রেডি Website"
                  : "30-Day Free Trial • 0% Commission • Voice AI Website Ecosystem"}
              </span>
            </motion.div>

            {/* Dynamic Animated Hero Headline (Never sits static!) */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.16] text-[#050505]">
                {lang === "bn" ? (
                  <>
                    মাত্র কয়েক সেকেন্ডেই{" "}
                    <span className="font-luxury-italic font-semibold">
                      Launch
                    </span>{" "}
                    করুন আপনার
                  </>
                ) : (
                  <>Architect & Launch Your Next</>
                )}
              </h1>

              {/* Rotating Animated English Calligraphic + Bangla Sub-pill */}
              <div className="min-h-[108px] sm:min-h-[126px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={phraseIdx}
                    initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                    transition={{
                      duration: 0.52,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] tracking-tight">
                      <span className="font-cursive-accent text-[#1877F2] mr-3">
                        {currentHero.enScript}
                      </span>
                      <span className="font-luxury-italic font-semibold text-[#050505]">
                        {currentHero.enSerif}
                      </span>
                    </div>
                    {lang === "bn" && (
                      <div className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base font-bangla-editorial text-zinc-700 bg-white/80 border border-black/10 px-3.5 py-1 rounded-full shadow-sm">
                        <Sparkles className="w-3.5 h-3.5 text-[#1877F2]" />
                        <span>{currentHero.bnSub}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              {lang === "bn"
                ? "E-Commerce Brand, Digital Agency, ডেন্টিস্ট ক্লিনিক বা Portfolio—যেকোনো ক্যাটাগরির প্রিমিয়াম ওয়েবসাইট খুলুন ১ ক্লিকে। সাথে থাকছে আমাদের 3D কালো রোবট ‘জিমি AI’, ৮টি স্বতন্ত্র Page Theme, Unlimited Landing Page, ডিপ Server-Side CAPI Tracking এবং Smart Fake-Order Guard!"
                : "Launch bespoke E-Commerce brands, Agencies, Clinics, or Portfolios in one click. Powered by Zimi 3D Voice AI, 8 architectural themes, unlimited funnels, server-side Meta CAPI & GA4, and zero-delay fraud defense."}
            </p>

            {/* Dual Animated Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#instant-create"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#050505] text-white font-bold text-sm sm:text-base shadow-obsidian hover:bg-zinc-900 transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "ফ্রিতে Website তৈরি করুন"
                    : "Start Building Free"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.div whileHover={{ scale: 1.03, y: -2 }}>
                <Link
                  href="/s/obsidian-bd"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full glass-white font-bold text-sm sm:text-base text-[#050505] hover:bg-white transition-all"
                >
                  <span>
                    {lang === "bn"
                      ? "ক্লায়েন্ট Demo Store দেখুন"
                      : "Explore Demo Brand Store"}
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#1877F2]" />
                </Link>
              </motion.div>

              {userSiteSlug && (
                <Link
                  href={`/s/${userSiteSlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-bold text-[#1877F2] hover:bg-[#1877F2]/5 transition"
                >
                  <span>আপনার Live Site দেখুন</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Executive Metrics */}
            <div className="grid grid-cols-3 gap-3.5 pt-3 max-w-xl">
              {[
                {
                  top: "8+ Themes",
                  sub:
                    lang === "bn"
                      ? "আলাদা Home ও Product লুক"
                      : "Independent Page UI",
                },
                {
                  top: "Server CAPI",
                  sub:
                    lang === "bn"
                      ? "Meta • GA4 • TikTok ডেটা"
                      : "100% Deduplicated",
                },
                {
                  top: "৳০ First Month",
                  sub:
                    lang === "bn"
                      ? "১ মাস সম্পূর্ণ Free Trial"
                      : "30-Day Free Access",
                },
              ].map((m, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="glass-white rounded-3xl p-4"
                >
                  <div className="font-luxury-italic text-2xl sm:text-3xl font-bold text-[#050505]">
                    {m.top}
                  </div>
                  <div className="text-xs text-zinc-600 font-medium mt-0.5">
                    {m.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Instant Creation Studio Card */}
          <motion.div
            id="instant-create"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="glass-white-strong rounded-[34px] p-6 sm:p-8 border border-black/10 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-cursive-accent text-xl text-[#1877F2] block">
                    Instant Studio Launch
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#050505]">
                    {lang === "bn"
                      ? "এখনই আপনার Website খুলুন"
                      : "Create Your Website"}
                  </h2>
                </div>
                <ZimiRobotMascot size="sm" listening />
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCreateSite} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "আপনার Brand বা Website-এর নাম *"
                      : "Brand or Website Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "যেমন: Aura Fashion BD"
                        : "e.g. Maison Aurelia"
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/12 text-sm font-medium focus:outline-none focus:border-[#050505]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "Website Category সিলেক্ট করুন *"
                      : "Business Category *"}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as BusinessCategory)
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/12 text-sm font-semibold focus:outline-none focus:border-[#050505]"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {lang === "bn"
                          ? `${cat.nameBn} (${cat.nameEn})`
                          : cat.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-700 mb-1 flex items-center justify-between gap-2">
                    <span>
                      {lang === "bn"
                        ? "Tell me more about what you want"
                        : "Tell me more about what you want"}
                    </span>
                    <button
                      type="button"
                      onClick={toggleVoiceBrief}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold transition ${
                        voiceBriefActive
                          ? "bg-red-500 text-white animate-pulse"
                          : "bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20"
                      }`}
                    >
                      {voiceBriefActive ? (
                        <>
                          <MicOff className="w-3 h-3" /> শুনছি...
                        </>
                      ) : (
                        <>
                          <Mic className="w-3 h-3" /> ভয়েসে বলুন
                        </>
                      )}
                    </button>
                  </label>
                  <textarea
                    rows={2}
                    value={customBrief}
                    onChange={(e) => setCustomBrief(e.target.value)}
                    placeholder={
                      category === "healthcare"
                        ? "যেমন: আমাদের ডায়াগনস্টিক ও হসপিটালের জন্য ডাক্তার সিরিয়াল, টেস্ট লিস্ট ও পেশেন্ট অ্যাপসহ নীল রঙের ওয়েবসাইট চাই..."
                        : category === "education"
                        ? lang === "bn"
                          ? "যেমন: আমাদের আল-আমিন দাখিল মাদ্রাসার জন্য ভর্তি নোটিশ, শিক্ষক তালিকা ও রুটিনসহ নীল রঙের ওয়েবসাইট চাই..."
                          : "e.g. Modern website for our high school / madrasa with online admission, notice board & results..."
                        : lang === "bn"
                        ? "যেমন: প্রিমিয়াম পাঞ্জাবি ও ঘড়ির দোকান, গ্লাস থিম, অথবা কোনো ওয়েবসাইটের লিংক দিন যার মতো বানাতে চান..."
                        : "e.g. Minimal luxury watch store with dark emerald palette, or paste a reference URL..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-black/12 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#050505] resize-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {lang === "bn" ? "Email অ্যাড্রেস *" : "Email Address *"}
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
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {lang === "bn" ? "Phone নাম্বার *" : "Phone Number *"}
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
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {lang === "bn"
                      ? "নিরাপদ Password (কমপক্ষে ৬ অক্ষর) *"
                      : "Secure Password *"}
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

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-[#050505] text-white font-bold text-sm sm:text-base hover:bg-zinc-800 transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
                >
                  <span>
                    {loading
                      ? "আপনার Website তৈরি হচ্ছে..."
                      : lang === "bn"
                      ? "Create Website (১ মাস Free Trial)"
                      : "Launch My Website (30 Days Free)"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>

              <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between text-xs text-zinc-600">
                <span>
                  {lang === "bn"
                    ? "আগে থেকেই Account আছে?"
                    : "Already own a workspace?"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuthModal(true);
                  }}
                  className="font-bold text-[#1877F2] hover:underline"
                >
                  {lang === "bn" ? "Login করুন →" : "Sign In →"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infinite Smooth Luxury Feature Marquee */}
      <div className="border-y border-black/10 bg-white/80 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-bold text-zinc-800">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive 1-Click Multi-Industry Live Demo Showcase (Zero Clone Guarantee) */}
      <section id="live-demos" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-obsidian rounded-[32px] sm:rounded-[38px] p-5 sm:p-10 text-white"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-cursive-accent text-2xl text-[#1877F2]">
                1-Click Live Previews
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mt-1">
                {lang === "bn"
                  ? "প্রতিটি ইন্ডাস্ট্রির জন্য সম্পূর্ণ আলাদা ডিজাইন ও ব্র্যান্ডেড অ্যাপ"
                  : "Authentic Industry Websites & White-Label Mobile Apps"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
              {lang === "bn"
                ? "কোনো ক্লায়েন্টের ওয়েবসাইট Webgori-এর মতো হবে না! নিচের যেকোনো ক্যাটাগরিতে ১ ক্লিক করে লাইভ প্রিভিউ দেখুন।"
                : "Zero clone guarantee — each industry gets its own color palette, layout flow, and Branded Mobile App."}
            </p>
          </div>

          {/* Interactive Switcher Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {LIVE_DEMO_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeDemoTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDemoTab(tab.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 min-h-[44px] transition ${
                    active
                      ? "bg-white text-black shadow-lg"
                      : "bg-white/10 text-zinc-200 hover:bg-white/20"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{lang === "bn" ? tab.labelBn : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {/* Active Interactive Preview Card */}
          {(() => {
            const activeDemo =
              LIVE_DEMO_TABS.find((t) => t.id === activeDemoTab) ||
              LIVE_DEMO_TABS[0];
            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDemo.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid lg:grid-cols-12 gap-6 items-center bg-white/[0.06] border border-white/12 rounded-3xl p-4 sm:p-6"
                >
                  <div className="lg:col-span-6 overflow-hidden rounded-2xl relative">
                    <img
                      src={activeDemo.image}
                      alt={activeDemo.title}
                      className="w-full h-56 sm:h-72 object-cover rounded-2xl"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-bold text-white border border-white/15">
                      {activeDemo.badge}
                    </span>
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-extrabold">
                      {activeDemo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {activeDemo.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeDemo.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold text-zinc-100"
                        >
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href={activeDemo.liveUrl}
                        className="px-5 py-3 rounded-full bg-white text-black font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 hover:bg-zinc-200 transition min-h-[44px]"
                      >
                        <span>লাইভ ওয়েবসাইট দেখুন</span>
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <Link
                        href={activeDemo.secondaryUrl}
                        className="px-5 py-3 rounded-full bg-[#1877F2] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 hover:opacity-95 transition min-h-[44px]"
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>{activeDemo.secondaryLabel}</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            );
          })()}
        </motion.div>
      </section>

      {/* Multi-Category Showcase */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-cursive-accent text-2xl text-[#1877F2]">
            Multi-Industry Engine
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            {lang === "bn" ? (
              <>
                আপনার{" "}
                <span className="font-luxury-italic font-normal">Category</span>{" "}
                অনুযায়ী একদম আলাদা গঠন
              </>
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={() => {
                setCategory(cat.id);
                document
                  .getElementById("instant-create")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="cursor-pointer glass-white rounded-3xl p-7 hover:border-black/25 transition-all group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#050505] text-white flex items-center justify-center mb-5 group-hover:bg-[#1877F2] transition">
                <Store className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#050505]">
                {lang === "bn"
                  ? `${cat.nameBn} (${cat.nameEn})`
                  : cat.nameEn}
              </h3>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                {lang === "bn" ? cat.descBn : cat.descEn}
              </p>
              <div className="mt-5 text-xs font-bold text-[#050505] inline-flex items-center gap-1.5 group-hover:text-[#1877F2]">
                <span>এই ক্যাটাগরিতে সাইট খুলুন</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Zimi 3D AI Showcase */}
      <section id="zimi-ai" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-obsidian rounded-[38px] p-8 sm:p-14 text-white relative overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold">
                <Mic className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Omnipotent Voice + Vision AI</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
                পরিচিত হোন{" "}
                <span className="font-cursive-accent text-[#1877F2] text-4xl sm:text-6xl">
                  Zimi
                </span>{" "}
                (জিমি)-এর সাথে — ভয়েসে বললেই রেডি সব কাজ!
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                ম্যানুয়ালি যা করা লাগে, আমাদের কালো 3D রোবট জিমি তার সবকিছু একাই করতে পারে! মুখে বা লিখে বলুন নতুন Landing Page বানাতে, পণ্যের ছবি দিয়ে দাম বসাতে, Theme পাল্টাতে, কিংবা Google Sheet দেখে Messenger ও WhatsApp ইনবক্সে কাস্টমারের উত্তর দিতে।
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                {[
                  "“হ্যালো জিমি, Luxury Watch-এর একটা স্টোর বানাও”",
                  "“এই ছবি দিয়ে ৳১৪৯০ টাকায় Landing Page বানিয়ে দাও”",
                  "“আজকে কয়টা Order এসেছে ও Load Speed কেমন?”",
                  "“Google Sheet দেখে Messenger-এ কাস্টমারকে রিপ্লাই দাও”",
                ].map((cmd, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="px-4 py-3 rounded-2xl bg-white/[0.08] border border-white/10 text-zinc-100"
                  >
                    🎙️ {cmd}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
              <div className="p-9 rounded-full bg-white/[0.04] border border-white/10 mb-4">
                <ZimiRobotMascot size="lg" listening />
              </div>
              <div className="font-luxury-italic text-3xl">
                Zimi 3D AI Assistant
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                Dashboard-এর নিচের Navigation বারের ঠিক মাঝখানে সবসময় প্রস্তুত
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 8 Distinct Themes Preview */}
      <section id="themes" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-cursive-accent text-2xl text-[#1877F2]">
            Independent Theme Engine
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            ৮টি সম্পূর্ণ ভিন্ন{" "}
            <span className="font-luxury-italic font-normal">
              Signature Themes
            </span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-2">
            Home Page, Product Page এবং Thank You Page-এর জন্য আলাদা আলাদা থিম বেছে নেওয়ার পূর্ণ স্বাধীনতা!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEME_CATALOG.map((th, idx) => (
            <motion.div
              key={th.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ y: -6 }}
              className="glass-white rounded-3xl p-5 flex flex-col justify-between transition"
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
                  {th.nameBn} • {th.nameEn}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  {th.specialtyBn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Power Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-3 gap-5">
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-white rounded-3xl p-7"
          >
            <ShieldCheck className="w-8 h-8 text-[#050505] mb-4" />
            <h3 className="text-lg font-bold">
              Smart Fake-Order Guard (Zero Delay)
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              আসল ক্রেতাকে স্লো OTP দিয়ে বিরক্ত না করেই Steadfast/Pathao/RedX ডেলিভারি রেশিও, IP Velocity ও Incomplete Order Auto-Save দিয়ে ফেক অর্ডার প্রতিরোধ।
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-white rounded-3xl p-7"
          >
            <TrendingUp className="w-8 h-8 text-[#1877F2] mb-4" />
            <h3 className="text-lg font-bold">
              Browser + Server-Side CAPI Tracking
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              Meta Pixel + Conversions API (CAPI), Google GA4 + Server GTM এবং TikTok Events API—নিখুঁত ডেটা শেয়ারিংয়ে অ্যাডের ROAS বাড়ান দ্বিগুণ।
            </p>
          </motion.div>
          <motion.div
            whileHover={{ y: -5 }}
            className="glass-white rounded-3xl p-7"
          >
            <Layers className="w-8 h-8 text-[#050505] mb-4" />
            <h3 className="text-lg font-bold">
              Unlimited AI Landing Pages
            </h3>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
              যত খুশি প্রোডাক্ট ল্যান্ডিং পেজ বানান। কোনো পেজ অব্যবহৃত থাকলে ডিলিট করার আগে আপনাকে নোটিফিকেশন দিয়ে জিজ্ঞেস করবে পেজটি রাখতে চান কি না!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-cursive-accent text-2xl text-[#1877F2]">
            Simple Transparent Plans
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
            প্রথম ১ মাস সম্পূর্ণ{" "}
            <span className="font-luxury-italic font-normal">Free Trial</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.id === "pro";
            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-7 flex flex-col justify-between transition ${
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
                  <h3 className="text-lg font-bold">
                    {lang === "bn"
                      ? `${plan.nameBn} (${plan.nameEn})`
                      : plan.nameEn}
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
                  className={`mt-7 w-full py-3.5 rounded-full font-bold text-sm text-center block transition ${
                    isPopular
                      ? "bg-white text-[#050505] hover:bg-zinc-100"
                      : "bg-[#050505] text-white hover:bg-zinc-800"
                  }`}
                >
                  {lang === "bn" ? "শুরু করুন →" : "Select Plan →"}
                </a>
              </motion.div>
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
          <div className="flex flex-wrap items-center gap-6 font-semibold">
            <Link href="/s/obsidian-bd" className="hover:text-black">
              Demo Brand Store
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
              Merchant Dashboard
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
                    ? "আপনার Studio-তে Login করুন"
                    : authMode === "forgot"
                    ? "Password Reset করুন"
                    : "নতুন Password সেট করুন"}
                </h3>
                <p className="text-xs text-zinc-500">
                  শুধুমাত্র আপনার নিবন্ধিত নির্দিষ্ট Email দিয়েই প্রবেশ করা যাবে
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
                    নিবন্ধিত Email Address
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
                  <label className="block text-xs font-bold mb-1">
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
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-bold text-sm hover:bg-zinc-800 transition"
                >
                  {loading ? "যাচাই হচ্ছে..." : "নিরাপদ Login করুন"}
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
                    Password ভুলে গেছেন?
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("demo@webgori.com");
                      setPassword("Demo@1234");
                    }}
                    className="text-zinc-600 font-semibold hover:text-black"
                  >
                    Demo Account ভরুন
                  </button>
                </div>
              </form>
            )}

            {authMode === "forgot" && (
              <form onSubmit={handleForgot} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    আপনার নিবন্ধিত Email দিন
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
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-bold text-sm"
                >
                  {loading ? "পাঠানো হচ্ছে..." : "Reset Code পাঠান"}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="w-full text-xs text-zinc-500 font-semibold"
                >
                  ← Login-এ ফিরে যান
                </button>
              </form>
            )}

            {authMode === "reset" && (
              <form onSubmit={handleReset} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">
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
                  <label className="block text-xs font-bold mb-1">
                    নতুন Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="নতুন পাসওয়ার্ড"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-black/15 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-[#050505] text-white font-bold text-sm"
                >
                  নতুন Password কনফার্ম করুন
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      {/* Mobile-First Thumb-Zone Bottom Navigation Bar (Apple/Google Style) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-black/10 px-2 py-1.5 grid grid-cols-5 gap-1 text-zinc-700 shadow-lg">
        <a
          href="#"
          className="flex flex-col items-center justify-center py-1 rounded-xl min-h-[48px] text-[#050505]"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">হোম</span>
        </a>
        <a
          href="#live-demos"
          className="flex flex-col items-center justify-center py-1 rounded-xl min-h-[48px]"
        >
          <Building2 className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">ডেমো</span>
        </a>
        <a
          href="#instant-create"
          className="flex flex-col items-center justify-center py-1 rounded-2xl min-h-[48px] bg-[#050505] text-white shadow-md"
        >
          <Sparkles className="w-5 h-5 text-[#1877F2]" />
          <span className="text-[10px] font-extrabold mt-0.5">তৈরি</span>
        </a>
        <a
          href="#pricing"
          className="flex flex-col items-center justify-center py-1 rounded-xl min-h-[48px]"
        >
          <Tag className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">প্রাইসিং</span>
        </a>
        <button
          type="button"
          onClick={() => {
            if (isLoggedIn) {
              router.push("/dashboard");
            } else {
              setAuthMode("login");
              setShowAuthModal(true);
            }
          }}
          className="flex flex-col items-center justify-center py-1 rounded-xl min-h-[48px]"
        >
          <Lock className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">স্টুডিও</span>
        </button>
      </nav>
    </div>
  );
}
