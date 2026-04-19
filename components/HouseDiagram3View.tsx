"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FrontView, SideView, TopView } from "./HouseViews";
import PartDetailCard from "./PartDetailCard";
import { PARTS } from "@/data/parts";

const VIEWS = [
  { id: "front", label: "正面立剖", en: "Front Elevation" },
  { id: "side", label: "橫剖面", en: "Cross Section" },
  { id: "top", label: "俯視", en: "Top View" },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

export default function HouseDiagram3View() {
  const [view, setView] = useState<ViewId>("front");
  const [hover, setHover] = useState<string | null>(null);

  const part = hover ? PARTS.find((p) => p.id === hover) ?? null : null;

  const renderView = () => {
    const props = { hover, setHover };
    if (view === "front") return <FrontView {...props} />;
    if (view === "side") return <SideView {...props} />;
    return <TopView {...props} />;
  };

  return (
    <div className="grid lg:grid-cols-[1.1fr,1fr] gap-8 items-start">
      {/* 左：三視圖 + 部件清單 */}
      <div className="space-y-5">
        {/* 視圖切換 */}
        <div className="flex items-center gap-1 border-b border-ink/10 pb-0">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={`relative px-4 py-3 text-sm transition-colors ${
                view === v.id ? "text-ink" : "text-ink-3 hover:text-ink-2"
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-medium tracking-[0.15em]">{v.label}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase opacity-60">
                  {v.en}
                </span>
              </div>
              {view === v.id && (
                <motion.div
                  layoutId="view-underline"
                  className="absolute bottom-0 inset-x-2 h-0.5 bg-mustard"
                />
              )}
            </button>
          ))}
        </div>

        {/* 主圖 */}
        <div className="bg-paper rounded-2xl border border-ink/8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="p-6"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 部件清單 */}
        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
            Parts · 七部件
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PARTS.map((p) => {
              const on = hover === p.id;
              return (
                <button
                  key={p.id}
                  onMouseEnter={() => setHover(p.id)}
                  onMouseLeave={() => setHover(null)}
                  className={`group text-left rounded-lg border px-3 py-2.5 transition-all ${
                    on
                      ? "border-stamp bg-stamp text-paper"
                      : "border-ink/10 bg-paper text-ink hover:border-ink/30"
                  }`}
                >
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="font-serif text-[17px] font-bold tracking-wide">
                      {p.name}
                    </span>
                    {p.alt && (
                      <span
                        className={`font-serif text-xs ${
                          on ? "text-paper/70" : "text-ink-3"
                        }`}
                      >
                        /{p.alt}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-[10px] tracking-[0.15em] ${
                      on ? "text-paper/70" : "text-ink-3"
                    }`}
                  >
                    {p.category}者 · {p.phonetic}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 右：深度卡 */}
      <PartDetailCard part={part} />
    </div>
  );
}
