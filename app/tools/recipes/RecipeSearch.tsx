"use client";

import { useMemo, useState } from "react";
import { recipes } from "@/app/lib/recipes";

const normalize = (value: string) => value.trim().toLocaleLowerCase();

export default function RecipeSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const keyword = normalize(query);
    if (!keyword) return [];

    return recipes.filter((recipe) =>
      [recipe.name, recipe.label, ...recipe.aliases].some((name) =>
        normalize(name).includes(keyword),
      ),
    );
  }, [query]);

  const hasQuery = query.trim().length > 0;

  return (
    <div>
      <label
        htmlFor="recipe-search"
        className="mb-3 block text-sm font-semibold tracking-wide text-[#c9bda9]"
      >
        输入装备名称
      </label>
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-[#e8983e]"
        >
          ⌕
        </span>
        <input
          id="recipe-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          placeholder="例如：背包、弹簧鞋、Grappling Hook"
          className="h-16 w-full rounded-2xl border border-[#4a3a29] bg-[#13110d] pl-14 pr-5 text-base text-[#f5f0e8] shadow-[0_18px_60px_rgba(0,0,0,0.24)] transition placeholder:text-[#6f6558] hover:border-[#6a4c2d] focus:border-[#e8983e] focus:outline-none focus:ring-4 focus:ring-[#e8983e]/10 sm:text-lg"
        />
      </div>

      <div className="mt-8 min-h-52" aria-live="polite">
        {!hasQuery && (
          <div className="flex min-h-52 items-center justify-center rounded-2xl border border-dashed border-[#3d3428] bg-[#13110d]/40 px-6 text-center">
            <p className="max-w-sm text-sm leading-7 text-[#8a8070]">
              输入中文或英文装备名，材料会立即显示在这里。
            </p>
          </div>
        )}

        {hasQuery && results.length === 0 && (
          <div className="flex min-h-52 items-center justify-center rounded-2xl border border-[#3d3428] bg-[#13110d] px-6 text-center">
            <div>
              <p className="text-lg text-[#f5f0e8]">暂时没找到“{query.trim()}”</p>
              <p className="mt-2 text-sm text-[#8a8070]">
                可以换用游戏内英文名，或通过右侧反馈入口告诉我们。
              </p>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-[#8a8070]">
              找到 <span className="font-bold text-[#e8983e]">{results.length}</span>{" "}
              个结果
            </p>
            {results.map((recipe) => (
              <section
                key={recipe.name}
                className="overflow-hidden rounded-2xl border border-[#3d3428] bg-[#17130f] shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
              >
                <div className="border-b border-[#2d2820] px-5 py-5 sm:px-7">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#7f7465]">
                    {recipe.name}
                  </p>
                  <h2 className="mt-1 text-2xl text-[#f5f0e8] font-display">
                    {recipe.label}
                  </h2>
                </div>
                <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
                  {recipe.ingredients.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-xl border border-[#302920] bg-[#0f0d0a] px-4 py-4"
                    >
                      <div>
                        <p className="font-semibold text-[#f5f0e8]">{item.label}</p>
                        <p className="mt-0.5 text-xs text-[#766c5f]">{item.name}</p>
                      </div>
                      <span className="ml-4 min-w-10 rounded-lg bg-[#e8983e]/12 px-3 py-1.5 text-center text-lg font-bold text-[#e8983e]">
                        ×{item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

