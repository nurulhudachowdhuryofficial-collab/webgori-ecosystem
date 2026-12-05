import type { Metadata } from "next";
import {
  Outfit,
  Cormorant_Garamond,
  Dancing_Script,
  Anek_Bangla,
  Hind_Siliguri,
  Galada,
} from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-dancing",
});

const anek = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek",
});

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

const galada = Galada({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  variable: "--font-galada",
});

export const metadata: Metadata = {
  title: "Webgori — Luxury AI Website & Commerce Ecosystem",
  description:
    "Build a $1M-grade E-Commerce Store, Agency, Clinic, or Portfolio in Seconds. Powered by Zimi 3D Voice AI, 8 Architectural Themes & Server-Side CAPI.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${cormorant.variable} ${dancing.variable} ${anek.variable} ${hind.variable} ${galada.variable}`}
    >
      <body className="min-h-screen bg-[#F7F8FA] text-[#050505] font-sans selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
