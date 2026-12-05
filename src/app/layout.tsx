import type { Metadata } from "next";
import {
  Outfit,
  Cormorant_Garamond,
  Dancing_Script,
  Baloo_Da_2,
  Anek_Bangla,
  Tiro_Bangla,
  Galada,
} from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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

const baloo = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
});

const anek = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek",
});

const tiro = Tiro_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-tiro",
});

const galada = Galada({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  variable: "--font-galada",
});

export const metadata: Metadata = {
  title: "Webgori Studio — মাত্র কয়েক সেকেন্ডেই Launch করুন আপনার Dream Website",
  description:
    "AI-First Multi-Tenant Website & E-Commerce Ecosystem. Powered by Zimi 3D Voice AI, 8 Distinct Themes, Server-Side Meta CAPI & Smart Anti-Fake-Order Guard.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${outfit.variable} ${cormorant.variable} ${dancing.variable} ${baloo.variable} ${anek.variable} ${tiro.variable} ${galada.variable}`}
    >
      <body className="min-h-screen bg-[#F7F8FA] text-[#050505] font-sans selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
