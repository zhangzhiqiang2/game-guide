import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#c0392b]/[0.04] blur-[80px] rounded-full" />

        <div className="relative">
          <span className="text-7xl mb-6 block">🍄</span>
          <h1 className="text-5xl sm:text-6xl font-display text-[#f5f0e8] mb-4">
            404
          </h1>
          <p className="text-xl text-[#e8983e] font-display mb-2">
            这个房间是空的
          </p>
          <p className="text-sm text-[#8a8070] max-w-sm mx-auto leading-relaxed mb-8">
            你要找的攻略可能已经被地精偷走了，或者从未存在过。
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#e8983e] hover:bg-[#f0b860] text-[#0f0d0a] px-6 py-3 rounded-xl transition-all duration-300 font-semibold hover:-translate-y-0.5 shadow-lg shadow-[#e8983e]/20"
          >
            <span>&#8592;</span> 返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
