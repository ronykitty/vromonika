import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import "./globals.css";

// Display face: rounded, playful, has full Bengali coverage — used for
// headings, the wordmark, and hero moments.
const baloo = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

// Body face: clean, highly legible Bengali sans that also reads well in
// Latin — used for everything else.
const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ভ্রমণিকা — বাংলাদেশ ভ্রমণ ডায়েরি",
  description:
    "প্রাইভেসি-ফার্স্ট ট্রাভেল ডায়েরি ও সোশ্যাল প্ল্যাটফর্ম — বাংলাদেশ আবিষ্কার করুন, স্মৃতি লিখে রাখুন, বন্ধুদের সাথে শেয়ার করুন।",
};

export const viewport: Viewport = {
  themeColor: "#176B4D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${baloo.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
