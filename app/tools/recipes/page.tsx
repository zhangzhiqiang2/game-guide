import type { Metadata } from "next";
import Link from "next/link";
import RecipeSearch from "./RecipeSearch";

export const metadata: Metadata = {
  title: "窃贼地精配方查询 — 输入装备名查材料",
  description:
    "Burglin' Gnomes（窃贼地精）正式版配方查询工具。输入中文或英文装备名，立即查看制作所需材料与数量。",
  keywords: [
    "窃贼地精配方",
    "窃贼地精合成表",
    "Burglin Gnomes recipes",
    "窃贼地精材料",
  ],
  alternates: {
    canonical: "/tools/recipes",
  },
  openGraph: {
    title: "窃贼地精配方查询 — 输入装备名查材料",
    description: "输入装备名，立即查看制作材料与数量。",
    url: "/tools/recipes",
    type: "website",
  },
};

export default function RecipeLookupPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_50%_10%,_rgba(93,138,78,0.16),_transparent_58%)]" />
      <div className="pointer-events-none absolute left-[8%] top-36 h-32 w-32 rounded-full bg-[#e8983e]/5 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#8a8070] transition-colors hover:text-[#e8983e]"
        >
          <span aria-hidden="true">←</span>
          返回攻略站
        </Link>

        <div className="mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#5d8a4e]">
            Burglin&apos; Gnomes · 实用工具
          </p>
          <h1 className="mt-5 text-4xl leading-tight text-[#f5f0e8] font-display sm:text-6xl">
            输入装备名
            <br />
            <span className="text-[#e8983e]">立即查材料</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#9b9183] sm:text-lg">
            支持中文常用名和游戏内英文名。少翻菜单，直接把这一局要带回家的材料找出来。
          </p>
        </div>

        <div className="mt-12">
          <RecipeSearch />
        </div>

        <aside className="mt-10 border-l-2 border-[#5d8a4e] pl-4 text-xs leading-6 text-[#766c5f]">
          配方根据正式版公开社区资料整理，游戏更新可能调整数值。中文名称为便于检索的常用译名，请以当前游戏内显示为准。
          <a
            href="mailto:857919595@qq.com?subject=%E7%AA%83%E8%B4%BC%E5%9C%B0%E7%B2%BE%E9%85%8D%E6%96%B9%E7%BA%A0%E9%94%99"
            className="ml-1 text-[#a89170] underline decoration-[#5d8a4e]/50 underline-offset-4 hover:text-[#e8983e]"
          >
            发现错误请告诉我
          </a>
          。
        </aside>
      </div>
    </div>
  );
}

