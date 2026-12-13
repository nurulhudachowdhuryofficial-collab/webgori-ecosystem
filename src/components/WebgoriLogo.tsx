"use client";

import React from "react";

interface WebgoriLogoProps {
  showTagline?: boolean;
  dark?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Bespoke sculpted geometric Webgori monogram:
 * Interlocking precision ribbon forming an architectural "W" + glowing sky-sapphire spark node.
 */
export function WebgoriLogo({
  showTagline = false,
  dark = false,
  size = "md",
}: WebgoriLogoProps) {
  const iconBox =
    size === "sm" ? "w-8 h-8" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
      ? "text-2xl"
      : "text-[19px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className={`${iconBox} relative shrink-0 inline-flex items-center justify-center`}>
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wgBg" x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={dark ? "#1E293B" : "#111827"} />
              <stop offset="100%" stopColor="#050507" />
            </linearGradient>
            <linearGradient id="wgRibbonL" x1="9" y1="12" x2="23" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="wgRibbonR" x1="21" y1="12" x2="36" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect width="44" height="44" rx="13" fill="url(#wgBg)" />
          <rect
            x="0.75"
            y="0.75"
            width="42.5"
            height="42.5"
            rx="12.25"
            stroke="white"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
          {/* Left sculpted wing of W */}
          <path
            d="M10.5 14.5L16.2 29.8C16.7 31.1 18.5 31.1 19 29.8L22.2 21.3"
            stroke="url(#wgRibbonL)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right interlocking sapphire wing of W */}
          <path
            d="M21.8 21.3L25 29.8C25.5 31.1 27.3 31.1 27.8 29.8L33.5 14.5"
            stroke="url(#wgRibbonR)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Top precision spark dot */}
          <circle cx="22" cy="12.5" r="2.1" fill="#38BDF8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`${textSize} font-extrabold tracking-[-0.03em] ${
            dark ? "text-white" : "text-[#09090B]"
          }`}
        >
          Webgori
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-semibold tracking-wide mt-0.5 ${
              dark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            ওয়েবগড়ি প্ল্যাটফর্ম
          </span>
        )}
      </span>
    </span>
  );
}
