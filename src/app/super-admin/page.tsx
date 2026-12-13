"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  CreditCard,
  Crown,
  ExternalLink,
  HardDrive,
  HelpCircle,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  PlanId,
  PlatformSettings,
  SubscriptionPaymentRequest,
} from "@/lib/types";
import { DEFAULT_PLATFORM_SETTINGS, PRICING_PLANS } from "@/lib/presets";
import { playWebgoriSound } from "@/lib/sound-engine";

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: "super_admin" | "merchant";
  suspended?: boolean;
  planId: PlanId;
  trialEndsAt: string;
  aiActionsUsed: number;
  createdAt: string;
  site: {
    id: string;
    slug: string;
    name: string;
    category: string;
    ordersCount: number;
    productsCount: number;
    landingPagesCount: number;
    revenue: number;
  } | null;
}

interface AdminStats {
  totalUsers: number;
  totalSites: number;
  totalOrders: number;
  totalGmv: number;
  totalPlatformRevenue: number;
  pendingPaymentsCount: number;
  planDistribution: Record<PlanId, number>;
}

function BanglaGuideBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-3 rounded-2xl bg-blue-50/90 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5 leading-relaxed">
      <HelpCircle className="w-4 h-4 text-[#1877F2] shrink-0 mt-0.5" />
      <div>
        <span className="font-extrabold">{title}: </span>
        <span>{text}</span>
      </div>
    </div>
  );
}

