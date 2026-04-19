type ViewProps = {
  hover: string | null;
  setHover: (id: string | null) => void;
};

// 三視圖共用：部件高亮色 + 基底色
const FILL = (id: string, hover: string | null, base: string) =>
  hover === id ? "#b8564a" : base;

const STROKE = (id: string, hover: string | null, base: string) =>
  hover === id ? "#b8564a" : base;

/* ═════════════ 正面立剖 ═════════════ */
export function FrontView({ hover, setHover }: ViewProps) {
  const h = (id: string) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    onClick: () => setHover(id),
    style: { cursor: "pointer" as const },
  });

  return (
    <svg viewBox="0 0 480 340" className="w-full" style={{ fontFamily: "var(--font-serif-tc)" }}>
      {/* 地面 */}
      <line x1="40" y1="310" x2="440" y2="310" stroke="#9b8b78" strokeWidth="1" />

      {/* 屋頂面斜線 */}
      <polygon
        points="240,40 50,150 50,156 240,50 430,156 430,150"
        fill="#d4b871"
        fillOpacity="0.18"
        stroke="#9b8b78"
        strokeWidth="0.8"
      />

      {/* 榱（椽） 左斜 */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={"rl" + i}
          x1={240 - i * 30}
          y1={50 + i * 13}
          x2={240 - i * 30 - 15}
          y2={50 + i * 13 + 60}
          stroke={STROKE("cui", hover, "#9b8b78")}
          strokeWidth={hover === "cui" ? 2.5 : 1.2}
          opacity="0.75"
          {...h("cui")}
        />
      ))}
      {/* 榱 右斜 */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={"rr" + i}
          x1={240 + i * 30}
          y1={50 + i * 13}
          x2={240 + i * 30 + 15}
          y2={50 + i * 13 + 60}
          stroke={STROKE("cui", hover, "#9b8b78")}
          strokeWidth={hover === "cui" ? 2.5 : 1.2}
          opacity="0.75"
          {...h("cui")}
        />
      ))}

      {/* 梁 */}
      <rect
        x="80"
        y="128"
        width="320"
        height="14"
        rx="2"
        fill={FILL("liang", hover, "#58493a")}
        {...h("liang")}
      />

      {/* 梲 */}
      <rect
        x="232"
        y="82"
        width="16"
        height="46"
        rx="2"
        fill={FILL("zhuo", hover, "#8a7560")}
        {...h("zhuo")}
      />

      {/* 棟／甍 */}
      <line
        x1="200"
        y1="58"
        x2="280"
        y2="58"
        stroke={STROKE("dong", hover, "#3a2c1f")}
        strokeWidth="9"
        strokeLinecap="round"
        {...h("dong")}
      />

      {/* 楹 左 */}
      <rect
        x="82"
        y="138"
        width="20"
        height="168"
        rx="3"
        fill={FILL("ying", hover, "#58493a")}
        {...h("ying")}
      />
      {/* 楹 右 */}
      <rect
        x="378"
        y="138"
        width="20"
        height="168"
        rx="3"
        fill={FILL("ying", hover, "#58493a")}
        {...h("ying")}
      />

      {/* 枅 左 */}
      <path
        d="M78,128 Q68,118 82,112 L102,112 Q114,118 104,128 Z"
        fill={FILL("ji", hover, "#a08570")}
        {...h("ji")}
      />
      {/* 枅 右 */}
      <path
        d="M378,128 Q368,118 382,112 L402,112 Q414,118 404,128 Z"
        fill={FILL("ji", hover, "#a08570")}
        {...h("ji")}
      />

      {/* 杙/栭 左內 */}
      <rect
        x="140"
        y="120"
        width="10"
        height="14"
        rx="1"
        fill={FILL("yi", hover, "#c4a770")}
        {...h("yi")}
      />
      {/* 杙/栭 右內 */}
      <rect
        x="330"
        y="120"
        width="10"
        height="14"
        rx="1"
        fill={FILL("yi", hover, "#c4a770")}
        {...h("yi")}
      />

      {/* 基座 */}
      <rect x="70" y="306" width="340" height="6" rx="1" fill="#9b8b78" opacity="0.5" />

      {/* 標籤（hover 時稍亮） */}
      <text x="240" y="34" textAnchor="middle" fontSize="10" fill={STROKE("dong", hover, "#58493a")} fontWeight={hover === "dong" ? 700 : 500} letterSpacing="2">棟／甍</text>
      <text x="265" y="108" fontSize="9" fill={STROKE("zhuo", hover, "#9b8b78")}>梲</text>
      <text x="72" y="126" textAnchor="end" fontSize="9" fill={STROKE("liang", hover, "#58493a")}>梁</text>
      <text x="68" y="230" textAnchor="end" fontSize="9" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="412" y="230" fontSize="9" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="60" y="106" textAnchor="end" fontSize="9" fill={STROKE("ji", hover, "#a08570")}>枅</text>
      <text x="152" y="118" fontSize="8" fill={STROKE("yi", hover, "#c4a770")}>栭</text>
      <text x="46" y="158" textAnchor="end" fontSize="9" fill={STROKE("cui", hover, "#9b8b78")}>榱</text>
    </svg>
  );
}

