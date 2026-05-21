import type { Metadata } from "next";
import { Tenor_Sans, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const tenorSans = Tenor_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tenor-sans",
  display: "swap",
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "iPlus TV — Behtar Zindagi ke Liye",
  description:
    "Islamic family TV channel — programs, speakers, live schedule, and daily reminders for a better life.",
  keywords: "Islamic TV, iPlus TV, Islamic lectures, Quran, Hadith, speakers, Muslim channel India",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "iPlus TV",
    description: "Behtar Zindagi ke Liye — Islamic family channel",
    siteName: "iPlus TV",
    images: [{ url: "/logo.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${tenorSans.variable} ${lato.variable}`}>
      <body className="bg-[#141414] text-[#e5e5e5] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
