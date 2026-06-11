"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AxonView, FrontView, SideView, TopView } from "./HouseViews";
import PartDetailCard from "./PartDetailCard";
import { PARTS } from "@/data/parts";

const VIEWS = [
  { id: "axon", label: "立體剖視", en: "Axonometric" },
  { id: "front", label: "正面立剖", en: "Front Elevation" },
  { id: "side", label: "橫剖面", en: "Cross Section" },
  { id: "top", label: "俯視", en: "Top View" },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

// 材性色票（對應軸測圖中的木料配色）
const LEGEND = [
  { id: "dong", name: "棟", cat: "大", c: "#4a3829" },
  { id: "liang", name: "梁", cat: "大", c: "#5c4a3a" },
  { id: "ying", name: "楹", cat: "直", c: "#6b4f3a" },
  { id: "ji", name: "枅", cat: "曲", c: "#a08570" },
  { id: "cui", name: "榱", cat: "長", c: "#b89c7a" },
  { id: "zhuo", name: "梲", cat: "短", c: "#8a7560" },
  { id: "yi", name: "杙栭", cat: "小", c: "#c4a770" },
] as const;

// 承重路徑：屋頂之重由上而下、層層傳遞入地
const CHAIN = [
  { id: "cui", label: "榱", sub: "屋面" },
  { id: "dong", label: "棟", sub: "屋脊" },
  { id: "zhuo", label: "梲", sub: "短柱" },
  { id: "liang", label: "梁", sub: "橫架" },
  { id: "ji", label: "枅", sub: "斗栱" },
  { id: "yi", label: "栭杙", sub: "斗" },
  { id: "ying", label: "楹", sub: "立柱" },
  { id: "", label: "臺基", sub: "入地" },
] as const;

// 各部件在整體結構中的上下承接關係
const RELATION: Record<string, string> = {
  cui: "榱（椽）承接整片屋面之重，上端搭在棟上、下端搭在簷桁——它把屋頂的重量交給屋脊與柱列。",
  dong: "棟位居全屋最高，左右兩坡的椽木全部匯壓於此；它自己則由梁上的短柱「梲」頂托——棟一彎，全屋失依。",
  zhuo: "梲立在大梁正中、向上頂住棟。位置雖小，卻是「棟之重」落到「梁」的唯一通道——少了梲，屋脊懸空。",
  liang: "梁橫架於兩柱之間，上承梲與屋頂之重、下傳斗栱與楹柱——承上啟下，與棟並稱「棟梁」。",
  ji: "枅（斗栱）墊在柱頂與梁底之間，把梁傳下的重量分散、再導入楹柱，同時挑出屋簷——曲材適得其所。",
  yi: "栭、杙是斗栱間的小斗與木楔，填縫、墊托，讓托架得以層層疊升——小材不小用。",
  ying: "楹（柱）筆直立於臺基，全屋之重經棟→梲→梁→斗栱層層匯流，最終由它一肩承受、傳入地面。",
};
const RELATION_DEFAULT =
  "屋頂之重由榱匯入棟，經梲落到梁，再由枅、栭導入楹，最後傳進臺基——一材失位，全屋必傾。將滑鼠移到任一部件，看它在這條路徑中的角色。";

export default function HouseDiagram3View() {
  const [view, setView] = useState<ViewId>("axon");
  const [hover, setHover] = useState<string | null>(null);
  const [exploded, setExploded] = useState(false);
  const [t, setT] = useState(0);
  const tRef = useRef(0);

  // 分解／組合補間動畫
  useEffect(() => {
    const from = tRef.current;
    const to = exploded ? 1 : 0;
    if (from === to) return;
    const t0 = performance.now();
    const dur = 520;
    const ease = (u: number) => 1 - Math.pow(1 - u, 3);
    let raf = 0;
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / dur);
      const v = from + (to - from) * ease(u);
      tRef.current = v;
      setT(v);
      if (u < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [exploded]);

  const part = hover ? PARTS.find((p) => p.id === hover) ?? null : null;

  const renderView = () => {
    const props = { hover, setHover };
    if (view === "axon") return <AxonView {...props} explode={t} />;
    if (view === "front") return <FrontView {...props} />;
    if (view === "side") return <SideView {...props} />;
    return <TopView {...props} />;
  };

  return (
    <div className="grid lg:grid-cols-[1.1fr,1fr] gap-8 items-start">
      {/* 左：視圖 + 承重路徑 + 部件清單 */}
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
              <div className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="font-serif font-medium tracking-[0.15em]">{v.label}</span>
                <span className="hidden xl:inline text-[10px] tracking-[0.2em] uppercase opacity-60">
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
        <div className="relative bg-paper rounded-2xl border border-ink/8 overflow-hidden">
          {view === "axon" && (
            <button
              onClick={() => setExploded((e) => !e)}
              className={`absolute top-3 right-3 z-10 px-4 py-1.5 rounded-full border text-[12px] tracking-[0.15em] transition-all ${
                exploded
                  ? "bg-stamp text-paper border-stamp shadow-[0_4px_14px_rgba(184,86,74,0.35)]"
                  : "bg-paper text-ink-2 border-ink/15 hover:border-stamp hover:text-stamp"
              }`}
            >
              {exploded ? "組合 ▾" : "分解 ▴"}
              <span className="ml-1.5 text-[9px] tracking-[0.2em] uppercase opacity-70">
                {exploded ? "Assemble" : "Explode"}
              </span>
            </button>
          )}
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

        {/* 承重路徑 */}
        <div className="rounded-xl bg-paper border border-ink/8 px-5 py-4">
          <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
            Load Path · 承重路徑——屋頂之重如何落地
          </div>
          <div className="flex flex-wrap items-center gap-y-2">
            {CHAIN.map((c, i) => {
              const on = c.id !== "" && hover === c.id;
              return (
                <Fragment key={i}>
                  <button
                    onMouseEnter={c.id ? () => setHover(c.id) : undefined}
                    onMouseLeave={c.id ? () => setHover(null) : undefined}
                    className={`flex flex-col items-center rounded-lg px-2.5 py-1.5 border transition-all ${
                      on
                        ? "bg-stamp border-stamp text-paper"
                        : c.id
                        ? "bg-bg/60 border-ink/10 text-ink hover:border-stamp/50"
                        : "bg-bg/30 border-dashed border-ink/15 text-ink-3"
                    } ${hover && !on ? "opacity-50" : "opacity-100"}`}
                  >
                    <span className="font-serif text-[15px] font-bold leading-tight">
                      {c.label}
                    </span>
                    <span
                      className={`text-[9px] tracking-[0.2em] ${
                        on ? "text-paper/70" : "text-ink-3"
                      }`}
                    >
                      {c.sub}
                    </span>
                  </button>
                  {i < CHAIN.length - 1 && (
                    <span className="mx-1 text-ink-3 opacity-60 text-[13px]">→</span>
                  )}
                </Fragment>
              );
            })}
          </div>
          <div className="h-px bg-ink/8 my-3" />
          <p className="text-[12.5px] text-ink-2 leading-[1.9] min-h-[3.4em]">
            {hover && RELATION[hover] ? RELATION[hover] : RELATION_DEFAULT}
          </p>
        </div>

        {/* 材性色票圖例 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-1">
          <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">材性</span>
          {LEGEND.map((l) => {
            const on = hover === l.id;
            return (
              <button
                key={l.id}
                onMouseEnter={() => setHover(l.id)}
                onMouseLeave={() => setHover(null)}
                className={`flex items-center gap-1.5 transition-opacity ${
                  hover && !on ? "opacity-40" : "opacity-100"
                }`}
              >
                <span
                  className="inline-block w-3 h-3 rounded-[3px] border border-ink/10"
                  style={{ background: on ? "#b8564a" : l.c }}
                />
                <span className="font-serif text-[12px] text-ink-2">
                  {l.name}
                  <span className="text-ink-3 text-[10px] ml-0.5">{l.cat}</span>
                </span>
              </button>
            );
          })}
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
