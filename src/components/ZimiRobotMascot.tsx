"use client";

import React from "react";
import { motion } from "framer-motion";

interface ZimiRobotMascotProps {
  size?: "sm" | "md" | "lg";
  listening?: boolean;
  speaking?: boolean;
  className?: string;
}

/**
 * Cute, Sleek 3D Pure-Black Glossy Robot Mascot ("Zimi / জিমি")
 * Designed with multi-stop 3D specular obsidian shading, glass visor,
 * subtle Royal Blue (#1877F2) expressive eyes, and floating physics.
 */
export function ZimiRobotMascot({
  size = "md",
  listening = false,
  speaking = false,
  className = "",
}: ZimiRobotMascotProps) {
  const dim = size === "sm" ? 40 : size === "lg" ? 78 : 56;

  return (
    <motion.div
      animate={{
        y: [0, -3.5, 0],
        scale: listening ? [1, 1.08, 1] : 1,
      }}
      transition={{
        duration: listening ? 1.1 : 3.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: dim, height: dim }}
    >
      {listening && (
        <span className="absolute inset-0 rounded-full bg-[#1877F2]/25 animate-ping" />
      )}
      <svg
        viewBox="0 0 120 120"
        width={dim}
        height={dim}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.42)]"
      >
        <defs>
          {/* 3D Obsidian Head Sphere/Capsule Gradient */}
          <radialGradient
            id="zimiHead3D"
            cx="35%"
            cy="24%"
            r="72%"
            fx="32%"
            fy="20%"
          >
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="28%" stopColor="#18181B" />
            <stop offset="72%" stopColor="#050505" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>

          {/* 3D Body Gradient */}
          <radialGradient id="zimiBody3D" cx="38%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#34343A" />
            <stop offset="45%" stopColor="#111113" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>

          {/* Glossy Visor */}
          <linearGradient id="zimiVisor" x1="25" y1="30" x2="95" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1E24" />
            <stop offset="50%" stopColor="#050507" />
            <stop offset="100%" stopColor="#0D0D12" />
          </linearGradient>

          {/* Cute Glowing Eye Gradient */}
          <radialGradient id="zimiEyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="55%" stopColor="#1877F2" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </radialGradient>
        </defs>

        {/* Cute Floating Antenna */}
        <line
          x1="60"
          y1="14"
          x2="60"
          y2="24"
          stroke="#27272A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="60" cy="11" r="5.5" fill="url(#zimiHead3D)" stroke="#52525B" strokeWidth="1" />
        <circle
          cx="60"
          cy="11"
          r="2.4"
          fill={listening ? "#1877F2" : "#FFFFFF"}
        />

        {/* Cute Side Ear Pods */}
        <rect x="13" y="40" width="9" height="20" rx="4.5" fill="url(#zimiBody3D)" stroke="#3F3F46" strokeWidth="1" />
        <rect x="98" y="40" width="9" height="20" rx="4.5" fill="url(#zimiBody3D)" stroke="#3F3F46" strokeWidth="1" />

        {/* Rounded Cute Chibi 3D Body */}
        <rect
          x="33"
          y="74"
          width="54"
          height="34"
          rx="17"
          fill="url(#zimiBody3D)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.2"
        />
        {/* Cute Floating Little Arms */}
        <ellipse
          cx="25"
          cy="89"
          rx="6"
          ry="10"
          transform="rotate(16 25 89)"
          fill="url(#zimiBody3D)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <ellipse
          cx="95"
          cy="89"
          rx="6"
          ry="10"
          transform="rotate(-16 95 89)"
          fill="url(#zimiBody3D)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Chest Core Light */}
        <rect
          x="50"
          y="86"
          width="20"
          height="8"
          rx="4"
          fill="#09090B"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
        />
        <circle cx="60" cy="90" r="2.6" fill="#1877F2" />

        {/* Cute Rounded 3D Robot Head */}
        <rect
          x="20"
          y="22"
          width="80"
          height="56"
          rx="27"
          fill="url(#zimiHead3D)"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1.4"
        />

        {/* Top 3D Specular Glass Highlight */}
        <path
          d="M36 28C46 24.5 74 24.5 84 28"
          stroke="rgba(255,255,255,0.48)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Inner Glossy Face Visor */}
        <rect
          x="29"
          y="33"
          width="62"
          height="35"
          rx="16"
          fill="url(#zimiVisor)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Cute Expressive Glowing Eyes */}
        <ellipse cx="45" cy="49" rx="6.2" ry={speaking ? 4.2 : 6.8} fill="url(#zimiEyeGlow)" />
        <circle cx="43.2" cy="46.8" r="2" fill="#FFFFFF" />

        <ellipse cx="75" cy="49" rx="6.2" ry={speaking ? 4.2 : 6.8} fill="url(#zimiEyeGlow)" />
        <circle cx="73.2" cy="46.8" r="2" fill="#FFFFFF" />

        {/* Cute Happy Smile Curve */}
        <path
          d={speaking ? "M54 59 Q60 64 66 59" : "M55 58.5 Q60 62.5 65 58.5"}
          stroke="#FFFFFF"
          strokeOpacity="0.88"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
