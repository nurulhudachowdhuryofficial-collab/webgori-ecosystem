"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Smartphone, Sparkles } from "lucide-react";
import { Language } from "@/lib/types";
import { WebgoriShell } from "@/components/WebgoriShell";
import { AuthModalMode } from "@/components/WebgoriAuthModal";
import { KineticText, RevealOnScroll } from "@/components/motion/MotionKit";

const LIVE_SHOWCASE = [
  {
    id: "ecommerce",
    tagBn: "ই-কমার্স ও ফ্যাশন স্টোর",
    titleBn: "Royal Atelier BD — প্রিমিয়াম ফ্যাশন ও ঘড়ির স্টোর",
    descBn:
      "প্যারালাক্স হিরো, স্ক্রল-ড্রিভেন হরাইজন্টাল লুকবুক, ১-ক্লিক ল্যান্ডিং পেজ, ফ্ল্যাশ ডিল, স্মার্ট ফেক-অর্ডার গার্ড ও ক্যাশ অন ডেলিভারি।",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/obsidian-bd",
    extraUrl: "/s/obsidian-bd/lp/sapphire-chronograph",
    extraLabel: "ল্যান্ডিং পেজ দেখুন",
    accent: "#065F46",
  },
  {
    id: "healthcare",
    tagBn: "হসপিটাল, ডায়াগনস্টিক ও ডক্টর চেম্বার",
    titleBn: "লাইফকেয়ার স্পেশালাইজড হসপিটাল ও পেশেন্ট অ্যাপ",
    descBn:
      "বিশেষজ্ঞ ডাক্তার তালিকা, BMDC তথ্য, চেম্বারের সময়, প্যাথলজি টেস্ট রেট, হোম স্যাম্পল বুকিং, ২৪/৭ অ্যাম্বুলেন্স কল এবং আলাদা ব্র্যান্ডেড পেশেন্ট মোবাইল অ্যাপ।",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/evercare-dhaka",
    extraUrl: "/s/evercare-dhaka/app",
    extraLabel: "পেশেন্ট অ্যাপ খুলুন",
    accent: "#0284C7",
  },
  {
    id: "education",
    tagBn: "স্কুল, কলেজ ও মাদ্রাসা",
    titleBn: "ডিজিটাল শিক্ষা প্রতিষ্ঠান ও অনলাইন ভর্তি পোর্টাল",
    descBn:
      "অধ্যক্ষ/মুহতামিমের বাণী, জরুরি নোটিশ বোর্ড, শিক্ষক তালিকা, ক্লাস রুটিন, অনলাইন ভর্তি ফর্ম এবং শিক্ষার্থী/অভিভাবকদের জন্য আলাদা মোবাইল অ্যাপ।",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/al-amin-academy",
    extraUrl: "/s/al-amin-academy/app",
    extraLabel: "স্টুডেন্ট অ্যাপ",
    accent: "#1E3A8A",
  },
  {
    id: "hospitality",
    tagBn: "হোটেল, রিসোর্ট ও ট্রাভেল",
    titleBn: "কোরাল বে রিসোর্ট ও রুম বুকিং ওয়েবসাইট",
    descBn:
      "জুম-ইন ফটো শোকেস, রুম ও সুইট গ্যালারি, চেক-ইন/চেক-আউট বুকিং রিকোয়েস্ট এবং ইনস্ট্যান্ট WhatsApp কনসিয়ার্জ।",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/coral-bay-resort",
    accent: "#0F766E",
  },
  {
    id: "restaurant",
    tagBn: "রেস্টুরেন্ট ও ক্লাউড কিচেন",
    titleBn: "ভিজ্যুয়াল ফুড মেনু ও হোম ডেলিভারি স্টোর",
    descBn:
      "আকর্ষণীয় খাবারের মেনু স্লাইডার, কম্বো অফার, টেবিল রিজার্ভেশন এবং সরাসরি ক্যাশ অন ডেলিভারি অর্ডার।",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/obsidian-bd",
    accent: "#B91C1C",
  },
  {
    id: "realestate",
    tagBn: "রিয়েল এস্টেট ও প্রপার্টি",
    titleBn: "লাক্সারি অ্যাপার্টমেন্ট ও প্রজেক্ট শোকেস",
    descBn:
      "ফ্ল্যাট ও প্লট ডিটেইলস, ফ্লোর প্ল্যান, হাই-রেজোলিউশন গ্যালারি ও ১-ট্যাপ সাইট ভিজিট বুকিং সিস্টেম।",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    liveUrl: "/s/obsidian-bd",
    accent: "#4338CA",
  },
];