/* ═════════════ 橫剖面（深度向） ═════════════ */
export function SideView({ hover, setHover }: ViewProps) {
  const h = (id: string) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    onClick: () => setHover(id),
    style: { cursor: "pointer" as const },
  });

  return (
    <svg viewBox="0 0 480 340" className="w-full" style={{ fontFamily: "var(--font-serif-tc)" }}>
      <line x1="40" y1="310" x2="440" y2="310" stroke="#9b8b78" strokeWidth="1" />

      {/* 屋頂側面輪廓（從側邊看過去：棟在頂一點，屋頂斜向兩側） */}
      <path
        d="M60,150 L240,50 L420,150"
        fill="none"
        stroke="#9b8b78"
        strokeWidth="1"
      />
      {/* 屋頂平面（側視為一面斜平) */}
      <polygon
        points="60,150 240,50 420,150"
        fill="#d4b871"
        fillOpacity="0.12"
      />

      {/* 榱（椽） — 側視為從屋脊向兩側斜下的細線群 */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={"c" + i}
          x1="240"
          y1="50"
          x2={60 + i * 60}
          y2={150 + ((Math.abs(3 - i) - 3) * 0)}
          stroke={STROKE("cui", hover, "#9b8b78")}
          strokeWidth={hover === "cui" ? 2 : 1}
          opacity="0.55"
          {...h("cui")}
        />
      ))}

      {/* 棟／甍 — 側視為一個短線（垂直於紙面的棟，看起來像一條橫線） */}
      <line
        x1="228"
        y1="48"
        x2="252"
        y2="48"
        stroke={STROKE("dong", hover, "#3a2c1f")}
        strokeWidth="9"
        strokeLinecap="round"
        {...h("dong")}
      />

      {/* 梁 — 側視（橫剖面）水平線貫穿房子中段 */}
      <rect
        x="80"
        y="152"
        width="320"
        height="10"
        rx="2"
        fill={FILL("liang", hover, "#58493a")}
        {...h("liang")}
      />
      <rect
        x="80"
        y="184"
        width="320"
        height="6"
        rx="1"
        fill={FILL("liang", hover, "#8a7560")}
        opacity="0.65"
        {...h("liang")}
      />

      {/* 梲 — 在梁中央立短柱頂住棟 */}
      <rect
        x="234"
        y="90"
        width="12"
        height="62"
        rx="2"
        fill={FILL("zhuo", hover, "#8a7560")}
        {...h("zhuo")}
      />

      {/* 楹 — 兩根主柱 */}
      <rect
        x="96"
        y="160"
        width="16"
        height="148"
        rx="2"
        fill={FILL("ying", hover, "#58493a")}
        {...h("ying")}
      />
      <rect
        x="368"
        y="160"
        width="16"
        height="148"
        rx="2"
        fill={FILL("ying", hover, "#58493a")}
        {...h("ying")}
      />

      {/* 枅（斗栱）— 側視層層方木堆疊 */}
      <g {...h("ji")}>
        <rect x="86" y="140" width="36" height="4" fill={FILL("ji", hover, "#a08570")} />
        <rect x="82" y="132" width="44" height="4" fill={FILL("ji", hover, "#b89375")} />
        <rect x="78" y="124" width="52" height="4" fill={FILL("ji", hover, "#a08570")} />
      </g>
      <g {...h("ji")}>
        <rect x="358" y="140" width="36" height="4" fill={FILL("ji", hover, "#a08570")} />
        <rect x="354" y="132" width="44" height="4" fill={FILL("ji", hover, "#b89375")} />
        <rect x="350" y="124" width="52" height="4" fill={FILL("ji", hover, "#a08570")} />
      </g>

      {/* 杙/栭 — 夾在斗栱縫隙的小木塊 */}
      <rect x="100" y="144" width="6" height="8" fill={FILL("yi", hover, "#c4a770")} {...h("yi")} />
      <rect x="372" y="144" width="6" height="8" fill={FILL("yi", hover, "#c4a770")} {...h("yi")} />

      <rect x="70" y="306" width="340" height="6" rx="1" fill="#9b8b78" opacity="0.5" />

      {/* 標籤 */}
      <text x="240" y="34" textAnchor="middle" fontSize="10" fill={STROKE("dong", hover, "#58493a")} fontWeight={hover === "dong" ? 700 : 500} letterSpacing="2">棟／甍 ⦻</text>
      <text x="255" y="126" fontSize="9" fill={STROKE("zhuo", hover, "#9b8b78")}>梲</text>
      <text x="72" y="160" textAnchor="end" fontSize="9" fill={STROKE("liang", hover, "#58493a")}>梁</text>
      <text x="84" y="246" textAnchor="end" fontSize="9" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="396" y="246" fontSize="9" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="62" y="128" textAnchor="end" fontSize="9" fill={STROKE("ji", hover, "#a08570")}>枅</text>
      <text x="58" y="66" textAnchor="end" fontSize="9" fill={STROKE("cui", hover, "#9b8b78")}>榱</text>

      <text x="440" y="328" textAnchor="end" fontSize="8" fill="#9b8b78" letterSpacing="2">橫剖面 · 棟為紙面垂直 ⦻</text>
    </svg>
  );
}

