import { categoryAccents } from "@/app/lib/guides";

export default function CategoryBadge({ category, label }: { category: string; label: string }) {
  const accent = categoryAccents[category] || "#e8983e";
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border"
      style={{
        color: accent,
        borderColor: accent + "40",
        backgroundColor: accent + "10",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: accent }}
      />
      {label}
    </span>
  );
}
