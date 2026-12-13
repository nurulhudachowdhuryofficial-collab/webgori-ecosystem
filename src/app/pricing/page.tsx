"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Check, HelpCircle, Sparkles } from "lucide-react";
import { PRICING_PLANS } from "@/lib/presets";
import { Language } from "@/lib/types";
import { WebgoriShell } from "@/components/WebgoriShell";
import { AuthModalMode } from "@/components/WebgoriAuthModal";
import { KineticText, RevealOnScroll } from "@/components/motion/MotionKit";

const FAQS = [
  {
    q: "কোনো অর্ডার বা বিক্রির ওপর কি Webgori কোনো কমিশন কাটে?",
    a: "না! আমাদের প্ল্যাটফর্মে ০% অর্ডার কমিশন। আপনার ব্যবসার ১০০% আয় আপনারই থাকবে।",
  },
  {
    q: "পেমেন্ট কীভাবে করবো?",
    a: "প্রথম ১ মাস সম্পূর্ণ ফ্রি ট্রায়াল। এরপর ড্যাশবোর্ড থেকে bKash, Nagad, Rocket, SSLCommerz অথবা ব্যাংক ট্রান্সফারের মাধ্যমে সহজেই প্ল্যান চালু করতে পারবেন।",
  },
  {
    q: "আমি কি আমার নিজের ডোমেইন (.com / .com.bd) যুক্ত করতে পারবো?",
    a: "হ্যাঁ! Starter, Pro এবং Very Good প্ল্যানে আপনি নিজের কাস্টম ডোমেইন খুব সহজেই যুক্ত করতে পারবেন।",
  },
  {
    q: "হসপিটাল বা স্কুলের আলাদা মোবাইল অ্যাপ কোন প্ল্যানে পাওয়া যাবে?",
    a: "Pro (৳999) এবং Very Good (৳2,000) প্ল্যানে আপনার নিজের নাম, লোগো ও রঙে ব্র্যান্ডেড পেশেন্ট বা স্টুডেন্ট মোবাইল অ্যাপ সম্পূর্ণ ফ্রি পাবেন।",
  },
];

export default function PricingPage() {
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
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1877F2] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>স্বচ্ছ ও সাশ্রয়ী প্রাইসিং • ০% কমিশন</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            <KineticText text="আপনার ব্যবসার জন্য সঠিক প্ল্যান বেছে নিন" />
          </h1>
          <p className="text-sm sm:text-lg text-zinc-600">
            কোনো কার্ড ছাড়াই প্রথম ১ মাস সম্পূর্ণ ফ্রিতে শুরু করুন। পছন্দ হলে bKash বা Nagad-এ আপগ্রেড করুন।
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = plan.id === "pro";
            return (
              <RevealOnScroll
                key={plan.id}
                variant="up"
                delay={idx * 0.06}
                className={`rounded-3xl p-6 flex flex-col justify-between border transition ${
                  isPopular
                    ? "bg-[#09090B] text-white border-[#09090B] shadow-2xl"
                    : "bg-white text-[#09090B] border-black/10 shadow-sm"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-extrabold">
                      {lang === "bn" ? plan.nameBn : plan.nameEn}
                    </h2>
                    {plan.badgeBn && (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          isPopular
                            ? "bg-[#1877F2] text-white"
                            : "bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        {lang === "bn" ? plan.badgeBn : plan.badgeEn}
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-3xl sm:text-4xl font-black">
                      {plan.priceBdt === 0
                        ? "৳০"
                        : `৳${plan.priceBdt.toLocaleString()}`}
                    </span>
                    <span
                      className={`text-xs ml-1.5 ${
                        isPopular ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      {lang === "bn" ? plan.periodBn : plan.periodEn}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {(lang === "bn" ? plan.featuresBn : plan.featuresEn).map(
                      (feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPopular ? "text-[#60A5FA]" : "text-emerald-600"
                            }`}
                          />
                          <span className={isPopular ? "text-zinc-200" : "text-zinc-700"}>
                            {feat}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openAuthRef.current?.("create")}
                  className={`mt-6 w-full py-3 min-h-[46px] rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                    isPopular
                      ? "bg-white text-[#09090B] hover:bg-zinc-200"
                      : "bg-[#09090B] text-white hover:bg-zinc-800"
                  }`}
                >
                  <span>
                    {plan.priceBdt === 0 ? "ফ্রিতে শুরু করুন" : "প্ল্যান বেছে নিন"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-16 space-y-4">
          <h3 className="text-2xl font-extrabold text-center mb-6">
            সাধারণ প্রশ্নোত্তর (FAQ)
          </h3>
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="bg-white rounded-2xl p-5 border border-black/[0.08] space-y-1.5"
            >
              <div className="font-bold text-sm sm:text-base flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#1877F2] shrink-0" />
                <span>{item.q}</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 pl-6 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </WebgoriShell>
  );
}
