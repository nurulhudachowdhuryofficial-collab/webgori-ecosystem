"use client";

import React from "react";
import {
  Activity,
  AlertTriangle,
  Ban,
  CalendarCheck2,
  Clock,
  Eye,
  Gauge,
  MessageCircle,
  PhoneCall,
  Printer,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { BookingRequest, Language, Order, StoreSite } from "@/lib/types";

interface Props {
  site: StoreSite;
  lang: Language;
  subView: "analytics" | "orders";
  onUpdateSite: (updates: Partial<StoreSite>) => Promise<void>;
  onBookCourier: (
    orderId: string,
    courier: "steadfast" | "pathao" | "redx" | "paperfly"
  ) => Promise<void>;
  onUpdateBookingStatus?: (
    bookingId: string,
    status: BookingRequest["status"]
  ) => Promise<void>;
}

export function AnalyticsAndOrdersTab({
  site,
  lang,
  subView,
  onUpdateSite,
  onBookCourier,
  onUpdateBookingStatus,
}: Props) {
  const totalRevenue = site.orders
    .filter((o) => o.orderStatus !== "cancelled")
    .reduce((s, o) => s + o.total, 0);

  const avgLoadMs =
    site.visits.length > 0
      ? Math.round(
          site.visits.reduce((s, v) => s + v.loadTimeMs, 0) / site.visits.length
        )
      : 380;

  const avgStaySec =
    site.visits.length > 0
      ? Math.round(
          site.visits.reduce((s, v) => s + v.stayDurationSec, 0) /
            site.visits.length
        )
      : 138;

  const addToCartCount = site.visits.filter((v) => v.addedToCart).length;
  const unrecoveredIncomplete = site.incompleteOrders.filter(
    (i) => !i.recovered
  );

  // Aggregate page-by-page breakdown
  const pageStatsMap = new Map<
    string,
    { path: string; title: string; views: number; totalStay: number; totalLoad: number }
  >();
  site.visits.forEach((v) => {
    const cur = pageStatsMap.get(v.path) || {
      path: v.path,
      title: v.pageTitle,
      views: 0,
      totalStay: 0,
      totalLoad: 0,
    };
    cur.views += 1;
    cur.totalStay += v.stayDurationSec;
    cur.totalLoad += v.loadTimeMs;
    pageStatsMap.set(v.path, cur);
  });
  const pageBreakdown = Array.from(pageStatsMap.values()).sort(
    (a, b) => b.views - a.views
  );

  const updateOrderStatus = async (
    orderId: string,
    status: Order["orderStatus"]
  ) => {
    const updatedOrders = site.orders.map((o) =>
      o.id === orderId ? { ...o, orderStatus: status } : o
    );
    await onUpdateSite({ orders: updatedOrders });
  };

  const blockFakeBuyer = async (phone: string, ip: string) => {
    const blockedPhones = Array.from(new Set([...site.blockedPhones, phone]));
    const blockedIps = ip
      ? Array.from(new Set([...site.blockedIps, ip]))
      : site.blockedIps;
    await onUpdateSite({ blockedPhones, blockedIps });
  };

  if (subView === "orders") {
    return (
      <div className="space-y-8">
        {/* Incomplete / Abandoned Orders Auto-Capture Console */}
        <div className="glass-white rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
                <CalendarCheck2 className="w-5 h-5 text-[#1877F2]" />
                <span>
                  {site.category === "healthcare" || site.category === "dentist"
                    ? `পেশেন্ট অ্যাপয়েন্টমেন্ট ও টেস্ট কিউ (${(site.bookings || []).length})`
                    : site.category === "education"
                    ? `অনলাইন ভর্তি আবেদন তালিকা (${(site.bookings || []).length})`
                    : `অ্যাপয়েন্টমেন্ট / বুকিং রিকোয়েস্ট (${(site.bookings || []).length})`}
                </span>
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                রোগী, শিক্ষার্থী বা গ্রাহক ওয়েবসাইট কিংবা ব্র্যান্ডেড অ্যাপ থেকে বুকিং করলেই সাউন্ড নোটিফিকেশনসহ এখানে জমা হবে — ১ ক্লিকে কনফার্ম ও WhatsApp করুন।
              </p>
            </div>
          </div>

          {(site.bookings || []).length === 0 ? (
            <div className="text-xs text-zinc-500 py-3 mb-6 border-b border-black/10">
              এখনো কোনো নতুন অ্যাপয়েন্টমেন্ট/ভর্তি বুকিং জমা হয়নি।
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3 mb-6 pb-6 border-b border-black/10">
              {(site.bookings || []).map((bk) => {
                const waPhone = bk.customerPhone.replace(/\D/g, "").replace(/^88/, "");
                const waMsg = encodeURIComponent(
                  `আসসালামু আলাইকুম ${bk.customerName}, ${site.name} থেকে আপনার বুকিং (${bk.bookingNumber} — ${bk.doctorOrDepartment}, সময়: ${bk.preferredDate}) কনফার্ম করা হয়েছে। ধন্যবাদ!`
                );
                return (
                  <div
                    key={bk.id}
                    className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-sm text-blue-950">
                        {bk.bookingNumber} • {bk.customerName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          bk.status === "confirmed"
                            ? "bg-emerald-600 text-white"
                            : bk.status === "completed"
                            ? "bg-zinc-900 text-white"
                            : bk.status === "cancelled"
                            ? "bg-red-600 text-white"
                            : "bg-amber-500 text-black"
                        }`}
                      >
                        {bk.status}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-700">
                      📞 {bk.customerPhone} • 🗓️ {bk.preferredDate}
                    </div>
                    <div className="text-xs font-semibold text-zinc-800">
                      {bk.doctorOrDepartment}
                      {bk.feeBdt ? ` (৳${bk.feeBdt})` : ""}
                      {bk.source === "branded_app" ? " • 📱 Branded App" : ""}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {onUpdateBookingStatus && bk.status !== "confirmed" && (
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(bk.id, "confirmed")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                        >
                          ✓ কনফার্ম
                        </button>
                      )}
                      {onUpdateBookingStatus && bk.status !== "completed" && (
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(bk.id, "completed")}
                          className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold"
                        >
                          সম্পন্ন
                        </button>
                      )}
                      <a
                        href={`https://wa.me/88${waPhone}?text=${waMsg}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-green-600 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>
                  {lang === "bn"
                    ? `অসম্পূর্ণ অর্ডার (Incomplete Checkouts: ${unrecoveredIncomplete.length})`
                    : `Incomplete Checkouts (${unrecoveredIncomplete.length})`}
                </span>
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                ক্রেতা চেকআউটে মোবাইল নাম্বার টাইপ করলেই অটোমেটিক এখানে সেভ হয় যাতে আপনি কল দিয়ে সেলস রিকভার করতে পারেন!
              </p>
            </div>
          </div>

          {unrecoveredIncomplete.length === 0 ? (
            <div className="text-xs text-zinc-500 py-4">
              বর্তমানে কোনো অসম্পূর্ণ অর্ডার নেই।
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {unrecoveredIncomplete.map((inc) => (
                <div
                  key={inc.id}
                  className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-extrabold text-sm">
                      {inc.customerName} • {inc.customerPhone}
                    </div>
                    <div className="text-xs text-zinc-600 mt-0.5">
                      মোট কার্ট ভ্যালু: <strong>৳{inc.total}</strong> • সোর্স:{" "}
                      {inc.sourcePage}
                    </div>
                  </div>
                  <a
                    href={`tel:${inc.customerPhone}`}
                    className="px-3 py-2 rounded-xl bg-[#050505] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>কল করুন</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Full Orders & 1-Click Courier + Fraud Shield Console */}
        <div className="glass-white rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold">
                {lang === "bn"
                  ? `সকল অর্ডার ও কুরিয়ার বুকিং (${site.orders.length})`
                  : `Orders & 1-Click Courier Dispatch (${site.orders.length})`}
              </h2>
              <p className="text-xs text-zinc-500">
                প্রতিটি অর্ডারের কুরিয়ার ডেলিভারি রেকর্ড, ফেক-অর্ডার রিস্ক স্কোর এবং ১-ক্লিকে Steadfast / Pathao / RedX বুকিং
              </p>
            </div>
          </div>

          {site.orders.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 text-sm">
              এখনো কোনো অর্ডার আসেনি। আপনার লাইভ স্টোর ভিজিট করে একটি টেস্ট অর্ডার দিয়ে দেখুন!
            </div>
          ) : (
            <div className="space-y-4">
              {site.orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-5 rounded-2xl bg-white border border-black/10 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-base">
                          #{ord.orderNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-zinc-900 text-white">
                          ৳{ord.total} ({ord.paymentMethod.toUpperCase()})
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            ord.riskLevel === "high"
                              ? "bg-red-100 text-red-700"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          কুরিয়ার সাকসেস: {ord.courierSuccessRatio}% • রিস্ক:{" "}
                          {ord.riskLevel.toUpperCase()}
                        </span>
                        {ord.upsellAdded && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1877F2]/15 text-[#1877F2]">
                            ✨ ১-ক্লিক আপসেল যুক্ত
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold mt-1.5">
                        👤 {ord.customerName} • 📞 {ord.customerPhone}
                      </div>
                      <div className="text-xs text-zinc-600 mt-0.5">
                        📍 {ord.customerAddress}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) =>
                          updateOrderStatus(
                            ord.id,
                            e.target.value as Order["orderStatus"]
                          )
                        }
                        className="px-3 py-2 rounded-xl border border-zinc-300 text-xs font-bold bg-zinc-50"
                      >
                        <option value="pending">Pending (অপেক্ষমাণ)</option>
                        <option value="confirmed">Confirmed (নিশ্চিত)</option>
                        <option value="shipped">Shipped (কুরিয়ারে পাঠানো)</option>
                        <option value="delivered">Delivered (ডেলিভারি সম্পন্ন)</option>
                        <option value="cancelled">Cancelled (বাতিল)</option>
                        <option value="returned">Returned (রিটার্ন)</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="px-3 py-2 rounded-xl border border-zinc-200 text-xs font-bold inline-flex items-center gap-1 hover:bg-zinc-100"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>ইনভয়েস</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          blockFakeBuyer(ord.customerPhone, ord.ipAddress)
                        }
                        className="px-3 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-bold inline-flex items-center gap-1 hover:bg-red-50"
                      >
                        <Ban className="w-3.5 h-3.5" />
                        <span>১-ক্লিক ব্লক</span>
                      </button>
                    </div>
                  </div>

                  {/* Items + 1-Click Courier Dispatch */}
                  <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="text-zinc-700 font-medium">
                      পণ্য:{" "}
                      {ord.items
                        .map((i) => `${i.name} (×${i.quantity})`)
                        .join(", ")}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {ord.trackingCode ? (
                        <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-[#1877F2] font-bold">
                          🚚 {ord.courier?.toUpperCase()} Tracking:{" "}
                          {ord.trackingCode}
                        </span>
                      ) : (
                        <>
                          <span className="text-zinc-500 font-semibold inline-flex items-center gap-1">
                            <Truck className="w-3.5 h-3.5" /> কুরিয়ারে পাঠান:
                          </span>
                          {(
                            ["steadfast", "pathao", "redx", "paperfly"] as const
                          ).map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => onBookCourier(ord.id, c)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#050505] text-white font-bold capitalize hover:bg-[#1877F2] transition"
                            >
                              {c}
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Deep Real-Time Analytics Overview
  return (
    <div className="space-y-6">
      {/* Top 6 Deep KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="glass-white rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-bold">
            <span>মোট ভিজিটর</span>
            <Eye className="w-4 h-4 text-[#1877F2]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            {site.visits.length}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">
            ● লাইভ ট্র্যাকিং সক্রিয়
          </div>
        </div>

        <div className="glass-white rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-bold">
            <span>লোড স্পিড</span>
            <Gauge className="w-4 h-4 text-[#050505]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            {(avgLoadMs / 1000).toFixed(2)}s
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            গড়ে {avgLoadMs} মিলি-সেকেন্ড
          </div>
        </div>

        <div className="glass-white rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-bold">
            <span>গড় থাকার সময়</span>
            <Clock className="w-4 h-4 text-[#1877F2]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            {Math.floor(avgStaySec / 60)}m {avgStaySec % 60}s
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            প্রতি ভিজিটর সেশন
          </div>
        </div>

        <div className="glass-white rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-bold">
            <span>অ্যাড টু কার্ট</span>
            <ShoppingCart className="w-4 h-4 text-[#050505]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            {addToCartCount}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            ব্যাগে যুক্ত করেছে
          </div>
        </div>

        <div className="glass-white rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-bold">
            <span>মোট অর্ডার</span>
            <Activity className="w-4 h-4 text-[#1877F2]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            {site.orders.length}
          </div>
          <div className="text-[11px] text-amber-600 font-semibold mt-1">
            অসম্পূর্ণ: {unrecoveredIncomplete.length}টি
          </div>
        </div>

        <div className="bg-[#050505] text-white rounded-3xl p-4 sm:p-5 shadow-obsidian">
          <div className="text-zinc-400 text-xs font-bold">মোট বিক্রি (BDT)</div>
          <div className="text-2xl sm:text-3xl font-extrabold mt-2">
            ৳{totalRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#1877F2] font-bold mt-1">
            ০% প্ল্যাটফর্ম কমিশন
          </div>
        </div>
      </div>

      {/* Funnel + Page-by-Page Deep Breakdown */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass-white rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-extrabold">
            কাস্টমার কনভার্সন ফানেল (Live Funnel)
          </h3>
          {[
            {
              label: "১. ওয়েবসাইটে এসেছে (Total Visits)",
              count: site.visits.length,
              pct: 100,
            },
            {
              label: "২. কার্টে যোগ করেছে (Add to Cart)",
              count: addToCartCount,
              pct: Math.min(
                100,
                Math.round(
                  (addToCartCount / Math.max(1, site.visits.length)) * 100
                )
              ),
            },
            {
              label: "৩. চেকআউট শুরু করেছে (Checkout Started)",
              count: site.incompleteOrders.length + site.orders.length,
              pct: Math.min(
                100,
                Math.round(
                  ((site.incompleteOrders.length + site.orders.length) /
                    Math.max(1, site.visits.length)) *
                    100
                )
              ),
            },
            {
              label: "৪. অর্ডার সম্পন্ন করেছে (Confirmed Orders)",
              count: site.orders.length,
              pct: Math.min(
                100,
                Math.round(
                  (site.orders.length / Math.max(1, site.visits.length)) * 100
                )
              ),
            },
          ].map((step, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span>{step.label}</span>
                <span>
                  {step.count} ({step.pct}%)
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-zinc-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#050505]"
                  style={{ width: `${Math.max(6, step.pct)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 glass-white rounded-3xl p-6">
          <h3 className="text-lg font-extrabold mb-4">
            কোন পেজ কয়বার দেখা হয়েছে ও কতক্ষণ থেকেছে (Page Breakdown)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 text-zinc-500">
                  <th className="pb-2.5 font-bold">পেজের লিংক ও নাম</th>
                  <th className="pb-2.5 font-bold">ভিউ সংখ্যা</th>
                  <th className="pb-2.5 font-bold">গড় লোড টাইম</th>
                  <th className="pb-2.5 font-bold">গড় থাকার সময়</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {pageBreakdown.map((row) => (
                  <tr key={row.path}>
                    <td className="py-3 pr-3">
                      <div className="font-bold text-[#050505]">
                        {row.title}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-mono">
                        {row.path}
                      </div>
                    </td>
                    <td className="py-3 font-extrabold">{row.views} বার</td>
                    <td className="py-3 font-semibold">
                      {Math.round(row.totalLoad / row.views)} ms
                    </td>
                    <td className="py-3 font-semibold text-[#1877F2]">
                      {Math.round(row.totalStay / row.views)} সেকেন্ড
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
