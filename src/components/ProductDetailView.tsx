"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ShieldCheck, Truck } from "lucide-react";
import { Language, Product, StoreSite } from "@/lib/types";
import { getDefaultColorScheme } from "@/lib/presets";
import { getThemeTokens } from "@/lib/theme-styles";
import { LanguageMenu } from "./LanguageMenu";
import { CheckoutPanel } from "./CheckoutPanel";

export function ProductDetailView({
  site,
  product,
}: {
  site: StoreSite;
  product: Product;
}) {
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "en");
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants[0]?.options[0] || ""
  );

  // Uses the INDEPENDENT Product Page Theme + Brand Color Scheme!
  const tokens = getThemeTokens(site.themes.product);
  const cs = site.colorScheme || getDefaultColorScheme(site.category);

  useEffect(() => {
    fetch(`/api/store/${site.slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "track_visit",
        sessionId: `sess_prd_${Date.now()}`,
        path: `/s/${site.slug}/p/${product.slug}`,
        pageTitle: product.name,
        loadTimeMs: 340,
        stayDurationSec: 25,
      }),
    }).catch(() => {});
  }, [site.slug, product.slug, product.name]);

  return (
    <div
      className={tokens.pageWrap}
      style={
        tokens.isDark
          ? undefined
          : { backgroundColor: cs.background, color: cs.text }
      }
    >
      <header
        className={`sticky top-0 z-30 ${tokens.headerWrap}`}
        style={
          tokens.isDark
            ? undefined
            : { backgroundColor: cs.headerBg, color: cs.headerText }
        }
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href={`/s/${site.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold hover:opacity-80"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "bn" ? site.name : site.nameEn}</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs opacity-60 hidden sm:inline">
              Theme: {site.themes.product.toUpperCase()}
            </span>
            <LanguageMenu
              lang={lang}
              onChange={setLang}
              dark={tokens.isDark || site.themes.product === "flash"}
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Product Image & Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className={`overflow-hidden p-3 ${tokens.cardWrap}`}>
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-80 sm:h-[430px] object-cover rounded-2xl"
              />
            </div>

            <div className={`p-6 space-y-3 ${tokens.cardWrap}`}>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold px-3 py-1 ${tokens.badgeStyle}`}
                >
                  {product.category}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  ● স্টকে আছে ({product.stock}টি)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                {lang === "bn" ? product.name : product.nameEn}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-extrabold">
                  ৳{product.price}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base line-through opacity-50">
                    ৳{product.compareAtPrice}
                  </span>
                )}
              </div>

              <p className="text-sm opacity-80 leading-relaxed pt-2">
                {lang === "bn" ? product.description : product.descriptionEn}
              </p>

              {/* Variants */}
              {product.variants.length > 0 && (
                <div className="pt-3">
                  <div className="text-xs font-bold mb-2">
                    {product.variants[0].name} নির্বাচন করুন:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.variants[0].options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedVariant(opt)}
                        className={`px-4 py-2 text-xs font-bold transition ${
                          selectedVariant === opt
                            ? tokens.primaryBtn
                            : tokens.secondaryBtn
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="pt-3 flex items-center gap-3">
                <span className="text-xs font-bold">পরিমাণ:</span>
                <div className="inline-flex items-center border border-current/20 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-sm font-extrabold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3 py-1.5 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 text-xs opacity-85">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#1877F2]" />
                  <span>সারাদেশে হোম ডেলিভারি</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                  <span>১০০% কোয়ালিটি গ্যারান্টি</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1877F2]" />
                  <span>ক্যাশ অন ডেলিভারি সুবিধা</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Instant Direct Order Form */}
          <div className="lg:col-span-6">
            <CheckoutPanel
              site={site}
              lang={lang}
              sourcePage={`/s/${site.slug}/p/${product.slug}`}
              items={[
                {
                  productId: product.id,
                  name: `${lang === "bn" ? product.name : product.nameEn}${
                    selectedVariant ? ` (${selectedVariant})` : ""
                  }`,
                  price: product.price,
                  quantity: qty,
                  variant: selectedVariant,
                  image: product.images[0],
                },
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