/* ═════════════ 俯視 ═════════════ */
export function TopView({ hover, setHover }: ViewProps) {
  const h = (id: string) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    onClick: () => setHover(id),
    style: { cursor: "pointer" as const },
  });

  return (
    <svg viewBox="0 0 480 340" className="w-full" style={{ fontFamily: "var(--font-serif-tc)" }}>
      {/* 屋頂外輪廓 (俯視為矩形) */}
      <rect
        x="50"
        y="40"
        width="380"
        height="260"
        fill="#d4b871"
        fillOpacity="0.08"
        stroke="#9b8b78"
        strokeWidth="0.8"
      />

      {/* 屋脊（棟）— 俯視為水平中線 */}
      <line
        x1="50"
        y1="170"
        x2="430"
        y2="170"
        stroke={STROKE("dong", hover, "#3a2c1f")}
        strokeWidth={hover === "dong" ? 6 : 4}
        {...h("dong")}
      />

      {/* 榱（椽）— 俯視為由屋脊向上、向下的平行線群（屋頂兩斜坡） */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <g key={"cu" + i}>
          <line
            x1={70 + i * 42}
            y1="170"
            x2={70 + i * 42}
            y2="45"
            stroke={STROKE("cui", hover, "#9b8b78")}
            strokeWidth={hover === "cui" ? 1.5 : 0.8}
            opacity="0.65"
            {...h("cui")}
          />
          <line
            x1={70 + i * 42}
            y1="170"
            x2={70 + i * 42}
            y2="295"
            stroke={STROKE("cui", hover, "#9b8b78")}
            strokeWidth={hover === "cui" ? 1.5 : 0.8}
            opacity="0.65"
            {...h("cui")}
          />
        </g>
      ))}

      {/* 梁 — 俯視為橫向連結兩楹的粗線，位置與棟平行但稍偏移 */}
      <rect
        x="80"
        y="164"
        width="320"
        height="4"
        fill={FILL("liang", hover, "#58493a")}
        opacity="0.7"
        {...h("liang")}
      />

      {/* 楹（柱）— 俯視為圓點，位於四角（簡化為左右兩對） */}
      {[
        { x: 90, y: 100 },
        { x: 390, y: 100 },
        { x: 90, y: 240 },
        { x: 390, y: 240 },
      ].map((p, i) => (
        <circle
          key={"y" + i}
          cx={p.x}
          cy={p.y}
          r={hover === "ying" ? 10 : 7}
          fill={FILL("ying", hover, "#58493a")}
          {...h("ying")}
        />
      ))}

      {/* 梲 — 俯視為屋脊中央一點（因短柱立於梁上頂棟） */}
      <circle
        cx="240"
        cy="170"
        r={hover === "zhuo" ? 7 : 5}
        fill={FILL("zhuo", hover, "#8a7560")}
        {...h("zhuo")}
      />

      {/* 枅 — 柱頂的方塊 */}
      {[
        { x: 84, y: 94 },
        { x: 384, y: 94 },
        { x: 84, y: 234 },
        { x: 384, y: 234 },
      ].map((p, i) => (
        <rect
          key={"j" + i}
          x={p.x}
          y={p.y}
          width="12"
          height="12"
          fill={FILL("ji", hover, "#a08570")}
          {...h("ji")}
        />
      ))}

      {/* 杙/栭 — 細小點散佈斗栱區 */}
      {[
        { x: 100, y: 110 },
        { x: 400, y: 110 },
        { x: 100, y: 250 },
        { x: 400, y: 250 },
      ].map((p, i) => (
        <rect
          key={"i" + i}
          x={p.x}
          y={p.y}
          width="4"
          height="4"
          fill={FILL("yi", hover, "#c4a770")}
          {...h("yi")}
        />
      ))}

      {/* 標籤 */}
      <text x="240" y="162" textAnchor="middle" fontSize="9" fill={STROKE("dong", hover, "#58493a")} fontWeight={hover === "dong" ? 700 : 500}>棟（屋脊）</text>
      <text x="40" y="170" textAnchor="end" fontSize="8" fill="#9b8b78">北</text>
      <text x="90" y="88" textAnchor="middle" fontSize="8" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="390" y="88" textAnchor="middle" fontSize="8" fill={STROKE("ying", hover, "#58493a")}>楹</text>
      <text x="440" y="328" textAnchor="end" fontSize="8" fill="#9b8b78" letterSpacing="2">俯視 · Top View</text>
    </svg>
  );
}
