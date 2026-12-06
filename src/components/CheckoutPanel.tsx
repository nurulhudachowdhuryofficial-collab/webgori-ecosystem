"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ShieldAlert, Truck, Lock } from "lucide-react";
import { Language, OrderItem, StoreSite } from "@/lib/types";
import { getDefaultColorScheme } from "@/lib/presets";
import { playWebgoriSound } from "@/lib/sound-engine";

interface CheckoutPanelProps {
  site: StoreSite;
  items: OrderItem[];
  lang: Language;
  sourcePage: string;
  lpSlug?: string;
  onSuccess?: () => void;
}

export function CheckoutPanel({
  site,
  items,
  lang,
  sourcePage,
  lpSlug,
  onSuccess,
}: CheckoutPanelProps) {
  const router = useRouter();
  const cs = site.colorScheme || getDefaultColorScheme(site.category);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [deliveryArea, setDeliveryArea] = useState<
    "inside_dhaka" | "sub_dhaka" | "outside_dhaka"
  >("inside_dhaka");
  const [paymentMethod, setPaymentMethod] = useState<
    "cod" | "advance_delivery" | "bkash" | "nagad"
  >("cod");
  const [transactionId, setTransactionId] = useState("");
  const [couponCode, setCouponCode] = useState("");

  // Conditional Anti-Fake-Order Challenge state (ONLY shown for high-risk orders!)
  const [challengeNeeded, setChallengeNeeded] = useState(false);
  const [riskReasons, setRiskReasons] = useState<string[]>([]);
  const [humanCodeInput, setHumanCodeInput] = useState("");
  const [expectedCode] = useState(() =>
    String(Math.floor(1000 + Math.random() * 9000))
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const deliveryCharge =
    deliveryArea === "inside_dhaka"
      ? site.deliveryCharges.insideDhaka
      : deliveryArea === "sub_dhaka"
      ? site.deliveryCharges.subDhaka
      : site.deliveryCharges.outsideDhaka;

  const matchedCoupon = couponCode
    ? site.coupons.find(
        (c) =>
          c.active &&
          c.code.toUpperCase() === couponCode.trim().toUpperCase() &&
          subtotal >= c.minOrder
      )
    : undefined;

  const discount = matchedCoupon
    ? matchedCoupon.discountType === "percent"
      ? Math.round((subtotal * matchedCoupon.value) / 100)
      : matchedCoupon.value
    : 0;

  const total = Math.max(0, subtotal - discount) + deliveryCharge;

  // Auto-capture Incomplete Order as soon as phone has >= 11 digits
  const captureIncomplete = (nextPhone: string, nextName = customerName) => {
    const digits = nextPhone.replace(/\D/g, "");
    if (digits.length >= 11 && items.length > 0) {
      fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "incomplete_order",
          customerName: nextName,
          customerPhone: nextPhone,
          customerAddress,
          items,
          total,
          sourcePage,
        }),
      }).catch(() => {});
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const verifiedHuman =
      challengeNeeded && humanCodeInput.trim() === expectedCode;
    if (challengeNeeded && !verifiedHuman) {
      setErrorMsg(
        lang === "bn"
          ? `নিচের ৪ সংখ্যার কোডটি (${expectedCode}) সঠিকভাবে লিখুন।`
          : `Please enter confirmation code ${expectedCode}.`
      );
      return;
    }

    setSubmitting(true);
    try {
      const fingerprint =
        typeof navigator !== "undefined"
          ? `fp_${navigator.language}_${screen.width}x${screen.height}`
          : "fp_web";

      const res = await fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "place_order",
          customerName,
          customerPhone,
          customerAddress,
          deliveryArea,
          paymentMethod,
          transactionId,
          couponCode,
          items,
          sourcePage,
          lpSlug,
          deviceFingerprint: fingerprint,
          verifiedHuman,
        }),
      });
      const data = await res.json();

      if (data.requiresChallenge) {
        playWebgoriSound("fraud_alert");
        setChallengeNeeded(true);
        setRiskReasons(data.reasons || []);
        setSubmitting(false);
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error || "অর্ডার সম্পন্ন করা যায়নি।");
        setSubmitting(false);
        return;
      }

      playWebgoriSound("order_chime");
      onSuccess?.();
      router.push(`/s/${site.slug}/thank-you/${data.order.id}`);
    } catch {
      setErrorMsg("নেটওয়ার্ক সমস্যা হয়েছে, আবার চেষ্টা করুন।");
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handlePlaceOrder}
      className="bg-white text-zinc-900 rounded-3xl p-5 sm:p-6 border border-black/10 shadow-lg space-y-4"
    >
      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
        <div>
          <h3 className="text-lg font-extrabold text-[#050505]">
            {lang === "bn"
              ? "অর্ডার কনফার্ম করতে তথ্য দিন"
              : "Complete Your Order"}
          </h3>
          <p className="text-xs text-zinc-500">
            {lang === "bn"
              ? "পণ্য হাতে পেয়ে দেখে মূল্য পরিশোধের সুবিধা"
              : "Fast nationwide delivery with Cash on Delivery"}
          </p>
        </div>
        <Truck className="w-6 h-6 text-[#1877F2]" />
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold mb-1">
            {lang === "bn" ? "আপনার নাম *" : "Full Name *"}
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder={lang === "bn" ? "আপনার পূর্ণ নাম" : "Your Name"}
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">
            {lang === "bn" ? "মোবাইল নাম্বার (১১ সংখ্যা) *" : "Mobile Number *"}
          </label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => {
              setCustomerPhone(e.target.value);
              captureIncomplete(e.target.value);
            }}
            placeholder="017XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold mb-1">
          {lang === "bn"
            ? "পূর্ণ ডেলিভারি ঠিকানা (বাসা, রোড, থানা, জেলা) *"
            : "Complete Delivery Address *"}
        </label>
        <textarea
          required
          rows={2}
          value={customerAddress}
          onChange={(e) => setCustomerAddress(e.target.value)}
          placeholder={
            lang === "bn"
              ? "যেমন: বাসা ১০, রোড ৪, ধানমন্ডি, ঢাকা"
              : "House, Road, Area, District"
          }
          className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-black"
        />
      </div>

      {/* Area-Based Delivery Selector */}
      <div>
        <label className="block text-xs font-bold mb-1.5">
          {lang === "bn" ? "ডেলিভারি এলাকা নির্বাচন করুন" : "Delivery Zone"}
        </label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {[
            {
              id: "inside_dhaka",
              bn: `ঢাকার ভেতরে (৳${site.deliveryCharges.insideDhaka})`,
              en: `Inside Dhaka (৳${site.deliveryCharges.insideDhaka})`,
            },
            {
              id: "sub_dhaka",
              bn: `সাব-ঢাকা (৳${site.deliveryCharges.subDhaka})`,
              en: `Sub-Dhaka (৳${site.deliveryCharges.subDhaka})`,
            },
            {
              id: "outside_dhaka",
              bn: `ঢাকার বাইরে (৳${site.deliveryCharges.outsideDhaka})`,
              en: `Outside Dhaka (৳${site.deliveryCharges.outsideDhaka})`,
            },
          ].map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() =>
                setDeliveryArea(
                  z.id as "inside_dhaka" | "sub_dhaka" | "outside_dhaka"
                )
              }
              style={
                deliveryArea === z.id
                  ? {
                      backgroundColor: cs.primary,
                      borderColor: cs.primary,
                      color: "#FFFFFF",
                    }
                  : undefined
              }
              className={`py-2.5 px-2 rounded-xl border font-bold transition text-center ${
                deliveryArea === z.id
                  ? "text-white"
                  : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {lang === "bn" ? z.bn : z.en}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Method + Coupon */}
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold mb-1">
            {lang === "bn" ? "পেমেন্ট মাধ্যম" : "Payment Method"}
          </label>
          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(
                e.target.value as
                  | "cod"
                  | "advance_delivery"
                  | "bkash"
                  | "nagad"
              )
            }
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-300 text-xs sm:text-sm font-semibold bg-white"
          >
            <option value="cod">
              {lang === "bn"
                ? "ক্যাশ অন ডেলিভারি (হাতে পেয়ে পেমেন্ট)"
                : "Cash on Delivery (Pay upon inspection)"}
            </option>
            <option value="advance_delivery">
              {lang === "bn"
                ? `শুধু ডেলিভারি চার্জ অগ্রিম (৳${deliveryCharge})`
                : `Advance Delivery Fee Only (৳${deliveryCharge})`}
            </option>
            <option value="bkash">
              {lang === "bn"
                ? `bKash পেমেন্ট (${site.paymentMethods.bkashNumber})`
                : `bKash Payment (${site.paymentMethods.bkashNumber})`}
            </option>
            <option value="nagad">
              {lang === "bn"
                ? `Nagad পেমেন্ট (${site.paymentMethods.nagadNumber})`
                : `Nagad Payment (${site.paymentMethods.nagadNumber})`}
            </option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">
            {lang === "bn" ? "ডিসকাউন্ট কুপন (ঐচ্ছিক)" : "Privilege Coupon"}
          </label>
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder={lang === "bn" ? "যেমন: WELCOME10" : "e.g. WELCOME10"}
            className="w-full px-3 py-2.5 rounded-xl border border-zinc-300 text-xs sm:text-sm uppercase"
          />
        </div>
      </div>

      {paymentMethod !== "cod" && (
        <div>
          <label className="block text-xs font-bold mb-1">
            {lang === "bn"
              ? "ট্রানজেকশন আইডি (TrxID) লিখুন"
              : "Enter Transaction ID (TrxID)"}
          </label>
          <input
            type="text"
            required
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            placeholder="e.g. BKA9821X7"
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm"
          />
        </div>
      )}

      {/* Conditional Smart Anti-Fake-Order Verification (ONLY appears if Risk Score is High!) */}
      {challengeNeeded && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs sm:text-sm">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>
              {lang === "bn"
                ? "নিরাপত্তা যাচাই (ফেক অর্ডার প্রতিরোধ সুরক্ষা)"
                : "Security Check (Smart Anti-Fraud Verification)"}
            </span>
          </div>
          <p className="text-xs text-amber-800">
            {riskReasons[0]} —{" "}
            {lang === "bn"
              ? "আপনার অর্ডারটি নিশ্চিত করতে নিচের ৪ সংখ্যার কোডটি লিখুন:"
              : "Please enter this 4-digit confirmation code:"}{" "}
            <strong className="px-2 py-0.5 rounded bg-amber-200 text-black font-mono text-sm">
              {expectedCode}
            </strong>
          </p>
          <input
            type="text"
            value={humanCodeInput}
            onChange={(e) => setHumanCodeInput(e.target.value)}
            placeholder={lang === "bn" ? "৪ সংখ্যার কোডটি লিখুন" : "Enter 4-digit code"}
            className="w-full px-3 py-2 rounded-xl border border-amber-400 bg-white text-sm font-bold"
          />
        </div>
      )}

      {/* Price Breakdown */}
      <div className="bg-zinc-50 rounded-2xl p-4 space-y-1.5 text-xs sm:text-sm border border-zinc-200/80">
        <div className="flex justify-between">
          <span className="text-zinc-600">
            {lang === "bn" ? "পণ্যের মূল্য:" : "Subtotal:"}
          </span>
          <span className="font-bold">৳{subtotal.toLocaleString()}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-emerald-600 font-bold">
            <span>
              {lang === "bn"
                ? `কুপন ছাড় (${couponCode.toUpperCase()}):`
                : `Privilege Discount (${couponCode.toUpperCase()}):`}
            </span>
            <span>-৳{discount}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-zinc-600">
            {lang === "bn" ? "ডেলিভারি চার্জ:" : "Delivery Fee:"}
          </span>
          <span className="font-bold">৳{deliveryCharge}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-zinc-200 text-base font-extrabold text-[#050505]">
          <span>{lang === "bn" ? "সর্বমোট প্রদেয়:" : "Total Payable:"}</span>
          <span className="font-luxury-italic text-xl">
            ৳{total.toLocaleString()}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting || items.length === 0}
        style={{ backgroundColor: cs.buttonBg, color: cs.buttonText }}
        className="w-full py-4 rounded-full font-semibold text-sm sm:text-base hover:opacity-90 transition flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
      >
        <CheckCircle2 className="w-5 h-5" />
        <span>
          {submitting
            ? lang === "bn"
              ? "অর্ডার প্রসেস হচ্ছে..."
              : "Confirming Reservation..."
            : lang === "bn"
            ? `অর্ডার কনফার্ম করুন (৳${total.toLocaleString()})`
            : `Confirm Order • ৳${total.toLocaleString()}`}
        </span>
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
        <Lock className="w-3 h-3" />
        <span>
          {lang === "bn"
            ? "Webgori Smart Fraud Shield ও SSL দ্বারা সুরক্ষিত"
            : "Protected by Webgori Smart Fraud Shield & 256-bit SSL"}
        </span>
      </div>
    </form>
  );
}
