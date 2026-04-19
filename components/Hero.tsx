"use client";

import Stamp from "./ui/Stamp";
import Monogram from "./ui/Monogram";
import VerticalText from "./ui/VerticalText";
import { ArrowDown } from "lucide-react";

const entries = [
  {
    id: "house",
    num: "01",
    title: "魯般",
    en: "The Ruined House",
    sub: "房屋部件・選才用才",
    quote: "大者為棟為梁，小者為杙為栭",
    accent: "rose",
  },
  {
    id: "farm",
    num: "02",
    title: "鄙人學蓋",
    en: "The Umbrella Maker",
    sub: "傘具農耕・遠見堅守",
    quote: "旱斯具舟，熱斯具裘",
    accent: "sage",
  },
];

export default function Hero() {
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="intro"
      className="relative min-h-screen pt-28 pb-20 px-6 md:px-10 overflow-hidden"
    >
      {/* 左右頁邊直書裝飾 */}
      <div className="hidden md:block absolute left-6 top-32 bottom-32">
        <VerticalText text="明 · 劉基 著" size="sm" className="h-full" />
      </div>
      <div className="hidden md:block absolute right-6 top-32 bottom-32 text-right">
        <VerticalText
          text="高中國文・第二冊・第八課"
          size="xs"
          className="h-full"
        />
      </div>

      <div className="relative mx-auto max-w-prose1 text-center pt-10">
        {/* 圓形印章 */}
        <div className="flex justify-center mb-10">
          <div className="relative">
            <Stamp
              variant="mustard"
              size={108}
              label="郁"
              sub="第二冊 第八課"
              rotate={-6}
            />
            <div
              className="absolute -top-3 -right-4 w-7 h-7 rounded-full stamp-texture opacity-90"
              style={{ transform: "rotate(12deg)" }}
            />
          </div>
        </div>

        {/* 主標 */}
        <div className="flex items-baseline justify-center gap-0.5 mb-2">
          <h1 className="font-serif text-[clamp(56px,10vw,112px)] font-black leading-none tracking-[0.18em] text-ink">
            郁離子
          </h1>
          <span className="font-display text-xl md:text-2xl text-stamp -translate-y-6">
            ®
          </span>
        </div>

        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="w-16 h-px bg-ink-3 opacity-50" />
          <p className="font-display italic text-base text-ink-2 tracking-[0.2em]">
            Yu Li Zi · Selected Fables
          </p>
          <div className="w-16 h-px bg-ink-3 opacity-50" />
        </div>

        <p className="max-w-lg mx-auto text-sm md:text-[15px] text-ink-2 leading-[1.95] mb-14">
          課本與注釋你已備齊——這裡是
          <span className="relative inline-block mx-1 text-ink font-medium">
            <span className="relative z-10">圖像化歸納站</span>
            <span className="absolute inset-x-0 bottom-0.5 h-2 bg-mustard-soft -z-0" />
          </span>
          ，把零碎知識整理成清晰的結構。
        </p>

        {/* 兩篇入口 */}
        <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto mb-20">
          {entries.map((e) => (
            <button
              key={e.id}
              onClick={() => goTo(e.id)}
              className="group text-left bg-paper rounded-xl p-7 border border-ink/8 hover:border-ink/20 hover:shadow-[0_18px_48px_rgba(0,0,0,0.08)] transition-all"
            >
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-display text-5xl font-bold text-ink leading-none">
                  {e.num}
                </span>
                <div className="flex-1 h-px bg-ink/12 mb-3" />
                <span className="text-[10px] tracking-[0.3em] text-ink-3 uppercase">
                  {e.en}
                </span>
              </div>
              <div className="font-serif text-2xl font-black tracking-[0.2em] text-ink mb-2">
                {e.title}
              </div>
              <div className="text-[11px] tracking-[0.25em] text-ink-3 mb-5 uppercase">
                {e.sub}
              </div>
              <div
                className={`font-serif text-[13px] italic leading-relaxed pl-3 border-l-2 ${
                  e.accent === "rose" ? "border-rose text-ink-2" : "border-sage text-ink-2"
                }`}
              >
                「{e.quote}」
              </div>
            </button>
          ))}
        </div>

        {/* 作者卡 */}
        <div className="mx-auto max-w-xl bg-paper rounded-2xl border border-ink/8 p-6 md:p-8 text-left flex gap-6 items-start shadow-[0_3px_12px_rgba(0,0,0,0.04)]">
          <div className="flex-shrink-0">
            <Monogram letter="劉" size={64} />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-3 mb-3">
              <h3 className="font-serif text-lg font-black text-ink">
                劉基 · 字伯溫
              </h3>
              <span className="text-[10px] text-ink-3 tracking-[0.25em]">1311–1375</span>
            </div>
            <p className="text-[13px] text-ink-2 leading-[1.9]">
              元末明初，因厭倦黑暗政局棄官歸隱，著《郁離子》寄志。後助朱元璋建明，被譽為「吾之子房」。本課兩篇均為藉技藝故事批評時政、闡發處世之道的寓言。
            </p>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-2 text-ink-3">
          <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}
