"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Star, ShieldCheck } from "lucide-react";
import { LandingPage, Language, StoreSite } from "@/lib/types";
import { getDefaultColorScheme } from "@/lib/presets";
import { LanguageMenu } from "./LanguageMenu";
import { CheckoutPanel } from "./CheckoutPanel";

export function LandingPageView({
  site,
  lp,
}: {
  site: StoreSite;
  lp: LandingPage;
}) {
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "en");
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
  const cs = site.colorScheme || getDefaultColorScheme(site.category);

  return (
    <div
      className="min-h-screen transition-colors"
      style={{ backgroundColor: cs.background, color: cs.text }}
    >
      {/* Brand Urgency Bar */}
      <div
        className="text-white py-2.5 px-4 text-center text-xs sm:text-sm font-medium flex items-center justify-center gap-2.5"
        style={{ backgroundColor: cs.primary }}
      >
        <Clock className="w-4 h-4 text-white" />
        <span>
          {lang === "bn"
            ? "সীমিত সময়ের কালেক্টরস অফার শেষ হতে বাকি:"
            : "Private Collector's Privilege Ends In:"}{" "}
          <span
            className="px-2.5 py-0.5 rounded-md font-mono font-bold ml-1 text-white"
            style={{ backgroundColor: cs.secondary }}
          >
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
        </span>
      </div>

      {/* Header */}
      <header
        className="border-b border-black/10 sticky top-0 z-30 backdrop-blur-xl"
        style={{ backgroundColor: cs.headerBg, color: cs.headerText }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <Link href={`/s/${site.slug}`} className="flex items-baseline gap-2">
            <span className="font-bold text-xl tracking-tight">
              {lang === "bn" ? site.name : site.nameEn}
            </span>
            <span
              className="font-cursive-accent text-lg"
              style={{ color: cs.secondary }}
            >
              Official
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href="#lp-order"
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold hover:opacity-90 transition"
              style={{ backgroundColor: cs.buttonBg, color: cs.buttonText }}
            >
              {lang === "bn" ? "এখনই অর্ডার করুন" : "Reserve Yours Now"}
            </a>
            <LanguageMenu lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      {/* Hero Funnel Block */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="glass-white-strong rounded-[38px] p-7 sm:p-12 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6">
            <span className="font-cursive-accent text-2xl text-[#1877F2] block">
              {lang === "bn" ? "এক্সক্লুসিভ সিগনেচার কালেকশন" : "Limited Edition Release"}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12]">
              {lang === "bn" ? (
                lp.title
              ) : (
                <>
                  {lp.titleEn.split("—")[0]}
                  {lp.titleEn.includes("—") && (
                    <span className="font-luxury-italic font-normal block text-4xl sm:text-5xl text-zinc-700 mt-1">
                      — {lp.titleEn.split("—")[1]}
                    </span>
                  )}
                </>
              )}
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {lang === "bn" ? lp.subtitle : lp.subtitleEn}
            </p>

            <div className="flex items-baseline gap-3.5 pt-1">
              <span className="font-luxury-italic text-4xl sm:text-5xl font-bold text-[#050505]">
                ৳{lp.price.toLocaleString()}
              </span>
              {lp.compareAtPrice && (
                <span className="text-lg line-through text-zinc-400">
                  ৳{lp.compareAtPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#lp-order"
                className="inline-block px-8 py-4 rounded-full bg-[#050505] text-white font-semibold text-sm sm:text-base shadow-obsidian hover:bg-zinc-800 transition"
              >
                {lang === "bn"
                  ? "অর্ডার করতে নিচে ক্লিক করুন ↓"
                  : "Proceed to Express Reservation ↓"}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                <span>
                  {lang === "bn"
                    ? "পণ্য হাতে পেয়ে মূল্য পরিশোধ"
                    : "Inspect First • Cash on Delivery"}
                </span>
              </span>
            </div>
          </div>

          <div className="md:col-span-5">
            <img
              src={lp.heroImage}
              alt={lp.titleEn}
              className="w-full h-80 sm:h-[420px] object-cover rounded-[30px] shadow-2xl border border-black/10"
            />
          </div>
        </div>
      </section>

      {/* Why Buy From Us Benefits */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="glass-obsidian text-white rounded-[36px] p-8 sm:p-12 space-y-6">
          <div>
            <span className="font-cursive-accent text-xl text-[#1877F2]">
              Uncompromising Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">
              {lang === "bn"
                ? "কেন আমাদের থেকে নিশ্চিন্তে নিবেন?"
                : "Crafted for Those Who Appreciate Distinction"}
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {lp.benefits.map((b, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white/[0.07] border border-white/10 flex items-start gap-3 text-sm leading-relaxed"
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
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="text-center mb-8">
            <span className="font-cursive-accent text-xl text-[#1877F2]">
              Clientele Reflections
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold mt-1">
              {lang === "bn" ? "সম্মানিত ক্রেতাদের মতামত" : "Verified Patron Reviews"}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {lp.testimonials.map((t, i) => (
              <div key={i} className="glass-white rounded-3xl p-6">
                <div className="flex gap-1 text-amber-500 mb-3">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-luxury-italic text-lg text-zinc-800 leading-relaxed">
                  “{t.text}”
                </p>
                <div className="mt-4 text-xs font-bold uppercase tracking-wider text-zinc-900">
                  — {t.name}, {t.location}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Direct Embedded Checkout */}
      <section id="lp-order" className="max-w-3xl mx-auto px-4 py-10 pb-24">
        <div className="mb-5 glass-white rounded-3xl p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src={lp.heroImage}
              alt={lp.titleEn}
              className="w-16 h-16 rounded-2xl object-cover"
            />
            <div>
              <div className="font-bold text-sm sm:text-base">
                {lang === "bn" ? lp.title : lp.titleEn}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">
                {lang === "bn" ? "একক অফার মূল্য:" : "Privilege Price:"}{" "}
                <strong>৳{lp.price}</strong>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full bg-zinc-200 font-bold"
            >
              -
            </button>
            <span className="font-bold px-2">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-full bg-zinc-200 font-bold"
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
              name: lang === "bn" ? lp.title : lp.titleEn,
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
