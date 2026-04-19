type Props = {
  text: string;
  className?: string;
  size?: "xs" | "sm" | "base";
};

export default function VerticalText({ text, className = "", size = "sm" }: Props) {
  const sizeCls = size === "xs" ? "text-[10px]" : size === "sm" ? "text-xs" : "text-sm";
  return (
    <div
      className={`tategaki font-serif ${sizeCls} text-ink-3 ${className}`}
      style={{ writingMode: "vertical-rl" }}
    >
      {text}
    </div>
  );
}
