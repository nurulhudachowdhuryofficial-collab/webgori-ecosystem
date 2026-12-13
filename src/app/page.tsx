"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Layers,
  Mic,
  MicOff,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import { CATEGORY_OPTIONS, PRICING_PLANS } from "@/lib/presets";
import { BusinessCategory, Language } from "@/lib/types";
import { WebgoriShell } from "@/components/WebgoriShell";
import { AuthModalMode } from "@/components/WebgoriAuthModal";
import { ZimiRobotMascot } from "@/components/ZimiRobotMascot";
import {
  CountUp,
  KineticText,
  PinnedHorizontalRail,
  RevealOnScroll,
} from "@/components/motion/MotionKit";
import { playWebgoriSound } from "@/lib/sound-engine";

const DEMO_CARDS = [
  {
    id: "ecommerce",
    badge: "ই-কমার্স ও ফ্যাশন",
    title: "Royal Atelier BD",
    desc: "প্যারালাক্স হিরো, স্ক্রল লুকবুক, ১-ক্লিক ল্যান্ডিং পেজ ও ক্যাশ অন ডেলিভারি।",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85",
    href: "/s/obsidian-bd",
    color: "#065F46",
  },
  {
    id: "healthcare",
    badge: "হসপিটাল ও পেশেন্ট অ্যাপ",
    title: "লাইফকেয়ার স্পেশালাইজড হসপিটাল",
    desc: "ডাক্তার সিরিয়াল, প্যাথলজি টেস্ট, ২৪/৭ অ্যাম্বুলেন্স ও আলাদা পেশেন্ট মোবাইল অ্যাপ।",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85",
    href: "/s/evercare-dhaka",
    appHref: "/s/evercare-dhaka/app",
    color: "#0284C7",
  },
  {
    id: "education",
    badge: "স্কুল, কলেজ ও মাদ্রাসা",
    title: "ডিজিটাল একাডেমি পোর্টাল",
    desc: "নোটিশ বোর্ড, শিক্ষক তালিকা, ক্লাস রুটিন, অনলাইন ভর্তি ও স্টুডেন্ট অ্যাপ।",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85",
    href: "/s/al-amin-academy",
    appHref: "/s/al-amin-academy/app",
    color: "#1E3A8A",
  },
  {
    id: "hospitality",
    badge: "হোটেল ও রিসোর্ট",
    title: "কোরাল বে রিসোর্ট",
    desc: "রুম ও সুইট গ্যালারি, চেক-ইন/চেক-আউট বুকিং ও WhatsApp কনসিয়ার্জ।",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    href: "/s/coral-bay-resort",
    color: "#0F766E",
  },
  {
    id: "restaurant",
    badge: "রেস্টুরেন্ট ও ক্যাফে",
    title: "ভিজ্যুয়াল ফুড মেনু ও ডেলিভারি",
    desc: "কম্বো অফার, টেবিল রিজার্ভেশন এবং দ্রুত হোম ডেলিভারি অর্ডার সিস্টেম।",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    href: "/demos",
    color: "#B91C1C",
  },
];

