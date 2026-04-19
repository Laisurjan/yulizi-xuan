import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif_TC, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const serifTC = Noto_Serif_TC({
  weight: ["400", "700", "900"],
  variable: "--font-serif-tc",
  display: "swap",
  preload: false,
});

const sansTC = Noto_Sans_TC({
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans-tc",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "郁離子® ｜ 魯般 × 鄙人學蓋",
  description: "高中國文第二冊第八課——郁離子選教學網站",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" className={`${display.variable} ${serifTC.variable} ${sansTC.variable}`}>
      <body className="font-sans bg-bg text-ink">{children}</body>
    </html>
  );
}
