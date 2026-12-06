"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Plus, Printer, Sparkles, ArrowRight } from "lucide-react";
import { Language, Order, Product, StoreSite } from "@/lib/types";
import { getDefaultColorScheme } from "@/lib/presets";
import { getThemeTokens } from "@/lib/theme-styles";
import { LanguageMenu } from "./LanguageMenu";
import { playWebgoriSound } from "@/lib/sound-engine";

export function ThankYouView({
  site,
  initialOrder,
}: {
  site: StoreSite;
  initialOrder: Order;
}) {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [lang, setLang] = useState<Language>(site.defaultLanguage || "en");
  const [addingUpsellId, setAddingUpsellId] = useState<string | null>(null);

  // Uses the INDEPENDENT Thank You Page Theme + Brand Color Scheme!
  const tokens = getThemeTokens(site.themes.thankYou);
  const cs = site.colorScheme || getDefaultColorScheme(site.category);

  // Determine Post-Purchase Upsell products (e.g. Bought Panjabi -> Suggest Matching Salwar/Pajama!)
  const orderedProductIds = new Set(order.items.map((i) => i.productId));
  const linkedUpsellIds = new Set<string>();
  site.products.forEach((p) => {
    if (orderedProductIds.has(p.id)) {
      p.upsellProductIds.forEach((uid) => {
        if (!orderedProductIds.has(uid)) linkedUpsellIds.add(uid);
      });
    }
  });

  let upsellCandidates: Product[] = site.products.filter((p) =>
    linkedUpsellIds.has(p.id)
  );
  if (upsellCandidates.length === 0) {
    upsellCandidates = site.products
      .filter((p) => !orderedProductIds.has(p.id))
      .slice(0, 2);
  }

  const handleOneClickUpsell = async (prod: Product) => {
    setAddingUpsellId(prod.id);
    try {
      const res = await fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "thank_you_upsell",
          orderId: order.id,
          upsellProductId: prod.id,
        }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        playWebgoriSound("order_chime");
        setOrder(data.order);
      }
    } finally {
      setAddingUpsellId(null);
    }
  };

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
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/s/${site.slug}`} className="font-extrabold text-lg">
            {site.name}
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs opacity-60 hidden sm:inline">
              Thank You Theme: {site.themes.thankYou.toUpperCase()}
            </span>
            <LanguageMenu
              lang={lang}
              onChange={setLang}
              dark={tokens.isDark || site.themes.thankYou === "flash"}
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Order Confirmation Card */}
        <div className={`p-6 sm:p-10 text-center space-y-4 ${tokens.cardWrap}`}>
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {lang === "bn"
              ? `ধন্যবাদ ${order.customerName}! আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে`
              : `Thank You ${order.customerName}! Your Order is Confirmed`}
          </h1>
          <p className="text-sm opacity-75">
            অর্ডার নাম্বার: <strong>#{order.orderNumber}</strong> • সর্বমোট মূল্য:{" "}
            <strong>৳{order.total}</strong>
          </p>

          <div className="max-w-lg mx-auto text-left p-4 rounded-2xl bg-black/5 space-y-2 text-xs sm:text-sm">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between font-semibold">
                <span>
                  {item.name} × {item.quantity}{" "}
                  {item.isUpsell && (
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[#1877F2] text-white ml-1">
                      আপসেল যুক্ত
                    </span>
                  )}
                </span>
                <span>৳{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="flex justify-between opacity-75 pt-1 border-t border-black/10">
              <span>ডেলিভারি চার্জ:</span>
              <span>৳{order.deliveryCharge}</span>
            </div>
            <div className="flex justify-between font-extrabold text-base pt-1">
              <span>সর্বমোট:</span>
              <span>৳{order.total}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className={`px-5 py-2.5 text-xs inline-flex items-center gap-1.5 ${tokens.secondaryBtn}`}
            >
              <Printer className="w-4 h-4" />
              <span>রিসিট প্রিন্ট করুন</span>
            </button>
            <Link
              href={`/s/${site.slug}`}
              className={`px-6 py-2.5 text-xs inline-flex items-center gap-1.5 ${tokens.primaryBtn}`}
            >
              <span>শপে ফিরে যান</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 1-Click Post-Purchase Upsell Section (e.g. Bought Panjabi -> Add Matching Salwar/Pajama!) */}
        {upsellCandidates.length > 0 && (
          <div className={`p-6 sm:p-8 space-y-5 ${tokens.cardWrap}`}>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#1877F2]" />
              <h2 className="text-lg sm:text-xl font-extrabold">
                {lang === "bn"
                  ? "চাইলে সাথে এটিও নিতে পারেন (এক্সট্রা ডেলিভারি চার্জ ছাড়াই ১ ক্লিকে যুক্ত হবে!)"
                  : "Complete Your Order — Add with 1 Click (Zero Extra Delivery Fee!)"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {upsellCandidates.map((up) => (
                <div
                  key={up.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-current/15"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={up.images[0]}
                      alt={up.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <div className="font-extrabold text-sm">
                        {lang === "bn" ? up.name : up.nameEn}
                      </div>
                      <div className="text-sm font-extrabold text-[#1877F2] mt-0.5">
                        মাত্র +৳{up.price}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={addingUpsellId === up.id}
                    onClick={() => handleOneClickUpsell(up)}
                    className={`px-3.5 py-2.5 text-xs shrink-0 inline-flex items-center gap-1 ${tokens.primaryBtn}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {addingUpsellId === up.id ? "যুক্ত হচ্ছে..." : "যুক্ত করুন"}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
