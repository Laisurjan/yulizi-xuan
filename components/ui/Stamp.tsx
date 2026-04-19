type Props = {
  label?: string;
  sub?: string;
  size?: number;
  variant?: "mustard" | "stamp" | "ink";
  rotate?: number;
  className?: string;
};

const variants = {
  mustard: "bg-mustard text-ink border-ink/25",
  stamp: "stamp-texture text-paper border-stamp/60",
  ink: "bg-ink text-paper border-ink/60",
};

export default function Stamp({
  label = "郁",
  sub,
  size = 96,
  variant = "mustard",
  rotate = -8,
  className = "",
}: Props) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full border shadow-[0_2px_8px_rgba(0,0,0,0.08)] ${variants[variant]} ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div className="flex flex-col items-center justify-center leading-none select-none">
        {sub && (
          <span className="font-sans text-[9px] tracking-[0.32em] opacity-80 mb-1 uppercase">
            {sub}
          </span>
        )}
        <span className="font-serif font-black" style={{ fontSize: size * 0.34 }}>
          {label}
        </span>
      </div>
    </div>
  );
}
