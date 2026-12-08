"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Ambulance,
  ArrowLeft,
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Home,
  Phone,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { PlanId, StoreSite } from "@/lib/types";
import {
  buildDefaultBrandedApp,
  buildDefaultEducationProfile,
  buildDefaultHealthcareProfile,
  getDefaultColorScheme,
} from "@/lib/presets";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function BrandedClientAppView({
  site,
  ownerPlan,
}: {
  site: StoreSite;
  ownerPlan: PlanId;
}) {
  const cs = site.colorScheme || getDefaultColorScheme(site.category);
  const appCfg =
    site.brandedApp || buildDefaultBrandedApp(site.name, site.category, cs.primary);
  const primary = appCfg.accentColor || cs.primary;
  const isHealth =
    site.category === "healthcare" || site.category === "dentist";
  const isEdu = site.category === "education";

  const healthProfile = isHealth
    ? site.healthcareProfile ||
      buildDefaultHealthcareProfile(site.name, site.phone, site.customBrief)
    : null;
  const eduProfile = isEdu
    ? site.educationProfile ||
      buildDefaultEducationProfile(site.name, site.customBrief)
    : null;

  const [activeTab, setActiveTab] = useState<
    "home" | "directory" | "track" | "emergency"
  >("home");

  // PWA Install Prompt
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [installedToast, setInstalledToast] = useState("");

  // Booking Modal State
  const [bookingModal, setBookingModal] = useState<{
    open: boolean;
    type:
      | "appointment"
      | "home_sample"
      | "admission"
      | "room_booking"
      | "consultation";
    targetTitle: string;
    feeBdt?: number;
  }>({
    open: false,
    type: isHealth ? "appointment" : isEdu ? "admission" : "consultation",
    targetTitle: "",
  });

  const [bkName, setBkName] = useState("");
  const [bkPhone, setBkPhone] = useState("");
  const [bkDate, setBkDate] = useState("আগামীকাল সকাল ১০টা");
  const [bkNotes, setBkNotes] = useState("");
  const [bkLoading, setBkLoading] = useState(false);
  const [bkResult, setBkResult] = useState<{
    bookingNumber: string;
    doctorOrDepartment: string;
    preferredDate: string;
  } | null>(null);
  const [bkError, setBkError] = useState("");

  // Serial / Admission Tracker State
  const [trackCode, setTrackCode] = useState("");
  const [trackPhone, setTrackPhone] = useState("");
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState("");
  const [trackedInfo, setTrackedInfo] = useState<{
    bookingNumber: string;
    customerName: string;
    doctorOrDepartment: string;
    preferredDate: string;
    status: string;
  } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstalledToast(`🎉 ${appCfg.appName} আপনার ফোনে ইনস্টল হচ্ছে!`);
        setTimeout(() => setInstalledToast(""), 4000);
      }
      setInstallPrompt(null);
    } else {
      setShowInstallGuide(true);
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBkError("");
    setBkLoading(true);
    try {
      const res = await fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit_booking",
          type: bookingModal.type,
          customerName: bkName,
          customerPhone: bkPhone,
          doctorOrDepartment: bookingModal.targetTitle || site.name,
          preferredDate: bkDate,
          notes: bkNotes,
          feeBdt: bookingModal.feeBdt,
          source: "branded_app",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBkError(data.error || "বুকিং সম্পন্ন করা যায়নি।");
      } else {
        setBkResult(data.booking);
        setTrackCode(data.booking.bookingNumber);
        setTrackPhone(bkPhone);
      }
    } catch {
      setBkError("নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setBkLoading(false);
    }
  };

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError("");
    setTrackedInfo(null);
    setTrackLoading(true);
    try {
      const res = await fetch(`/api/store/${site.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "check_booking_status",
          bookingNumber: trackCode,
          customerPhone: trackPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTrackError(data.error || "কোনো তথ্য পাওয়া যায়নি।");
      } else {
        setTrackedInfo(data.booking);
      }
    } finally {
      setTrackLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center overflow-x-hidden"
      style={{ backgroundColor: cs.background, color: cs.text }}
    >
      {/* Mobile-First Native App Shell (390px optimal, scales gracefully up to max-w-md) */}
      <div className="w-full max-w-md min-h-screen bg-white shadow-2xl relative flex flex-col pb-24 border-x border-black/5">
        {/* Top Branded App Header */}
        <header
          className="px-4 pt-5 pb-6 text-white rounded-b-[28px] shadow-md relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${primary}, ${cs.footerBg})`,
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <Link
              href={`/s/${site.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full backdrop-blur-md transition min-h-[36px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ওয়েবসাইট</span>
            </Link>
            <button
              type="button"
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-white text-black px-3.5 py-2 rounded-full shadow-md hover:opacity-95 transition min-h-[38px]"
            >
              <Download className="w-3.5 h-3.5" style={{ color: primary }} />
              <span>
                {isHealth
                  ? "Install Patient App"
                  : isEdu
                  ? "Install Student App"
                  : "Install App"}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center font-extrabold text-2xl shadow-inner shrink-0">
              {site.logoText.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold mb-1">
                <Smartphone className="w-3 h-3" />
                <span>
                  {isHealth
                    ? "অফিশিয়াল পেশেন্ট অ্যাপ"
                    : isEdu
                    ? "অফিশিয়াল স্টুডেন্ট অ্যাপ"
                    : "অফিশিয়াল মোবাইল অ্যাপ"}
                </span>
              </div>
              <h1 className="font-extrabold text-lg leading-tight truncate">
                {appCfg.appName}
              </h1>
              <p className="text-[11px] text-white/85 mt-0.5 line-clamp-2">
                {appCfg.tagline}
              </p>
            </div>
          </div>

          {installedToast && (
            <div className="mt-3 p-2.5 rounded-xl bg-emerald-500 text-white text-xs font-bold text-center">
              {installedToast}
            </div>
          )}
        </header>

        {/* Main App Content Area */}
        <main className="flex-1 px-4 py-5 space-y-5">
          {activeTab === "home" && (
            <>
              {/* Quick 2x2 Action Grid */}
              <div className="grid grid-cols-2 gap-3">
                {isHealth ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab("directory")}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: primary }}
                      >
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm leading-tight">
                        ডাক্তার সিরিয়াল
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        ১-ট্যাপে অ্যাপয়েন্টমেন্ট
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setBkResult(null);
                        setBookingModal({
                          open: true,
                          type: "home_sample",
                          targetTitle: "হোম ব্লাড স্যাম্পল কালেকশন",
                          feeBdt: 450,
                        });
                      }}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: cs.secondary }}
                      >
                        <FlaskConical className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm leading-tight">
                        হোম টেস্ট বুকিং
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        বাসা থেকে স্যাম্পল সংগ্রহ
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("track")}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                        <ClipboardList className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm leading-tight">
                        সিরিয়াল ও রিপোর্ট
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        লাইভ স্ট্যাটাস ট্র্যাকিং
                      </div>
                    </button>

                    <a
                      href={`tel:${healthProfile?.emergencyPhone || site.phone}`}
                      className="p-4 rounded-2xl border border-red-200 bg-red-50 hover:bg-red-100 transition text-left space-y-2 min-h-[104px]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center">
                        <Ambulance className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm text-red-700 leading-tight">
                        ২৪/৭ ইমার্জেন্সি
                      </div>
                      <div className="text-[11px] text-red-600 font-semibold">
                        ১-ট্যাপে অ্যাম্বুলেন্স কল
                      </div>
                    </a>
                  </>
                ) : isEdu ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBkResult(null);
                        setBookingModal({
                          open: true,
                          type: "admission",
                          targetTitle: "নতুন শিক্ষাবর্ষ অনলাইন ভর্তি আবেদন",
                        });
                      }}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: primary }}
                      >
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">অনলাইন ভর্তি</div>
                      <div className="text-[11px] text-zinc-500">
                        সরাসরি আবেদন ফরম
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("directory")}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: cs.secondary }}
                      >
                        <Bell className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">নোটিশ বোর্ড</div>
                      <div className="text-[11px] text-zinc-500">
                        ক্লাস রুটিন ও রেজাল্ট
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("track")}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">ভর্তি স্ট্যাটাস</div>
                      <div className="text-[11px] text-zinc-500">
                        আবেদন ট্র্যাক করুন
                      </div>
                    </button>
                    <a
                      href={`tel:${site.phone}`}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 hover:bg-white hover:shadow-md transition text-left space-y-2 min-h-[104px]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">অফিস কল</div>
                      <div className="text-[11px] text-zinc-500">{site.phone}</div>
                    </a>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/s/${site.slug}`}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: primary }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">কালেকশন দেখুন</div>
                      <div className="text-[11px] text-zinc-500">
                        সরাসরি অর্ডার করুন
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setBkResult(null);
                        setBookingModal({
                          open: true,
                          type: "consultation",
                          targetTitle: `${site.name} VIP বুকিং`,
                        });
                      }}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 text-left space-y-2 min-h-[104px]"
                    >
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center"
                        style={{ backgroundColor: cs.secondary }}
                      >
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-sm">দ্রুত বুকিং</div>
                      <div className="text-[11px] text-zinc-500">
                        ভিআইপি স্লট বুক করুন
                      </div>
                    </button>
                  </>
                )}
              </div>

              {/* Featured Doctors or Notices Preview */}
              {healthProfile && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-extrabold text-base">
                      আজকের বিশেষজ্ঞ ডাক্তারগণ
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("directory")}
                      className="text-xs font-bold"
                      style={{ color: primary }}
                    >
                      সব দেখুন →
                    </button>
                  </div>
                  {healthProfile.doctors.slice(0, 3).map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3.5 rounded-2xl border border-zinc-200 bg-white shadow-sm flex items-center gap-3"
                    >
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-14 h-14 rounded-2xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-sm truncate">
                          {doc.name}
                        </div>
                        <div
                          className="text-[11px] font-bold truncate"
                          style={{ color: primary }}
                        >
                          {doc.specialty}
                        </div>
                        <div className="text-[10px] text-zinc-500 truncate mt-0.5">
                          {doc.chamberSchedule} • ফি: ৳{doc.visitFee}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setBkResult(null);
                          setBookingModal({
                            open: true,
                            type: "appointment",
                            targetTitle: `${doc.name} (${doc.specialty})`,
                            feeBdt: doc.visitFee,
                          });
                        }}
                        className="px-3 py-2 rounded-xl text-white text-xs font-bold shrink-0 min-h-[40px]"
                        style={{ backgroundColor: primary }}
                      >
                        সিরিয়াল
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {eduProfile && (
                <div className="space-y-3">
                  <h2 className="font-extrabold text-base">সাম্প্রতিক নোটিশ</h2>
                  {eduProfile.notices.slice(0, 3).map((n) => (
                    <div
                      key={n.id}
                      className="p-3.5 rounded-2xl border border-zinc-200 bg-zinc-50/70 space-y-1"
                    >
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: primary }}
                      >
                        {n.badge}
                      </span>
                      <div className="font-bold text-sm">{n.title}</div>
                      <div className="text-xs text-zinc-600">{n.details}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Plan Badge Notice */}
              <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-center gap-3 text-xs text-zinc-600">
                <ShieldCheck
                  className="w-5 h-5 shrink-0"
                  style={{ color: primary }}
                />
                <div>
                  <strong className="text-zinc-900">
                    {site.name} ভেরিফায়েড অ্যাপ
                  </strong>{" "}
                  • {ownerPlan === "elite" || ownerPlan === "pro" ? "White-Label Pro Active" : "App Preview Mode"}
                </div>
              </div>
            </>
          )}

          {activeTab === "directory" && healthProfile && (
            <div className="space-y-4">
              <h2 className="font-extrabold text-lg">
                বিশেষজ্ঞ ডাক্তার ও টেস্ট তালিকা
              </h2>
              <div className="space-y-3">
                {healthProfile.doctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-2xl border border-zinc-200 bg-white shadow-sm space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-16 h-16 rounded-2xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm">{doc.name}</div>
                        <div className="text-[11px] text-zinc-600">
                          {doc.degree}
                        </div>
                        <div
                          className="text-[11px] font-bold mt-0.5"
                          style={{ color: primary }}
                        >
                          {doc.specialty} • {doc.bmdcNumber}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
                      <div className="text-xs">
                        <div className="text-zinc-500">{doc.chamberSchedule}</div>
                        <div className="font-extrabold text-zinc-900">
                          ভিজিট ফি: ৳{doc.visitFee}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setBkResult(null);
                          setBookingModal({
                            open: true,
                            type: "appointment",
                            targetTitle: `${doc.name} (${doc.specialty})`,
                            feeBdt: doc.visitFee,
                          });
                        }}
                        className="px-4 py-2.5 rounded-xl text-white text-xs font-bold min-h-[44px]"
                        style={{ backgroundColor: primary }}
                      >
                        সিরিয়াল নিন
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-2.5">
                <h3 className="font-extrabold text-base">
                  প্যাথলজি ও ডায়াগনস্টিক টেস্ট
                </h3>
                {healthProfile.diagnosticTests.map((t) => (
                  <div
                    key={t.id}
                    className="p-3.5 rounded-2xl border border-zinc-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-[11px] text-zinc-500">
                        {t.reportTime}
                        {t.homeSampleAvailable ? " • হোম স্যাম্পল আছে" : ""}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBkResult(null);
                        setBookingModal({
                          open: true,
                          type: "home_sample",
                          targetTitle: t.name,
                          feeBdt: t.price,
                        });
                      }}
                      className="px-3 py-2 rounded-xl text-xs font-extrabold text-white shrink-0 min-h-[40px]"
                      style={{ backgroundColor: cs.secondary }}
                    >
                      ৳{t.price} বুক
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "directory" && eduProfile && (
            <div className="space-y-4">
              <h2 className="font-extrabold text-lg">
                সকল নোটিশ ও শিক্ষকমণ্ডলী
              </h2>
              {eduProfile.notices.map((n) => (
                <div
                  key={n.id}
                  className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50 space-y-1"
                >
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                    style={{ backgroundColor: primary }}
                  >
                    {n.badge}
                  </span>
                  <div className="font-bold text-sm">{n.title}</div>
                  <div className="text-xs text-zinc-600">{n.details}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "track" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
                <h2 className="font-extrabold text-base flex items-center gap-2">
                  <Search className="w-4 h-4" style={{ color: primary }} />
                  <span>
                    {isHealth
                      ? "আপনার সিরিয়াল ও রিপোর্ট স্ট্যাটাস দেখুন"
                      : "আবেদন / বুকিং স্ট্যাটাস দেখুন"}
                  </span>
                </h2>
                <form onSubmit={handleTrackSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    placeholder="বুকিং নাম্বার (যেমন: APT-101 বা ADM-101)"
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-sm bg-white min-h-[44px]"
                  />
                  <input
                    type="tel"
                    required
                    value={trackPhone}
                    onChange={(e) => setTrackPhone(e.target.value)}
                    placeholder="আপনার মোবাইল নাম্বার (০১৭XXXXXXXX)"
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-sm bg-white min-h-[44px]"
                  />
                  <button
                    type="submit"
                    disabled={trackLoading}
                    className="w-full py-3 rounded-xl text-white font-bold text-sm min-h-[44px]"
                    style={{ backgroundColor: primary }}
                  >
                    {trackLoading ? "খোঁজা হচ্ছে..." : "স্ট্যাটাস যাচাই করুন"}
                  </button>
                </form>

                {trackError && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">
                    {trackError}
                  </div>
                )}

                {trackedInfo && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-emerald-900 text-sm">
                        {trackedInfo.bookingNumber}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-bold uppercase text-[10px]">
                        {trackedInfo.status === "confirmed"
                          ? "কনফার্মড"
                          : trackedInfo.status === "completed"
                          ? "সম্পন্ন"
                          : "অপেক্ষমাণ (Pending)"}
                      </span>
                    </div>
                    <div>নাম: {trackedInfo.customerName}</div>
                    <div>সেবা: {trackedInfo.doctorOrDepartment}</div>
                    <div>সময়: {trackedInfo.preferredDate}</div>
                  </div>
                )}
              </div>

              {isHealth && (
                <div className="p-4 rounded-2xl border border-zinc-200 space-y-2.5">
                  <div className="font-extrabold text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4" style={{ color: primary }} />
                    <span>প্রেসক্রিপশন ও ল্যাব রিপোর্ট রিকোয়েস্ট</span>
                  </div>
                  <p className="text-xs text-zinc-600">
                    আপনার টেস্ট রিপোর্ট হোয়াটসঅ্যাপে পিডিএফ হিসেবে পেতে নিচে ট্যাপ করুন।
                  </p>
                  <a
                    href={`https://wa.me/88${site.whatsapp.replace(/\D/g, "").replace(/^88/, "")}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমি ${site.name} থেকে আমার ডিজিটাল রিপোর্ট/প্রেসক্রিপশন কপি পেতে চাই।`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <span>WhatsApp-এ রিপোর্ট রিকোয়েস্ট করুন</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {activeTab === "emergency" && (
            <div className="space-y-4">
              <div className="p-5 rounded-3xl bg-red-50 border border-red-200 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center mx-auto shadow-lg">
                  <Ambulance className="w-7 h-7" />
                </div>
                <h2 className="font-extrabold text-lg text-red-900">
                  ২৪/৭ ইমার্জেন্সি ও হেল্পডেস্ক
                </h2>
                <p className="text-xs text-red-700">
                  যেকোনো জরুরি প্রয়োজনে নিচের বাটনে ১ ট্যাপ করে সরাসরি কথা বলুন।
                </p>
                <a
                  href={`tel:${healthProfile?.emergencyPhone || site.phone}`}
                  className="w-full py-3.5 rounded-2xl bg-red-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md min-h-[48px]"
                >
                  <Phone className="w-4 h-4" />
                  <span>কল করুন: {healthProfile?.emergencyPhone || site.phone}</span>
                </a>
              </div>

              <div className="p-4 rounded-2xl border border-zinc-200 space-y-2 text-xs">
                <div className="font-extrabold text-sm">{site.name}</div>
                <div className="text-zinc-600">📍 ঠিকানা: {site.address}</div>
                <div className="text-zinc-600">✉️ ইমেইল: {site.email}</div>
              </div>
            </div>
          )}
        </main>

        {/* Thumb-Zone Native Mobile Bottom Navigation Bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-xl border-t border-zinc-200 px-2 py-2 grid grid-cols-4 gap-1 z-40">
          {[
            { id: "home" as const, label: "হোম", icon: Home },
            {
              id: "directory" as const,
              label: isHealth ? "ডাক্তার" : isEdu ? "নোটিশ" : "সেবা",
              icon: isHealth ? Stethoscope : isEdu ? Bell : Sparkles,
            },
            { id: "track" as const, label: "ট্র্যাকিং", icon: Activity },
            { id: "emergency" as const, label: "জরুরি", icon: Phone },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center justify-center py-1.5 rounded-xl transition min-h-[48px]"
                style={{
                  color: active ? primary : "#71717A",
                  backgroundColor: active ? `${primary}12` : "transparent",
                }}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-bold mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Booking Modal */}
        {bookingModal.open && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-[28px] sm:rounded-[28px] p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-base">
                    {bookingModal.type === "admission"
                      ? "অনলাইন ভর্তি আবেদন"
                      : bookingModal.type === "home_sample"
                      ? "হোম স্যাম্পল টেস্ট বুকিং"
                      : "১-ট্যাপ সিরিয়াল বুকিং"}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {bookingModal.targetTitle}
                    {bookingModal.feeBdt ? ` • ফি: ৳${bookingModal.feeBdt}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingModal((b) => ({ ...b, open: false }))}
                  className="p-2 rounded-full bg-zinc-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {bkResult ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <div className="font-extrabold text-lg text-emerald-900">
                    বুকিং সফল হয়েছে!
                  </div>
                  <div className="text-sm font-bold text-emerald-800">
                    আপনার সিরিয়াল নাম্বার: {bkResult.bookingNumber}
                  </div>
                  <p className="text-xs text-emerald-700">
                    {bkResult.doctorOrDepartment} • {bkResult.preferredDate}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingModal((b) => ({ ...b, open: false }));
                      setActiveTab("track");
                    }}
                    className="w-full py-3 rounded-xl text-white font-bold text-sm min-h-[44px]"
                    style={{ backgroundColor: primary }}
                  >
                    লাইভ স্ট্যাটাস দেখুন
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitBooking} className="space-y-3">
                  {bkError && (
                    <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-semibold">
                      {bkError}
                    </div>
                  )}
                  <input
                    type="text"
                    required
                    value={bkName}
                    onChange={(e) => setBkName(e.target.value)}
                    placeholder={
                      bookingModal.type === "admission"
                        ? "শিক্ষার্থীর পূর্ণ নাম *"
                        : "রোগীর পূর্ণ নাম *"
                    }
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-sm min-h-[44px]"
                  />
                  <input
                    type="tel"
                    required
                    value={bkPhone}
                    onChange={(e) => setBkPhone(e.target.value)}
                    placeholder="মোবাইল নাম্বার (০১৭XXXXXXXX) *"
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-sm min-h-[44px]"
                  />
                  <input
                    type="text"
                    value={bkDate}
                    onChange={(e) => setBkDate(e.target.value)}
                    placeholder="পছন্দের তারিখ ও সময়"
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 text-sm min-h-[44px]"
                  />
                  <textarea
                    rows={2}
                    value={bkNotes}
                    onChange={(e) => setBkNotes(e.target.value)}
                    placeholder="ঠিকানা বা অতিরিক্ত তথ্য (ঐচ্ছিক)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm resize-none"
                  />
                  <button
                    type="submit"
                    disabled={bkLoading}
                    className="w-full py-3.5 rounded-xl text-white font-extrabold text-sm min-h-[48px] shadow-md"
                    style={{ backgroundColor: primary }}
                  >
                    {bkLoading ? "কনফার্ম হচ্ছে..." : "সিরিয়াল কনফার্ম করুন ✓"}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* PWA / Mobile App Install Guide Modal */}
        {showInstallGuide && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base">
                  ফোনে {appCfg.shortName} অ্যাপ ইনস্টল করুন
                </h3>
                <button
                  type="button"
                  onClick={() => setShowInstallGuide(false)}
                  className="p-1.5 rounded-full bg-zinc-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2.5 text-xs text-zinc-700 leading-relaxed">
                <div className="p-3 rounded-2xl bg-zinc-50 border border-zinc-200">
                  <strong>Android (Chrome):</strong> ব্রাউজারের উপরে ডানপাশে{" "}
                  <strong>⋮ (৩-ডট)</strong> মেনুতে ট্যাপ করে{" "}
                  <strong>&quot;Add to Home screen / Install app&quot;</strong> চাপুন।
                </div>
                <div className="p-3 rounded-2xl bg-zinc-50 border border-zinc-200">
                  <strong>iPhone (Safari):</strong> নিচের <strong>Share (↑)</strong>{" "}
                  আইকনে ট্যাপ করে <strong>&quot;Add to Home Screen&quot;</strong> চাপুন।
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-full py-3 rounded-xl text-white font-bold text-sm min-h-[44px]"
                style={{ backgroundColor: primary }}
              >
                বুঝেছি ✓
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
