import SectionLabel from "./ui/SectionLabel";
import VerticalText from "./ui/VerticalText";
import {
  BIREN_ORIGINAL,
  BIREN_TRANSLATION,
  BIREN_ARGUMENT,
  TIMELINE_EVENTS,
  FARMER_COMPARE,
  CROP_COMPARE,
} from "@/data/biren";

const accentBorder: Record<string, string> = {
  rose: "border-rose",
  sage: "border-sage",
  mustard: "border-mustard",
  lavender: "border-lavender",
  stamp: "border-stamp",
};

const accentText: Record<string, string> = {
  rose: "text-stamp",
  sage: "text-sage",
  mustard: "text-mustard",
  lavender: "text-lavender",
  stamp: "text-stamp",
};

const accentBg: Record<string, string> = {
  rose: "bg-rose-soft",
  sage: "bg-sage-soft",
  mustard: "bg-mustard-soft",
  lavender: "bg-lavender-soft",
  stamp: "bg-rose-soft",
};

export default function FarmPage() {
  return (
    <section id="farm" className="relative py-24 md:py-32 px-6 md:px-10 bg-paper/30">
      <div className="hidden lg:block absolute right-6 top-32 h-80">
        <VerticalText text="鄙人學蓋・旱斯具舟" size="sm" className="h-full" />
      </div>

      <div className="mx-auto max-w-prose2">
        <SectionLabel
          number="02"
          eyebrow="The Umbrella Maker"
          title="鄙人學蓋"
          accent="sage"
        />

        {/* 原文／翻譯 */}
        <div className="grid md:grid-cols-[1fr,auto,1fr] gap-8 mb-20 items-start">
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
              Original · 原文
            </div>
            <p className="font-serif text-[15px] text-ink leading-[2.15] tracking-[0.04em] indent-8">
              {BIREN_ORIGINAL}
            </p>
          </div>
          <div className="hidden md:block w-px self-stretch bg-ink/10" />
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
              Translation · 白話
            </div>
            <p className="text-[13px] text-ink-2 leading-[2] indent-6">
              {BIREN_TRANSLATION}
            </p>
          </div>
        </div>

        {/* A. 論述結構 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">A.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              論述結構
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Argument
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {BIREN_ARGUMENT.map((a) => (
              <div
                key={a.step}
                className="rounded-xl bg-paper border border-ink/8 p-6 md:p-7 hover:border-ink/20 hover:shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-all"
              >
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="font-display text-5xl font-bold text-sage leading-none">
                    {a.step}
                  </span>
                  <div className="flex-1 h-px bg-ink/12 mb-2" />
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-1.5">
                  {a.lead}
                </div>
                <h4 className="font-serif text-xl font-black tracking-[0.15em] text-ink mb-4">
                  {a.label}
                </h4>
                <p className="text-[13px] text-ink-2 leading-[1.95]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* B. 鄙人時間軸 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">B.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              鄙人一生
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Timeline · 每次都晚一步
            </span>
          </div>

          <div className="rounded-2xl bg-paper border border-ink/8 overflow-hidden">
            <div className="hidden md:grid grid-cols-[140px,1fr,1fr,1fr,1fr] text-[10px] tracking-[0.3em] uppercase text-ink-3 px-7 py-4 border-b border-ink/8 bg-bg/50 gap-4">
              <div>時期</div>
              <div>作為</div>
              <div>遭遇</div>
              <div>結果</div>
              <div>決定</div>
            </div>
            {TIMELINE_EVENTS.map((e, i) => (
              <div
                key={i}
                className={`md:grid md:grid-cols-[140px,1fr,1fr,1fr,1fr] px-7 py-6 gap-4 items-baseline ${
                  i !== TIMELINE_EVENTS.length - 1 ? "border-b border-ink/8" : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-3 md:mb-0">
                  <span
                    className={`inline-block w-1.5 h-1.5 rounded-full ${
                      e.bg === "stamp" ? "bg-stamp" : "bg-rose"
                    }`}
                  />
                  <span className="font-display text-[13px] font-bold text-ink tracking-wider">
                    {e.y}
                  </span>
                </div>
                <div className="font-serif text-[14.5px] text-ink mb-1 md:mb-0">
                  {e.act}
                </div>
                <div className="text-[12.5px] text-ink-2 mb-1 md:mb-0">
                  {e.crisis}
                </div>
                <div
                  className={`font-serif text-[13px] italic ${
                    e.bg === "stamp" ? "text-stamp" : "text-ink-2"
                  } mb-1 md:mb-0`}
                >
                  {e.bad}
                </div>
                <div className="text-[12.5px] text-ink-3">→ {e.decision}</div>
              </div>
            ))}
          </div>
        </div>

        {/* C. 鄙人 vs 善農者 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">C.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              鄙人 vs 善農者
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Two Ways
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {FARMER_COMPARE.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl bg-paper border-l-4 ${
                  accentBorder[p.color] ?? "border-ink"
                } border-t border-r border-b border-ink/8 p-7 md:p-8`}
              >
                <div className="flex items-baseline justify-between gap-3 mb-5">
                  <div>
                    <div
                      className={`text-[10px] tracking-[0.3em] uppercase mb-1 ${
                        accentText[p.color] ?? "text-ink-3"
                      }`}
                    >
                      {p.side}
                    </div>
                    <h4 className="font-serif text-2xl font-black tracking-[0.15em] text-ink">
                      {p.name}
                    </h4>
                  </div>
                  <div className="font-serif text-[12px] text-ink-3">
                    {p.style}
                  </div>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {p.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-2.5 text-[13px] text-ink-2 leading-[1.85]"
                    >
                      <span
                        className={`flex-shrink-0 font-display text-[10px] font-bold ${
                          accentText[p.color] ?? "text-ink-3"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`font-serif text-[14px] italic border-l-2 pl-3 ${
                    accentBorder[p.color] ?? "border-ink"
                  } ${accentText[p.color] ?? "text-ink-2"}`}
                >
                  「{p.quote}」
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* D. 稻 vs 黍 */}
        <div className="mb-24">
          <div className="flex items-baseline gap-3 mb-10">
            <span className="font-display text-3xl font-bold text-ink">D.</span>
            <h3 className="font-serif text-2xl font-black tracking-[0.2em] text-ink">
              稻 vs 黍
            </h3>
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-3">
              Crops
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {CROP_COMPARE.map((c) => (
              <div
                key={c.name}
                className={`rounded-2xl ${accentBg[c.color] ?? "bg-paper"} p-7 md:p-9 relative overflow-hidden`}
              >
                <div
                  className={`absolute top-4 right-6 font-serif text-[140px] opacity-15 leading-none ${
                    accentText[c.color] ?? "text-ink"
                  }`}
                >
                  {c.name}
                </div>
                <div className="relative">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-2">
                    {c.tag}
                  </div>
                  <div className="flex items-baseline gap-3 mb-5">
                    <h4 className="font-serif text-4xl font-black text-ink">
                      {c.name}
                    </h4>
                    <span className="text-[11px] text-ink-3 tracking-[0.25em]">
                      {c.phonetic}
                    </span>
                  </div>
                  <p className="text-[13px] text-ink-2 leading-[1.95] mb-3">
                    {c.env}
                  </p>
                  <div className="h-px bg-ink/15 my-4" />
                  <p
                    className={`font-serif text-[14px] italic ${
                      accentText[c.color] ?? "text-ink-2"
                    }`}
                  >
                    {c.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* E. 旱斯具舟 full-bleed */}
        <div className="relative -mx-6 md:-mx-10 rounded-none md:rounded-3xl bg-ink text-paper px-8 md:px-20 py-20 md:py-28 overflow-hidden">
          <div className="absolute top-6 left-6 md:top-12 md:left-16 font-serif text-[200px] md:text-[280px] text-mustard opacity-10 leading-none">
            「
          </div>
          <div className="absolute bottom-6 right-6 md:bottom-12 md:right-16 font-serif text-[200px] md:text-[280px] text-mustard opacity-10 leading-none rotate-180">
            「
          </div>

          <div className="relative max-w-2xl">
            <div className="text-[10px] tracking-[0.35em] uppercase text-mustard/80 mb-6">
              Aphorism · 全篇名言
            </div>
            <h3 className="font-serif text-5xl md:text-7xl font-black tracking-[0.18em] leading-[1.25] mb-10">
              旱斯具舟
              <br />
              熱斯具裘
            </h3>
            <div className="w-20 h-px bg-mustard/60 mb-8" />
            <p className="text-[14px] text-paper/80 leading-[1.95] mb-6">
              乾旱時準備船——因為旱後必澇；
              <br />
              酷熱時備好皮衣——因為熱後必寒。
            </p>
            <p className="text-[13px] text-paper/60 leading-[1.95]">
              這不是預言，而是洞察規律後的<span className="text-mustard">逆向布局</span>。
              趨勢最盛之時，正是準備它反面的最佳時機。
              AI 盛行之今日，最稀缺的反而是 AI 無法取代的「人性」能力——這便是「旱斯具舟」的當代迴響。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
