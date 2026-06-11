import SectionLabel from "./ui/SectionLabel";
import HouseDiagram3View from "./HouseDiagram3View";
import VerticalText from "./ui/VerticalText";
import {
  RUBAN_ORIGINAL,
  RUBAN_TRANSLATION,
  RUBAN_STRUCTURE,
  RUBAN_METAPHORS,
} from "@/data/rubanText";
import { CATEGORY_MAP } from "@/data/parts";

const textColor: Record<string, string> = {
  rose: "text-stamp",
  sage: "text-sage",
  mustard: "text-mustard",
  lavender: "text-lavender",
};

export default function HousePage() {
  return (
    <section id="house" className="relative py-24 md:py-32 px-6 md:px-10">
      {/* 頁邊直書 */}
      <div className="hidden lg:block absolute left-6 top-32 h-80">
        <VerticalText text="魯般・壞宅之哭" size="sm" className="h-full" />
      </div>

      <div className="mx-auto max-w-prose2">
        <SectionLabel
          number="01"
          eyebrow="The Ruined House"
          title="魯般"
          accent="rose"
        />

        {/* 原文區塊 */}
        <div className="grid md:grid-cols-[1fr,auto,1fr] gap-8 mb-20 items-start">
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
              Original · 原文
            </div>
            <p className="font-serif text-[15px] text-ink leading-[2.15] tracking-[0.04em] indent-8">
              {RUBAN_ORIGINAL}
            </p>
          </div>
          <div className="hidden md:block w-px self-stretch bg-ink/10" />
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
              Translation · 白話
            </div>
            <p className="text-[13px] text-ink-2 leading-[2] indent-6">
              {RUBAN_TRANSLATION}
            </p>
          </div>
        </div>

        {/* 故事脈絡 stepper */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">A.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              文章脈絡
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Structure
            </span>
          </div>

          <div className="relative pl-8 md:pl-14">
            <div className="absolute left-3 md:left-5 top-2 bottom-2 w-px bg-ink/15" />
            {RUBAN_STRUCTURE.map((s, idx) => (
              <div key={s.level} className="relative pb-10 last:pb-0">
                <div className="absolute -left-[22px] md:-left-[34px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-paper border border-ink/30">
                  <span className="font-display text-[11px] font-bold text-ink">
                    {idx + 1}
                  </span>
                </div>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
                    {s.level}
                  </span>
                  <span className="w-8 h-px bg-ink/20" />
                  <span className="text-[10px] tracking-[0.25em] text-ink-3">
                    Layer {idx + 1}
                  </span>
                </div>
                <h4 className="font-serif text-xl font-black tracking-[0.1em] text-ink mb-1">
                  {s.title}
                </h4>
                <p className="text-[13px] text-ink-3 mb-3">{s.subtitle}</p>
                <div className="inline-block font-serif text-[14px] text-stamp italic border-l-2 border-stamp pl-3 mb-3">
                  「{s.highlight}」
                </div>
                <p className="text-[13px] text-ink-2 leading-[1.95]">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 比喻對照表 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">B.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              比喻對照
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Metaphor Map
            </span>
          </div>

          <div className="rounded-2xl bg-paper border border-ink/8 overflow-hidden">
            <div className="grid grid-cols-[1fr,auto,1fr] text-[10px] tracking-[0.3em] uppercase text-ink-3 px-6 md:px-10 py-4 border-b border-ink/8 bg-bg/50">
              <div>Literal · 字面</div>
              <div className="opacity-40">→</div>
              <div>Metaphor · 寓意</div>
            </div>
            {RUBAN_METAPHORS.map((m, i) => (
              <div
                key={i}
                className={`grid grid-cols-[1fr,auto,1fr] items-center px-6 md:px-10 py-5 gap-4 ${
                  i !== RUBAN_METAPHORS.length - 1 ? "border-b border-ink/8" : ""
                } ${m.emphasis ? "bg-rose-soft/40" : ""}`}
              >
                <div className="font-serif text-[15px] italic text-ink">
                  {m.lit}
                </div>
                <div className="text-ink-3 opacity-50">→</div>
                <div
                  className={`font-serif text-[15px] ${
                    m.emphasis ? "text-stamp font-bold" : "text-ink-2"
                  }`}
                >
                  {m.meta}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 房屋三視圖 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-stamp">C.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              房屋部件圖解
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Axonometric & Three Views · 立體圖與三視圖
            </span>
          </div>
          <p className="text-[13px] text-ink-2 leading-[1.95] mb-8 max-w-2xl">
            預設為<span className="text-ink">立體軸測剖視</span>——按右上角「<span className="text-stamp">分解</span>」鈕，
            整副構架會逐層拉開，紅色虛線標出原本扣合的接點；圖下方的
            <span className="text-ink">承重路徑</span>則顯示屋頂之重如何經 榱→棟→梲→梁→枅→栭杙→楹 層層落地。
            也可切換<span className="text-ink">正面立剖 / 橫剖面 / 俯視</span>，或從色票、清單挑選部件——
            對應位置同步高亮，深度卡展開字源、功能、寓意與現代延伸。
          </p>
          <HouseDiagram3View />
        </div>

        {/* 用材哲學 → 用才之道 */}
        <div>
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">D.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              用材哲學 → 用才之道
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Philosophy
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(Object.keys(CATEGORY_MAP) as Array<keyof typeof CATEGORY_MAP>).map(
              (key) => {
                const c = CATEGORY_MAP[key];
                return (
                  <div
                    key={key}
                    className="rounded-xl bg-paper border border-ink/8 p-6 hover:border-ink/20 hover:shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-all"
                  >
                    <div className="flex items-baseline gap-3 mb-4">
                      <span
                        className={`font-serif text-5xl font-black leading-none ${
                          textColor[c.color] ?? "text-ink"
                        }`}
                      >
                        {key}
                      </span>
                      <span className="font-serif text-sm text-ink-3">者</span>
                    </div>
                    <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-1.5">
                      {c.meta}
                    </div>
                    <div className="h-px bg-ink/10 my-3" />
                    <p className="text-[13px] text-ink-2 leading-[1.85]">
                      {c.insight}
                    </p>
                  </div>
                );
              }
            )}
          </div>

          <div className="mt-10 rounded-xl bg-ink text-paper p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-4 right-6 font-serif text-7xl opacity-10 leading-none">
              「
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-paper/60 mb-4">
              Core Principle · 核心主張
            </div>
            <p className="font-serif text-xl md:text-2xl font-black tracking-[0.15em] leading-[1.8] mb-3">
              大材必大用，小材必小用，曲直長短，各適其所
            </p>
            <p className="text-[13px] text-paper/70 leading-[1.95] max-w-2xl">
              劉基藉魯般葺宅之道，痛陳元末「小材大用、大材小用、良才剪為樵薪」之弊。
              選才用才，重點不在誰大誰小，而在「放對位置」——這正是〈魯般〉一篇的命脈。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
