import { ThemeId } from "./types";

export interface ThemeStyleTokens {
  pageWrap: string;
  headerWrap: string;
  heroWrap: string;
  cardWrap: string;
  primaryBtn: string;
  secondaryBtn: string;
  badgeStyle: string;
  isDark: boolean;
  layoutVariant: "standard" | "bento" | "editorial" | "minimal" | "flash";
}

export function getThemeTokens(theme: ThemeId): ThemeStyleTokens {
  switch (theme) {
    case "noir":
      return {
        pageWrap: "bg-[#060608] text-white min-h-screen",
        headerWrap:
          "bg-[#09090C]/90 backdrop-blur-xl border-b border-white/10 text-white",
        heroWrap:
          "bg-gradient-to-br from-zinc-900 via-[#08080A] to-black border border-white/15 rounded-[32px] text-white shadow-2xl",
        cardWrap:
          "bg-zinc-900/85 border border-white/10 rounded-3xl text-white hover:border-white/30 transition-all",
        primaryBtn:
          "bg-white text-black hover:bg-zinc-200 rounded-2xl font-bold shadow-lg",
        secondaryBtn:
          "bg-white/10 text-white border border-white/15 hover:bg-white/20 rounded-2xl font-semibold",
        badgeStyle: "bg-white text-black rounded-full",
        isDark: true,
        layoutVariant: "standard",
      };

    case "minimal":
      return {
        pageWrap: "bg-white text-zinc-950 min-h-screen",
        headerWrap: "bg-white border-b border-zinc-200 text-zinc-950",
        heroWrap: "bg-zinc-50 border border-zinc-200 rounded-none",
        cardWrap:
          "bg-white border border-zinc-200 rounded-none hover:border-black transition-all",
        primaryBtn:
          "bg-zinc-950 text-white hover:bg-zinc-800 rounded-none uppercase tracking-wider font-bold",
        secondaryBtn:
          "bg-white text-zinc-900 border border-zinc-300 hover:border-black rounded-none font-semibold",
        badgeStyle: "bg-zinc-950 text-white rounded-none",
        isDark: false,
        layoutVariant: "minimal",
      };

    case "editorial":
      return {
        pageWrap: "bg-slate-50 text-slate-900 min-h-screen",
        headerWrap:
          "bg-white border-b-2 border-[#1877F2]/25 shadow-sm text-slate-900",
        heroWrap:
          "bg-white border border-slate-200 rounded-2xl shadow-sm",
        cardWrap:
          "bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all",
        primaryBtn:
          "bg-[#1877F2] text-white hover:bg-blue-700 rounded-xl font-bold shadow-sm",
        secondaryBtn:
          "bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-xl font-semibold",
        badgeStyle: "bg-[#1877F2] text-white rounded-md",
        isDark: false,
        layoutVariant: "editorial",
      };

    case "bento":
      return {
        pageWrap: "bg-[#F2F3F7] text-zinc-950 min-h-screen",
        headerWrap:
          "bg-white/85 backdrop-blur-xl border-b border-black/5 text-zinc-950",
        heroWrap:
          "bg-white rounded-[36px] border border-zinc-200/90 shadow-sm",
        cardWrap:
          "bg-white rounded-[30px] border border-zinc-200/80 shadow-sm hover:-translate-y-1 transition-all",
        primaryBtn:
          "bg-[#050505] text-white hover:bg-zinc-800 rounded-full font-bold",
        secondaryBtn:
          "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 rounded-full font-semibold",
        badgeStyle: "bg-black text-white rounded-full",
        isDark: false,
        layoutVariant: "bento",
      };

    case "brutalist":
      return {
        pageWrap: "bg-[#FAFAFA] text-black min-h-screen",
        headerWrap: "bg-white border-b-2 border-black text-black",
        heroWrap:
          "bg-white border-2 border-black rounded-2xl shadow-[6px_6px_0px_#000]",
        cardWrap:
          "bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] transition-all",
        primaryBtn:
          "bg-black text-white border-2 border-black rounded-xl font-extrabold hover:bg-[#1877F2] hover:border-black",
        secondaryBtn:
          "bg-white text-black border-2 border-black rounded-xl font-bold",
        badgeStyle: "bg-black text-white border border-black rounded-md",
        isDark: false,
        layoutVariant: "standard",
      };

    case "organic":
      return {
        pageWrap: "bg-[#FAF8F5] text-stone-900 min-h-screen",
        headerWrap:
          "bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200 text-stone-900",
        heroWrap:
          "bg-white border border-stone-200/90 rounded-[36px] shadow-sm",
        cardWrap:
          "bg-white border border-stone-200/80 rounded-[28px] hover:shadow-md transition-all",
        primaryBtn:
          "bg-stone-900 text-white hover:bg-stone-800 rounded-full font-bold",
        secondaryBtn:
          "bg-stone-100 text-stone-800 hover:bg-stone-200 rounded-full font-semibold",
        badgeStyle: "bg-stone-800 text-white rounded-full",
        isDark: false,
        layoutVariant: "standard",
      };

    case "flash":
      return {
        pageWrap: "bg-white text-zinc-950 min-h-screen",
        headerWrap:
          "bg-[#050505] text-white border-b border-white/10",
        heroWrap:
          "bg-gradient-to-r from-[#050505] to-zinc-900 text-white rounded-3xl shadow-xl",
        cardWrap:
          "bg-white border-2 border-zinc-200 hover:border-[#1877F2] rounded-2xl shadow-sm transition-all",
        primaryBtn:
          "bg-[#050505] text-white hover:bg-[#1877F2] rounded-xl font-extrabold shadow-md",
        secondaryBtn:
          "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 rounded-xl font-bold",
        badgeStyle: "bg-[#1877F2] text-white rounded-lg",
        isDark: false,
        layoutVariant: "flash",
      };

    case "glass":
    default:
      return {
        pageWrap: "bg-[#F7F8FA] text-[#050505] min-h-screen subtle-grid",
        headerWrap: "glass-white border-b border-black/10 text-[#050505]",
        heroWrap:
          "glass-white-strong rounded-[34px] border border-black/10 shadow-glass-lg",
        cardWrap:
          "glass-white rounded-3xl hover:-translate-y-1 hover:shadow-xl transition-all",
        primaryBtn:
          "bg-[#050505] text-white hover:bg-zinc-800 rounded-2xl font-bold shadow-md",
        secondaryBtn:
          "bg-white/90 text-[#050505] border border-black/10 hover:bg-black/5 rounded-2xl font-semibold",
        badgeStyle: "bg-[#050505] text-white rounded-full",
        isDark: false,
        layoutVariant: "standard",
      };
  }
}
