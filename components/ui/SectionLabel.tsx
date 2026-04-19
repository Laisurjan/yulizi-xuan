type Props = {
  number: string;
  eyebrow: string;
  title: string;
  accent?: "rose" | "sage" | "mustard" | "lavender" | "ink";
  align?: "left" | "center";
};

const accentMap = {
  rose: "text-stamp",
  sage: "text-sage",
  mustard: "text-mustard",
  lavender: "text-lavender",
  ink: "text-ink",
};

export default function SectionLabel({
  number,
  eyebrow,
  title,
  accent = "ink",
  align = "left",
}: Props) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignCls} gap-4 mb-14`}>
      <div className="flex items-baseline gap-4">
        <span className={`font-display text-6xl md:text-7xl font-bold leading-none ${accentMap[accent]}`}>
          {number}
        </span>
        <div className={`h-px ${align === "center" ? "w-16" : "w-20"} bg-ink-3 opacity-50 mb-3`} />
        <span className="text-[11px] tracking-[0.32em] uppercase text-ink-3 font-medium">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-serif text-4xl md:text-5xl font-black tracking-[0.25em] text-ink">
        {title}
      </h2>
    </div>
  );
}
