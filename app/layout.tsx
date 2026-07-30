import type { Metadata } from "next";
import { Lilita_One, Nunito, Lora } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import FeedbackButton from "./components/FeedbackButton";
import "./globals.css";

const lilitaOne = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita-one",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const navLinkClass =
  "text-[#8a8070] hover:text-[#e8983e] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#c0392b] after:transition-all hover:after:w-full";

export const metadata: Metadata = {
  metadataBase: new URL("https://qieizeidijing.com"),
  title: "窃贼地精攻略站 — 最全 Burglin' Gnomes 中文指南",
  description:
    "Burglin' Gnomes（窃贼地精）正式版中文攻略站。新手入门、任务路线、敌人图鉴、联机教程、制作升级与进阶技巧。",
  keywords: [
    "窃贼地精",
    "Burglin Gnomes",
    "攻略",
    "中文",
    "新手教程",
    "联机",
    "简体中文",
  ],
  openGraph: {
    title: "窃贼地精攻略站 — Burglin' Gnomes 中文指南",
    description: "面向正式版玩家的窃贼地精中文攻略，从入门到精通。",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "窃贼地精攻略站 — Burglin' Gnomes 中文指南",
    description: "面向正式版玩家的窃贼地精中文攻略，从入门到精通。",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: 'XT7gg0POf27PwKvFGreeQAA9UW782DnN-mZV4vl-aek',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${lilitaOne.variable} ${nunito.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0f0d0a] text-[#f5f0e8] grain-overlay">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YBWPKD6NV2"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YBWPKD6NV2');
          `}
        </Script>
        {/* Ambient top glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#e8983e]/[0.03] blur-[120px] pointer-events-none z-0" />

        <header className="relative z-50 border-b border-[#2d2820] bg-[#13110d]/90 backdrop-blur-sm sticky top-0">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="text-2xl transition-transform group-hover:scale-110 group-hover:rotate-12 duration-300">
                🍄
              </span>
              <span
                className="text-base sm:text-lg tracking-wider text-[#e8983e] group-hover:text-[#f0b860] transition-colors"
                style={{ fontFamily: lilitaOne.style.fontFamily }}
              >
                窃贼地精攻略站
              </span>
            </Link>
            <nav className="flex items-center gap-4 sm:gap-8 text-sm">
              <Link href="/" className={`${navLinkClass} hidden sm:inline`}>
                首页
              </Link>
              <Link href="/#guides" className={navLinkClass}>
                攻略列表
              </Link>
              <Link href="/tools/recipes" className={navLinkClass}>
                配方查询
              </Link>
              <a
                href="https://store.steampowered.com/app/3844970/Burglin_Gnomes/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#5d8a4e]/20 border border-[#5d8a4e]/40 text-[#5d8a4e] text-xs rounded-full hover:bg-[#5d8a4e]/30 transition-all"
              >
                Steam 正版入手 ↗
              </a>
            </nav>
          </div>
        </header>

        <FeedbackButton />

        <main className="flex-1 relative z-10">{children}</main>

        <footer className="relative z-10 border-t border-[#2d2820] bg-[#13110d] mt-24">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#8a8070]">
            <p>
              窃贼地精攻略站 — 为 Burglin&apos; Gnomes 中文玩家而生
            </p>
            <p className="text-xs">
              Burglin&apos; Gnomes &copy; Fobri &middot; 本站为非官方玩家社区
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
