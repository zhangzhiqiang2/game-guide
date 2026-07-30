import Link from "next/link";
import { guides, categories, categoryAccents, categoryIcons } from "@/app/lib/guides";
import CategoryBadge from "./components/CategoryBadge";
import ModPromotion from "./components/ModPromotion";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#2d2820]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,_#1a2410_0%,_#0f0d0a_70%)]" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-[15%] left-[10%] w-1 h-1 bg-[#e8983e]/40 rounded-full animate-float" style={{ animationDelay: "0s" }} />
          <span className="absolute top-[25%] left-[75%] w-1.5 h-1.5 bg-[#e8983e]/30 rounded-full animate-float" style={{ animationDelay: "1.5s" }} />
          <span className="absolute top-[60%] left-[20%] w-1 h-1 bg-[#c0392b]/30 rounded-full animate-float" style={{ animationDelay: "3s" }} />
          <span className="absolute top-[70%] left-[85%] w-0.5 h-0.5 bg-[#5d8a4e]/40 rounded-full animate-float" style={{ animationDelay: "2s" }} />
          <span className="absolute top-[40%] left-[50%] w-1 h-1 bg-[#e8983e]/25 rounded-full animate-float" style={{ animationDelay: "4s" }} />
          <span className="absolute top-[10%] left-[40%] w-0.5 h-0.5 bg-[#f5f0e8]/30 rounded-full animate-float" style={{ animationDelay: "5s" }} />
        </div>

        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#e8983e]/[0.06] blur-[100px] rounded-full animate-pulse-glow" />

        <div className="max-w-6xl mx-auto px-6 pt-28 pb-24 relative">
          <p className="text-xs text-[#8a8070] tracking-[0.25em] uppercase mb-6 animate-fade-in">
            🍄 Burglin&apos; Gnomes &middot; 中文玩家攻略站
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-[#f5f0e8] max-w-4xl tracking-tight animate-fade-in-up font-display">
            潜入人类住宅
            <br />
            <span className="text-[#e8983e] relative inline-block">
              成为最强地精
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-[#c0392b]/60"
                viewBox="0 0 200 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 6 Q 40 0, 80 5 T 160 3 T 200 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-8 text-base sm:text-lg text-[#8a8070] max-w-lg leading-relaxed animate-fade-in-up delay-200">
            从第一局任务到家园升级，持续整理窃贼地精正式版中文攻略。
            任务路线、敌人应对、联机排障、制作升级——助你的小队少走弯路。
          </p>

          <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <Link
              href="#guides"
              className="group inline-flex items-center gap-2 bg-[#c0392b] hover:bg-[#e0483a] text-white px-7 py-3.5 rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-[#c0392b]/20 hover:shadow-[#c0392b]/40 hover:-translate-y-0.5"
            >
              浏览全部攻略
              <span className="text-lg group-hover:translate-y-0.5 transition-transform">
                &#8595;
              </span>
            </Link>
            <Link
              href="/guide/xinshou-rumen"
              className="group inline-flex items-center gap-2 border-2 border-[#3d3428] hover:border-[#e8983e] text-[#e8983e] px-7 py-3.5 rounded-xl transition-all duration-300 font-semibold hover:-translate-y-0.5"
            >
              新手入门指南
              <span className="group-hover:translate-x-0.5 transition-transform">
                &#8594;
              </span>
            </Link>
            <ModPromotion />
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0f0d0a] to-transparent" />
      </section>

      <section className="border-b border-[#2d2820] bg-[#13110d]/50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {[
            { num: guides.length, label: "篇精品攻略", color: "#e8983e" },
            { num: 4, label: "大攻略分类", color: "#5d8a4e" },
            { num: "50万+", label: "首三周销量", color: "#c0392b" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-[7rem] items-baseline gap-2"
            >
              <span
                className="font-bold text-2xl font-display"
                style={{ color: stat.color }}
              >
                {stat.num}
              </span>
              <span className="text-[#8a8070]">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="guides" className="max-w-6xl mx-auto px-6 pt-20 pb-8">
        {Object.entries(categories).map(([key, label]) => {
          const categoryGuides = guides.filter((g) => g.category === key);
          if (categoryGuides.length === 0) return null;
          const accent = categoryAccents[key] || "#e8983e";
          return (
            <div key={key} className="mb-20">
              <div className="flex items-center gap-4 mb-10">
                <span className="text-3xl">{categoryIcons[key]}</span>
                <h2 className="text-3xl tracking-tight font-display" style={{ color: accent }}>
                  {label}
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-[#2d2820] to-transparent ml-2" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {categoryGuides.map((guide, i) => (
                  <Link
                    key={guide.slug}
                    href={`/guide/${guide.slug}`}
                    className="card-hover group block p-6 bg-[#13110d] border border-[#2d2820] rounded-2xl transition-all duration-500 hover:border-[#e8983e]/40 hover:shadow-2xl hover:shadow-[#e8983e]/5"
                    style={{
                      animation: `fade-in-up 0.6s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="mb-3">
                          <CategoryBadge category={guide.category} label={guide.categoryLabel} />
                        </div>
                        <h3 className="text-lg leading-snug mb-2.5 group-hover:text-[#e8983e] transition-colors duration-300 font-display text-[#f5f0e8]">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-[#8a8070] leading-relaxed line-clamp-2">
                          {guide.description}
                        </p>
                      </div>
                      <span className="shrink-0 mt-1 w-8 h-8 rounded-full border border-[#2d2820] flex items-center justify-center text-[#e8983e] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-[#e8983e]/40">
                        &#8594;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-[#2d2820] bg-gradient-to-br from-[#1a1712] via-[#13110d] to-[#1a2410] p-10 sm:p-14 text-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#e8983e]/[0.04] rounded-bl-[100px]" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#c0392b]/[0.04] rounded-tr-[80px]" />

          <div className="relative">
            <span className="text-4xl mb-4 block">🍄</span>
            <p className="text-3xl sm:text-4xl text-[#f5f0e8] tracking-tight font-display">
              还没有游戏？Steam 已正式上线
            </p>
            <p className="mt-4 text-[#8a8070] max-w-md mx-auto leading-relaxed">
              支持单人及 1-6 人线上合作，正式版已自带简体中文。
              叫上朋友，今晚就开偷！
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://store.steampowered.com/app/3844970/Burglin_Gnomes/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-[#5d8a4e] hover:bg-[#6da85c] text-white px-7 py-3.5 rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-[#5d8a4e]/20 hover:shadow-[#5d8a4e]/30 hover:-translate-y-0.5"
              >
                前往 Steam 商店
                <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  &#8599;
                </span>
              </a>
              <Link
                href="/guide/hanhua-jiaocheng"
                className="inline-flex items-center gap-2 border-2 border-[#3d3428] hover:border-[#e8983e] text-[#e8983e] px-7 py-3.5 rounded-xl transition-all duration-300 font-semibold hover:-translate-y-0.5"
              >
                中文设置指南
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
