"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Crown,
  Download,
  ExternalLink,
  Home,
  Info,
  Layers,
  Lock,
  MessageCircle,
  MoreVertical,
  Sparkles,
  Tag,
} from "lucide-react";
import { Language } from "@/lib/types";
import { WebgoriLogo } from "./WebgoriLogo";
import { LanguageMenu } from "./LanguageMenu";
import { AuthModalMode, WebgoriAuthModal } from "./WebgoriAuthModal";
import { ScrollProgressBar } from "./motion/MotionKit";

interface WebgoriShellProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  children: React.ReactNode;
  onRegisterOpenAuth?: (opener: (mode: AuthModalMode) => void) => void;
}

const NAV_ITEMS = [
  { href: "/", labelBn: "হোম", labelEn: "Home" },
  { href: "/demos", labelBn: "লাইভ ডেমো", labelEn: "Live Demos" },
  { href: "/services", labelBn: "সার্ভিসসমূহ", labelEn: "Services" },
  { href: "/pricing", labelBn: "প্রাইসিং", labelEn: "Pricing" },
  { href: "/about", labelBn: "আমাদের সম্পর্কে", labelEn: "About Us" },
];

export function WebgoriShell({
  lang,
  onLangChange,
  children,
  onRegisterOpenAuth,
}: WebgoriShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>("login");
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((d) => {
        if (d?.authenticated) setIsLoggedIn(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!onRegisterOpenAuth) return;
    onRegisterOpenAuth((mode: AuthModalMode) => {
      setAuthMode(mode);
      setAuthOpen(true);
    });
  }, [onRegisterOpenAuth]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const openStudioOrAuth = (preferredMode: AuthModalMode = "login") => {
    if (isLoggedIn) {
      router.push("/dashboard");
    } else {
      setAuthMode(preferredMode);
      setAuthOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#09090B] flex flex-col pb-20 lg:pb-0">
      <ScrollProgressBar color="#1877F2" />

      {/* Clean Single Sticky Glass Header — No Black Announcement Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-black/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          <Link href="/" className="shrink-0">
            <WebgoriLogo showTagline />
          </Link>

          {/* Real Multi-Page Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-zinc-100/80 p-1 rounded-full border border-black/[0.05]">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                    active
                      ? "bg-white text-[#09090B] shadow-sm"
                      : "text-zinc-600 hover:text-[#09090B]"
                  }`}
                >
                  {lang === "bn" ? item.labelBn : item.labelEn}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls: Studio, Language, 3-Dot More Info Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openStudioOrAuth("login")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-full bg-[#09090B] text-white text-xs sm:text-sm font-bold hover:bg-zinc-800 shadow-sm transition"
            >
              <span>{lang === "bn" ? "Studio-তে যান" : "Open Studio"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <LanguageMenu lang={lang} onChange={onLangChange} />

            {/* 3-Dot More Info & Quick Pages Menu */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-label="আরও অপশন ও তথ্য"
                className="w-10 h-10 rounded-full bg-white border border-black/10 hover:bg-zinc-100 flex items-center justify-center text-zinc-700 transition"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-black/10 shadow-2xl p-2 z-50 text-sm">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {lang === "bn" ? "প্ল্যাটফর্ম মেনু ও তথ্য" : "Platform & Info"}
                  </div>
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={`more-${item.href}`}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-zinc-100 font-semibold text-zinc-800 transition"
                    >
                      <span>{lang === "bn" ? item.labelBn : item.labelEn}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </Link>
                  ))}
                  <div className="my-1.5 border-t border-zinc-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      openStudioOrAuth("create");
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-blue-50 text-[#1877F2] font-bold text-left transition"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{lang === "bn" ? "নতুন একাউন্ট তৈরি করুন" : "Create Free Account"}</span>
                  </button>
                  <a
                    href="/download/webgori-studio.apk"
                    download="Webgori-Studio.apk"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-zinc-100 text-zinc-700 font-semibold transition"
                  >
                    <Download className="w-4 h-4 text-emerald-600" />
                    <span>{lang === "bn" ? "Android অ্যাপ ডাউনলোড" : "Download Android APK"}</span>
                  </a>
                  <Link
                    href="/super-admin"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-zinc-100 text-zinc-700 font-semibold transition"
                  >
                    <Crown className="w-4 h-4 text-amber-500" />
                    <span>{lang === "bn" ? "সুপার অ্যাডমিন প্যানেল" : "Super Admin"}</span>
                  </Link>
                  <a
                    href="https://wa.me/8801700000000"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-zinc-100 text-zinc-700 font-semibold transition"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>{lang === "bn" ? "WhatsApp সাপোর্ট" : "WhatsApp Support"}</span>
                    <ExternalLink className="w-3 h-3 ml-auto text-zinc-400" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Rich Multi-Column Footer */}
      <footer className="bg-[#09090B] text-white border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <WebgoriLogo dark showTagline />
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {lang === "bn"
                ? "বাংলাদেশ থেকে বিশ্বমানের AI ওয়েবসাইট, ব্র্যান্ডেড মোবাইল অ্যাপ ও স্ক্রল-অ্যানিমেটেড ই-কমার্স ইকোসিস্টেম।"
                : "World-class AI websites, branded mobile apps, and scroll-crafted commerce built from Bangladesh for the world."}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-3">
              {lang === "bn" ? "প্ল্যাটফর্ম পেজসমূহ" : "Explore"}
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              {NAV_ITEMS.map((item) => (
                <li key={`ft-${item.href}`}>
                  <Link href={item.href} className="hover:text-white transition">
                    {lang === "bn" ? item.labelBn : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 mb-3">
              {lang === "bn" ? "লাইভ ডেমো ওয়েবসাইট" : "Live Demos"}
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li>
                <Link href="/s/obsidian-bd" className="hover:text-white transition">
                  Royal Atelier BD (ই-কমার্স)
                </Link>
              </li>
              <li>
                <Link href="/s/evercare-dhaka" className="hover:text-white transition">
                  লাইফকেয়ার হসপিটাল ও চেম্বার
                </Link>
              </li>
              <li>
                <Link href="/s/evercare-dhaka/app" className="hover:text-white transition">
                  ব্র্যান্ডেড পেশেন্ট মোবাইল অ্যাপ
                </Link>
              </li>
              <li>
                <Link href="/demos" className="hover:text-white transition">
                  সব ইন্ডাস্ট্রি ডেমো দেখুন →
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">
              {lang === "bn" ? "শুরু করুন" : "Get Started"}
            </h4>
            <button
              type="button"
              onClick={() => openStudioOrAuth("create")}
              className="w-full py-3 min-h-[44px] rounded-2xl bg-white text-[#09090B] font-bold text-sm hover:bg-zinc-200 transition"
            >
              {lang === "bn" ? "ফ্রিতে একাউন্ট তৈরি করুন" : "Create Free Account"}
            </button>
            <p className="text-xs text-zinc-400">
              ১ মাসের ফ্রি ট্রায়াল • ০% অর্ডার কমিশন • ২৪/৭ সাপোর্ট
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Webgori (ওয়েবগড়ি). All rights reserved.
        </div>
      </footer>

      {/* Mobile Thumb-Zone Bottom Navigation (Real Separate Routes!) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-black/10 px-2 py-1.5 grid grid-cols-5 gap-1 shadow-lg">
        {[
          { href: "/", label: lang === "bn" ? "হোম" : "Home", icon: Home },
          { href: "/demos", label: lang === "bn" ? "ডেমো" : "Demos", icon: Layers },
          { href: "/services", label: lang === "bn" ? "সার্ভিস" : "Services", icon: Info },
          { href: "/pricing", label: lang === "bn" ? "প্রাইসিং" : "Pricing", icon: Tag },
        ].map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={`mob-${item.href}`}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-xl min-h-[48px] transition ${
                active ? "text-[#1877F2] font-extrabold" : "text-zinc-600"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => openStudioOrAuth("login")}
          className="flex flex-col items-center justify-center py-1 rounded-2xl min-h-[48px] bg-[#09090B] text-white"
        >
          <Lock className="w-4 h-4" />
          <span className="text-[10px] font-extrabold mt-0.5">
            {lang === "bn" ? "স্টুডিও" : "Studio"}
          </span>
        </button>
      </nav>

      {/* Shared Login + Create Account Modal */}
      <WebgoriAuthModal
        open={authOpen}
        initialMode={authMode}
        lang={lang}
        onClose={() => setAuthOpen(false)}
      />
    </div>
  );
}
