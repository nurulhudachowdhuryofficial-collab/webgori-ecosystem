"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Copy,
  Download,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Radio,
  ShoppingBag,
  Sliders,
} from "lucide-react";
import {
  EmailRecord,
  Language,
  PlanId,
  StoreSite,
  UserAccount,
} from "@/lib/types";
import { ZimiRobotMascot } from "@/components/ZimiRobotMascot";
import { LanguageMenu } from "@/components/LanguageMenu";
import { AnalyticsAndOrdersTab } from "@/components/dashboard/AnalyticsAndOrdersTab";
import { ManageWebsiteTab } from "@/components/dashboard/ManageWebsiteTab";
import { MarketingAndInboxTab } from "@/components/dashboard/MarketingAndInboxTab";
import { ZimiAiModal } from "@/components/dashboard/ZimiAiModal";
import { playWebgoriSound } from "@/lib/sound-engine";

export default function MerchantDashboardPage() {
  const router = useRouter();
  const [lang, setLang] = useState<Language>("en");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<Omit<
    UserAccount,
    "passwordHash" | "resetTokenHash"
  > | null>(null);
  const [site, setSite] = useState<StoreSite | null>(null);
  const [emails, setEmails] = useState<EmailRecord[]>([]);

  const [activeNav, setActiveNav] = useState<
    "analytics" | "orders" | "manage" | "growth"
  >("analytics");
  const [zimiOpen, setZimiOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const prevOrderCountRef = useRef<number | null>(null);
  const prevBookingCountRef = useRef<number | null>(null);

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth", { cache: "no-store" });
      const data = await res.json();
      if (!data.authenticated || !data.site) {
        router.replace("/");
        return;
      }
      setUser(data.user);
      setSite(data.site);
      setEmails(data.emails || []);

      // Play custom order chime automatically if a new order or booking/appointment/admission arrived!
      const currentOrders = data.site.orders.length;
      const currentBookings = Array.isArray(data.site.bookings)
        ? data.site.bookings.length
        : 0;
      const hasNewOrder =
        prevOrderCountRef.current !== null &&
        currentOrders > prevOrderCountRef.current;
      const hasNewBooking =
        prevBookingCountRef.current !== null &&
        currentBookings > prevBookingCountRef.current;
      if ((hasNewOrder || hasNewBooking) && data.user.customSoundEnabled) {
        playWebgoriSound("order_chime");
      }
      prevOrderCountRef.current = currentOrders;
      prevBookingCountRef.current = currentBookings;
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchSession();
    const poll = setInterval(fetchSession, 12000);
    return () => clearInterval(poll);
  }, [fetchSession]);

  const handleUpdateSite = async (updates: Partial<StoreSite>) => {
    const res = await fetch("/api/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("zimi_pulse");
    }
  };

  const handleUpdateBookingStatus = async (
    bookingId: string,
    status: "pending" | "confirmed" | "completed" | "cancelled"
  ) => {
    const res = await fetch("/api/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        specialAction: "update_booking_status",
        bookingId,
        status,
      }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("zimi_pulse");
    }
  };

  const handleBookCourier = async (
    orderId: string,
    courier: "steadfast" | "pathao" | "redx" | "paperfly"
  ) => {
    const res = await fetch("/api/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        specialAction: "book_courier",
        orderId,
        courier,
      }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("zimi_pulse");
    }
  };

  const handleCheckUnusedLp = async () => {
    const res = await fetch("/api/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ specialAction: "check_unused_landing_pages" }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("fraud_alert");
      await fetchSession();
    }
  };

  const handleKeepLandingPage = async (lpId: string) => {
    const res = await fetch("/api/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ specialAction: "keep_landing_page", lpId }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("zimi_pulse");
    }
  };

  const handleAiCreateLandingPage = async (
    prompt: string,
    imageUrl?: string
  ) => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, imageUrl }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("milestone_fanfare");
    }
  };

  const handleSyncKnowledge = async (params: {
    title: string;
    url: string;
    manualContent: string;
  }) => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sync_knowledge", ...params }),
    });
    const data = await res.json();
    if (res.ok && data.site) {
      setSite(data.site);
      playWebgoriSound("zimi_pulse");
    }
  };

  const handleUpgradePlan = async (planId: PlanId) => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upgrade_plan", planId }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setUser(data.user);
      playWebgoriSound("milestone_fanfare");
      await fetchSession();
    }
  };

  const handleUpdatePrefs = async (prefs: {
    notificationsEnabled?: boolean;
    customSoundEnabled?: boolean;
  }) => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_preferences", ...prefs }),
    });
    const data = await res.json();
    if (res.ok && data.user) setUser(data.user);
  };

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/");
  };

  if (loading || !site || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F9FB] gap-4">
        <ZimiRobotMascot size="md" listening />
        <div className="text-sm font-bold text-zinc-600">
          আপনার Webgori স্টুডিও লোড হচ্ছে...
        </div>
      </div>
    );
  }

  const unreadNotifs = site.notifications.filter((n) => !n.read).length;
  const storePathUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/s/${site.slug}`
      : `/s/${site.slug}`;

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#050505] subtle-grid pb-32">
      {/* Top Sleek Glassy Header */}
      <header className="sticky top-0 z-30 glass-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#050505] text-white flex items-center justify-center font-extrabold text-lg">
                W
              </div>
              <div className="hidden sm:block">
                <div className="font-extrabold text-base leading-tight">
                  {site.name}
                </div>
                <div className="text-[11px] text-zinc-500 font-semibold">
                  প্ল্যান: {user.planId.toUpperCase()} • Webgori Studio
                </div>
              </div>
            </Link>

            {/* Live Store Link Pill */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-black/10 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-zinc-700">/s/{site.slug}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(storePathUrl);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="p-1 hover:bg-zinc-100 rounded text-zinc-600"
                title="লিংক কপি করুন"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              {copied && (
                <span className="text-[10px] font-bold text-[#1877F2]">
                  কপি হয়েছে!
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {user.role === "super_admin" && (
              <Link
                href="/super-admin"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-black text-xs font-extrabold hover:bg-amber-300 transition shadow-sm"
              >
                <span>👑 Super Admin</span>
              </Link>
            )}
            <Link
              href={`/s/${site.slug}?edit=1`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1877F2] text-white text-xs font-bold hover:bg-blue-600 transition shadow-sm"
              title="ওয়েবসাইটের যেকোনো লেখায় ক্লিক করে সরাসরি বদলান (Framer Mode)"
            >
              <span>✨ Visual Edit</span>
            </Link>
            <Link
              href={`/s/${site.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-[#050505] text-white text-xs font-bold hover:bg-zinc-800 transition"
            >
              <span className="hidden sm:inline">
                {lang === "bn" ? "ওয়েবসাইট দেখুন" : "View Live Site"}
              </span>
              <span className="sm:hidden">{lang === "bn" ? "লাইভ" : "Live"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <a
              href="/download/webgori-studio.apk"
              download="Webgori-Studio-v1.0.apk"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-black/10 text-xs font-bold hover:bg-zinc-100"
            >
              <Download className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>APK</span>
            </a>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative p-2.5 rounded-xl bg-white border border-black/10 hover:bg-zinc-100"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1877F2] text-white text-[10px] font-extrabold flex items-center justify-center">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl glass-white-strong p-4 shadow-2xl border border-black/10 z-50 space-y-3 max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm">
                      নোটিফিকেশন ও অ্যালার্ট
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleUpdateSite({
                          notifications: site.notifications.map((n) => ({
                            ...n,
                            read: true,
                          })),
                        });
                      }}
                      className="text-[11px] font-bold text-[#1877F2]"
                    >
                      সব পড়া হয়েছে
                    </button>
                  </div>

                  {site.notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-2xl border text-xs space-y-1.5 ${
                        n.read
                          ? "bg-white/60 border-black/5"
                          : "bg-white border-[#1877F2]/30"
                      }`}
                    >
                      <div className="font-extrabold">{n.title}</div>
                      <div className="text-zinc-600">{n.message}</div>
                      {n.actionLandingPageId && n.actionLabel && (
                        <button
                          type="button"
                          onClick={() =>
                            handleKeepLandingPage(n.actionLandingPageId!)
                          }
                          className="mt-1 px-3 py-1.5 rounded-lg bg-[#050505] text-white font-bold"
                        >
                          {n.actionLabel}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <LanguageMenu lang={lang} onChange={setLang} />

            <button
              type="button"
              onClick={handleLogout}
              title="লগআউট"
              className="p-2.5 rounded-xl bg-white border border-black/10 text-zinc-600 hover:text-red-600"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {(activeNav === "analytics" || activeNav === "orders") && (
          <AnalyticsAndOrdersTab
            site={site}
            lang={lang}
            subView={activeNav}
            onUpdateSite={handleUpdateSite}
            onBookCourier={handleBookCourier}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}

        {activeNav === "manage" && (
          <ManageWebsiteTab
            site={site}
            onUpdateSite={handleUpdateSite}
            onCheckUnusedLandingPages={handleCheckUnusedLp}
            onKeepLandingPage={handleKeepLandingPage}
            onAiCreateLandingPage={handleAiCreateLandingPage}
          />
        )}

        {activeNav === "growth" && (
          <MarketingAndInboxTab
            site={site}
            userPlan={user.planId}
            userRole={user.role}
            userEmail={user.email}
            notificationsEnabled={user.notificationsEnabled}
            customSoundEnabled={user.customSoundEnabled}
            emails={emails}
            onUpdateSite={handleUpdateSite}
            onSyncKnowledge={handleSyncKnowledge}
            onUpgradePlan={handleUpgradePlan}
            onUpdatePrefs={handleUpdatePrefs}
            onRefresh={fetchSession}
          />
        )}
      </main>

      {/* Clean Subtle Dashboard Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 mt-14 pt-6 border-t border-black/10 text-xs text-zinc-500 flex flex-wrap items-center justify-between gap-2">
        <span>Webgori (ওয়েবগড়ি) Business Ecosystem • সিকিউর ইমেইল লগইন: {user.email}</span>
        <button
          type="button"
          onClick={() => setActiveNav("growth")}
          className="font-bold text-[#050505] hover:text-[#1877F2]"
        >
          যোগাযোগ ও সাপোর্ট (Contact Us) →
        </button>
      </footer>

      {/* SLEEK BOTTOM NAVIGATION BAR WITH ELEVATED CENTER-TOP 3D BLACK ROBOT MASCOT ("Zimi") */}
      <nav
        aria-label="প্রধান নেভিগেশন বার"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-xl glass-white-strong rounded-[28px] px-3 sm:px-6 py-2.5 border border-black/15 shadow-2xl"
      >
        <div className="grid grid-cols-5 items-center text-center">
          {/* Slot 1: Dashboard */}
          <button
            type="button"
            onClick={() => setActiveNav("analytics")}
            className={`flex flex-col items-center gap-1 py-1 rounded-2xl transition ${
              activeNav === "analytics"
                ? "text-[#1877F2] font-extrabold"
                : "text-zinc-600 hover:text-black font-semibold"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] sm:text-xs">
              {lang === "bn" ? "ড্যাশবোর্ড" : "Analytics"}
            </span>
          </button>

          {/* Slot 2: Orders & Fraud Shield */}
          <button
            type="button"
            onClick={() => setActiveNav("orders")}
            className={`relative flex flex-col items-center gap-1 py-1 rounded-2xl transition ${
              activeNav === "orders"
                ? "text-[#1877F2] font-extrabold"
                : "text-zinc-600 hover:text-black font-semibold"
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px] sm:text-xs">
              {lang === "bn" ? "অর্ডার" : "Orders"}
            </span>
            {site.orders.length > 0 && (
              <span className="absolute top-0 right-3 px-1.5 rounded-full bg-[#050505] text-white text-[9px] font-bold">
                {site.orders.length}
              </span>
            )}
          </button>

          {/* CENTER-TOP ELEVATED SLOT (#3): Cute Pure-Black 3D Robot AI ("Zimi / জিমি") */}
          <div className="flex flex-col items-center justify-center -mt-10">
            <button
              type="button"
              onClick={() => {
                playWebgoriSound("zimi_pulse");
                setZimiOpen(true);
              }}
              aria-label="জিমি 3D এআই বিল্ডার খুলুন"
              className="w-16 h-16 rounded-full bg-[#050505] border-4 border-white shadow-[0_12px_30px_rgba(0,0,0,0.4)] flex items-center justify-center hover:scale-105 transition-transform"
            >
              <ZimiRobotMascot size="sm" />
            </button>
            <span className="text-[10px] font-extrabold text-[#050505] mt-1">
              {lang === "bn" ? "জিমি AI" : "Zimi AI"}
            </span>
          </div>

          {/* Slot 4: Manage Website */}
          <button
            type="button"
            onClick={() => setActiveNav("manage")}
            className={`flex flex-col items-center gap-1 py-1 rounded-2xl transition ${
              activeNav === "manage"
                ? "text-[#1877F2] font-extrabold"
                : "text-zinc-600 hover:text-black font-semibold"
            }`}
          >
            <Sliders className="w-5 h-5" />
            <span className="text-[10px] sm:text-xs">
              {lang === "bn" ? "ম্যানেজ" : "Manage"}
            </span>
          </button>

          {/* Slot 5: Marketing, Inbox & Settings */}
          <button
            type="button"
            onClick={() => setActiveNav("growth")}
            className={`flex flex-col items-center gap-1 py-1 rounded-2xl transition ${
              activeNav === "growth"
                ? "text-[#1877F2] font-extrabold"
                : "text-zinc-600 hover:text-black font-semibold"
            }`}
          >
            <Radio className="w-5 h-5" />
            <span className="text-[10px] sm:text-xs">
              {lang === "bn" ? "মার্কেটিং ও ইনবক্স" : "Growth & Inbox"}
            </span>
          </button>
        </div>
      </nav>

      {/* Omnipotent Zimi 3D AI Voice + Text Studio Modal */}
      <ZimiAiModal
        open={zimiOpen}
        onClose={() => setZimiOpen(false)}
        site={site}
        onSiteUpdated={(updated) => setSite(updated)}
      />
    </div>
  );
}
