"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Sparkles, UserPlus, X } from "lucide-react";
import { CATEGORY_OPTIONS } from "@/lib/presets";
import { BusinessCategory, Language } from "@/lib/types";
import { playWebgoriSound } from "@/lib/sound-engine";
import { WebgoriLogo } from "./WebgoriLogo";

export type AuthModalMode = "login" | "create" | "forgot" | "reset";

interface WebgoriAuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  lang?: Language;
  onClose: () => void;
}

export function WebgoriAuthModal({
  open,
  initialMode = "login",
  lang = "bn",
  onClose,
}: WebgoriAuthModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [siteName, setSiteName] = useState("");
  const [category, setCategory] = useState<BusinessCategory>("ecommerce");
  const [customBrief, setCustomBrief] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setErrorMsg("");
      setInfoMsg("");
    }
  }, [open, initialMode]);

  if (!open) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "লগইন ব্যর্থ হয়েছে।");
      } else {
        playWebgoriSound("zimi_pulse");
        onClose();
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("সার্ভারে সংযোগ দেওয়া যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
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
        setErrorMsg(data.error || "একাউন্ট তৈরি করা যায়নি।");
      } else {
        playWebgoriSound("milestone_fanfare");
        onClose();
        router.push("/dashboard");
      }
    } catch {
      setErrorMsg("সার্ভারে সংযোগ দেওয়া যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "forgot_password", email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "ইমেইল পাওয়া যায়নি।");
      } else {
        if (data.resetTokenPreview) setResetToken(data.resetTokenPreview);
        setInfoMsg("আপনার ইমেইলে রিসেট কোড পাঠানো হয়েছে। নিচে নতুন পাসওয়ার্ড দিন।");
        setMode("reset");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset_password",
          email,
          token: resetToken,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "পাসওয়ার্ড রিসেট ব্যর্থ হয়েছে।");
      } else {
        setInfoMsg(data.message);
        setPassword(newPassword);
        setMode("login");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white sm:rounded-[30px] rounded-t-[28px] border border-black/10 shadow-2xl p-6 sm:p-7 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <WebgoriLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-700 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clear Segmented Tabs: Login vs Create New Account */}
        {(mode === "login" || mode === "create") && (
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-zinc-100 mb-5">
            <button
              type="button"
              onClick={() => {
                setErrorMsg("");
                setInfoMsg("");
                setMode("login");
              }}
              className={`py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                mode === "login"
                  ? "bg-white text-[#09090B] shadow-sm"
                  : "text-zinc-600 hover:text-[#09090B]"
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "লগইন করুন" : "Log In"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setErrorMsg("");
                setInfoMsg("");
                setMode("create");
              }}
              className={`py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                mode === "create"
                  ? "bg-[#09090B] text-white shadow-sm"
                  : "text-zinc-600 hover:text-[#09090B]"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "নতুন একাউন্ট" : "Create Account"}</span>
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}
        {infoMsg && (
          <div className="mb-4 p-3 rounded-2xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
            {infoMsg}
          </div>
        )}

        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {lang === "bn" ? "আপনার ইমেইল অ্যাড্রেস" : "Email Address"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {lang === "bn" ? "পাসওয়ার্ড" : "Password"}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 min-h-[48px] rounded-2xl bg-[#09090B] text-white font-bold text-sm hover:bg-zinc-800 transition inline-flex items-center justify-center gap-2"
            >
              <span>{loading ? "যাচাই হচ্ছে..." : lang === "bn" ? "স্টুডিওতে প্রবেশ করুন" : "Open Studio"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg("");
                  setMode("forgot");
                }}
                className="text-[#1877F2] font-semibold hover:underline"
              >
                {lang === "bn" ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot password?"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("demo@webgori.com");
                  setPassword("Demo@1234");
                }}
                className="text-zinc-600 font-semibold hover:text-[#09090B]"
              >
                {lang === "bn" ? "ডেমো একাউন্ট ভরুন" : "Fill Demo"}
              </button>
            </div>
            <div className="pt-3 border-t border-zinc-100 text-center text-xs text-zinc-600">
              {lang === "bn" ? "এখনো একাউন্ট নেই?" : "New to Webgori?"}{" "}
              <button
                type="button"
                onClick={() => setMode("create")}
                className="text-[#1877F2] font-bold hover:underline"
              >
                {lang === "bn" ? "ফ্রিতে নতুন একাউন্ট তৈরি করুন →" : "Create free account →"}
              </button>
            </div>
          </form>
        )}

        {mode === "create" && (
          <form onSubmit={handleCreate} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                {lang === "bn" ? "আপনার ব্যবসা / প্রতিষ্ঠানের নাম" : "Brand or Business Name"}
              </label>
              <input
                type="text"
                required
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder={lang === "bn" ? "যেমন: রয়্যাল ফ্যাশন / লাইফকেয়ার হসপিটাল" : "e.g., Royal Fashion / LifeCare Hospital"}
                className="w-full px-4 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                {lang === "bn" ? "ব্যবসার ক্যাটাগরি বেছে নিন" : "Business Category"}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BusinessCategory)}
                className="w-full px-4 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-medium focus:outline-none focus:border-[#1877F2] focus:bg-white"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "bn" ? c.nameBn : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Tell me more about what you want{" "}
                <span className="font-normal text-zinc-400">({lang === "bn" ? "ঐচ্ছিক" : "optional"})</span>
              </label>
              <textarea
                rows={2}
                value={customBrief}
                onChange={(e) => setCustomBrief(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "যেমন: আমি পাঞ্জাবি ও ঘড়ির প্রিমিয়াম স্টোর চাই, গাঢ় সবুজ রঙে..."
                    : "Describe your dream website style, colors, or products..."
                }
                className="w-full px-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  {lang === "bn" ? "ইমেইল" : "Email"}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  {lang === "bn" ? "মোবাইল নাম্বার" : "Mobile Number"}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                {lang === "bn" ? "নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" : "Password (min 6 chars)"}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm focus:outline-none focus:border-[#1877F2] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 min-h-[48px] rounded-2xl bg-[#1877F2] text-white font-bold text-sm hover:bg-blue-700 transition inline-flex items-center justify-center gap-2 shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loading
                  ? "জিমি আপনার ওয়েবসাইট সাজাচ্ছে..."
                  : lang === "bn"
                  ? "ফ্রিতে ১ মাসের ট্রায়াল শুরু করুন"
                  : "Launch Free 30-Day Trial"}
              </span>
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleForgot} className="space-y-4">
            <h3 className="text-base font-extrabold">
              {lang === "bn" ? "পাসওয়ার্ড পুনরুদ্ধার করুন" : "Reset Password"}
            </h3>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার নিবন্ধিত ইমেইল দিন"
              className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 min-h-[48px] rounded-2xl bg-[#09090B] text-white font-bold text-sm"
            >
              {loading ? "পাঠানো হচ্ছে..." : "রিসেট কোড পাঠান"}
            </button>
            <button
              type="button"
              onClick={() => setMode("login")}
              className="w-full text-xs text-zinc-500 font-semibold py-2"
            >
              ← লগইনে ফিরে যান
            </button>
          </form>
        )}

        {mode === "reset" && (
          <form onSubmit={handleReset} className="space-y-4">
            <h3 className="text-base font-extrabold">নতুন পাসওয়ার্ড সেট করুন</h3>
            <input
              type="text"
              required
              value={resetToken}
              onChange={(e) => setResetToken(e.target.value)}
              placeholder="ইমেইলে পাওয়া রিসেট কোড"
              className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-xs font-mono"
            />
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="নতুন পাসওয়ার্ড"
              className="w-full px-4 py-3 min-h-[44px] rounded-2xl bg-zinc-50 border border-zinc-200 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 min-h-[48px] rounded-2xl bg-[#09090B] text-white font-bold text-sm"
            >
              নতুন পাসওয়ার্ড কনফার্ম করুন
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
