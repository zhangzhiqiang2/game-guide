export default function FeedbackButton() {
  const mailto =
    "mailto:feedback@qieizeidijing.com?subject=%E6%94%BB%E7%95%A5%E5%8F%8D%E9%A6%88&body=%E8%AF%B7%E5%9C%A8%E6%AD%A4%E6%8F%8F%E8%BF%B0%E4%BD%A0%E7%9A%84%E9%97%AE%E9%A2%98%E6%88%96%E5%BB%BA%E8%AE%AE%EF%BC%9A%0A%0A";

  return (
    <a
      href={mailto}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-50 group flex items-center gap-2 bg-[#1a1712] border border-[#2d2820] border-r-0 rounded-l-xl px-3 py-4 text-xs text-[#8a8070] hover:text-[#e8983e] hover:border-[#e8983e]/40 hover:bg-[#1f1a14] transition-all duration-300 shadow-lg shadow-black/20 hover:pr-5"
      style={{ writingMode: "vertical-rl" }}
    >
      <span className="text-sm group-hover:scale-110 transition-transform duration-300">
        &#9993;
      </span>
      <span className="font-semibold tracking-wider">反馈</span>
    </a>
  );
}
