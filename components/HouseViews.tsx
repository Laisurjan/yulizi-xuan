import type { ReactNode } from "react";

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

/* ═════════════ 立體軸測剖視（Axonometric） ═════════════ */
/* 以等角投影呈現抬梁式木構架的縱深與體積，木料以三面光影表現立體，
   各部件可 hover / click 高亮，對應右側深度卡。 */
type Pal = { t: string; l: string; r: string };

const PAL: Record<string, Pal> = {
  dong:  { t: "#6b5240", l: "#4a3829", r: "#33261b" }, // 棟（最重、最深）
  liang: { t: "#7a6553", l: "#5c4a3a", r: "#44362a" }, // 梁
  ying:  { t: "#8a6c52", l: "#6b4f3a", r: "#503a2b" }, // 楹（柱）
  zhuo:  { t: "#a8917a", l: "#8a7560", r: "#6d5b48" }, // 梲（短柱）
  ji:    { t: "#bfa98f", l: "#a08570", r: "#7e6753" }, // 枅（斗栱臂）
  cui:   { t: "#cdb393", l: "#b89c7a", r: "#9a8163" }, // 榱（椽）
  yi:    { t: "#dcc596", l: "#c4a770", r: "#a48a58" }, // 杙／栭（小斗）
  stone: { t: "#ece2cd", l: "#d8ccb2", r: "#c2b496" }, // 臺基
};
const HI: Pal = { t: "#d6685c", l: "#c2564a", r: "#a8473c" }; // hover 朱紅

