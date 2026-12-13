"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Language } from "@/lib/types";
import { WebgoriShell } from "@/components/WebgoriShell";
import { AuthModalMode } from "@/components/WebgoriAuthModal";
import { CountUp, KineticText, RevealOnScroll } from "@/components/motion/MotionKit";

export default function AboutPage() {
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
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12 space-y-12">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1877F2] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>আমাদের গল্প ও লক্ষ্য</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            <KineticText text="বাংলাদেশ থেকে গড়ে ওঠা বিশ্বমানের ওয়েবসাইট ও AI প্ল্যাটফর্ম" />
          </h1>
          <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed">
            <strong>Webgori (ওয়েবগড়ি)</strong> তৈরি হয়েছে একটি স্পষ্ট লক্ষ্য নিয়ে—যে কোনো উদ্যোক্তা, দোকান, হসপিটাল, স্কুল-মাদ্রাসা বা রিসোর্ট যেন কোডিং না জেনেও মাত্র কয়েক সেকেন্ডে আন্তর্জাতিক মানের ওয়েবসাইট ও নিজের ব্র্যান্ডেড মোবাইল অ্যাপ চালু করতে পারে।
          </p>
        </div>

        {/* Key Numbers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "সমর্থিত ইন্ডাস্ট্রি", val: "১১+" },
            { label: "কালার থিম প্যাক", val: "১৫+" },
            { label: "অর্ডার কমিশন", val: "০%" },
            { label: "সাপোর্ট ও আপটাইম", val: "৯৯.৯%" },
          ].map((s, idx) => (
            <RevealOnScroll
              key={s.label}
              variant="up"
              delay={idx * 0.05}
              className="bg-white rounded-3xl p-5 border border-black/[0.08] text-center shadow-sm"
            >
              <div className="text-2xl sm:text-3xl font-black text-[#1877F2]">
                <CountUp value={s.val} />
              </div>
              <div className="text-xs font-semibold text-zinc-600 mt-1">
                {s.label}
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Three Pillars */}
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            {
              icon: Zap,
              title: "কোডিং ছাড়াই বিশ্বমানের ডিজাইন",
              desc: "আপনার ক্লায়েন্টের ওয়েবসাইট কখনোই সাধারণ টেমপ্লেটের মতো হবে না—প্রতিটি ক্যাটাগরির জন্য রয়েছে আলাদা স্ক্রল অ্যানিমেশন, রঙ ও ইউজার ফ্লো।",
            },
            {
              icon: ShieldCheck,
              title: "নিরাপত্তা ও ডেটা সুরক্ষা",
              desc: "এনক্রিপ্টেড সেশন, স্মার্ট ফেক-অর্ডার গার্ড, ক্লাউড ডাটাবেস এবং প্রাইভেসি-সুরক্ষিত বুকিং ও চ্যাট সিস্টেম।",
            },
            {
              icon: Globe,
              title: "বাংলা, ইংরেজি ও গ্লোবাল রেডি",
              desc: "বাংলাদেশের bKash, Nagad, Steadfast, Pathao, RedX থেকে শুরু করে গ্লোবাল Meta CAPI ও GA4—সবই তৈরি আছে।",
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-white rounded-3xl p-6 border border-black/[0.08] space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#09090B] text-white flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <h2 className="text-base sm:text-lg font-extrabold">{p.title}</h2>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contact & Support */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-extrabold">যোগাযোগ ও সাপোর্ট</h3>
            <p className="text-xs sm:text-sm text-zinc-600">
              যেকোনো প্রশ্ন, কাস্টম এন্টারপ্রাইজ সেটআপ বা সহায়তার জন্য সরাসরি যোগাযোগ করুন।
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp সাপোর্ট</span>
              </a>
              <a
                href="mailto:support@webgori.com"
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-zinc-100 text-zinc-800 inline-flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4" />
                <span>support@webgori.com</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openAuthRef.current?.("create")}
              className="px-6 py-3.5 min-h-[46px] rounded-full bg-[#09090B] text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <span>এখনই শুরু করুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/demos"
              className="px-5 py-3.5 min-h-[46px] rounded-full bg-zinc-100 text-[#09090B] font-bold text-sm"
            >
              লাইভ ডেমো
            </Link>
          </div>
        </div>
      </section>
    </WebgoriShell>
  );
}
