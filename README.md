# Handoff：郁離子選 教學網站

## Overview
這是一個高中國文《郁離子選》（第二冊第八課）的互動式教學網站，涵蓋〈魯般〉與〈鄙人學蓋〉兩篇。
網站定位為「圖像化歸納站」——學生已有課本與注釋，本站聚焦視覺化整理、互動圖解與自學複習測驗。

## About the Design Files
`郁離子選.html` 是在 HTML + React (Babel inline) 環境中製作的**高擬真設計原型**，
展示完整的視覺風格、互動行為與內容結構。
開發任務是將此原型**移植到目標程式碼庫**（React / Next.js 等），
使用既有的框架慣例與 design system——而非直接部署此 HTML 檔案。

## Fidelity
**High-fidelity（高擬真）**：顏色、字體、間距、動畫、互動皆為最終設計。
開發者應依照原型像素級還原，並套用專案既有的 component library 與 styling 方案。

---

## Screens / Views

### 1. 導讀（Hero）
- **用途**：介紹作者與兩篇故事，提供快速進入各篇的入口
- **Layout**：全螢幕高度，垂直置中，最大寬度 820px
- **Components**：
  - 課程標籤 pill（border: 1px solid gold, border-radius: 20px, color: #a07828）
  - 主標題「郁離子選」serif 字體，font-size clamp(54px,8vw,88px), letter-spacing: 10px
  - 副標「明·劉基著」font-size: 18px, color: #7a6a55
  - 網站定位說明文字（font-size: 15px）
  - 兩篇入口卡：grid 2 欄，gap 18px，最大寬 640px，hover 陰影 0 10px 32px rgba(0,0,0,0.1)
  - 作者簡介卡：white 背景，圓角 16px，flex 排列（頭像方塊 + 文字）

### 2. 魯般（House Page）
- **用途**：歸納〈魯般〉的故事脈絡、比喻對照、房屋部件圖解
- **Layout**：最大寬度 1000px，白色背景，padding 100px 0
- **Sub-sections**：
  1. **故事脈絡**：3 欄 grid，紅色系背景卡（bg: #fff5f3, border-left: 5px solid #8b2012）
  2. **比喻對照表**：3 欄 grid（比喻詞 → 箭頭 → 含義），交替背景
  3. **房屋部件 SVG 互動圖**（見下方詳述）

#### 房屋 SVG 圖解（核心互動）
- SVG viewBox="0 0 450 310"，呈現傳統中式建築側面剖面
- 可互動部件（hover/click）：
  - **棟/甍**：水平線段，y=52，stroke-width 8，顏色 #6b2d0e
  - **梁**：rect x=90 y=112 w=270 h=12，fill #8b4513
  - **梲**：rect x=242 y=70 w=16 h=43（梁上短柱）
  - **枅（斗栱）**：path 梯形，兩側各一，fill #9b6633
  - **楹（柱）**：rect 左右各一，w=18 h=162，fill #6b4226
  - **榱/椽**：多條斜線，左右各 6 條，從屋脊延伸至屋簷
  - **杙/栭**：小 rect，梁內側左右各一，fill #b8860b
- **互動效果**：hover 或 click 任一部件 → fill 變為 #e05a40 + 右側說明卡出現
- **說明卡**：bg #8b2012，白字，顯示部件名稱、注音、說明文字（animation: fadeIn 0.2s）
- **部件清單**：7 個按鈕格子（2 欄 grid），hover 同步高亮 SVG
- **用材哲學對照表**：金色系背景，6 列（大/小/曲/直/長/短）→ 木料 → 用才比喻

### 3. 鄙人學蓋（Farm Page）
- **用途**：歸納〈鄙人學蓋〉的論述結構、時間軸、人物對比、農作物說明
- **Layout**：最大寬度 1000px，米黃色背景（#faf6ef）
- **Sub-sections**：
  1. **論述結構**：3 欄 grid（①鄙人故事 ②漢之老郎 ③善農者+名言）
  2. **鄙人時間軸**：垂直 timeline，grid 3 欄（時間 | 圓點+線 | 內容卡）
  3. **鄙人 vs 善農者對比**：2 欄，左紅右綠，各列出 4 個重點 + 引文
  4. **稻 vs 黍比較**：2 欄卡片，分別說明生長環境與文中意義
  5. **旱斯具舟視覺化**：深色背景（#1c1509），2 欄圖示卡 + 說明文字

