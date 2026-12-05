"use client";

import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Check, Globe } from "lucide-react";
import { Language } from "@/lib/types";

interface LanguageMenuProps {
  lang: Language;
  onChange: (lang: Language) => void;
  dark?: boolean;
}

export function LanguageMenu({
  lang,
  onChange,
  dark = false,
}: LanguageMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="ভাষা পরিবর্তন মেনু (Language Menu)"
        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all border ${
          dark
            ? "bg-white/10 text-white border-white/15 hover:bg-white/20"
            : "bg-white/90 text-zinc-900 border-black/10 hover:bg-black/5"
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#1877F2]" />
        <span className="hidden sm:inline">
          {lang === "bn" ? "বাংলিশ / বাংলা" : "English"}
        </span>
        <MoreVertical className="w-3.5 h-3.5 opacity-80" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-white-strong p-1.5 z-50 text-zinc-900 shadow-2xl border border-black/10">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Language / থিম ভাষা
          </div>
          <button
            type="button"
            onClick={() => {
              onChange("bn");
              setOpen(false);
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold hover:bg-black/5 transition"
          >
            <span>বাংলা + English Mix ⭐</span>
            {lang === "bn" && <Check className="w-4 h-4 text-[#1877F2]" />}
          </button>
          <button
            type="button"
            onClick={() => {
              onChange("en");
              setOpen(false);
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold hover:bg-black/5 transition"
          >
            <span>Pure English (Global)</span>
            {lang === "en" && <Check className="w-4 h-4 text-[#1877F2]" />}
          </button>
        </div>
      )}
    </div>
  );
}
