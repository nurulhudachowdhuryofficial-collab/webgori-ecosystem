"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export type MotionMode = "cinematic" | "calm" | "off";

/** Top reading-progress hairline bar in the client's own brand color */
export function ScrollProgressBar({
  color,
  disabled = false,
}: {
  color: string;
  disabled?: boolean;
}) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (disabled || reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, backgroundColor: color, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none"
    />
  );
}

/** Multi-plane parallax wrapper: background image & foreground content move at different depths */
export function ParallaxHero({
  image,
  alt = "",
  disabled = false,
  calm = false,
  className = "",
  children,
}: {
  image: string;
  alt?: string;
  disabled?: boolean;
  calm?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const off = disabled || Boolean(reduced);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", calm ? "8%" : "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, calm ? 1.05 : 1.12]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", calm ? "-3%" : "-8%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={off ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform pointer-events-none"
      >
        {image ? (
          <img
            src={image}
            alt={alt}
            className="w-full h-full object-cover"
          />
        ) : null}
      </motion.div>
      <motion.div
        style={off ? undefined : { y: fgY }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Word-by-word kinetic reveal (works cleanly with Bangla & English; never re-hides on scroll-up) */
export function KineticText({
  text,
  disabled = false,
  calm = false,
  className = "",
}: {
  text: string;
  disabled?: boolean;
  calm?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();

  if (disabled || reduced) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: calm ? 8 : 16, filter: "blur(4px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: calm ? 8 : 16, filter: "blur(4px)" }
          }
          transition={{
            duration: calm ? 0.35 : 0.48,
            delay: Math.min(idx * (calm ? 0.03 : 0.05), 0.45),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/** Clip-path wipe reveal that fires once on entry (never re-hides) */
export function RevealOnScroll({
  variant = "up",
  delay = 0,
  disabled = false,
  calm = false,
  className = "",
  children,
}: {
  variant?: "up" | "left" | "iris";
  delay?: number;
  disabled?: boolean;
  calm?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  if (disabled || reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialMap = {
    up: {
      opacity: 0,
      y: calm ? 12 : 24,
      clipPath: "inset(8% 0% 0% 0% round 16px)",
    },
    left: {
      opacity: 0,
      x: calm ? -14 : -26,
      clipPath: "inset(0% 10% 0% 0% round 16px)",
    },
    iris: {
      opacity: 0,
      scale: calm ? 0.97 : 0.94,
      clipPath: "inset(6% 6% 6% 6% round 24px)",
    },
  };

  return (
    <motion.div
      initial={initialMap[variant]}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0% round 0px)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: calm ? 0.42 : 0.62,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBanglaDigits(str: string): string {
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

/** Number bloom once in view — supports Bangla digits ("১,৪৫০+") and English ("99.2%") */
export function CountUp({
  value,
  disabled = false,
  className = "",
}: {
  value: string;
  disabled?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (disabled || reduced || !inView) {
      setDisplay(value);
      return;
    }
    const isBangla = /[০-৯]/.test(value);
    const normalized = value.replace(/[০-৯]/g, (d) =>
      String(BN_DIGITS.indexOf(d))
    );
    const match = normalized.match(/(\d[\d,.]*)/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const rawNumStr = match[1];
    const hasComma = rawNumStr.includes(",");
    const decimals = rawNumStr.includes(".")
      ? rawNumStr.split(".")[1].length
      : 0;
    const target = Number(rawNumStr.replace(/,/g, ""));
    if (!Number.isFinite(target) || target <= 0) {
      setDisplay(value);
      return;
    }

    const prefix = normalized.slice(0, match.index ?? 0);
    const suffix = normalized.slice((match.index ?? 0) + rawNumStr.length);
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = target * eased;
      let formatted =
        decimals > 0
          ? cur.toFixed(decimals)
          : hasComma
          ? Math.round(cur).toLocaleString("en-US")
          : String(Math.round(cur));
      if (isBangla) formatted = toBanglaDigits(formatted);
      setDisplay(`${isBangla ? toBanglaDigits(prefix) : prefix}${formatted}${isBangla ? toBanglaDigits(suffix) : suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, inView, disabled, reduced]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/** Pinned horizontal lookbook / showcase rail driven by vertical scroll (zero horizontal page overflow) */
export function PinnedHorizontalRail({
  disabled = false,
  calm = false,
  title,
  subtitle,
  badge,
  accentColor,
  children,
}: {
  disabled?: boolean;
  calm?: boolean;
  title?: string;
  subtitle?: string;
  badge?: string;
  accentColor?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const off = disabled || calm || Boolean(reduced);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const x = useTransform(smooth, [0, 1], ["0%", "-42%"]);

  if (off) {
    return (
      <div className="w-full overflow-x-clip">
        {(title || badge) && (
          <div className="mb-4">
            {badge && (
              <span
                className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                style={{
                  backgroundColor: accentColor ? `${accentColor}18` : "#00000012",
                  color: accentColor || "inherit",
                }}
              >
                {badge}
              </span>
            )}
            {title && <h2 className="text-xl sm:text-2xl font-extrabold">{title}</h2>}
            {subtitle && <p className="text-xs sm:text-sm opacity-75 mt-1">{subtitle}</p>}
          </div>
        )}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[165vh] w-full [overflow-x:clip]">
      <div className="sticky top-20 flex flex-col justify-center min-h-[70vh] overflow-hidden">
        {(title || badge) && (
          <div className="mb-4 sm:mb-6">
            {badge && (
              <span
                className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                style={{
                  backgroundColor: accentColor ? `${accentColor}18` : "#00000012",
                  color: accentColor || "inherit",
                }}
              >
                {badge}
              </span>
            )}
            {title && (
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm opacity-75 mt-1">{subtitle}</p>
            )}
          </div>
        )}
        <motion.div
          style={{ x }}
          className="flex gap-4 sm:gap-5 will-change-transform w-max"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/** Background colour drift between two hex colors as section scrolls through viewport */
export function ColorDrift({
  from,
  to,
  disabled = false,
  className = "",
  children,
}: {
  from: string;
  to: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const backgroundColor = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [
    from,
    to,
    from,
  ]);

  if (disabled || reduced) {
    return (
      <div className={className} style={{ backgroundColor: from }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} style={{ backgroundColor }} className={className}>
      {children}
    </motion.div>
  );
}

/** Sticky zoom frame: image scales smoothly from 0.88 -> 1 as you scroll into it */
export function StickyZoomImage({
  src,
  alt = "",
  disabled = false,
  calm = false,
  className = "",
  caption,
}: {
  src: string;
  alt?: string;
  disabled?: boolean;
  calm?: boolean;
  className?: string;
  caption?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const off = disabled || Boolean(reduced);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [calm ? 0.94 : 0.86, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [32, 18]);

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <motion.div
        style={off ? undefined : { scale, borderRadius }}
        className="relative overflow-hidden shadow-xl will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-56 sm:h-80 object-cover block"
        />
        {caption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 text-white text-xs sm:text-sm font-bold">
            {caption}
          </div>
        )}
      </motion.div>
    </div>
  );
}