export function AxonView({
  hover,
  setHover,
  explode = 0,
}: ViewProps & { explode?: number }) {
  const els: ReactNode[] = [];
  let k = 0;
  const FX = 0.95, FY = 0.5, CX = 240, CY = 240;
  const ex = Math.max(0, Math.min(1, explode));

  // 分解視圖：各構層抬升量（由上而下遞減，拉開後可見堆疊邏輯）
  const LIFT = { roof: 92, dong: 64, zhuo: 46, liang: 30, bracket: 14, ying: 0 } as const;

  const ptn = (x: number, y: number, z: number): [number, number] => [
    CX + (x - z) * FX,
    CY + (x + z) * FY - y,
  ];
  const pj = (x: number, y: number, z: number) => {
    const [a, b] = ptn(x, y, z);
    return `${a.toFixed(1)},${b.toFixed(1)}`;
  };
  const hand = (id: string) =>
    id
      ? {
          onMouseEnter: () => setHover(id),
          onMouseLeave: () => setHover(null),
          onClick: () => setHover(id),
          style: { cursor: "pointer" as const },
        }
      : {};
  // 聚焦：hover 某部件時，其餘構件淡出
  const gop = (id: string) => (hover ? (id === hover ? 1 : id === "" ? 0.55 : 0.3) : 1);

  // 立方木料：畫出可見的「前面 / 右面 / 頂面」三面光影；lift 為分解抬升
  const box = (
    id: string,
    x: number, y: number, z: number,
    w: number, h: number, d: number,
    palKey: keyof typeof PAL,
    lift = 0
  ) => {
    const c = hover === id && id ? HI : PAL[palKey];
    const yy = y + lift * ex;
    const x1 = x + w, y1 = yy + h, z1 = z + d;
    const top   = [pj(x, y1, z), pj(x1, y1, z), pj(x1, y1, z1), pj(x, y1, z1)].join(" ");
    const right = [pj(x1, yy, z), pj(x1, y1, z), pj(x1, y1, z1), pj(x1, yy, z1)].join(" ");
    const front = [pj(x, yy, z1), pj(x, y1, z1), pj(x1, y1, z1), pj(x1, yy, z1)].join(" ");
    els.push(
      <g key={k++} opacity={gop(id)} {...hand(id)}>
        <polygon points={front} fill={c.l} stroke="rgba(0,0,0,0.18)" strokeWidth={0.6} strokeLinejoin="round" />
        <polygon points={right} fill={c.r} stroke="rgba(0,0,0,0.18)" strokeWidth={0.6} strokeLinejoin="round" />
        <polygon points={top}   fill={c.t} stroke="rgba(0,0,0,0.18)" strokeWidth={0.6} strokeLinejoin="round" />
      </g>
    );
  };

  const rafter = (z: number, dir: 1 | -1) => {
    const on = hover === "cui";
    const L = LIFT.roof * ex;
    els.push(
      <line
        key={k++}
        x1={ptn(0, 187 + L, z)[0]} y1={ptn(0, 187 + L, z)[1]}
        x2={ptn(98 * dir, 150 + L, z)[0]} y2={ptn(98 * dir, 150 + L, z)[1]}
        stroke={on ? "#b8564a" : "#a8906c"}
        strokeWidth={on ? 3.4 : 2.4}
        strokeLinecap="round"
        opacity={gop("cui")}
        {...hand("cui")}
      />
    );
  };

  // 帶引線的標籤：紅點標出部件、引線拉到空白處的文字
  const label = (
    id: string, wx: number, wy: number, wz: number,
    tx: number, ty: number, text: string,
    anchor: "start" | "middle" | "end" = "middle",
    lift = 0
  ) => {
    const [px, py] = ptn(wx, wy + lift * ex, wz);
    const on = hover === id;
    els.push(
      <g key={k++} opacity={hover && !on ? 0.35 : 1} {...hand(id)}>
        <line x1={px} y1={py} x2={tx} y2={ty} stroke={on ? "#b8564a" : "#c9bba8"} strokeWidth={0.8} />
        <circle cx={px} cy={py} r={2} fill="#b8564a" />
        <text
          x={tx} y={ty}
          fontSize="12" textAnchor={anchor}
          fill={on ? "#b8564a" : "#58493a"}
          fontWeight={on ? 700 : 600}
          style={{ letterSpacing: "1px" }}
        >
          {text}
        </text>
      </g>
    );
  };

  // 一柱頭：大斗(栭) + 十字斗栱(枅) + 簷端散斗(杙)
  const bracketSet = (cx: number, cz: number) => {
    const L = LIFT.bracket;
    box("yi", cx - 9, 110, cz - 9, 18, 12, 18, "yi", L);          // 大斗（栭）
    box("ji", cx - 24, 122, cz - 6, 48, 8, 12, "ji", L);          // 橫栱（沿 x）
    box("ji", cx - 6, 122, cz - 24, 12, 8, 48, "ji", L);          // 縱栱（沿 z）
    box("yi", cx - 26, 130, cz - 5, 10, 6, 10, "yi", L);          // 散斗（杙）兩端
    box("yi", cx + 16, 130, cz - 5, 10, 6, 10, "yi", L);
  };

  const column = (cx: number, cz: number) => box("ying", cx - 8, 0, cz - 8, 16, 110, 16, "ying", LIFT.ying);

  // ── 依「由後往前、由低到高」順序堆疊，確保前景正確遮擋 ──
  // 臺基
  box("", -104, -10, -96, 208, 10, 192, "stone");

  // 後排（z = -75）
  column(-75, -75); column(75, -75);
  bracketSet(-75, -75); bracketSet(75, -75);
  box("liang", -75, 130, -83, 150, 14, 16, "liang", LIFT.liang);  // 後梁
  box("zhuo", -6, 144, -81, 12, 32, 12, "zhuo", LIFT.zhuo);       // 後梲

  // 棟（屋脊，貫穿縱深）
  box("dong", -7, 176, -92, 14, 12, 184, "dong", LIFT.dong);

  // 屋面薄板（兩坡，半透明示意瓦面覆蓋範圍）
  {
    const L = LIFT.roof * ex;
    const slopeOp = hover ? (hover === "cui" ? 0.16 : 0.04) : 0.1;
    ([-1, 1] as const).forEach((dir) => {
      const pts = [
        pj(0, 188 + L, -88), pj(0, 188 + L, 88),
        pj(98 * dir, 151 + L, 88), pj(98 * dir, 151 + L, -88),
      ].join(" ");
      els.push(
        <polygon key={k++} points={pts} fill="#d4b871" opacity={slopeOp}
          style={{ pointerEvents: "none" }} />
      );
    });
  }

  // 椽（榱）兩坡 + 簷桁
  [-84, -56, -28, 0, 28, 56, 84].forEach((z) => { rafter(z, -1); rafter(z, 1); });
  ([-1, 1] as const).forEach((dir) => {
    const L = LIFT.roof * ex;
    els.push(
      <line key={k++}
        x1={ptn(98 * dir, 150 + L, -88)[0]} y1={ptn(98 * dir, 150 + L, -88)[1]}
        x2={ptn(98 * dir, 150 + L, 88)[0]} y2={ptn(98 * dir, 150 + L, 88)[1]}
        stroke="#9a8163" strokeWidth={2} opacity={0.85 * gop("cui")} style={{ pointerEvents: "none" }} />
    );
  });

  // 前排（z = +75）
  box("zhuo", -6, 144, 69, 12, 32, 12, "zhuo", LIFT.zhuo);        // 前梲
  box("liang", -75, 130, 67, 150, 14, 16, "liang", LIFT.liang);   // 前梁
  bracketSet(-75, 75); bracketSet(75, 75);
  column(-75, 75); column(75, 75);

  // 分解時的對位虛線：標出每一層「原本扣合」的接點，顯示堆疊關係
  if (ex > 0.02) {
    const guide = (x: number, z: number, yTop: number, lTop: number, yBot: number, lBot: number) => {
      const a = ptn(x, yTop + lTop * ex, z);
      const b = ptn(x, yBot + lBot * ex, z);
      els.push(
        <g key={k++} style={{ pointerEvents: "none" }} opacity={0.55 * ex}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}
            stroke="#b8564a" strokeWidth={1} strokeDasharray="3 3" />
          <circle cx={a[0]} cy={a[1]} r={1.6} fill="#b8564a" />
          <circle cx={b[0]} cy={b[1]} r={1.6} fill="#b8564a" />
        </g>
      );
    };
    guide(0, 0, 187, LIFT.roof, 188, LIFT.dong);        // 榱 ↘ 棟
    guide(0, 75, 176, LIFT.dong, 176, LIFT.zhuo);       // 棟 ↘ 梲
    guide(0, 75, 144, LIFT.zhuo, 144, LIFT.liang);      // 梲 ↘ 梁
    guide(-75, 75, 130, LIFT.liang, 130, LIFT.bracket); // 梁 ↘ 枅
    guide(75, 75, 130, LIFT.liang, 130, LIFT.bracket);
    guide(-75, 75, 110, LIFT.bracket, 110, 0);          // 栭 ↘ 楹
    guide(75, 75, 110, LIFT.bracket, 110, 0);
  }

  // 標籤（帶引線，置於空白處；分解時跟著構件抬升）
  label("dong", 0, 188, -10, 240, 24, "棟／甍", "middle", LIFT.dong);
  label("zhuo", 0, 168, 75, 128, 92, "梲", "end", LIFT.zhuo);
  label("ying", -75, 36, 75, 44, 258, "楹", "end");
  label("ji", -75, 128, 75, 42, 150, "枅", "end", LIFT.bracket);
  label("liang", -40, 135, 75, 96, 212, "梁", "end", LIFT.liang);
  label("yi", 75, 118, 75, 300, 186, "栭／杙", "start", LIFT.bracket);
  label("cui", 60, 168, 84, 392, 86, "榱", "start", LIFT.roof);

  // 分解時畫面向上長高，viewBox 跟著擴張，保持完整可見
  const y0 = -112 * ex;
  const vh = 372 + 112 * ex;

  return (
    <svg viewBox={`0 ${y0} 480 ${vh}`} className="w-full" style={{ fontFamily: "var(--font-serif-tc)" }}>
      {els}
      <text x="440" y="366" textAnchor="end" fontSize="8" fill="#9b8b78" letterSpacing="2">
        {ex > 0.5 ? "分解視圖 · Exploded" : "立體軸測剖視 · Axonometric"}
      </text>
    </svg>
  );
}
