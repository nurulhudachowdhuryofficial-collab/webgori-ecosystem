import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
});

export const metadata: Metadata = {
  title: "Webgori (ওয়েবগড়ি) — মাত্র কয়েক সেকেন্ডেই তৈরি করুন আপনার ওয়েবসাইট",
  description:
    "AI-First Multi-Tenant Website Builder & Business Ecosystem with Zimi 3D AI, 8 Distinct Themes, Server-Side CAPI Tracking & Anti-Fake-Order Shield.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${jakarta.variable} ${hind.variable}`}>
      <body className="min-h-screen bg-[#F8F9FB] text-[#050505] selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