export default function DemosPage() {
  const [lang, setLang] = useState<Language>("bn");
  const [filter, setFilter] = useState("all");
  const openAuthRef = useRef<((m: AuthModalMode) => void) | null>(null);

  const visible =
    filter === "all"
      ? LIVE_SHOWCASE
      : LIVE_SHOWCASE.filter((d) => d.id === filter);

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
            <span>Webgori দিয়ে তৈরি আসল লাইভ ওয়েবসাইট</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            <KineticText text="প্রতিটি ব্যবসার জন্য ভিন্ন ডিজাইন, ভিন্ন রঙ ও প্রিমিয়াম অনুভূতি" />
          </h1>
          <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed">
            আমাদের কোনো ক্লায়েন্টের ওয়েবসাইট Webgori-এর মতো দেখতে হয় না। নিচের যেকোনো লাইভ ডেমো খুলে নিজেই স্ক্রল অ্যানিমেশন, মোবাইল অ্যাপ ও অর্ডার ফ্লো দেখে নিন।
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mt-8">
          {[
            { id: "all", label: "সব ক্যাটাগরি" },
            { id: "ecommerce", label: "ই-কমার্স ও ফ্যাশন" },
            { id: "healthcare", label: "হসপিটাল ও পেশেন্ট অ্যাপ" },
            { id: "education", label: "স্কুল ও মাদ্রাসা" },
            { id: "hospitality", label: "হোটেল ও রিসোর্ট" },
            { id: "restaurant", label: "রেস্টুরেন্ট" },
            { id: "realestate", label: "রিয়েল এস্টেট" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold transition ${
                filter === tab.id
                  ? "bg-[#09090B] text-white shadow-sm"
                  : "bg-white border border-black/10 text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Showcase Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {visible.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              variant={idx % 2 === 0 ? "up" : "iris"}
              delay={idx * 0.05}
              className="bg-white rounded-3xl border border-black/[0.08] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-100">
                <img
                  src={item.image}
                  alt={item.titleBn}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
                <span
                  className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold text-white shadow"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.tagBn}
                </span>
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-extrabold leading-snug">
                    {item.titleBn}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {item.descBn}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    href={item.liveUrl}
                    className="flex-1 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#09090B] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-zinc-800 transition"
                  >
                    <span>লাইভ দেখুন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  {item.extraUrl && (
                    <Link
                      href={item.extraUrl}
                      className="px-3.5 py-2.5 min-h-[44px] rounded-2xl bg-blue-50 text-[#1877F2] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-blue-100 transition"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{item.extraLabel}</span>
                    </Link>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 p-8 sm:p-10 rounded-[32px] bg-[#09090B] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              আপনার ব্যবসার জন্য এর চেয়েও দারুণ ওয়েবসাইট বানান মাত্র ৬০ সেকেন্ডে
            </h3>
            <p className="text-sm text-zinc-400">
              কোনো কোডিং ছাড়াই জিমি AI-কে বাংলায় বললেই পুরো সাইট তৈরি হয়ে যাবে।
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAuthRef.current?.("create")}
            className="px-6 py-3.5 min-h-[48px] rounded-full bg-white text-[#09090B] font-bold text-sm inline-flex items-center gap-2 hover:bg-zinc-200 transition shrink-0"
          >
            <span>ফ্রিতে শুরু করুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </WebgoriShell>
  );
}
