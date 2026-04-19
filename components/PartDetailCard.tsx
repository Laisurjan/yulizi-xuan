"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { PartData } from "@/data/parts";

const accentBg = {
  大: "bg-rose-soft border-rose",
  小: "bg-mustard-soft border-mustard",
  曲: "bg-lavender-soft border-lavender",
  直: "bg-sage-soft border-sage",
  長: "bg-mustard-soft border-mustard",
  短: "bg-rose-soft border-rose",
} as const;

const accentText = {
  大: "text-stamp",
  小: "text-mustard",
  曲: "text-lavender",
  直: "text-sage",
  長: "text-mustard",
  短: "text-stamp",
} as const;

type Props = { part: PartData | null };

export default function PartDetailCard({ part }: Props) {
  if (!part) {
    return (
      <div className="min-h-[380px] flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-ink/20 text-ink-3 p-10">
        <div className="text-5xl font-serif opacity-30">?</div>
        <p className="text-sm tracking-[0.2em]">點選圖中任一部件</p>
        <p className="text-[11px] tracking-[0.3em] uppercase opacity-60">
          Hover or click a part
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={part.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="rounded-2xl bg-paper border border-ink/10 overflow-hidden"
      >
        {/* 頁頭 */}
        <div className={`px-7 pt-7 pb-5 border-b border-ink/8 ${accentBg[part.category]}`}>
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <div className="flex items-baseline gap-3">
              <h3 className="font-serif text-4xl md:text-5xl font-black tracking-[0.08em] text-ink">
                {part.name}
              </h3>
              {part.alt && (
                <span className="font-serif text-xl text-ink-2 opacity-60">／{part.alt}</span>
              )}
            </div>
            <span
              className={`font-serif text-xs px-3 py-1 rounded-full bg-paper border border-ink/10 ${accentText[part.category]}`}
            >
              {part.category}者
            </span>
          </div>
          <div className="flex items-center gap-3 text-[12px] tracking-[0.25em] text-ink-2">
            <span>{part.phonetic}</span>
            <span className="w-px h-3 bg-ink/20" />
            <span className="uppercase opacity-75">{part.categoryMeta}</span>
          </div>
        </div>

        <div className="p-7 space-y-6">
          {/* 字源 */}
          <div>
            <Eyebrow>Etymology · 字源</Eyebrow>
            <p className="text-[13.5px] text-ink-2 leading-[1.95]">{part.etymology}</p>
          </div>

          {/* 四象限 */}
          <div className="grid grid-cols-2 gap-px bg-ink/10 rounded-xl overflow-hidden">
            <Quadrant label="功能" body={part.function} />
            <Quadrant label="位置" body={part.position} />
            <Quadrant label="材料需求" body={part.materialReq} />
            <Quadrant label="本義" body={part.meaning} />
          </div>

          {/* 原文節選 */}
          <div className="bg-bg rounded-xl p-5 border border-ink/8">
            <Eyebrow>Excerpt · 原文節選</Eyebrow>
            <p className="font-serif text-[15px] text-ink leading-[2] tracking-[0.05em]">
              「{part.textExcerpt}」
            </p>
            <div className="h-px bg-ink/10 my-4" />
            <div className="text-[11.5px] text-ink-3 leading-[1.9]">
              <span className="text-ink-2 font-medium">注　</span>
              {part.annotation}
            </div>
            <div className="text-[11.5px] text-ink-3 leading-[1.9] mt-2">
              <span className="text-ink-2 font-medium">譯　</span>
              {part.translation}
            </div>
          </div>

          {/* 寓意 pull-quote */}
          <div className={`relative rounded-xl p-6 ${accentBg[part.category]} border-l-4`}>
            <div className={`absolute top-2 left-3 font-serif text-5xl opacity-25 leading-none ${accentText[part.category]}`}>
              「
            </div>
            <Eyebrow className="relative">Metaphor · 劉基寓意</Eyebrow>
            <p className="font-serif text-[15px] text-ink leading-[1.95] relative pl-3">
              {part.metaphor}
            </p>
          </div>

          {/* 現代延伸 */}
          <div>
            <Eyebrow>Modern · 現代延伸</Eyebrow>
            <p className="text-[13px] text-ink-2 leading-[1.95] mb-4">{part.modernRef}</p>
            <div className="flex flex-wrap gap-2">
              {part.phrases.map((p) => (
                <div
                  key={p.term}
                  className="bg-paper border border-ink/10 rounded-full px-3.5 py-1.5 text-[12px]"
                >
                  <span className="font-serif text-ink font-medium">{p.term}</span>
                  <span className="text-ink-3 ml-2">· {p.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-2.5 ${className}`}>
      {children}
    </div>
  );
}

function Quadrant({ label, body }: { label: string; body: string }) {
  return (
    <div className="bg-paper p-4">
      <div className="text-[10px] tracking-[0.25em] text-ink-3 mb-2 uppercase">{label}</div>
      <p className="text-[12.5px] text-ink-2 leading-[1.9]">{body}</p>
    </div>
  );
}
