"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  Check,
  CreditCard,
  FileSpreadsheet,
  Headphones,
  HelpCircle,
  Mail,
  MessageSquare,
  Radio,
  Send,
  Volume2,
  X,
} from "lucide-react";
import {
  DEFAULT_PLATFORM_SETTINGS,
  PLATFORM_CONFIG,
  PRICING_PLANS,
} from "@/lib/presets";
import {
  EmailRecord,
  PlanId,
  PlatformSettings,
  StoreSite,
  SubscriptionPaymentRequest,
} from "@/lib/types";
import { playWebgoriSound } from "@/lib/sound-engine";

interface Props {
  site: StoreSite;
  userPlan: PlanId;
  userRole?: "super_admin" | "merchant";
  userEmail: string;
  notificationsEnabled: boolean;
  customSoundEnabled: boolean;
  emails: EmailRecord[];
  initialSubTab?: "marketing" | "inbox" | "settings";
  onUpdateSite: (updates: Partial<StoreSite>) => Promise<void>;
  onSyncKnowledge: (params: {
    title: string;
    url: string;
    manualContent: string;
  }) => Promise<void>;
  onUpgradePlan: (planId: PlanId) => Promise<void>;
  onUpdatePrefs: (prefs: {
    notificationsEnabled?: boolean;
    customSoundEnabled?: boolean;
  }) => Promise<void>;
  onRefresh: () => Promise<void>;
}

