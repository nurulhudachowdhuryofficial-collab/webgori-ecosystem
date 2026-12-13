"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  GraduationCap,
  HeartPulse,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import { Language } from "@/lib/types";
import { WebgoriShell } from "@/components/WebgoriShell";
import { AuthModalMode } from "@/components/WebgoriAuthModal";
import { KineticText, RevealOnScroll } from "@/components/motion/MotionKit";

const SERVICES = [
  {
    icon: ShoppingBag,
    color: "#065F46",
    title: "ই-কমার্স ও ব্র্যান্ড স্টোর",
    desc: "স্লাইডিং ব্যানার, ফ্ল্যাশ ডিল, স্ক্রল লুকবুক, ১-ক্লিক ল্যান্ডিং পেজ, থ্যাংক-ইউ পেজ আপসেল এবং ক্যাশ অন ডেলিভারি চেকআউট।",
  },
  {
    icon: HeartPulse,
    color: "#0284C7",
    title: "হসপিটাল, ডায়াগনস্টিক ও ক্লিনিক",
    desc: "ডাক্তার প্রোফাইল, BMDC, চেম্বার সময়সূচি, ১-ট্যাপ সিরিয়াল বুকিং, প্যাথলজি টেস্ট লিস্ট, হোম স্যাম্পল কালেকশন ও ২৪/৭ অ্যাম্বুলেন্স কল।",
  },
  {
    icon: Smartphone,
    color: "#7C3AED",
    title: "আলাদা ব্র্যান্ডেড মোবাইল অ্যাপ",
    desc: "হসপিটাল, স্কুল বা ব্র্যান্ডের নিজের নাম, লোগো ও রঙে ইনস্টলেবল পেশেন্ট বা স্টুডেন্ট মোবাইল অ্যাপ—কোনো প্লে-স্টোর ঝামেলা ছাড়াই।",
  },
  {
    icon: GraduationCap,
    color: "#1E3A8A",
    title: "স্কুল, কলেজ ও মাদ্রাসা পোর্টাল",
    desc: "জরুরি নোটিশ বোর্ড, শিক্ষক তালিকা, ক্লাস রুটিন, রেজাল্ট এবং সরাসরি অনলাইন ভর্তি আবেদন ম্যানেজমেন্ট।",
  },
  {
    icon: Bot,
    color: "#1877F2",
    title: "জিমি AI ভয়েস ও ভিশন বিল্ডার",
    desc: "বাংলায় ভয়েস বা লেখা দিলেই ওয়েবসাইট সাজানো, পণ্যের ছবি দেখে ল্যান্ডিং পেজ বানানো এবং যেকোনো লিংক দেখে ডিজাইন ক্লোনিং।",
  },
  {
    icon: Layers,
    color: "#DB2777",
    title: "স্ক্রল-ক্রাফট অ্যানিমেশন ও ভিজ্যুয়াল এডিটর",
    desc: "Apple-মানের প্যারালাক্স ও লুকবুক স্ক্রল অ্যানিমেশন, এবং Framer-এর মতো সরাসরি যেকোনো লেখায় ক্লিক করে এডিট করার সুবিধা।",
  },
  {
    icon: ShieldCheck,
    color: "#DC2626",
    title: "স্মার্ট ফেক-অর্ডার গার্ড ও ইনকমপ্লিট অর্ডার",
    desc: "কুরিয়ার সাকসেস রেশিও চেক, ফেক অর্ডার ব্লক এবং গ্রাহক নাম্বার লিখলেই অসম্পূর্ণ অর্ডার অটো-সেভ হয়ে যাওয়া।",
  },
  {
    icon: Truck,
    color: "#D97706",
    title: "১-ক্লিক কুরিয়ার ও পেমেন্ট",
    desc: "Steadfast, Pathao, RedX ১-ক্লিক বুকিং এবং bKash, Nagad, Rocket, SSLCommerz ও ব্যাংক পেমেন্ট সাপোর্ট।",
  },
  {
    icon: BarChart3,
    color: "#0F766E",
    title: "Meta Pixel + CAPI, GA4 ও TikTok ট্র্যাকিং",
    desc: "সার্ভার-সাইড ট্র্যাকিং ও ডিডুপ্লিকেশন বিল্ট-ইন—অ্যাডের খরচ কমিয়ে সেলস বাড়ানোর জন্য তৈরি।",
  },
  {
    icon: Building2,
    color: "#4338CA",
    title: "হোটেল, রেস্টুরেন্ট, রিয়েল এস্টেট ও এজেন্সি",
    desc: "রুম বুকিং, টেবিল রিজার্ভেশন, প্রপার্টি সাইট ভিজিট এবং সার্ভিস কনসালটেশন—সব ইন্ডাস্ট্রির জন্য আলাদা লেআউট।",
  },
];

export default function ServicesPage() {
  const [lang, setLang] = useState<Language>("bn");
  const openAuthRef = useRef<((m: AuthModalMode) => void) | null>(null);

  return (
    <WebgoriShell
      lang={lang}
      onLangChange={setLang}
      onRegisterOpenAuth={(fn) => {
        openAuthRef.current = fn;
      }}
    >
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1877F2] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>একই প্ল্যাটফর্মে সম্পূর্ণ ডিজিটাল ইকোসিস্টেম</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            <KineticText text="আমাদের সার্ভিস ও বিশ্বমানের ফিচারসমূহ" />
          </h1>
          <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed">
            ওয়েবসাইট বানানো থেকে শুরু করে অর্ডার, অ্যাপয়েন্টমেন্ট, কুরিয়ার, পেমেন্ট, মার্কেটিং ট্র্যাকিং এবং নিজের ব্র্যান্ডেড মোবাইল অ্যাপ—সবকিছু এক জায়গায়।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <RevealOnScroll
                key={srv.title}
                variant={idx % 2 === 0 ? "up" : "iris"}
                delay={(idx % 3) * 0.05}
                className="bg-white rounded-3xl p-6 border border-black/[0.08] shadow-sm hover:shadow-lg transition space-y-3"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
                  style={{ backgroundColor: srv.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-extrabold">{srv.title}</h2>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {srv.desc}
                </p>
              </RevealOnScroll>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => openAuthRef.current?.("create")}
            className="px-7 py-4 min-h-[48px] rounded-full bg-[#09090B] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-zinc-800 transition shadow-md"
          >
            <span>ফ্রিতে আপনার ওয়েবসাইট শুরু করুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/demos"
            className="px-7 py-4 min-h-[48px] rounded-full bg-white border border-black/15 text-[#09090B] font-bold text-sm hover:bg-zinc-100 transition"
          >
            লাইভ ডেমো দেখুন
          </Link>
        </div>
      </section>
    </WebgoriShell>
  );
}
