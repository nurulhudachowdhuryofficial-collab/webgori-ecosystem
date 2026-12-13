import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Anek_Bangla } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const anekBangla = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-anek",
});

export const metadata: Metadata = {
  title: "Webgori — আপনার ব্যবসার জন্য বিশ্বমানের ওয়েবসাইট ও AI ইকোসিস্টেম",
  description:
    "ই-কমার্স, হসপিটাল, স্কুল-মাদ্রাসা, হোটেল-রিসোর্ট ও যেকোনো ব্যবসার জন্য প্রিমিয়াম স্ক্রল-অ্যানিমেটেড ওয়েবসাইট, ব্র্যান্ডেড মোবাইল অ্যাপ এবং জিমি AI অ্যাসিস্ট্যান্ট।",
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
      className={`${jakarta.variable} ${anekBangla.variable}`}
    >
      <body className="min-h-screen bg-[#FAFAFC] text-[#09090B] font-sans antialiased selection:bg-[#09090B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