### 4. 主題統整（Themes Page）
- **用途**：4 大主題卡（點開展示現代連結）+ 兩篇對照表 + 少子化議題
- **Layout**：深色背景 #1c1509，最大寬 960px
- **主題卡**：2x2 grid，bg rgba(255,255,255,0.05)，hover 加亮，click 展開「現代連結」
- **對照表**：table，6 列，3 欄（項目/魯般/鄙人），深色主題
- **少子化議題**：漸層背景，2 欄卡片 + 總結 pill

### 5. 小測驗（Quiz Page）
- **用途**：10 題單選題，答題後顯示解析，完成後顯示成績
- **Layout**：白色背景，最大寬 720px，單題卡片式
- **題目卡**：bg #faf6ef，border-radius 22px，padding 40px 44px
- **進度條**：細線條，gold 色填充，transition width 0.4s
- **選項按鈕**：
  - 未答：bg rgba(28,21,9,0.04)，hover 加深
  - 正確：bg var(--green-light)，border green，前綴 ✓
  - 錯誤：bg var(--red-light)，border red，前綴 ✕
- **解析框**：gold-light 背景，答題後 fadeIn 顯示
- **成績頁**：大數字分數 + emoji + 10 格答題回顧 grid

---

## Design Tokens

### Colors
```
--bg:         #faf6ef   （米黃背景）
--ink:        #1c1509   （主要文字）
--ink2:       #4a3c2a   （次要文字）
--ink3:       #7a6a55   （輔助文字）
--red:        #8b2012   （魯般主色）
--red-b:      #c0392b
--red-light:  #fff5f3
--red-mid:    #f0cac5
--green:      #2d5a27   （鄙人學蓋主色）
--green-light:#f0f7ee
--green-mid:  #c2dfc0
--gold:       #a07828   （金色強調）
--gold-light: #fdf4e0
--white:      #ffffff
```

### Typography
```
--serif:  'Noto Serif TC', serif     （標題、原文、強調）
--sans:   'Noto Sans TC', sans-serif （內文、UI）

主標題：font-size clamp(54px,8vw,88px), weight 900, letter-spacing 10px
節標題：font-size 48px, weight 900, letter-spacing 8px
小標籤：font-size 11-12px, letter-spacing 2-3px, weight 600
內文：  font-size 14-15px, line-height 1.8
```

### Spacing & Radius
```
Section padding:    100px 0
Container max-w:    820px（導讀）/ 1000px（魯般/鄙人）/ 960px（主題）/ 720px（測驗）
Card border-radius: 16-22px
Pill border-radius: 20px
Button radius:      12px
```

### Animations
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
/* 使用時機：主題卡展開、解析框、SVG tooltip */
transition: all 0.18-0.25s ease;  /* hover 狀態切換 */
```

---

## Interactions & Behavior

| 元素 | 行為 |
|------|------|
| 導覽列按鈕 | click → scrollIntoView + setActive |
| IntersectionObserver | 捲動時自動更新 active 導覽項（threshold 0.2）|
| SVG 房屋部件 | onMouseEnter/click → setHover → 部件變色 + 說明卡 fadeIn |
| 部件清單按鈕 | hover → 同步高亮 SVG 對應部件 |
| 主題卡 | click → toggle 展開「現代連結」文字（fadeIn） |
| 測驗選項 | click → 鎖定選擇 → 顯示正確/錯誤色 + 解析框 |
| 進度條 | 答完一題 → width 更新（CSS transition） |
| 成績頁 | 顯示分數 emoji、10 格回顧、再做一次/回導讀 按鈕 |
| Tweaks 面板 | 接收 postMessage __activate_edit_mode 顯示 |

---

## State Management

```
App:
  active: string          // 當前可見 section id
  tweaks: boolean         // Tweaks 面板開關

HouseDiagram:
  hover: string | null    // 當前 hover 的部件 id

ThemesPage:
  open: number | null     // 展開的主題卡 index

QuizPage:
  cur: number             // 當前題號（0-9）
  sel: number | null      // 已選答案 index
  answers: number[]       // 歷史答案
  done: boolean           // 是否完成全部題目
```

---

## Files
- `郁離子選.html` — 完整設計原型（React + Babel inline，單一 HTML 檔）

---

## Notes for Developer
1. SVG 房屋圖是本站最複雜的互動元素，建議拆成獨立 component（`HouseDiagram.tsx`）
2. 測驗題目資料（QUIZ array）與主題資料（THEMES array）建議抽成 `data/` 資料夾
3. 深色/淺色頁面交替（魯般白底→鄙人米底→主題深色→測驗白底），需注意 section 背景切換
4. 課文內容（真實原文）已嵌入原型，移植時請保留完整文字，不得更動
5. 測驗解析（exp 欄位）與題目（opts）請完整保留，這是教學核心內容
