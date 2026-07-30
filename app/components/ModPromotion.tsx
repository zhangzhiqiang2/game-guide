"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

export default function ModPromotion() {
  const [open, setOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const onClose = useCallback(() => {
    setOpen(false);
    setCopyStatus("idle");
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (
        e.shiftKey &&
        (active === first || !dialogRef.current.contains(active))
      ) {
        e.preventDefault();
        last.focus();
      } else if (
        !e.shiftKey &&
        (active === last || !dialogRef.current.contains(active))
      ) {
        e.preventDefault();
        first.focus();
      }
    };

    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const copyCode = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText("地精");
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = "地精";
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("copy failed");
      }
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <>
      {/* 触发按钮 */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group inline-flex items-center gap-2 border-2 border-[#e8983e]/40 bg-[#e8983e]/10 hover:bg-[#e8983e]/20 text-[#e8983e] px-7 py-3.5 rounded-xl transition-all duration-300 font-semibold hover:-translate-y-0.5"
      >
        🎮 游戏MOD
        <span className="text-xs bg-[#e8983e]/20 px-2 py-0.5 rounded-full group-hover:bg-[#e8983e]/30 transition-colors">
          免费领
        </span>
      </button>

      {/* 弹窗 */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* 遮罩 */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* 弹窗主体 */}
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mod-promotion-title"
            aria-describedby="mod-promotion-description"
            className="promotion-dialog relative z-10 w-full max-w-lg overflow-hidden bg-[#1a1712] border border-[#3d3428] rounded-2xl shadow-2xl shadow-black/50 animate-fade-in-up flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 固定标题栏 */}
            <div className="relative shrink-0 border-b border-[#2d2820] px-6 py-5 pr-16 sm:px-8 sm:pr-16">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="关闭 MOD 合作推广弹窗"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#3d3428] flex items-center justify-center text-[#8a8070] hover:text-[#f5f0e8] hover:border-[#e8983e]/40 transition-colors"
              >
                ✕
              </button>

              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden="true">
                  🎮
                </span>
                <div>
                  <h2
                    id="mod-promotion-title"
                    className="text-xl font-display text-[#f5f0e8]"
                  >
                    窃贼地精 MOD 安装
                  </h2>
                  <p
                    id="mod-promotion-description"
                    className="text-xs text-[#8a8070] mt-0.5"
                  >
                    由玩家动力提供支持
                  </p>
                </div>
              </div>
            </div>

            {/* 可滚动正文 */}
            <div className="modal-scrollbar min-h-0 overflow-y-auto px-6 py-5 sm:px-8">
              <div className="rounded-xl bg-gradient-to-br from-[#e8983e]/10 to-[#c0392b]/10 border border-[#e8983e]/20 p-4 mb-5">
                <p className="text-sm text-[#8a8070] mb-1">🎁 专属福利</p>
                <p className="text-lg font-semibold text-[#f5f0e8]">
                  3天MOD/加速器会员 + 2小时修改器会员
                </p>
                <p className="text-xs text-[#8a8070] mt-1">
                  口令福利免费，后续服务是否付费以合作方页面为准
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#f5f0e8]">
                  📋 领取步骤
                </h3>
                <div className="space-y-2 text-sm text-[#8a8070]">
                  <div className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#e8983e]/20 text-[#e8983e] flex items-center justify-center text-xs font-semibold">
                      1
                    </span>
                    <span className="leading-6">
                      前往玩家动力网站，点击右上角头像
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#e8983e]/20 text-[#e8983e] flex items-center justify-center text-xs font-semibold">
                      2
                    </span>
                    <span className="leading-6">
                      选择「激活码/兑换口令」→「口令兑换」
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#e8983e]/20 text-[#e8983e] flex items-center justify-center text-xs font-semibold">
                      3
                    </span>
                    <span className="leading-6">
                      输入口令{" "}
                      <code className="bg-[#c0392b]/20 text-[#e8983e] px-2 py-0.5 rounded font-mono text-sm border border-[#c0392b]/30 select-all">
                        地精
                      </code>{" "}
                      即可领取
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs text-[#8a8070] text-center">
                这是推广合作链接，本站可能从付费订单中获得佣金，不影响你的价格。
                <br />
                中文显示有问题？查看{" "}
                <Link
                  href="/guide/hanhua-jiaocheng"
                  className="text-[#e8983e] hover:underline"
                >
                  官方中文设置指南
                </Link>
              </p>
            </div>

            {/* 固定操作栏 */}
            <div className="relative z-20 shrink-0 border-t border-[#2d2820] bg-[#16130f] p-4 sm:px-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://www.wanjiadongli.com/games/33839?tab=2&channelCode=5A9MY5P1QB5S"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#e8983e] hover:bg-[#f0a850] text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  前往安装MOD ↗
                </a>
                <button
                  type="button"
                  onClick={copyCode}
                  className="flex-1 border-2 border-[#3d3428] hover:border-[#e8983e]/40 text-[#e8983e] px-6 py-3 rounded-xl transition-all duration-300 font-semibold text-sm"
                >
                  {copyStatus === "copied"
                    ? "✓ 已复制口令"
                    : copyStatus === "failed"
                      ? "复制失败，请手动复制「地精」"
                      : "📋 复制口令「地精」"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
