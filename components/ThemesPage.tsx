"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "./ui/SectionLabel";
import { THEMES, COMPARE_TABLE, MODERN_BLOCK, TREND_STORY } from "@/data/themes";

const storyAccent: Record<string, string> = {
  rose: "text-stamp",
  sage: "text-sage",
};
const storyBg: Record<string, string> = {
  rose: "bg-rose-soft",
  sage: "bg-sage-soft",
};
const storyBorder: Record<string, string> = {
  rose: "border-rose",
  sage: "border-sage",
};

export default function ThemesPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="themes" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-prose2">
        <SectionLabel
          number="03"
          eyebrow="Synthesis"
          title="主題統整"
          accent="lavender"
        />

        {/* A. 四主題 2×2 */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-px bg-ink/10 rounded-2xl overflow-hidden">
            {THEMES.map((t, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={i}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`relative text-left bg-paper p-7 md:p-9 transition-all ${
                    isOpen ? "ring-1 ring-ink/20" : "hover:bg-bg/30"
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-4">
                    <span
                      className={`font-serif text-3xl font-black tracking-[0.08em] ${
                        storyAccent[t.color] ?? "text-ink"
                      }`}
                    >
                      {t.icon}
                    </span>
                    <span
                      className={`text-[10px] tracking-[0.3em] uppercase ${
                        storyAccent[t.color] ?? "text-ink-3"
                      }`}
                    >
                      {t.story}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg md:text-xl font-black tracking-[0.1em] text-ink leading-[1.65] mb-4">
                    {t.title}
                  </h4>
                  <p className="text-[13px] text-ink-2 leading-[1.95] mb-4">
                    {t.text}
                  </p>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`mt-3 pt-4 border-t ${
                            storyBorder[t.color] ?? "border-ink/10"
                          } border-opacity-60`}
                        >
                          <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-2">
                            Modern · 現代連結
                          </div>
                          <p className="text-[13px] text-ink leading-[1.95]">
                            {t.modern}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute top-7 right-7 text-[11px] text-ink-3">
                    {isOpen ? "—" : "+"}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-ink-3 mt-4 text-center">
            點選卡片展開「現代連結」
          </p>
        </div>

        {/* B. 兩篇對照 spread */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">B.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              兩篇對照
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Spread
            </span>
          </div>

          <div className="rounded-2xl bg-paper border border-ink/8 overflow-hidden">
            <div className="grid grid-cols-[minmax(110px,auto),1fr,1fr] text-[10px] tracking-[0.3em] uppercase text-ink-3 px-6 md:px-10 py-4 border-b border-ink/8 bg-bg/50 gap-4">
              <div>面向</div>
              <div className="text-stamp">〈魯般〉</div>
              <div className="text-sage">〈鄙人學蓋〉</div>
            </div>
            {COMPARE_TABLE.map(([label, a, b], i) => (
              <div
                key={i}
                className={`grid grid-cols-[minmax(110px,auto),1fr,1fr] px-6 md:px-10 py-5 gap-4 items-baseline ${
                  i !== COMPARE_TABLE.length - 1 ? "border-b border-ink/8" : ""
                }`}
              >
                <div className="text-[11px] tracking-[0.2em] text-ink-3 font-medium">
                  {label}
                </div>
                <div className="font-serif text-[14px] text-ink leading-[1.8]">
                  {a}
                </div>
                <div className="font-serif text-[14px] text-ink leading-[1.8]">
                  {b}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* C. 少子化 pull-quote */}
        <div className="mb-24">
          <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
            {MODERN_BLOCK.eyebrow}
          </div>
          <h3 className="font-serif text-3xl md:text-4xl font-black tracking-[0.08em] leading-[1.4] text-ink mb-10">
            {MODERN_BLOCK.title}
          </h3>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {MODERN_BLOCK.blocks.map((b, i) => (
              <div
                key={i}
                className={`rounded-2xl p-7 md:p-8 ${storyBg[b.color] ?? "bg-paper"}`}
              >
                <div
                  className={`text-[10px] tracking-[0.3em] uppercase mb-3 ${
                    storyAccent[b.color] ?? "text-ink-3"
                  }`}
                >
                  {b.label}
                </div>
                <p className="text-[14px] text-ink leading-[2]">{b.text}</p>
              </div>
            ))}
          </div>

          <div className="border-l-4 border-mustard bg-paper rounded-r-xl pl-6 pr-8 py-6">
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-2">
              Conclusion
            </div>
            <p className="font-serif text-[17px] md:text-xl text-ink leading-[1.85] tracking-[0.04em]">
              {MODERN_BLOCK.conclude}
            </p>
          </div>
        </div>

        {/* D. 一窩蜂故事 */}
        <div className="rounded-2xl bg-paper border border-ink/8 p-8 md:p-10">
          <div className="flex items-baseline gap-3 mb-5">
            <span className="font-display text-2xl font-bold text-mustard">補</span>
            <h4 className="font-serif text-xl font-black tracking-[0.15em] text-ink">
              {TREND_STORY.title}
            </h4>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Herd Effect
            </span>
          </div>
          <p className="text-[13px] text-ink-2 leading-[2]">{TREND_STORY.text}</p>
        </div>
      </div>
    </section>
  );
}
