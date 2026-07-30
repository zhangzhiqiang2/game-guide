import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { guides, getGuide, getGuidesByCategory, categoryAccents } from "@/app/lib/guides";
import CategoryBadge from "@/app/components/CategoryBadge";

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "攻略未找到" };

  return {
    title: `${guide.title} — 窃贼地精攻略站`,
    description: guide.description,
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt ?? guide.publishedAt,
    },
    alternates: {
      canonical: `/guide/${guide.slug}`,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = getGuidesByCategory(guide.category).filter(
    (g) => g.slug !== guide.slug
  );
  const accent = categoryAccents[guide.category] || "#e8983e";
  const feedbackMailto = `mailto:857919595@qq.com?subject=${encodeURIComponent("攻略反馈：" + guide.title)}&body=${encodeURIComponent("请在此描述你的问题或建议：\n\n（攻略：" + guide.title + "）\n\n")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt ?? guide.publishedAt,
    author: { "@type": "Organization", name: "窃贼地精攻略站" },
    publisher: { "@type": "Organization", name: "窃贼地精攻略站" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
      <header className="relative border-b border-[#2d2820] bg-gradient-to-b from-[#13110d] to-[#0f0d0a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_var(--tw-color)_0%,_transparent_70%)] opacity-[0.04]" style={{ "--tw-color": accent } as React.CSSProperties} />
        <div className="max-w-3xl mx-auto px-6 pt-16 pb-12 relative">
          <nav className="text-xs text-[#8a8070] mb-6 flex items-center gap-2 animate-fade-in">
            <Link href="/" className="hover:text-[#e8983e] transition-colors">
              首页
            </Link>
            <span className="text-[#3d3828]">/</span>
            <Link href="/#guides" className="hover:text-[#e8983e] transition-colors">
              {guide.categoryLabel}
            </Link>
            <span className="text-[#3d3828]">/</span>
            <span className="text-[#8a8070]">正文</span>
          </nav>

          <div className="flex items-center gap-3 mb-5 animate-fade-in-up">
            <CategoryBadge category={guide.category} label={guide.categoryLabel} />
            <span className="text-xs text-[#8a8070]">
              更新于 {guide.updatedAt ?? guide.publishedAt}
            </span>
            <span className="text-xs text-[#8a8070]">· 全文 {guide.sections.length} 节</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-[#f5f0e8] tracking-tight animate-fade-in-up delay-100 font-display">
            {guide.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#8a8070] max-w-2xl leading-relaxed animate-fade-in-up delay-200">
            {guide.description}
          </p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 pt-12 pb-8">
        {guide.sections.map((section, i) => (
          <section
            key={i}
            className="mb-2"
            style={{
              animation: `fade-in-up 0.5s ease-out ${i * 0.08}s both`,
            }}
          >
            <h2>{section.heading}</h2>
            {section.body.split("\n\n").map((paragraph, j) => {
              const lines = paragraph.split("\n");
              if (lines[0]?.startsWith("Q: ")) {
                return (
                  <div key={j} className="mb-5">
                    {lines.map((line, lineIndex) =>
                      line.startsWith("Q: ") ? (
                        <p key={lineIndex} className="mb-1">
                          <strong>{line}</strong>
                        </p>
                      ) : (
                        <p
                          key={lineIndex}
                          className="pl-5 border-l-2 border-[#3d3828]"
                          style={{ color: "#b8a898" }}
                        >
                          {line}
                        </p>
                      )
                    )}
                  </div>
                );
              }
              return <p key={j}>{paragraph}</p>;
            })}
          </section>
        ))}
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <hr className="border-[#2d2820]" />
      </div>

      {relatedGuides.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 py-10">
          <h3 className="text-xl mb-6 flex items-center gap-2 font-display" style={{ color: accent }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            更多{guide.categoryLabel}攻略
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedGuides.slice(0, 4).map((related, i) => (
              <Link
                key={related.slug}
                href={`/guide/${related.slug}`}
                className="card-hover group block p-5 bg-[#13110d] border border-[#2d2820] rounded-xl transition-all duration-300 hover:border-[#e8983e]/40"
                style={{
                  animation: `fade-in-up 0.4s ease-out ${i * 0.1}s both`,
                }}
              >
                <span className="text-sm leading-snug group-hover:text-[#e8983e] transition-colors font-display text-[#f5f0e8]">
                  {related.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="max-w-3xl mx-auto px-6 pb-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#2d2820] bg-gradient-to-br from-[#1a1712] to-[#13110d] p-8 text-center">
          <div className="absolute top-0 right-0 w-20 h-20 bg-[#e8983e]/[0.03] rounded-bl-[60px]" />
          <span className="text-2xl mb-3 block">📮</span>
          <p className="text-[#d8d0c0] mb-2 font-display text-lg">这篇攻略对你有帮助吗？</p>
          <p className="text-sm text-[#8a8070] mb-5 leading-relaxed">
            发现错误、遗漏，或有更好的建议？欢迎反馈，帮助我们一起完善攻略。
          </p>
          <a
            href={feedbackMailto}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#c0392b] hover:bg-[#e0483a] text-white px-6 py-3 rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-[#c0392b]/20 hover:shadow-[#c0392b]/40 hover:-translate-y-0.5 text-sm"
          >
            <span>&#9993;</span> 提交反馈
          </a>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-16 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#8a8070] hover:text-[#e8983e] transition-colors"
        >
          <span>&#8592;</span> 返回首页查看全部攻略
        </Link>
      </div>
    </article>
    </>
  );
}