export function MarketingAndInboxTab({
  site,
  userPlan,
  userRole,
  userEmail,
  notificationsEnabled,
  customSoundEnabled,
  emails,
  initialSubTab = "marketing",
  onUpdateSite,
  onSyncKnowledge,
  onUpgradePlan,
  onUpdatePrefs,
  onRefresh,
}: Props) {
  const [subTab, setSubTab] = useState<"marketing" | "inbox" | "settings">(
    initialSubTab
  );

  // Live Platform Billing Settings & Client's Submitted Subscription Payments
  const [platformSettings, setPlatformSettings] = useState<
    Omit<PlatformSettings, "globalGeminiApiKey" | "globalGroqApiKey">
  >(DEFAULT_PLATFORM_SETTINGS);
  const [myPayments, setMyPayments] = useState<SubscriptionPaymentRequest[]>(
    []
  );
  const [payModalPlan, setPayModalPlan] = useState<PlanId | null>(null);
  const [payMethod, setPayMethod] = useState<
    "bkash" | "nagad" | "rocket" | "bank"
  >("bkash");
  const [senderNumber, setSenderNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [payMsg, setPayMsg] = useState("");
  const [submittingPay, setSubmittingPay] = useState(false);

  useEffect(() => {
    fetch("/api/billing", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.platformSettings) setPlatformSettings(d.platformSettings);
        if (d.myPayments) setMyPayments(d.myPayments);
      })
      .catch(() => {});
  }, []);

  const handleSubmitSubscriptionPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalPlan) return;
    setSubmittingPay(true);
    setPayMsg("");
    try {
      const res = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: payModalPlan,
          paymentMethod: payMethod,
          senderNumber,
          trxId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPayMsg(`⚠️ ${data.error || "পেমেন্ট জমা দেওয়া যায়নি।"}`);
      } else {
        playWebgoriSound("milestone_fanfare");
        setPayMsg(data.message || "✅ পেমেন্ট জমা হয়েছে!");
        setSenderNumber("");
        setTrxId("");
        if (data.payment) {
          setMyPayments((prev) => [data.payment, ...prev]);
        }
        if (data.instantApproved) {
          await onRefresh();
          setPayModalPlan(null);
        }
      }
    } finally {
      setSubmittingPay(false);
    }
  };

  // Marketing state
  const [metaPixelId, setMetaPixelId] = useState(site.marketing.metaPixelId);
  const [metaCapiToken, setMetaCapiToken] = useState(
    site.marketing.metaCapiToken
  );
  const [metaTestCode, setMetaTestCode] = useState(
    site.marketing.metaTestEventCode
  );
  const [ga4Id, setGa4Id] = useState(site.marketing.ga4MeasurementId);
  const [ga4Secret, setGa4Secret] = useState(site.marketing.ga4ApiSecret);
  const [gtmId, setGtmId] = useState(site.marketing.gtmContainerId);
  const [gtmServer, setGtmServer] = useState(site.marketing.gtmServerUrl);
  const [tiktokPixel, setTiktokPixel] = useState(site.marketing.tiktokPixelId);
  const [tiktokToken, setTiktokToken] = useState(
    site.marketing.tiktokAccessToken
  );
  const [serverSideEnabled, setServerSideEnabled] = useState(
    site.marketing.serverSideEnabled
  );
  const [savedMsg, setSavedMsg] = useState("");

  // Inbox & AI Training state
  const [selectedThreadId, setSelectedThreadId] = useState<string>(
    site.inbox[0]?.id || ""
  );
  const [merchantReply, setMerchantReply] = useState("");
  const [simChannel, setSimChannel] = useState<"messenger" | "whatsapp">(
    "messenger"
  );
  const [simQuestion, setSimQuestion] = useState("");
  const [aiInstructions, setAiInstructions] = useState(
    site.aiConfig.customInstructions
  );
  const [autoReply, setAutoReply] = useState(site.aiConfig.autoReplyEnabled);
  const [docTitle, setDocTitle] = useState("");
  const [docUrl, setDocUrl] = useState("");
  const [docNotes, setDocNotes] = useState("");
  const [geminiKey, setGeminiKey] = useState(site.aiConfig.geminiApiKey || "");
  const [groqKey, setGroqKey] = useState(site.aiConfig.groqApiKey || "");

  const activeThread =
    site.inbox.find((t) => t.id === selectedThreadId) || site.inbox[0];

  const handleSaveMarketing = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateSite({
      marketing: {
        ...site.marketing,
        metaPixelId,
        metaCapiToken,
        metaTestEventCode: metaTestCode,
        ga4MeasurementId: ga4Id,
        ga4ApiSecret: ga4Secret,
        gtmContainerId: gtmId,
        gtmServerUrl: gtmServer,
        tiktokPixelId: tiktokPixel,
        tiktokAccessToken: tiktokToken,
        serverSideEnabled,
      },
    });
    setSavedMsg("সার্ভার-সাইড মার্কেটিং ও পিক্সেল সেটিংস সফলভাবে সেভ হয়েছে!");
    setTimeout(() => setSavedMsg(""), 3500);
  };

  const handleSendMerchantReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!merchantReply.trim() || !activeThread) return;
    const updatedInbox = site.inbox.map((t) =>
      t.id === activeThread.id
        ? {
            ...t,
            unread: false,
            messages: [
              ...t.messages,
              {
                id: `m_${Date.now()}`,
                sender: "merchant" as const,
                text: merchantReply.trim(),
                timestamp: new Date().toISOString(),
              },
            ],
          }
        : t
    );
    setMerchantReply("");
    await onUpdateSite({ inbox: updatedInbox });
  };

  const handleSimulateIncomingCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simQuestion.trim()) return;
    const q = simQuestion.trim();
    setSimQuestion("");
    await fetch(`/api/store/${site.slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "customer_chat",
        channel: simChannel,
        customerName:
          simChannel === "whatsapp" ? "হোয়াটসঅ্যাপ ক্রেতা" : "মেসেঞ্জার ক্রেতা",
        text: q,
      }),
    });
    playWebgoriSound("zimi_pulse");
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            id: "marketing",
            label: "মার্কেটিং ও সার্ভার ট্র্যাকিং (CAPI/GA4)",
            icon: Radio,
          },
          {
            id: "inbox",
            label: "মেসেঞ্জার/হোয়াটসঅ্যাপ ইনবক্স ও AI ট্রেনিং",
            icon: MessageSquare,
          },
          {
            id: "settings",
            label: "প্ল্যান, সাউন্ড, ইমেইল ও যোগাযোগ",
            icon: Headphones,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setSubTab(t.id as "marketing" | "inbox" | "settings")
              }
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition ${
                active
                  ? "bg-[#050505] text-white shadow-md"
                  : "glass-white text-zinc-700 hover:bg-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Deep Server-Side Marketing Suite */}
      {subTab === "marketing" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveMarketing}
            className="glass-white rounded-3xl p-6 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold">
                  ডিপ ব্রাউজার + সার্ভার-সাইড অ্যাড ট্র্যাকিং (Event Deduplication সহ)
                </h3>
                <p className="text-xs text-zinc-500">
                  Meta Pixel + CAPI, Google GA4 + GTM Server-Side এবং TikTok Events API—সর্বোচ্চ অ্যাড ROAS পাওয়ার জন্য
                </p>
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#050505] text-white text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={serverSideEnabled}
                  onChange={(e) => setServerSideEnabled(e.target.checked)}
                />
                <span>সার্ভার-সাইড ট্র্যাকিং চালু (Active)</span>
              </label>
            </div>

            {savedMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                ✓ {savedMsg}
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5 leading-relaxed">
              <HelpCircle className="w-4 h-4 text-[#1877F2] shrink-0 mt-0.5" />
              <div>
                <strong>এখানে কী বসাবেন এবং কীভাবে কাজ করে:</strong> আপনার Facebook Events Manager থেকে <strong>Pixel ID</strong> ও <strong>CAPI Access Token</strong>, Google Analytics থেকে <strong>GA4 ID (G-...)</strong> অথবা TikTok Pixel ID বসিয়ে সেভ করুন। ক্রেতা আপনার সাইটে ভিজিট, কার্ট বা অর্ডার করলেই ব্রাউজার ও সার্ভার—দুই দিক থেকেই নিখুঁত ডেটা পৌঁছে যাবে, ফলে অ্যাডের খরচ কমবে ও সেলস বাড়বে!
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {/* Meta */}
              <div className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                <div className="font-extrabold text-sm text-[#1877F2]">
                  Meta (Facebook) Pixel & CAPI
                </div>
                <input
                  type="text"
                  value={metaPixelId}
                  onChange={(e) => setMetaPixelId(e.target.value)}
                  placeholder="Meta Pixel ID (যেমন: 89123456789)"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={metaCapiToken}
                  onChange={(e) => setMetaCapiToken(e.target.value)}
                  placeholder="Conversions API (CAPI) Access Token"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={metaTestCode}
                  onChange={(e) => setMetaTestCode(e.target.value)}
                  placeholder="Test Event Code (যেমন: TEST4921)"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
              </div>

              {/* Google GA4 & GTM */}
              <div className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                <div className="font-extrabold text-sm text-zinc-900">
                  Google GA4 & GTM Server-Side
                </div>
                <input
                  type="text"
                  value={ga4Id}
                  onChange={(e) => setGa4Id(e.target.value)}
                  placeholder="GA4 Measurement ID (G-XXXXXXXX)"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={ga4Secret}
                  onChange={(e) => setGa4Secret(e.target.value)}
                  placeholder="GA4 Measurement Protocol API Secret"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={gtmId}
                  onChange={(e) => setGtmId(e.target.value)}
                  placeholder="GTM ID (GTM-XXXXXX)"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={gtmServer}
                  onChange={(e) => setGtmServer(e.target.value)}
                  placeholder="Server-Side GTM Endpoint URL"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
              </div>

              {/* TikTok */}
              <div className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                <div className="font-extrabold text-sm text-zinc-900">
                  TikTok Pixel & Events API
                </div>
                <input
                  type="text"
                  value={tiktokPixel}
                  onChange={(e) => setTiktokPixel(e.target.value)}
                  placeholder="TikTok Pixel ID"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <input
                  type="text"
                  value={tiktokToken}
                  onChange={(e) => setTiktokToken(e.target.value)}
                  placeholder="TikTok Events API Access Token"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs"
                />
                <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[11px]">
                  <div className="font-bold">Dynamic Product Catalog XML:</div>
                  <code className="text-[#1877F2] break-all">
                    /api/catalog/{site.slug}
                  </code>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#050505] text-white text-sm font-bold"
            >
              মার্কেটিং ও CAPI সেটিংস সেভ করুন ✓
            </button>
          </form>

          {/* Live Server-Side Event Log */}
          <div className="glass-white rounded-3xl p-6">
            <h3 className="text-base font-extrabold mb-3">
              লাইভ ব্রাউজার + সার্ভার ডিডুপ্লিকেটেড ইভেন্ট লগ ({site.marketing.eventLogs.length})
            </h3>
            {site.marketing.eventLogs.length === 0 ? (
              <p className="text-xs text-zinc-500">
                স্টোর ভিজিট বা অর্ডার হলেই এখানে রিয়েল-টাইম ইভেন্ট আইডি দেখা যাবে।
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {site.marketing.eventLogs.slice(0, 15).map((ev) => (
                  <div
                    key={ev.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white border border-black/5 text-xs"
                  >
                    <div className="font-bold">
                      <span className="px-2 py-0.5 rounded bg-black text-white mr-2">
                        {ev.eventName}
                      </span>
                      <span className="text-zinc-500 font-mono">
                        {ev.eventId}
                      </span>
                    </div>
                    <div className="text-emerald-700 font-bold">
                      {ev.mode === "browser+server"
                        ? "✓ Browser + Server (Deduplicated)"
                        : "Browser Only"}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Unified Omnichannel Inbox + Custom AI Training + Google Sheets/Docs RAG */}
      {subTab === "inbox" && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Inbox Conversations */}
          <div className="lg:col-span-7 glass-white rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold">
                  ইউনিফায়েড ইনবক্স (Messenger • WhatsApp • Web)
                </h3>
                <p className="text-xs text-zinc-500">
                  সকল চ্যানেলের কাস্টমার মেসেজ এবং জিমি AI-এর অটো-রিপ্লাই এক জায়গায়
                </p>
              </div>
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#050505] text-white text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoReply}
                  onChange={async (e) => {
                    const v = e.target.checked;
                    setAutoReply(v);
                    await onUpdateSite({
                      aiConfig: { ...site.aiConfig, autoReplyEnabled: v },
                    });
                  }}
                />
                <span>AI অটো-রিপ্লাই চালু</span>
              </label>
            </div>

            {/* Thread Pills */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {site.inbox.map((thr) => (
                <button
                  key={thr.id}
                  type="button"
                  onClick={() => setSelectedThreadId(thr.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 border transition ${
                    activeThread?.id === thr.id
                      ? "bg-[#050505] text-white border-[#050505]"
                      : "bg-white text-zinc-700 border-zinc-200"
                  }`}
                >
                  [{thr.channel.toUpperCase()}] {thr.customerName}
                </button>
              ))}
            </div>

            {/* Active Conversation Messages */}
            {activeThread && (
              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200 space-y-3 max-h-72 overflow-y-auto">
                {activeThread.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-2xl text-xs sm:text-sm max-w-[85%] ${
                      m.sender === "customer"
                        ? "bg-white border border-zinc-200 text-zinc-900"
                        : m.sender === "ai"
                        ? "ml-auto bg-[#050505] text-white"
                        : "ml-auto bg-[#1877F2] text-white"
                    }`}
                  >
                    <div className="text-[10px] opacity-65 mb-0.5 font-bold uppercase">
                      {m.sender === "customer"
                        ? activeThread.customerName
                        : m.sender === "ai"
                        ? "🤖 জিমি AI অটো-রিপ্লাই"
                        : "আপনি (মার্চেন্ট)"}
                    </div>
                    <div>{m.text}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Manual Merchant Reply */}
            <form onSubmit={handleSendMerchantReply} className="flex gap-2">
              <input
                type="text"
                value={merchantReply}
                onChange={(e) => setMerchantReply(e.target.value)}
                placeholder="নিজে রিপ্লাই দিতে এখানে লিখুন..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#050505] text-white font-bold text-xs inline-flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>পাঠান</span>
              </button>
            </form>

            {/* Live Messenger/WhatsApp Simulator */}
            <form
              onSubmit={handleSimulateIncomingCustomer}
              className="pt-3 border-t border-black/10 space-y-2"
            >
              <div className="text-xs font-bold text-zinc-600">
                🧪 টেস্ট করুন: মেসেঞ্জার বা হোয়াটসঅ্যাপ থেকে কাস্টমার প্রশ্ন পাঠালে জিমি AI কীভাবে উত্তর দেয় দেখুন:
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={simChannel}
                  onChange={(e) =>
                    setSimChannel(e.target.value as "messenger" | "whatsapp")
                  }
                  className="px-3 py-2 rounded-xl border border-zinc-300 text-xs font-bold bg-white"
                >
                  <option value="messenger">Facebook Messenger</option>
                  <option value="whatsapp">WhatsApp Business</option>
                </select>
                <input
                  type="text"
                  value={simQuestion}
                  onChange={(e) => setSimQuestion(e.target.value)}
                  placeholder="যেমন: পাঞ্জাবির দাম কত এবং ডেলিভারি চার্জ কত?"
                  className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1877F2] text-white text-xs font-bold"
                >
                  টেস্ট মেসেজ পাঠান
                </button>
              </div>
            </form>
          </div>

          {/* Right AI Training + Google Docs / Sheets Connector */}
          <div className="lg:col-span-5 glass-white rounded-3xl p-6 space-y-5">
            <div>
              <h3 className="text-lg font-extrabold flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-[#1877F2]" />
                <span>জিমি AI ট্রেনিং ও Google Sheet / Docs কানেকশন</span>
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                কীভাবে কাস্টমারকে উত্তর দেবে তা শিখিয়ে দিন এবং আপনার Google Sheet বা Google Docs-এর লিংক যুক্ত করুন!
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold">
                কাস্টমার রিপ্লাই নির্দেশাবলি (Custom AI Rules)
              </label>
              <textarea
                rows={3}
                value={aiInstructions}
                onChange={(e) => setAiInstructions(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-xs bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="Gemini Free API Key (ঐচ্ছিক)"
                className="px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
              <input
                type="password"
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder="Groq Free API Key (ঐচ্ছিক)"
                className="px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                onUpdateSite({
                  aiConfig: {
                    ...site.aiConfig,
                    customInstructions: aiInstructions,
                    geminiApiKey: geminiKey,
                    groqApiKey: groqKey,
                  },
                })
              }
              className="w-full py-2.5 rounded-xl bg-[#050505] text-white text-xs font-bold"
            >
              AI ট্রেনিং নিয়ম সেভ করুন ✓
            </button>

            <div className="pt-4 border-t border-black/10 space-y-2.5">
              <div className="text-xs font-extrabold">
                Google Sheet / Google Docs / Drive তথ্য লিংক যুক্ত করুন
              </div>
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="শিটের নাম (যেমন: প্রোডাক্ট প্রাইস ও স্টক লিস্ট)"
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
              <input
                type="url"
                value={docUrl}
                onChange={(e) => setDocUrl(e.target.value)}
                placeholder="https://docs.google.com/spreadsheets/d/..."
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
              <textarea
                rows={2}
                value={docNotes}
                onChange={(e) => setDocNotes(e.target.value)}
                placeholder="অথবা সরাসরি এখানে অতিরিক্ত তথ্য/FAQ পেস্ট করুন..."
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 text-xs bg-white"
              />
              <button
                type="button"
                onClick={async () => {
                  await onSyncKnowledge({
                    title: docTitle || "গুগল শিট ক্যাটালগ",
                    url: docUrl,
                    manualContent: docNotes,
                  });
                  setDocTitle("");
                  setDocUrl("");
                  setDocNotes("");
                }}
                className="w-full py-2.5 rounded-xl bg-[#1877F2] text-white text-xs font-bold"
              >
                + Google Sheet / তথ্য AI-তে সিঙ্ক করুন
              </button>

              {site.aiConfig.knowledgeSources.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  {site.aiConfig.knowledgeSources.map((ks) => (
                    <div
                      key={ks.id}
                      className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-900"
                    >
                      ✓ সংযুক্ত: {ks.title} ({ks.type})
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Subscription Plans, Sound Permissions, Automated Emails & Contact Us */}
      {subTab === "settings" && (
        <div className="space-y-6">
          {/* Notification & Custom Sound Permission Card */}
          <div className="glass-white rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-[#1877F2]" />
              <span>নোটিফিকেশন ও কাস্টম অর্ডার সাউন্ড পারমিশন</span>
            </h3>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-black/10 text-xs sm:text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={async (e) => {
                    const next = e.target.checked;
                    if (
                      next &&
                      typeof window !== "undefined" &&
                      "Notification" in window
                    ) {
                      await Notification.requestPermission().catch(() => {});
                    }
                    await onUpdatePrefs({ notificationsEnabled: next });
                  }}
                />
                <Bell className="w-4 h-4" />
                <span>পুশ নোটিফিকেশন চালু</span>
              </label>

              <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-black/10 text-xs sm:text-sm font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={customSoundEnabled}
                  onChange={(e) =>
                    onUpdatePrefs({ customSoundEnabled: e.target.checked })
                  }
                />
                <Volume2 className="w-4 h-4" />
                <span>কাস্টম অর্ডার সাউন্ড চালু</span>
              </label>

              <button
                type="button"
                onClick={() => playWebgoriSound("order_chime")}
                className="px-4 py-2.5 rounded-2xl bg-[#050505] text-white text-xs font-bold"
              >
                🔊 নতুন অর্ডারের সাউন্ড শুনুন
              </button>
              <button
                type="button"
                onClick={() => playWebgoriSound("milestone_fanfare")}
                className="px-4 py-2.5 rounded-2xl bg-zinc-200 text-zinc-900 text-xs font-bold"
              >
                🎵 প্রথম অর্ডারের সাউন্ড শুনুন
              </button>
            </div>
          </div>

          {/* Pricing & Plan Upgrade */}
          <div className="glass-white rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              <span>আপনার সাবস্ক্রিপশন প্ল্যান (বর্তমান: {userPlan.toUpperCase()})</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PRICING_PLANS.map((p) => {
                const current = userPlan === p.id;
                return (
                  <div
                    key={p.id}
                    className={`p-4 rounded-2xl border ${
                      current
                        ? "bg-[#050505] text-white border-[#050505]"
                        : "bg-white border-black/10"
                    }`}
                  >
                    <div className="font-extrabold text-sm">{p.nameBn}</div>
                    <div className="text-2xl font-extrabold mt-1">
                      ৳{p.priceBdt}
                      <span className="text-xs font-normal opacity-70">
                        {" "}
                        {p.periodBn}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={current}
                      onClick={() => {
                        if (userRole === "super_admin") {
                          onUpgradePlan(p.id);
                        } else if (p.id !== "trial") {
                          setPayMsg("");
                          setPayModalPlan(p.id);
                        }
                      }}
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold ${
                        current
                          ? "bg-[#1877F2] text-white"
                          : "bg-[#050505] text-white hover:bg-zinc-800"
                      }`}
                    >
                      {current ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> সক্রিয় প্ল্যান
                        </span>
                      ) : userRole === "super_admin" ? (
                        "ফাউন্ডার ফ্রি সুইচ"
                      ) : (
                        "bKash / Nagad দিয়ে আপগ্রেড করুন"
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {myPayments.length > 0 && (
              <div className="pt-4 border-t border-black/10 space-y-2">
                <div className="text-xs font-extrabold">
                  আপনার সাম্প্রতিক পেমেন্ট রিকোয়েস্টসমূহ:
                </div>
                {myPayments.slice(0, 5).map((mp) => (
                  <div
                    key={mp.id}
                    className="p-3 rounded-2xl bg-white border border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <strong>{mp.planId.toUpperCase()}</strong> • ৳{mp.amountBdt}{" "}
                      ({mp.paymentMethod.toUpperCase()}) • TrxID:{" "}
                      <span className="font-mono font-bold">{mp.trxId}</span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        mp.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : mp.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {mp.status === "approved"
                        ? "✅ অনুমোদিত"
                        : mp.status === "rejected"
                        ? "❌ বাতিল"
                        : "⏳ যাচাই চলছে"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Subscription Payment Modal (bKash / Nagad / Rocket / Bank) */}
          {payModalPlan && (
            <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white text-[#050505] rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl border border-black/10 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <div>
                    <h4 className="text-lg font-extrabold">
                      প্ল্যান আপগ্রেড পেমেন্ট (
                      {PRICING_PLANS.find((x) => x.id === payModalPlan)?.nameBn})
                    </h4>
                    <div className="text-xs text-zinc-500">
                      মোট প্রদেয়:{" "}
                      <strong className="text-[#1877F2]">
                        ৳
                        {
                          PRICING_PLANS.find((x) => x.id === payModalPlan)
                            ?.priceBdt
                        }
                      </strong>{" "}
                      / মাস
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPayModalPlan(null)}
                    className="p-2 rounded-xl hover:bg-zinc-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Founder Payment Numbers Box */}
                <div className="p-4 rounded-2xl bg-zinc-50 border border-black/10 space-y-2 text-xs">
                  <div className="font-extrabold text-sm">
                    নিচের যেকোনো মাধ্যমে টাকা পাঠিয়ে TrxID জমা দিন:
                  </div>
                  <div>
                    🩷 <strong>bKash ({platformSettings.bkashType}):</strong>{" "}
                    <span className="font-mono font-extrabold text-pink-700">
                      {platformSettings.bkashNumber}
                    </span>
                  </div>
                  <div>
                    🧡 <strong>Nagad ({platformSettings.nagadType}):</strong>{" "}
                    <span className="font-mono font-extrabold text-orange-700">
                      {platformSettings.nagadNumber}
                    </span>
                  </div>
                  {platformSettings.rocketNumber && (
                    <div>
                      💜 <strong>Rocket:</strong>{" "}
                      <span className="font-mono font-extrabold text-purple-700">
                        {platformSettings.rocketNumber}
                      </span>
                    </div>
                  )}
                  {platformSettings.bankAccountNumber && (
                    <div className="pt-1 border-t border-black/10">
                      🏦 <strong>ব্যাংক:</strong> {platformSettings.bankName} —{" "}
                      {platformSettings.bankAccountName} (A/C:{" "}
                      {platformSettings.bankAccountNumber},{" "}
                      {platformSettings.bankBranch})
                    </div>
                  )}
                </div>

                <form
                  onSubmit={handleSubmitSubscriptionPayment}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-4 gap-2">
                    {(["bkash", "nagad", "rocket", "bank"] as const).map(
                      (m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPayMethod(m)}
                          className={`py-2 rounded-xl text-xs font-extrabold uppercase border transition ${
                            payMethod === m
                              ? "bg-[#050505] text-white border-[#050505]"
                              : "bg-white border-zinc-300 text-zinc-700"
                          }`}
                        >
                          {m}
                        </button>
                      )
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    placeholder="আপনার যে নাম্বার থেকে টাকা পাঠিয়েছেন (যেমন: 017XXXXXXXX)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="ট্রানজেকশন আইডি / TrxID (যেমন: BKA89X21P)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 text-sm font-mono uppercase"
                  />

                  {payMsg && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                      {payMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingPay}
                    className="w-full py-3 rounded-2xl bg-[#1877F2] text-white font-extrabold text-sm hover:bg-blue-700 transition"
                  >
                    {submittingPay
                      ? "জমা দেওয়া হচ্ছে..."
                      : "পেমেন্ট তথ্য ও TrxID জমা দিন ✓"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Automated Emails Sent to User + Dedicated Platform Contact Us */}
          <div className="grid md:grid-cols-12 gap-6">
            <div className="md:col-span-7 glass-white rounded-3xl p-6 space-y-3">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1877F2]" />
                <span>
                  আপনার ইমেইলে ({userEmail}) পাঠানো অটোমেটিক ইমেইলসমূহ ({emails.length})
                </span>
              </h3>
              {emails.length === 0 ? (
                <p className="text-xs text-zinc-500">কোনো ইমেইল লগ নেই।</p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {emails.map((em) => (
                    <div
                      key={em.id}
                      className="p-3 rounded-2xl bg-white border border-black/10 text-xs"
                    >
                      <div className="font-extrabold text-[#050505]">
                        {em.subject}
                      </div>
                      <div className="text-zinc-600 mt-0.5">{em.bodyPreview}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Clean Contact Us Page/Section (As instructed: support channels placed cleanly here, NOT cluttering the bottom nav!) */}
            <div className="md:col-span-5 bg-[#050505] text-white rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-extrabold">
                আমাদের সাথে যোগাযোগ করুন (Contact Us)
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                যেকোনো সাহায্য, ডোমেইন সেটআপ বা কাস্টম সাপোর্টের জন্য আমাদের অফিসিয়াল হোয়াটসঅ্যাপ ও মেসেঞ্জারে সরাসরি নক দিন:
              </p>
              <div className="space-y-2.5 text-xs font-bold">
                <a
                  href={`https://wa.me/${(platformSettings.supportWhatsapp || PLATFORM_CONFIG.supportWhatsapp).replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 transition"
                >
                  💬 WhatsApp সাপোর্ট:{" "}
                  {platformSettings.supportWhatsapp ||
                    PLATFORM_CONFIG.supportWhatsapp}
                </a>
                <a
                  href={
                    platformSettings.supportMessenger ||
                    PLATFORM_CONFIG.supportMessenger
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 transition"
                >
                  💙 Facebook Messenger চ্যানেল
                </a>
                <a
                  href={`mailto:${platformSettings.supportEmail || PLATFORM_CONFIG.supportEmail}`}
                  className="block p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 transition"
                >
                  ✉️ ইমেইল:{" "}
                  {platformSettings.supportEmail ||
                    PLATFORM_CONFIG.supportEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
