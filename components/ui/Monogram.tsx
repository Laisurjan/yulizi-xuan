type Props = {
  letter: string;
  size?: number;
  className?: string;
};

export default function Monogram({ letter, size = 80, className = "" }: Props) {
  return (
    <div
      className={`inline-flex items-end leading-none font-serif font-black text-ink ${className}`}
      style={{ fontSize: size }}
    >
      <span>{letter}</span>
      <span className="text-stamp" style={{ fontSize: size * 0.45, marginLeft: size * 0.03 }}>
        .
      </span>
    </div>
  );
}