export default function WebgoriHomePage() {
  const router = useRouter();
  const [lang, setLang] = useState<Language>("bn");
  const openAuthRef = useRef<((m: AuthModalMode) => void) | null>(null);

  // Quick Builder State
  const [siteName, setSiteName] = useState("");
  const [category, setCategory] = useState<BusinessCategory>("ecommerce");
  const [customBrief, setCustomBrief] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Scroll-reactive ambient hero depth (Apple/Linear clean canvas — zero boxy grid)
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const orbY = useTransform(heroScroll, [0, 1], [0, 90]);
  const orbScale = useTransform(heroScroll, [0, 1], [1, 1.18]);

  const toggleBriefVoice = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setErrorMsg("ভয়েস ইনপুটের জন্য Chrome ব্রাউজার ব্যবহার করুন।");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = lang === "bn" ? "bn-BD" : "en-US";
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (ev: any) => {
      const txt = ev.results?.[0]?.[0]?.transcript || "";
      if (txt) setCustomBrief((prev) => (prev ? `${prev} ${txt}` : txt));
    };
    rec.start();
  };

  const handleQuickCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          name: siteName || "Founder",
          siteName: siteName || "My Brand BD",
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
      setErrorMsg("সার্ভারে সংযোগ দেওয়া যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <WebgoriShell
      lang={lang}
      onLangChange={setLang}
      onRegisterOpenAuth={(fn) => {
        openAuthRef.current = fn;
      }}
    >
      {/* 1. Ultra-Clean Apple/Linear Scroll-Depth Hero (Zero Boxy Grid, Consistent Single Font) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-10 sm:pt-16 pb-14 sm:pb-20"
      >
        {/* Soft Scroll-Reactive Ambient Aura (No boxy grid lines) */}
        <motion.div
          aria-hidden="true"
          style={{ y: orbY, scale: orbScale }}
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[680px] sm:w-[980px] h-[420px] rounded-full bg-gradient-to-tr from-blue-100/70 via-sky-50/60 to-indigo-100/50 blur-3xl -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-sm text-xs font-bold text-zinc-700">
              <span className="w-2 h-2 rounded-full bg-[#1877F2]" />
              <span>
                {lang === "bn"
                  ? "১ মাস ফ্রি ট্রায়াল • ০% কমিশন • স্ক্রল-ক্রাফট ও AI বিল্ডার"
                  : "30-Day Free Trial • 0% Commission • Scroll-Craft AI Builder"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#09090B]">
              {lang === "bn" ? (
                <>
                  আপনার ব্যবসার জন্য{" "}
                  <span className="text-[#1877F2]">বিশ্বমানের ওয়েবসাইট</span> ও
                  মোবাইল অ্যাপ তৈরি করুন কয়েক সেকেন্ডে
                </>
              ) : (
                <>
                  Build a{" "}
                  <span className="text-[#1877F2]">World-Class Website</span>{" "}
                  and Branded App in Seconds
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
              {lang === "bn"
                ? "ই-কমার্স স্টোর, হসপিটাল ও পেশেন্ট অ্যাপ, স্কুল-মাদ্রাসা, হোটেল-রিসোর্ট বা এজেন্সি—যেকোনো ব্যবসার জন্য আলাদা ডিজাইন, প্রিমিয়াম স্ক্রল অ্যানিমেশন, জিমি AI এবং bKash/Nagad ও কুরিয়ার সিস্টেম এক জায়গায়।"
                : "Launch bespoke E-Commerce stores, Hospital & Patient Apps, Schools, Resorts, or Agencies with cinematic scroll animations, Zimi AI, and zero coding."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openAuthRef.current?.("create")}
                className="px-6 sm:px-7 py-3.5 min-h-[48px] rounded-full bg-[#09090B] text-white font-bold text-sm sm:text-base hover:bg-zinc-800 transition inline-flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-[#60A5FA]" />
                <span>
                  {lang === "bn" ? "ফ্রিতে ওয়েবসাইট তৈরি করুন" : "Start Free Trial"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/demos"
                className="px-6 py-3.5 min-h-[48px] rounded-full bg-white border border-black/12 text-[#09090B] font-bold text-sm sm:text-base hover:bg-zinc-100 transition inline-flex items-center gap-2"
              >
                <span>{lang === "bn" ? "লাইভ ডেমো দেখুন" : "View Live Demos"}</span>
                <ExternalLink className="w-4 h-4 text-zinc-500" />
              </Link>
            </div>

            {/* Clean Trust Numbers */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-black/[0.06]">
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#09090B]">
                  <CountUp value="১১+" />
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  ইন্ডাস্ট্রি ক্যাটাগরি
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#09090B]">
                  <CountUp value="১৫+" />
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  প্রিমিয়াম কালার থিম
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#1877F2]">
                  <CountUp value="০%" />
                </div>
                <div className="text-xs text-zinc-500 font-medium">
                  অর্ডার কমিশন
                </div>
              </div>
            </div>
          </div>

          {/* Right Instant AI Builder Card with "Tell me more about what you want" */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[30px] p-5 sm:p-7 border border-black/[0.09] shadow-2xl shadow-black/[0.06] space-y-4">
              <div className="flex items-center gap-3">
                <ZimiRobotMascot size="sm" listening={listening} />
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold leading-snug">
                    {lang === "bn"
                      ? "১ মিনিটে আপনার সাইট তৈরি করুন"
                      : "Launch Your Site in 60s"}
                  </h2>
                  <p className="text-xs text-zinc-500">
                    লিখে বা ভয়েসে বললেই জিমি AI পুরো সাইট সাজিয়ে দেবে
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleQuickCreate} className="space-y-3">
                <input
                  type="text"
                  required
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="আপনার ব্যবসা বা প্রতিষ্ঠানের নাম (যেমন: রয়্যাল ফ্যাশন)"
                  className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                  className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-medium focus:outline-none focus:border-[#1877F2] focus:bg-white"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === "bn" ? c.nameBn : c.nameEn}
                    </option>
                  ))}
                </select>

                {/* "Tell me more about what you want" Input Bar with Voice Mic */}
                <div className="relative">
                  <label className="block text-[11px] font-bold text-zinc-600 mb-1">
                    Tell me more about what you want
                  </label>
                  <div className="flex items-center gap-2 rounded-2xl bg-zinc-50 border border-zinc-200 px-3 py-2 focus-within:border-[#1877F2] focus-within:bg-white">
                    <input
                      type="text"
                      value={customBrief}
                      onChange={(e) => setCustomBrief(e.target.value)}
                      placeholder="কেমন রঙ, ডিজাইন বা পণ্য চান লিখে বা ভয়েসে বলুন..."
                      className="flex-1 bg-transparent text-sm focus:outline-none min-h-[32px]"
                    />
                    <button
                      type="button"
                      onClick={toggleBriefVoice}
                      title="ভয়েসে বলুন"
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition ${
                        listening
                          ? "bg-red-500 text-white animate-pulse"
                          : "bg-white border border-black/10 text-[#1877F2] hover:bg-blue-50"
                      }`}
                    >
                      {listening ? (
                        <MicOff className="w-4 h-4" />
                      ) : (
                        <Mic className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ইমেইল অ্যাড্রেস"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="মোবাইল নাম্বার (017...)"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                  />
                </div>

                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 min-h-[48px] rounded-2xl bg-[#1877F2] text-white font-bold text-sm hover:bg-blue-700 transition inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {loading
                      ? "জিমি আপনার সাইট তৈরি করছে..."
                      : "ফ্রিতে আমার ওয়েবসাইট চালু করুন"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Craft Pinned Horizontal Showcase of Real Client Websites */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PinnedHorizontalRail
          badge="SCROLL-CRAFT SHOWCASE"
          title="Webgori দিয়ে তৈরি আসল প্রিমিয়াম ওয়েবসাইটসমূহ"
          subtitle="নিচে স্ক্রল করলেই প্রতিটি ইন্ডাস্ট্রির ভিন্ন ডিজাইন ও কালার থিম আপনার সামনে ভেসে উঠবে"
          accentColor="#1877F2"
        >
          {DEMO_CARDS.map((card) => (
            <div
              key={card.id}
              className="w-[80vw] sm:w-[340px] shrink-0 snap-start bg-white rounded-3xl border border-black/[0.08] overflow-hidden shadow-md flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-zinc-100">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: card.color }}
                >
                  {card.badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={card.href}
                    className="flex-1 py-2.5 min-h-[42px] rounded-xl bg-[#09090B] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-zinc-800 transition"
                  >
                    <span>লাইভ দেখুন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  {card.appHref && (
                    <Link
                      href={card.appHref}
                      className="px-3 py-2.5 min-h-[42px] rounded-xl bg-blue-50 text-[#1877F2] text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>অ্যাপ</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </PinnedHorizontalRail>
      </section>

      {/* 3. Platform Pillars & Multi-Page Deep Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1877F2]">
              WHY WEBGORI
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              <KineticText text="শুধু ওয়েবসাইট নয়—ব্যবসা বড় করার সম্পূর্ণ ইঞ্জিন" />
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-bold text-[#1877F2] inline-flex items-center gap-1 hover:underline"
          >
            <span>সব সার্ভিস বিস্তারিত দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Bot,
              title: "জিমি AI (ভয়েস, ছবি ও লিংক ক্লোনিং)",
              desc: "বাংলায় কথা বলে ওয়েবসাইট বদলান, পণ্যের ছবি দিয়ে ল্যান্ডিং পেজ বানান বা যেকোনো রেফারেন্স লিংক অনুযায়ী ডিজাইন সাজান।",
            },
            {
              icon: HeartPulse,
              title: "হসপিটাল ও ব্র্যান্ডেড পেশেন্ট অ্যাপ",
              desc: "ডাক্তার সিরিয়াল, প্যাথলজি টেস্ট ও ২৪/৭ ইমার্জেন্সি কলের পাশাপাশি রোগীদের জন্য নিজের ব্র্যান্ড নামে আলাদা মোবাইল অ্যাপ।",
            },
            {
              icon: GraduationCap,
              title: "স্কুল, কলেজ ও মাদ্রাসা সিস্টেম",
              desc: "জরুরি নোটিশ বোর্ড, শিক্ষক তালিকা, অনলাইন ভর্তি ফর্ম ও অভিভাবক-শিক্ষার্থী মোবাইল অ্যাপ।",
            },
            {
              icon: ShoppingBag,
              title: "হাই-কনভার্সন ই-কমার্স ও ল্যান্ডিং পেজ",
              desc: "আনলিমিটেড ল্যান্ডিং পেজ, থ্যাংক-ইউ পেজ ১-ক্লিক আপসেল, ইনকমপ্লিট অর্ডার অটো-সেভ ও ফেক-অর্ডার গার্ড।",
            },
            {
              icon: Truck,
              title: "Steadfast, Pathao, RedX ও bKash/Nagad",
              desc: "১ ক্লিকে কুরিয়ার বুকিং এবং বাংলাদেশের সব জনপ্রিয় মোবাইল ব্যাংকিং ও ক্যাশ অন ডেলিভারি সাপোর্ট।",
            },
            {
              icon: BarChart3,
              title: "Meta CAPI, GA4 ও TikTok ট্র্যাকিং",
              desc: "সার্ভার-সাইড ট্র্যাকিং ও রিয়েল-টাইম অ্যানালিটিক্স ড্যাশবোর্ড—কোনো থার্ড-পার্টি প্লাগইন ছাড়াই।",
            },
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <RevealOnScroll
                key={feat.title}
                variant={i % 2 === 0 ? "up" : "iris"}
                delay={(i % 3) * 0.05}
                className="bg-white rounded-3xl p-6 border border-black/[0.08] shadow-sm space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-zinc-950 text-white flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {feat.desc}
                </p>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* 4. Compact Pricing Preview linking to full /pricing page */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1877F2]">
              TRANSPARENT PRICING
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              সহজ ও সাশ্রয়ী প্ল্যান — প্রথম ১ মাস ফ্রি
            </h2>
          </div>
          <Link
            href="/pricing"
            className="text-sm font-bold text-[#1877F2] inline-flex items-center gap-1 hover:underline"
          >
            <span>বিস্তারিত প্রাইসিং ও FAQ দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRICING_PLANS.map((plan) => {
            const popular = plan.id === "pro";
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-5 border flex flex-col justify-between ${
                  popular
                    ? "bg-[#09090B] text-white border-[#09090B] shadow-xl"
                    : "bg-white text-[#09090B] border-black/[0.08]"
                }`}
              >
                <div className="space-y-3">
                  <div className="text-sm font-extrabold">{plan.nameBn}</div>
                  <div className="text-3xl font-black">
                    {plan.priceBdt === 0
                      ? "৳০"
                      : `৳${plan.priceBdt.toLocaleString()}`}
                    <span
                      className={`text-xs font-medium ml-1 ${
                        popular ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      {plan.periodBn}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {plan.featuresBn.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            popular ? "text-[#60A5FA]" : "text-emerald-600"
                          }`}
                        />
                        <span className={popular ? "text-zinc-200" : "text-zinc-600"}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openAuthRef.current?.("create")}
                  className={`mt-5 w-full py-2.5 min-h-[44px] rounded-2xl text-xs font-bold transition ${
                    popular
                      ? "bg-white text-[#09090B] hover:bg-zinc-200"
                      : "bg-zinc-100 text-[#09090B] hover:bg-zinc-200"
                  }`}
                >
                  শুরু করুন →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Zero-Clone & Security Guarantee Banner linking to /about */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-8">
        <div className="rounded-[32px] bg-white border border-black/[0.08] p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero Clone Guarantee • নিরাপদ ক্লাউড ইনফ্রাস্ট্রাকচার</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">
              আপনার ক্লায়েন্টের ওয়েবসাইট হবে সম্পূর্ণ ইউনিক—কখনোই আমাদের সাইটের কপি নয়
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              প্রতিটি ব্যবসার জন্য আলাদা রঙ, আলাদা হেডার, আলাদা স্ক্রল অ্যানিমেশন এবং Framer-স্টাইল সরাসরি ক্লিক-টু-এডিট সুবিধা।
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/about"
              className="px-5 py-3 min-h-[46px] rounded-full bg-zinc-100 text-[#09090B] text-sm font-bold hover:bg-zinc-200 transition inline-flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4" />
              <span>আমাদের সম্পর্কে জানুন</span>
            </Link>
            <button
              type="button"
              onClick={() => openAuthRef.current?.("create")}
              className="px-6 py-3 min-h-[46px] rounded-full bg-[#09090B] text-white text-sm font-bold hover:bg-zinc-800 transition inline-flex items-center gap-1.5"
            >
              <span>ফ্রি একাউন্ট খুলুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </WebgoriShell>
  );
}
