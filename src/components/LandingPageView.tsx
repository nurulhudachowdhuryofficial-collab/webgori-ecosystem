"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Star } from "lucide-react";
import { LandingPage, Language, StoreSite } from "@/lib/types";
import { LanguageMenu } from "./LanguageMenu";
import { CheckoutPanel } from "./CheckoutPanel";

export function LandingPageView({
  site,
  lp,
}: {
  site: StoreSite;
  lp: LandingPage;
}) {
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "bn");
  const [secondsLeft, setSecondsLeft] = useState(lp.urgencyMinutes * 60);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch(`/api/store/${site.slug}?lp=${lp.slug}`).catch(() => {});
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : lp.urgencyMinutes * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, [site.slug, lp.slug, lp.urgencyMinutes]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#050505]">
      {/* Urgency Countdown Bar */}
      <div className="bg-[#050505] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
        <Clock className="w-4 h-4 text-[#1877F2]" />
        <span>
          সীমিত সময়ের অফার শেষ হতে বাকি:{" "}
          <span className="px-2 py-0.5 rounded bg-white text-black font-mono">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
        </span>
      </div>

      {/* Header */}
      <header className="glass-white border-b border-black/10 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/s/${site.slug}`} className="font-extrabold text-lg">
            {site.name}
          </Link>
          <div className="flex items-center gap-3">
            <a
              href="#lp-order"
              className="px-4 py-2 rounded-xl bg-[#050505] text-white text-xs sm:text-sm font-bold"
            >
              এখনই অর্ডার করুন
            </a>
            <LanguageMenu lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Funnel Block */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
        <div className="glass-white-strong rounded-[32px] p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1877F2]/10 text-[#1877F2] text-xs font-extrabold">
              🔥 স্পেশাল ল্যান্ডিং পেজ অফার
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              {lang === "bn" ? lp.title : lp.titleEn}
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {lang === "bn" ? lp.subtitle : lp.subtitleEn}
            </p>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#050505]">
                অফার মূল্য: ৳{lp.price}
              </span>
              {lp.compareAtPrice && (
                <span className="text-lg line-through text-zinc-400">
                  ৳{lp.compareAtPrice}
                </span>
              )}
            </div>

            <a
              href="#lp-order"
              className="inline-block px-8 py-4 rounded-2xl bg-[#050505] text-white font-extrabold text-base shadow-obsidian hover:bg-zinc-800 transition"
            >
              অর্ডার করতে নিচে ক্লিক করুন ↓
            </a>
          </div>

          <div className="md:col-span-5">
            <img
              src={lp.heroImage}
              alt={lp.title}
              className="w-full h-72 sm:h-80 object-cover rounded-3xl shadow-xl border border-black/10"
            />
          </div>
        </div>
      </section>

      {/* Why Buy From Us Benefits */}
      <section className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-[#050505] text-white rounded-[32px] p-7 sm:p-10 space-y-5">
          <h2 className="text-2xl font-extrabold">
            কেন আমাদের থেকে নিশ্চিন্তে নিবেন?
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {lp.benefits.map((b, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-white/10 border border-white/10 flex items-start gap-3 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-[#1877F2] shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {lp.testimonials.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-extrabold mb-5 text-center">
            সম্মানিত ক্রেতাদের মতামত
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {lp.testimonials.map((t, i) => (
              <div key={i} className="glass-white rounded-2xl p-5">
                <div className="flex gap-1 text-amber-500 mb-2">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-zinc-700">“{t.text}”</p>
                <div className="mt-3 text-xs font-bold text-zinc-900">
                  — {t.name}, {t.location}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Direct Embedded Checkout */}
      <section id="lp-order" className="max-w-3xl mx-auto px-4 py-10 pb-20">
        <div className="mb-4 glass-white rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={lp.heroImage}
              alt={lp.title}
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div>
              <div className="font-extrabold text-sm sm:text-base">
                {lp.title}
              </div>
              <div className="text-xs text-zinc-600">একক মূল্য: ৳{lp.price}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg bg-zinc-200 font-bold"
            >
              -
            </button>
            <span className="font-extrabold px-2">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-lg bg-zinc-200 font-bold"
            >
              +
            </button>
          </div>
        </div>

        <CheckoutPanel
          site={site}
          lang={lang}
          sourcePage={`/s/${site.slug}/lp/${lp.slug}`}
          lpSlug={lp.slug}
          items={[
            {
              productId: lp.productId || lp.id,
              name: lp.title,
              price: lp.price,
              quantity: qty,
              image: lp.heroImage,
            },
          ]}
        />
      </section>
    </div>
  );
}