export default function SuperAdminPage() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);
  const [currPass, setCurrPass] = useState("");
  const [newAdminPass, setNewAdminPass] = useState("");
  const [confirmAdminPass, setConfirmAdminPass] = useState("");
  const [changingPass, setChangingPass] = useState(false);
  const [dbMode, setDbMode] = useState<"supabase_cloud" | "local_json">(
    "local_json"
  );
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [payments, setPayments] = useState<SubscriptionPaymentRequest[]>([]);
  const [settings, setSettings] = useState<PlatformSettings>(
    DEFAULT_PLATFORM_SETTINGS
  );

  // Login Form
  const [loginEmail, setLoginEmail] = useState("admin@webgori.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // UI Tabs & Filters
  const [activeTab, setActiveTab] = useState<
    "payments" | "users" | "billing_setup" | "platform"
  >("payments");
  const [userSearch, setUserSearch] = useState("");
  const [toast, setToast] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const prevPendingRef = useRef<number | null>(null);
  const settingsHydratedRef = useRef<boolean>(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const fetchAdminData = useCallback(async (forceHydrateSettings = false) => {
    try {
      const res = await fetch("/api/super-admin", { cache: "no-store" });
      if (!res.ok) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setAuthenticated(true);
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      setDbMode(data.dbMode || "local_json");
      setStats(data.stats);
      setUsers(data.users || []);
      setPayments(data.subscriptionPayments || []);
      if (
        data.platformSettings &&
        (!settingsHydratedRef.current || forceHydrateSettings)
      ) {
        setSettings(data.platformSettings);
        settingsHydratedRef.current = true;
      }

      const pendingCount = data.stats?.pendingPaymentsCount || 0;
      if (
        prevPendingRef.current !== null &&
        pendingCount > prevPendingRef.current
      ) {
        playWebgoriSound("order_chime");
        showToast("🔔 নতুন পেমেন্ট রিকোয়েস্ট এসেছে! এখনই যাচাই করুন।");
      }
      prevPendingRef.current = pendingCount;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
    const poll = setInterval(fetchAdminData, 10000);
    return () => clearInterval(poll);
  }, [fetchAdminData]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "login",
          email: loginEmail,
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "লগইন ব্যর্থ হয়েছে।");
        return;
      }
      if (data.user?.role !== "super_admin") {
        setLoginError(
          "এই একাউন্টটি সুপার অ্যাডমিন নয়। অনুগ্রহ করে ফাউন্ডার ইমেইল দিয়ে লগইন করুন।"
        );
        return;
      }
      playWebgoriSound("milestone_fanfare");
      await fetchAdminData();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    setAuthenticated(false);
  };

  const handleApprovePayment = async (paymentId: string) => {
    setBusyId(paymentId);
    try {
      const res = await fetch("/api/super-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "approve_payment",
          paymentId,
          extendDays: 30,
        }),
      });
      if (res.ok) {
        playWebgoriSound("milestone_fanfare");
        showToast("✅ পেমেন্ট অনুমোদিত ও গ্রাহকের প্ল্যান চালু হয়ে গেছে!");
        await fetchAdminData();
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(`⚠️ ${err.error || "পেমেন্ট অনুমোদন করা যায়নি।"}`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRejectPayment = async (paymentId: string) => {
    setBusyId(paymentId);
    try {
      const res = await fetch("/api/super-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reject_payment",
          paymentId,
        }),
      });
      if (res.ok) {
        showToast("পেমেন্ট রিকোয়েস্টটি বাতিল করা হয়েছে।");
        await fetchAdminData();
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(`⚠️ ${err.error || "পেমেন্ট বাতিল করা যায়নি।"}`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSetUserPlan = async (params: {
    userId: string;
    planId?: PlanId;
    extendDays?: number;
    resetAiUsage?: boolean;
    suspended?: boolean;
  }) => {
    setBusyId(params.userId);
    try {
      const res = await fetch("/api/super-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "set_user_plan",
          ...params,
        }),
      });
      if (res.ok) {
        playWebgoriSound("zimi_pulse");
        showToast("✅ ইউজারের প্ল্যান/স্ট্যাটাস সফলভাবে আপডেট হয়েছে!");
        await fetchAdminData();
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(`⚠️ ${err.error || "ইউজারের প্ল্যান আপডেট করা যায়নি।"}`);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/super-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_platform_settings",
          settings,
        }),
      });
      if (res.ok) {
        playWebgoriSound("milestone_fanfare");
        showToast("✅ আপনার সকল প্ল্যাটফর্ম ও পেমেন্ট সেটিংস সেভ হয়েছে!");
        await fetchAdminData(true);
      } else {
        const err = await res.json().catch(() => ({}));
        showToast(`⚠️ ${err.error || "সেটিংস সেভ করা যায়নি।"}`);
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdminPass.length < 10) {
      showToast("⚠️ নতুন পাসওয়ার্ড কমপক্ষে ১০ অক্ষরের দিন।");
      return;
    }
    if (newAdminPass !== confirmAdminPass) {
      showToast("⚠️ নতুন পাসওয়ার্ড দুটি মেলেনি।");
      return;
    }
    setChangingPass(true);
    try {
      const res = await fetch("/api/super-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "change_admin_password",
          currentPassword: currPass,
          newPassword: newAdminPass,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        playWebgoriSound("milestone_fanfare");
        showToast("✅ অ্যাডমিন পাসওয়ার্ড সফলভাবে বদলানো হয়েছে!");
        setCurrPass("");
        setNewAdminPass("");
        setConfirmAdminPass("");
        setUsingDefaultPassword(false);
      } else {
        showToast(`⚠️ ${data.error || "পাসওয়ার্ড পরিবর্তন করা যায়নি।"}`);
      }
    } finally {
      setChangingPass(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07070A] text-white flex items-center justify-center">
        <div className="text-sm font-bold animate-pulse">
          👑 Webgori Super Admin লোড হচ্ছে...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#07070A] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-zinc-900/90 border border-white/15 rounded-[32px] p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-black flex items-center justify-center mx-auto shadow-lg">
              <Crown className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold">
              Webgori Founder / Super Admin
            </h1>
            <p className="text-xs text-zinc-400">
              শুধুমাত্র প্ল্যাটফর্মের মালিকের জন্য সুরক্ষিত কন্ট্রোল প্যানেল
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                ফাউন্ডার ইমেইল
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">
                সুপার অ্যাডমিন পাসওয়ার্ড
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="পাসওয়ার্ড লিখুন..."
                className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 font-semibold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-extrabold text-sm hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>
                {loggingIn ? "যাচাই হচ্ছে..." : "সুপার অ্যাডমিনে প্রবেশ করুন"}
              </span>
            </button>
          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <Link
              href="/"
              className="text-xs text-zinc-400 hover:text-white transition"
            >
              ← Webgori মূল ওয়েবসাইটে ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingPayments = payments.filter((p) => p.status === "pending");
  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q) ||
      (u.site?.name.toLowerCase().includes(q) ?? false) ||
      (u.site?.slug.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#0A0A0C] pb-20">
      {/* Top Founder Control Header */}
      {usingDefaultPassword && (
        <div className="bg-red-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2">
          <span>
            ⚠️ আপনি এখনো ডিফল্ট পাসওয়ার্ড ব্যবহার করছেন — নিরাপত্তার জন্য এখনই বদলান
          </span>
          <button
            type="button"
            onClick={() => {
              setActiveTab("platform");
              setTimeout(() => {
                document.getElementById("admin-password-card")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="px-3.5 py-1.5 min-h-[36px] rounded-full bg-white text-red-700 font-extrabold text-xs"
          >
            এখনই বদলান →
          </button>
        </div>
      )}
      <header className="sticky top-0 z-30 bg-[#08080C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-black flex items-center justify-center font-extrabold">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm sm:text-lg flex items-center gap-2">
                <span>Webgori Super Admin</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  মালিকের ফ্রি ফুল কন্ট্রোল
                </span>
              </div>
              <div className="text-[11px] text-zinc-400 flex items-center gap-2">
                {dbMode === "supabase_cloud" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Cloud className="w-3 h-3" /> Cloud DB Connected (স্থায়ী ডাটাবেস)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <HardDrive className="w-3 h-3" /> Local Storage Mode
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => playWebgoriSound("order_chime")}
              title="পেমেন্ট সাউন্ড টেস্ট করুন"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs"
            >
              <Volume2 className="w-4 h-4 text-amber-400" />
            </button>
            <button
              type="button"
              onClick={() => fetchAdminData(true)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20"
              title="রিফ্রেশ করুন"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              <span>আমার স্টোর ড্যাশবোর্ড</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30 text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">লগআউট</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {toast && (
          <div className="p-4 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-lg flex items-center justify-between">
            <span>{toast}</span>
            <button type="button" onClick={() => setToast("")}>
              ✕
            </button>
          </div>
        )}

        {/* Pending Payment Alert Banner */}
        {pendingPayments.length > 0 && (
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping" />
              <div className="text-sm font-extrabold text-amber-950">
                🔔 {pendingPayments.length}টি নতুন পেমেন্ট রিকোয়েস্ট (bKash/Nagad) অনুমোদনের অপেক্ষায় আছে!
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("payments")}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-extrabold"
            >
              এখনই যাচাই ও Approve করুন →
            </button>
          </div>
        )}

        {/* Top KPI Overview Cards */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-black/10 shadow-sm">
              <div className="text-xs text-zinc-500 font-bold">মোট ইউজার</div>
              <div className="text-3xl font-extrabold mt-1">
                {stats.totalUsers}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                Trial: {stats.planDistribution.trial} • Paid:{" "}
                {stats.planDistribution.starter +
                  stats.planDistribution.pro +
                  stats.planDistribution.elite}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-black/10 shadow-sm">
              <div className="text-xs text-zinc-500 font-bold">
                মোট ওয়েবসাইট
              </div>
              <div className="text-3xl font-extrabold mt-1">
                {stats.totalSites}
              </div>
              <div className="text-[11px] text-emerald-600 font-bold mt-1">
                সকল লাইভ ক্লায়েন্ট স্টোর
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-black/10 shadow-sm">
              <div className="text-xs text-zinc-500 font-bold">
                ক্লায়েন্টদের মোট অর্ডার
              </div>
              <div className="text-3xl font-extrabold mt-1">
                {stats.totalOrders}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                মোট বিক্রি: ৳{stats.totalGmv.toLocaleString()}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-3xl p-5 shadow-md">
              <div className="text-xs text-emerald-100 font-bold">
                আমার মোট আয় (সাবস্ক্রিপশন)
              </div>
              <div className="text-3xl font-extrabold mt-1">
                ৳{stats.totalPlatformRevenue.toLocaleString()}
              </div>
              <div className="text-[11px] text-emerald-200 mt-1">
                অনুমোদিত bKash/Nagad আয়
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-black/10 shadow-sm col-span-2 lg:col-span-1">
              <div className="text-xs text-zinc-500 font-bold">
                পেন্ডিং পেমেন্ট
              </div>
              <div className="text-3xl font-extrabold mt-1 text-amber-600">
                {stats.pendingPaymentsCount}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                ১-ক্লিকে Approve করুন
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            {
              id: "payments",
              label: `পেমেন্ট অ্যাপ্রুভাল (${pendingPayments.length})`,
              icon: CreditCard,
            },
            {
              id: "users",
              label: `সকল ইউজার ও ওয়েবসাইট (${users.length})`,
              icon: Users,
            },
            {
              id: "billing_setup",
              label: "আমার bKash / Nagad / ব্যাংক সেটআপ",
              icon: ShieldCheck,
            },
            {
              id: "platform",
              label: "AI Key, APK ও সাপোর্ট সেটিংস",
              icon: Settings,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setActiveTab(
                    t.id as
                      | "payments"
                      | "users"
                      | "billing_setup"
                      | "platform"
                  )
                }
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition ${
                  active
                    ? "bg-[#08080C] text-white shadow-md"
                    : "bg-white border border-black/10 text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PAYMENT APPROVALS */}
        {activeTab === "payments" && (
          <div className="bg-white rounded-3xl p-6 border border-black/10 space-y-5">
            <div>
              <h2 className="text-xl font-extrabold">
                গ্রাহকদের পেমেন্ট রিকোয়েস্ট ও ১-ক্লিক অ্যাপ্রুভাল
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                গ্রাহক আপনার bKash/Nagad/Rocket বা ব্যাংকে টাকা পাঠিয়ে TrxID জমা দিলে এখানে সাথে সাথে দেখাবে। আপনি মোবাইলে মেসেজ মিলিয়ে "Approve" চাপলেই তার পেইড প্ল্যান চালু হয়ে যাবে!
              </p>
            </div>

            {payments.length === 0 ? (
              <div className="text-center py-12 bg-zinc-50 rounded-2xl border border-dashed border-zinc-300 text-sm text-zinc-500">
                এখনো কোনো গ্রাহক পেমেন্ট রিকোয়েস্ট পাঠাননি। গ্রাহক ড্যাশবোর্ড থেকে প্ল্যান আপগ্রেড করে TrxID দিলেই এখানে সাউন্ডসহ চলে আসবে!
              </div>
            ) : (
              <div className="space-y-3">
                {payments.map((p) => {
                  const planMeta = PRICING_PLANS.find(
                    (pl) => pl.id === p.planId
                  );
                  return (
                    <div
                      key={p.id}
                      className={`p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${
                        p.status === "pending"
                          ? "bg-amber-50/70 border-amber-300"
                          : p.status === "approved"
                          ? "bg-emerald-50/50 border-emerald-200"
                          : "bg-red-50/50 border-red-200"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-base">
                            {p.userName}
                          </span>
                          <span className="text-xs text-zinc-500">
                            ({p.userEmail})
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                              p.status === "pending"
                                ? "bg-amber-500 text-black"
                                : p.status === "approved"
                                ? "bg-emerald-600 text-white"
                                : "bg-red-600 text-white"
                            }`}
                          >
                            {p.status === "pending"
                              ? "⏳ অপেক্ষমাণ"
                              : p.status === "approved"
                              ? "✅ অনুমোদিত"
                              : "❌ বাতিল"}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-zinc-800">
                          প্ল্যান: {planMeta?.nameBn || p.planId} • পরিমাণ:{" "}
                          <span className="text-emerald-700">
                            ৳{p.amountBdt}
                          </span>{" "}
                          • মাধ্যম:{" "}
                          <span className="uppercase">{p.paymentMethod}</span>
                        </div>
                        <div className="text-xs text-zinc-600">
                          সেন্ডার নাম্বার: <strong>{p.senderNumber}</strong> •
                          TrxID:{" "}
                          <strong className="px-2 py-0.5 rounded bg-black text-white font-mono">
                            {p.trxId}
                          </strong>{" "}
                          • স্টোর: /s/{p.siteSlug}
                        </div>
                      </div>

                      {p.status === "pending" && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busyId === p.id}
                            onClick={() => handleApprovePayment(p.id)}
                            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>১-ক্লিক Approve (প্ল্যান চালু)</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyId === p.id}
                            onClick={() => handleRejectPayment(p.id)}
                            className="px-3.5 py-2.5 rounded-xl bg-red-100 text-red-700 text-xs font-bold hover:bg-red-200 inline-flex items-center gap-1"
                          >
                            <XCircle className="w-4 h-4" />
                            <span>বাতিল</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ALL USERS & SITES MONITORING + 1-CLICK FREE PLAN CONTROL */}
        {activeTab === "users" && (
          <div className="bg-white rounded-3xl p-6 border border-black/10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold">
                  সকল ইউজার ও ওয়েবসাইট — ১-ক্লিক ফ্রি প্ল্যান কন্ট্রোল
                </h2>
                <p className="text-xs text-zinc-500">
                  এখান থেকে আপনি নিজের জন্য বা যেকোনো ক্লায়েন্টের জন্য ফ্রিতে যেকোনো প্ল্যান চালু, মেয়াদ বৃদ্ধি বা একাউন্ট বন্ধ করতে পারবেন।
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="নাম, ইমেইল বা স্টোর খুঁজুন..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-zinc-300 text-xs bg-zinc-50"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredUsers.map((u) => {
                const isFounder = u.role === "super_admin";
                return (
                  <div
                    key={u.id}
                    className={`p-5 rounded-2xl border space-y-3 ${
                      isFounder
                        ? "bg-amber-50/50 border-amber-300"
                        : u.suspended
                        ? "bg-red-50/40 border-red-200"
                        : "bg-zinc-50/70 border-black/10"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-base">
                            {u.name}
                          </span>
                          {isFounder && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-extrabold">
                              👑 FOUNDER (ফ্রি আনলিমিটেড)
                            </span>
                          )}
                          {u.suspended && (
                            <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold">
                              স্থগিত (Suspended)
                            </span>
                          )}
                          <span className="px-2.5 py-0.5 rounded-full bg-[#08080C] text-white text-[10px] font-bold uppercase">
                            প্ল্যান: {u.planId}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-600 mt-1">
                          ✉️ {u.email} • 📞 {u.phone} • মেয়াদ:{" "}
                          <strong>
                            {u.trialEndsAt.startsWith("2099")
                              ? "আজীবন ফ্রি"
                              : new Date(u.trialEndsAt).toLocaleDateString(
                                  "bn-BD"
                                )}
                          </strong>
                        </div>
                        {u.site && (
                          <div className="text-xs text-zinc-700 mt-1 flex flex-wrap items-center gap-3">
                            <span>
                              🌐 স্টোর: <strong>{u.site.name}</strong> (
                              {u.site.category})
                            </span>
                            <span>📦 অর্ডার: {u.site.ordersCount}</span>
                            <span>
                              💰 বিক্রি: ৳{u.site.revenue.toLocaleString()}
                            </span>
                            <Link
                              href={`/s/${u.site.slug}`}
                              target="_blank"
                              className="text-[#1877F2] font-bold inline-flex items-center gap-1 hover:underline"
                            >
                              <span>লাইভ সাইট দেখুন</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 1-Click Free Plan Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/5">
                      <span className="text-[11px] font-bold text-zinc-500 mr-1">
                        ১-ক্লিকে ফ্রি প্ল্যান বদলান:
                      </span>
                      {(
                        [
                          { id: "trial", label: "Free Trial" },
                          { id: "starter", label: "৳499 Starter" },
                          { id: "pro", label: "৳999 Pro" },
                          { id: "elite", label: "৳2,000 Very Good" },
                        ] as { id: PlanId; label: string }[]
                      ).map((pl) => (
                        <button
                          key={pl.id}
                          type="button"
                          disabled={busyId === u.id}
                          onClick={() =>
                            handleSetUserPlan({
                              userId: u.id,
                              planId: pl.id,
                              resetAiUsage: true,
                            })
                          }
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                            u.planId === pl.id
                              ? "bg-[#1877F2] text-white"
                              : "bg-white border border-black/15 hover:bg-black hover:text-white"
                          }`}
                        >
                          {pl.label}
                        </button>
                      ))}

                      <button
                        type="button"
                        disabled={busyId === u.id}
                        onClick={() =>
                          handleSetUserPlan({ userId: u.id, extendDays: 30 })
                        }
                        className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-[11px] font-bold hover:bg-emerald-200"
                      >
                        +৩০ দিন বাড়ান
                      </button>

                      <button
                        type="button"
                        disabled={busyId === u.id}
                        onClick={() =>
                          handleSetUserPlan({ userId: u.id, extendDays: 365 })
                        }
                        className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-[11px] font-bold hover:bg-emerald-200"
                      >
                        +১ বছর ফ্রি
                      </button>

                      {!isFounder && (
                        <button
                          type="button"
                          disabled={busyId === u.id}
                          onClick={() =>
                            handleSetUserPlan({
                              userId: u.id,
                              suspended: !u.suspended,
                            })
                          }
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold ml-auto ${
                            u.suspended
                              ? "bg-emerald-600 text-white"
                              : "bg-red-100 text-red-700 hover:bg-red-200"
                          }`}
                        >
                          {u.suspended ? "একাউন্ট চালু করুন" : "একাউন্ট বন্ধ করুন"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: FOUNDER PAYMENT RECEIVE SETUP (bKash, Nagad, Rocket, Bank, SSLCommerz) */}
        {activeTab === "billing_setup" && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-3xl p-6 border border-black/10 space-y-6"
          >
            <div>
              <h2 className="text-xl font-extrabold">
                আমার নিজের পেমেন্ট রিসিভ সেটআপ (bKash / Nagad / Rocket / ব্যাংক)
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                গ্রাহকরা ১ মাস ফ্রি ট্রায়ালের পর ৳499, ৳999 বা ৳2,000 টাকা এই নাম্বারগুলোতে পাঠাবে।
              </p>
            </div>

            <BanglaGuideBox
              title="এখানে কী বসাবেন এবং কীভাবে কাজ করে"
              text="নিচে আপনার নিজের বিকাশ, নগদ, রকেট এবং ব্যাংক একাউন্টের সঠিক তথ্য বসিয়ে 'সেভ করুন' চাপুন। গ্রাহক যখন প্ল্যান আপগ্রেড করতে যাবে, সে এই নাম্বারগুলোই দেখতে পাবে এবং টাকা পাঠিয়ে TrxID জমা দিলে আপনার 'পেমেন্ট অ্যাপ্রুভাল' ট্যাবে সাউন্ডসহ নোটিফিকেশন আসবে!"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-200 space-y-3">
                <div className="font-extrabold text-sm text-pink-900">
                  🩷 bKash (বিকাশ) নাম্বার
                </div>
                <input
                  type="text"
                  value={settings.bkashNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, bkashNumber: e.target.value })
                  }
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-pink-300 bg-white text-sm font-bold"
                />
                <select
                  value={settings.bkashType}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bkashType: e.target.value as
                        | "Personal"
                        | "Merchant"
                        | "Agent",
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-pink-300 bg-white text-xs font-bold"
                >
                  <option value="Personal">Personal (Send Money)</option>
                  <option value="Merchant">Merchant (Payment)</option>
                  <option value="Agent">Agent (Cash Out)</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-3">
                <div className="font-extrabold text-sm text-orange-900">
                  🧡 Nagad (নগদ) নাম্বার
                </div>
                <input
                  type="text"
                  value={settings.nagadNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, nagadNumber: e.target.value })
                  }
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-orange-300 bg-white text-sm font-bold"
                />
                <select
                  value={settings.nagadType}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      nagadType: e.target.value as
                        | "Personal"
                        | "Merchant"
                        | "Agent",
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-orange-300 bg-white text-xs font-bold"
                >
                  <option value="Personal">Personal (Send Money)</option>
                  <option value="Merchant">Merchant (Payment)</option>
                  <option value="Agent">Agent (Cash Out)</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  💜 Rocket (রকেট) নাম্বার
                </label>
                <input
                  type="text"
                  value={settings.rocketNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, rocketNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  🏦 SSLCommerz Store ID (ঐচ্ছিক — অটোমেটিক কার্ড পেমেন্টের জন্য)
                </label>
                <input
                  type="text"
                  value={settings.sslcommerzStoreId}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      sslcommerzStoreId: e.target.value,
                    })
                  }
                  placeholder="যেমন: webgori_live"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  ব্যাংকের নাম
                </label>
                <input
                  type="text"
                  value={settings.bankName}
                  onChange={(e) =>
                    setSettings({ ...settings, bankName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  একাউন্টের নাম
                </label>
                <input
                  type="text"
                  value={settings.bankAccountName}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bankAccountName: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  একাউন্ট নাম্বার
                </label>
                <input
                  type="text"
                  value={settings.bankAccountNumber}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bankAccountNumber: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  ব্রাঞ্চ (Branch)
                </label>
                <input
                  type="text"
                  value={settings.bankBranch}
                  onChange={(e) =>
                    setSettings({ ...settings, bankBranch: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="px-7 py-3.5 rounded-2xl bg-[#08080C] text-white text-sm font-extrabold hover:bg-zinc-800 transition"
            >
              {savingSettings
                ? "সেভ হচ্ছে..."
                : "আমার পেমেন্ট তথ্য সেভ করুন ✓"}
            </button>
          </form>
        )}

        {/* TAB 4: PLATFORM AI KEYS, APK & SUPPORT CHANNELS */}
        {activeTab === "platform" && (
          <>
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-3xl p-6 border border-black/10 space-y-6"
          >
            <div>
              <h2 className="text-xl font-extrabold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1877F2]" />
                <span>গ্লোবাল ফ্রি AI Key, APK লিংক ও আমাদের সাপোর্ট চ্যানেল</span>
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                এখানে একবার ফ্রি Gemini বা Groq API Key বসিয়ে দিলে আপনার প্ল্যাটফর্মের সকল ক্লায়েন্টের Zimi AI একদম সুপার-ইন্টেলিজেন্ট হয়ে যাবে!
              </p>
            </div>

            <BanglaGuideBox
              title="ফ্রি AI Key কীভাবে কাজ করে"
              text="Google AI Studio (aistudio.google.com) বা Groq (console.groq.com) থেকে সম্পূর্ণ ফ্রি API Key এনে নিচে বসালে Zimi AI বাংলা/ইংরেজি ভয়েস ও লেখা বুঝে নিজেই ওয়েবসাইট বানানো, কালার বদলানো, ল্যান্ডিং পেজ তৈরি ও কাস্টমারের ইনবক্স রিপ্লাই করতে পারবে।"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  🤖 গ্লোবাল Google Gemini Free API Key
                </label>
                <input
                  type="password"
                  value={settings.globalGeminiApiKey}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      globalGeminiApiKey: e.target.value,
                    })
                  }
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  ⚡ গ্লোবাল Groq Free API Key (Llama 3.3)
                </label>
                <input
                  type="password"
                  value={settings.globalGroqApiKey}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      globalGroqApiKey: e.target.value,
                    })
                  }
                  placeholder="gsk_..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>

            <BanglaGuideBox
              title="সাপোর্ট চ্যানেল ও APK লিংক"
              text="নিচে আপনার অফিসিয়াল WhatsApp নাম্বার, Facebook Messenger লিংক ও Android APK ডাউনলোড লিংক দিন—সকল ক্লায়েন্টের ড্যাশবোর্ডের 'Contact Us' ও 'APK Download' বাটনে এটিই অটোমেটিক দেখাবে।"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  💬 আমাদের WhatsApp সাপোর্ট নাম্বার
                </label>
                <input
                  type="text"
                  value={settings.supportWhatsapp}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      supportWhatsapp: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  💙 আমাদের Messenger লিংক
                </label>
                <input
                  type="text"
                  value={settings.supportMessenger}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      supportMessenger: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  ✉️ সাপোর্ট ইমেইল
                </label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, supportEmail: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  📱 Android APK ডাউনলোড লিংক
                </label>
                <input
                  type="text"
                  value={settings.apkDownloadUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, apkDownloadUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="px-7 py-3.5 min-h-[44px] rounded-2xl bg-[#08080C] text-white text-sm font-extrabold hover:bg-zinc-800 transition"
            >
              {savingSettings
                ? "সেভ হচ্ছে..."
                : "প্ল্যাটফর্ম সেটিংস সেভ করুন ✓"}
            </button>
          </form>

          {/* Super Admin Password Change Card */}
          <form
            id="admin-password-card"
            onSubmit={handleChangeAdminPassword}
            className="mt-6 bg-white rounded-3xl border border-zinc-200 p-5 sm:p-6 space-y-4 shadow-sm"
          >
            <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <Lock className="w-5 h-5 text-red-600" />
              <span>পাসওয়ার্ড পরিবর্তন (সুপার অ্যাডমিন সিকিউরিটি)</span>
            </h3>
            <BanglaGuideBox
              title="এখানে কী বসাবেন এবং কীভাবে কাজ করে"
              text="ডিফল্ট পাসওয়ার্ড বদলে কমপক্ষে ১০ অক্ষরের নতুন শক্ত পাসওয়ার্ড দিন। সেভ করলেই পুরনো লগইন সেশন বাতিল হয়ে নতুন পাসওয়ার্ড চালু হবে।"
            />
            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">বর্তমান পাসওয়ার্ড</label>
                <input
                  type="password"
                  required
                  value={currPass}
                  onChange={(e) => setCurrPass(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">নতুন পাসওয়ার্ড (১০+ অক্ষর)</label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">নতুন পাসওয়ার্ড আবার লিখুন</label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={confirmAdminPass}
                  onChange={(e) => setConfirmAdminPass(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-zinc-300 text-sm bg-white"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={changingPass}
              className="px-6 py-3 min-h-[44px] rounded-2xl bg-red-600 text-white text-sm font-extrabold hover:bg-red-700 transition"
            >
              {changingPass ? "পরিবর্তন হচ্ছে..." : "নতুন পাসওয়ার্ড সেভ করুন 🔒"}
            </button>
          </form>
        </>
        )}
      </main>
    </div>
  );
}
