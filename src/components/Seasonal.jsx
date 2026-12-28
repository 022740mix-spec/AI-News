import { useEffect, useRef, useState } from "react";
import { ACCENT_PRESETS } from "../constants.js";

function getSeason(accent) {
  return ACCENT_PRESETS.find(p => p.id === accent)?.season ?? null;
}

/* クリスマス固有の要素（サンタのソリ、モミの木の星・オーナメント）は
   12月1日〜12月25日（閲覧者のローカル日付）のみ。冬テーマ自体（雪・モミ）は残す。 */
function isChristmasSeason(now = new Date()) {
  return now.getMonth() === 11 && now.getDate() >= 1 && now.getDate() <= 25;
}

/* ══════════════════════════════════════════════════════════════
   側面シーン（多層 SVG）
   遠景・中景・近景の層を重ねて奥行きを出す。モチーフは従来を踏襲:
   春=桜の枝、夏=竹、秋=紅葉の枝、冬=モミの木。
   ══════════════════════════════════════════════════════════════ */

function SeasonalScene({ accent }) {
  const season = getSeason(accent);
  if (!season) return null;
  const scenes = {
    spring: SpringScene,
    summer: SummerScene,
    autumn: AutumnScene,
    winter: WinterScene,
  };
  const Scene = scenes[season];
  if (!Scene) return null;
  return (
    <div className="seasonal-scene-wrap" aria-hidden="true">
      <Scene side="left" />
      <Scene side="right" />
    </div>
  );
}

/* 桜の花一輪（5枚の花弁＋中心） */
function Blossom({ cx, cy, r, fill, opacity = 0.85 }) {
  return (
    <g opacity={opacity}>
      {[0, 72, 144, 216, 288].map(a => (
        <ellipse
          key={a}
          cx={cx}
          cy={cy - r * 0.72}
          rx={r * 0.52}
          ry={r * 0.82}
          fill={fill}
          transform={`rotate(${a} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.26} fill="#f59e0b" opacity="0.65" />
    </g>
  );
}

function SpringScene({ side }) {
  const flip = side === "right" ? "scale(-1, 1)" : "";
  const fills = ["#fff5f7", "#fce7f3", "#fecdd3", "#ffffff", "#fbcfe8"];
  return (
    <svg className={`seasonal-scene seasonal-scene--${side}`} viewBox="0 0 120 400" xmlns="http://www.w3.org/2000/svg" style={{ transform: flip }}>
      {/* 遠景：淡い枝と花の霞 */}
      <g opacity="0.4">
        <path d="M-16 400 Q42 312, 32 234 Q24 176, 50 116 Q60 84, 52 40" stroke="#a98a68" strokeWidth="1.8" fill="none" opacity="0.55" />
        {[[52, 40], [50, 116], [34, 232], [42, 300], [58, 170]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={9 + (i % 3) * 3} fill={fills[i % 5]} opacity="0.35" />
        ))}
      </g>
      {/* 中景：副枝 */}
      <g opacity="0.65">
        <path d="M36 108 Q66 92, 78 58" stroke="#8B6F47" strokeWidth="1.8" fill="none" opacity="0.5" />
        <path d="M22 226 Q52 208, 64 176" stroke="#8B6F47" strokeWidth="1.6" fill="none" opacity="0.45" />
        {[[78, 56], [64, 174], [46, 130]].map(([cx, cy], i) => (
          <Blossom key={i} cx={cx} cy={cy} r={5.5} fill={fills[(i + 1) % 5]} opacity="0.6" />
        ))}
      </g>
      {/* 近景：主枝と花房 */}
      <g>
        <path d="M-10 400 Q30 300, 20 220 Q10 160, 40 100 Q55 60, 45 20" stroke="#8B6F47" strokeWidth="3" fill="none" opacity="0.4" />
        <path d="M40 100 Q70 80, 80 50" stroke="#8B6F47" strokeWidth="2" fill="none" opacity="0.32" />
        <path d="M20 220 Q55 200, 65 170" stroke="#8B6F47" strokeWidth="2" fill="none" opacity="0.28" />
        {[[45, 18, 8], [80, 48, 7], [65, 168, 7.5], [42, 98, 6], [28, 218, 6.5], [55, 140, 5.5], [70, 85, 5], [35, 280, 6], [50, 60, 5], [38, 180, 5.5]].map(([cx, cy, r], i) => (
          <Blossom key={i} cx={cx} cy={cy} r={r} fill={fills[i % 5]} opacity={0.55 + (i % 3) * 0.12} />
        ))}
        {/* つぼみ */}
        {[[58, 30], [72, 66], [48, 200], [30, 250]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.4" fill="#f472b6" opacity="0.55" />
        ))}
      </g>
    </svg>
  );
}

/* 竹の葉（細長い尖り葉） */
function BambooLeaf({ x, y, len = 20, angle = -25, fill = "#22c55e", opacity = 0.5 }) {
  return (
    <path
      d={`M0 0 Q ${len * 0.5} ${-len * 0.24} ${len} 0 Q ${len * 0.5} ${len * 0.15} 0 0 Z`}
      fill={fill}
      opacity={opacity}
      transform={`translate(${x} ${y}) rotate(${angle})`}
    />
  );
}

function SummerScene({ side }) {
  const flip = side === "right" ? "scale(-1, 1)" : "";
  return (
    <svg className={`seasonal-scene seasonal-scene--${side}`} viewBox="0 0 120 400" xmlns="http://www.w3.org/2000/svg" style={{ transform: flip }}>
      {/* 遠景：淡い竹 */}
      <g opacity="0.35">
        <line x1="86" y1="400" x2="82" y2="30" stroke="#16a34a" strokeWidth="2.4" opacity="0.5" />
        {[110, 200, 290].map((y, i) => (
          <line key={i} x1="84" y1={y} x2="88" y2={y} stroke="#16a34a" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
        ))}
        <BambooLeaf x={82} y={70} len={17} angle={-35} opacity={0.4} />
        <BambooLeaf x={82} y={150} len={15} angle={155} opacity={0.35} />
        <BambooLeaf x={83} y={240} len={16} angle={-30} opacity={0.4} />
      </g>
      {/* 中景：細い竹 */}
      <g opacity="0.6">
        <line x1="58" y1="400" x2="54" y2="46" stroke="#22c55e" strokeWidth="2.6" opacity="0.4" />
        {[130, 220, 310].map((y, i) => (
          <line key={i} x1="56" y1={y} x2="60" y2={y} stroke="#16a34a" strokeWidth="3.4" opacity="0.4" strokeLinecap="round" />
        ))}
        <BambooLeaf x={54} y={96} len={19} angle={-28} opacity={0.45} />
        <BambooLeaf x={54} y={190} len={17} angle={160} opacity={0.4} />
        <BambooLeaf x={55} y={280} len={18} angle={-32} opacity={0.45} />
      </g>
      {/* 近景：主竹と葉房 */}
      <g>
        <line x1="28" y1="400" x2="23" y2="8" stroke="#16a34a" strokeWidth="3.4" opacity="0.3" />
        {[76, 156, 236, 316].map((y, i) => (
          <line key={i} x1="26" y1={y} x2="30" y2={y} stroke="#15803d" strokeWidth="4.4" opacity="0.3" strokeLinecap="round" />
        ))}
        {[[23, 58, -24], [23, 60, 168], [24, 148, -30], [24, 150, 158], [25, 228, -20], [25, 308, -28], [25, 310, 164]].map(([x, y, a], i) => (
          <BambooLeaf key={i} x={x} y={y} len={19 + (i % 3) * 3} angle={a} opacity={0.28 + (i % 3) * 0.07} />
        ))}
      </g>
    </svg>
  );
}

/* 紅葉一枚（5裂の星型シルエット） */
const MOMIJI_UNIT_POINTS = "0,-1 0.16,-0.5 0.52,-0.68 0.4,-0.26 0.88,-0.2 0.48,0.08 0.72,0.42 0.3,0.3 0.22,0.78 0.05,0.38 0,0.95 -0.05,0.38 -0.22,0.78 -0.3,0.3 -0.72,0.42 -0.48,0.08 -0.88,-0.2 -0.4,-0.26 -0.52,-0.68 -0.16,-0.5";
function MomijiLeaf({ x, y, s = 10, fill = "#dc2626", opacity = 0.8, rot = 0 }) {
  const points = MOMIJI_UNIT_POINTS.split(" ")
    .map(p => p.split(",").map(v => (Number(v) * s).toFixed(1)).join(","))
    .join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
      <polygon points={points} fill={fill} />
      <line x1="0" y1={s * 0.6} x2="0" y2={s * 1.25} stroke={fill} strokeWidth={s * 0.09} strokeLinecap="round" />
    </g>
  );
}

function AutumnScene({ side }) {
  const flip = side === "right" ? "scale(-1, 1)" : "";
  const colors = ["#dc2626", "#ea580c", "#d97706", "#ca8a04", "#b45309"];
  return (
    <svg className={`seasonal-scene seasonal-scene--${side}`} viewBox="0 0 120 400" xmlns="http://www.w3.org/2000/svg" style={{ transform: flip }}>
      {/* 遠景：淡い枝と葉 */}
      <g opacity="0.35">
        <path d="M-14 400 Q34 322, 40 252 Q44 190, 60 128 Q68 92, 62 44" stroke="#78716c" strokeWidth="1.8" fill="none" opacity="0.5" />
        {[[62, 44], [58, 128], [42, 250], [50, 320]].map(([x, y], i) => (
          <MomijiLeaf key={i} x={x} y={y} s={6} fill={colors[i % 5]} opacity={0.4} rot={i * 40} />
        ))}
      </g>
      {/* 中景：副枝 */}
      <g opacity="0.6">
        <path d="M46 128 Q72 108, 82 76" stroke="#78716c" strokeWidth="1.4" fill="none" opacity="0.45" />
        {[[82, 74], [66, 118], [52, 210]].map(([x, y], i) => (
          <MomijiLeaf key={i} x={x} y={y} s={7.5} fill={colors[(i + 2) % 5]} opacity={0.55} rot={20 + i * 55} />
        ))}
      </g>
      {/* 近景：主枝と葉 */}
      <g>
        <path d="M-5 400 Q25 320, 30 250 Q35 180, 50 120 Q60 80, 55 30" stroke="#78716c" strokeWidth="2.5" fill="none" opacity="0.3" />
        <path d="M50 120 Q75 100, 85 70" stroke="#78716c" strokeWidth="1.5" fill="none" opacity="0.22" />
        {[[55, 28, 9], [85, 68, 8], [52, 118, 8.5], [32, 248, 8], [40, 180, 7.5], [60, 300, 8.5], [25, 350, 7]].map(([x, y, s], i) => (
          <MomijiLeaf key={i} x={x} y={y} s={s} fill={colors[i % 5]} opacity={0.35 + (i % 3) * 0.09} rot={i * 35} />
        ))}
      </g>
    </svg>
  );
}

/* モミの木（層状の枝＋雪。星とオーナメントはクリスマス期間のみ） */
function FirTree({ x, y, s = 1, opacity = 1, twinkle = false, christmas = false }) {
  const ornaments = [[-10, 30, "#ef4444"], [12, 44, "#3b82f6"], [-16, 62, "#fbbf24"], [8, 78, "#ef4444"], [-4, 96, "#3b82f6"], [14, 108, "#fbbf24"]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <rect x="-3" y="118" width="6" height="16" fill="#6b4f35" opacity="0.8" />
      <polygon points="0,-54 -18,8 18,8" fill="#14532d" opacity="0.55" />
      <polygon points="0,-30 -25,42 25,42" fill="#166534" opacity="0.6" />
      <polygon points="0,-2 -33,86 33,86" fill="#14532d" opacity="0.65" />
      <polygon points="0,30 -40,122 40,122" fill="#166534" opacity="0.6" />
      {/* 枝先の雪 */}
      <g stroke="#e8f2fc" strokeWidth="2.6" strokeLinecap="round" opacity="0.55">
        <path d="M-14 2 L-4 4" />
        <path d="M6 3 L15 1" />
        <path d="M-20 36 L-8 39" />
        <path d="M10 38 L21 35" />
        <path d="M-30 80 L-14 84" />
        <path d="M16 82 L29 79" />
      </g>
      {/* てっぺんの星（クリスマス期間のみ） */}
      {christmas && (
        <polygon points="0,-66 2.4,-59 9.5,-59 3.9,-54.8 6,-48 0,-52 -6,-48 -3.9,-54.8 -9.5,-59 -2.4,-59" fill="#fbbf24" opacity="0.75" className={twinkle ? "ornament-twinkle" : undefined} />
      )}
      {/* オーナメント（クリスマス期間のみ） */}
      {christmas && ornaments.map(([ox, oy, c], i) => (
        <circle
          key={i}
          cx={ox}
          cy={oy}
          r="2.6"
          fill={c}
          opacity="0.5"
          className={twinkle ? "ornament-twinkle" : undefined}
          style={twinkle ? { animationDelay: `${i * 0.7}s` } : undefined}
        />
      ))}
    </g>
  );
}

function WinterScene({ side }) {
  const flip = side === "right" ? "scale(-1, 1)" : "";
  const christmas = isChristmasSeason();
  return (
    <svg className={`seasonal-scene seasonal-scene--${side}`} viewBox="0 0 120 400" xmlns="http://www.w3.org/2000/svg" style={{ transform: flip }}>
      {/* 遠景：小さなモミ */}
      <FirTree x={88} y={150} s={0.5} opacity={0.4} christmas={christmas} />
      <FirTree x={96} y={300} s={0.38} opacity={0.3} christmas={christmas} />
      {/* 近景：主役のモミ */}
      <FirTree x={42} y={130} s={1.05} opacity={0.95} twinkle christmas={christmas} />
      <FirTree x={30} y={300} s={0.72} opacity={0.8} twinkle christmas={christmas} />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   Canvas パーティクルエンジン
   DOM 粒子を廃し、1枚の Canvas に全粒子を描く。
   - devicePixelRatio 対応（上限2）
   - タブ非表示で rAF を止める
   - prefers-reduced-motion では静止画を1フレームだけ描く
   - 粒子数は画面幅で調整し上限を設ける（モバイルは控えめ）
   ══════════════════════════════════════════════════════════════ */

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

function isDarkTheme() {
  return document.documentElement.dataset.theme === "dark";
}

/* 風：ゆっくりうねる基本流＋周期の違う成分の重ね合わせ（突風気味の変動を含む） */
function windAt(t) {
  return 16 * Math.sin(t * 0.1) + 24 * Math.sin(t * 0.037 + 2.0) + 9 * Math.sin(t * 0.23 + 0.7);
}

const SAKURA_COLORS = ["#fbcfe8", "#f9a8d4", "#fecdd3", "#fff1f2", "#fda4af"];
const MOMIJI_COLORS = ["#dc2626", "#ea580c", "#d97706", "#b91c1c", "#f97316"];
const GINKGO_COLORS = ["#facc15", "#eab308", "#fde047"];

function createSeasonEngine(canvas, season) {
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dark = isDarkTheme();
  let w = 0;
  let h = 0;
  let raf = 0;
  let running = false;
  let destroyed = false;
  let last = performance.now();
  const start = last;
  let parts = [];
  let settled = [];
  const bumps = Array.from({ length: 30 }, (_, i) => ({
    x: ((i + 0.5) / 30) * 1.0,
    r: rand(16, 46),
    lift: rand(2, 9),
  }));

  function countFor(min, max, perPx) {
    const base = clamp(Math.round(w / perPx), min, max);
    return Math.round(base * (w < 640 ? 0.55 : 1));
  }

  function initParticles() {
    parts = [];
    settled = [];
    if (season === "winter") {
      const n = countFor(46, 140, 15);
      for (let i = 0; i < n; i++) {
        const z = Math.random();
        const layer = z < 0.45 ? 0 : z < 0.8 ? 1 : 2;
        parts.push({
          layer,
          x: Math.random() * w,
          y: Math.random() * h,
          r: [rand(0.8, 1.6), rand(1.6, 2.6), rand(2.6, 3.8)][layer],
          vy: [rand(14, 26), rand(28, 48), rand(50, 80)][layer],
          sway: rand(6, 20),
          phase: rand(0, TAU),
          swaySpeed: rand(0.4, 1.1),
          alpha: [0.4, 0.6, 0.9][layer],
        });
      }
    } else if (season === "spring") {
      const n = countFor(26, 64, 26);
      for (let i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: rand(4.5, 9),
          vy: rand(20, 44),
          rot: rand(0, TAU),
          vr: rand(-1.4, 1.4),
          flip: rand(0, TAU),
          flipSpeed: rand(1.2, 2.6),
          phase: rand(0, TAU),
          color: pick(SAKURA_COLORS),
          alpha: rand(0.5, 0.85),
          landOffset: rand(0, 9),
        });
      }
    } else if (season === "autumn") {
      const n = countFor(24, 56, 28);
      for (let i = 0; i < n; i++) {
        const ginkgo = Math.random() < 0.38;
        parts.push({
          ginkgo,
          x: Math.random() * w,
          y: Math.random() * h,
          size: rand(6, 12),
          vy: rand(26, 52),
          rot: rand(0, TAU),
          vr: rand(-1.8, 1.8),
          flip: rand(0, TAU),
          flipSpeed: rand(1.6, 3.2),
          phase: rand(0, TAU),
          color: ginkgo ? pick(GINKGO_COLORS) : pick(MOMIJI_COLORS),
          alpha: rand(0.55, 0.9),
        });
      }
    } else if (season === "summer") {
      const nf = countFor(10, 22, 64);
      for (let i = 0; i < nf; i++) {
        const x = rand(w * 0.05, w * 0.95);
        const y = rand(h * 0.15, h * 0.9);
        parts.push({
          kind: "firefly",
          x, y,
          tx: x, ty: y,
          vx: 0, vy: 0,
          r: rand(1.6, 2.6),
          phase: rand(0, TAU),
          pulseSpeed: rand(0.5, 1.1),
        });
      }
      const nm = countFor(14, 36, 34);
      for (let i = 0; i < nm; i++) {
        parts.push({
          kind: "mote",
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(0.8, 1.9),
          vy: rand(-9, -4),
          phase: rand(0, TAU),
          alpha: rand(0.1, 0.3),
        });
      }
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
    if (reduced) drawFrame(0);
  }

  /* ── 個別の描画 ── */
  function drawPetal(p, flipScale) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(flipScale, 1);
    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.92, -s * 0.55, s * 0.72, s * 0.5, 0, s);
    ctx.bezierCurveTo(-s * 0.72, s * 0.5, -s * 0.92, -s * 0.55, 0, -s);
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.globalAlpha = p.alpha * 0.45;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.55);
    ctx.bezierCurveTo(s * 0.45, -s * 0.3, s * 0.36, s * 0.3, 0, s * 0.6);
    ctx.bezierCurveTo(-s * 0.36, s * 0.3, -s * 0.45, -s * 0.3, 0, -s * 0.55);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
  }

  function drawMomiji(p, flipScale) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, flipScale);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    for (const a of [-1.0, -0.5, 0, 0.5, 1.0]) {
      const len = s * (1.05 - Math.abs(a) * 0.38);
      const wdt = s * 0.21;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(-wdt / 2, 0);
      ctx.lineTo(0, -len);
      ctx.lineTo(wdt / 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.17, 0, TAU);
    ctx.fill();
    ctx.fillRect(-s * 0.05, 0, s * 0.1, s * 0.55);
    ctx.restore();
  }

  function drawGinkgo(p, flipScale) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, flipScale);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.95);
    ctx.quadraticCurveTo(-s * 0.16, s * 0.2, -s * 0.95, -s * 0.28);
    ctx.quadraticCurveTo(-s * 0.52, -s * 0.78, 0, -s * 0.6);
    ctx.quadraticCurveTo(s * 0.52, -s * 0.78, s * 0.95, -s * 0.28);
    ctx.quadraticCurveTo(s * 0.16, s * 0.2, 0, s * 0.95);
    ctx.fill();
    ctx.restore();
  }

  function drawGround(t) {
    const elapsed = t;
    if (season === "winter") {
      const level = Math.min(1, elapsed / 28);
      ctx.save();
      ctx.fillStyle = dark ? "rgba(226, 238, 255, 0.5)" : "rgba(178, 205, 235, 0.55)";
      for (const b of bumps) {
        ctx.beginPath();
        ctx.ellipse(b.x * w, h + 3, b.r, 3 + b.lift * level + 3, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    } else if (season === "spring") {
      const level = Math.min(1, elapsed / 22 + settled.length / 200);
      ctx.save();
      ctx.fillStyle = "rgba(249, 168, 212, 0.20)";
      for (const b of bumps) {
        ctx.beginPath();
        ctx.ellipse(b.x * w, h + 3, b.r * 0.9, 2 + b.lift * 0.6 * level + 2, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
      for (const s of settled) drawPetal(s, Math.max(0.3, Math.abs(Math.sin(s.flip))));
    }
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, w, h);
    drawGround(t);
    if (season === "winter") {
      for (const p of parts) {
        const x = p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway;
        ctx.save();
        if (p.layer === 2) {
          ctx.globalAlpha = p.alpha * 0.1;
          ctx.fillStyle = dark ? "#ffffff" : "#8cb3dd";
          ctx.beginPath();
          ctx.arc(x, p.y, p.r * 1.8, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = dark ? "#ffffff" : "#a9c8e8";
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
    } else if (season === "spring") {
      for (const p of parts) {
        drawPetal(p, Math.max(0.18, Math.abs(Math.sin(p.flip))) * (Math.sin(p.flip) < 0 ? -1 : 1));
      }
    } else if (season === "autumn") {
      for (const p of parts) {
        const fs = Math.max(0.2, Math.abs(Math.sin(p.flip))) * (Math.sin(p.flip) < 0 ? -1 : 1);
        if (p.ginkgo) drawGinkgo(p, fs);
        else drawMomiji(p, fs);
      }
    } else if (season === "summer") {
      for (const p of parts) {
        if (p.kind === "mote") {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = dark ? "#fff4c8" : "#96b45a";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, TAU);
          ctx.fill();
          ctx.restore();
        } else {
          const pulse = Math.pow((Math.sin(t * p.pulseSpeed * TAU * 0.28 + p.phase) + 1) / 2, 1.6);
          const glowR = p.r * 7;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
          g.addColorStop(0, `rgba(190, 242, 100, ${0.5 * pulse})`);
          g.addColorStop(1, "rgba(190, 242, 100, 0)");
          ctx.save();
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowR, 0, TAU);
          ctx.fill();
          ctx.globalAlpha = 0.25 + 0.75 * pulse;
          ctx.fillStyle = "#e3ffa3";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }

  function update(dt, t) {
    const wind = windAt(t);
    if (season === "winter") {
      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += wind * (0.22 + p.layer * 0.3) * dt;
        if (p.y > h + 6) {
          p.y = -6;
          p.x = Math.random() * w;
        }
        if (p.x > w + 8) p.x = -8;
        if (p.x < -8) p.x = w + 8;
      }
    } else if (season === "spring") {
      const groundTop = h - 12;
      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += (wind * 0.55 + Math.sin(t * 0.9 + p.phase) * 14) * dt;
        p.rot += p.vr * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > groundTop - p.landOffset) {
          if (settled.length < 80) {
            settled.push({ ...p, y: groundTop - p.landOffset + rand(2, 7), alpha: p.alpha * 0.75 });
          }
          p.y = -12;
          p.x = Math.random() * w;
        }
        if (p.x > w + 14) p.x = -14;
        if (p.x < -14) p.x = w + 14;
      }
    } else if (season === "autumn") {
      for (const p of parts) {
        p.y += p.vy * dt;
        p.x += (wind * 0.85 + Math.sin(t * 1.1 + p.phase) * 18) * dt;
        p.rot += p.vr * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > h + 14) {
          p.y = -14;
          p.x = Math.random() * w;
        }
        if (p.x > w + 16) p.x = -16;
        if (p.x < -16) p.x = w + 16;
      }
    } else if (season === "summer") {
      for (const p of parts) {
        if (p.kind === "mote") {
          p.y += p.vy * dt;
          p.x += Math.sin(t * 0.6 + p.phase) * 5 * dt;
          if (p.y < -4) {
            p.y = h + 4;
            p.x = Math.random() * w;
          }
        } else {
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 14) {
            p.tx = clamp(p.x + rand(-150, 150), w * 0.03, w * 0.97);
            p.ty = clamp(p.y + rand(-95, 95), h * 0.1, h * 0.92);
          } else {
            const sp = 13;
            const dvx = (dx / dist) * sp;
            const dvy = (dy / dist) * sp;
            p.vx += (dvx - p.vx) * Math.min(1, dt * 0.9);
            p.vy += (dvy - p.vy) * Math.min(1, dt * 0.9);
          }
          p.x += p.vx * dt + Math.sin(t * 0.8 + p.phase) * 3 * dt;
          p.y += p.vy * dt + Math.cos(t * 0.6 + p.phase) * 2 * dt;
        }
      }
    }
  }

  function frame(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;
    update(dt, t);
    drawFrame(t);
    raf = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (running || reduced || destroyed || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stopLoop() {
    running = false;
    cancelAnimationFrame(raf);
  }
  function onVisibility() {
    if (document.hidden) stopLoop();
    else startLoop();
  }
  function onThemeChange() {
    dark = isDarkTheme();
    if (reduced) drawFrame(0);
  }

  const mo = new MutationObserver(onThemeChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  startLoop();

  return {
    destroy() {
      destroyed = true;
      stopLoop();
      mo.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}

/* ══════════════════════════════════════════════════════════════
   冬のサプライズ：サンタのソリ（12月1日〜25日のみ）
   常時ではなく、数十秒に一度だけ画面上部の空をゆっくり横切る。
   prefers-reduced-motion では出さない。モバイルでは小さく・間隔長く。
   ══════════════════════════════════════════════════════════════ */

function Reindeer({ x, y, s = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="17" ry="7.5" />
      <path d="M9,-3 L20,-16 L26,-13 L17,3 Z" />
      <ellipse cx="25" cy="-14" rx="6.5" ry="4" transform="rotate(-18 25 -14)" />
      <path d="M19,-16 l-5,-3 l1,6 z" />
      <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M22,-17 q-3,-8 -9,-11" />
        <path d="M22,-17 q2,-7 8,-10" />
        <path d="M17,-21 q-4,-2 -8,-1" />
        <path d="M27,-20 q3,-3 7,-4" />
      </g>
      <g stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round">
        <path d="M10,5 q5,7 12,9" />
        <path d="M13,4 q8,4 15,3" />
        <path d="M-11,5 q-6,6 -13,7" />
        <path d="M-9,4 q-9,3 -15,1" />
      </g>
      <path d="M-17,-4 q-4,1 -5,5 q3,1 5,-1 z" />
    </g>
  );
}

function SantaSvg() {
  const stars = [
    [-10, 46, 2.2, 0], [-22, 34, 1.6, 0.5], [-30, 56, 1.9, 1.0],
    [-42, 40, 1.4, 0.3], [-52, 52, 1.7, 0.8], [-63, 42, 1.3, 1.3],
  ];
  return (
    <svg viewBox="-72 0 344 112" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
      {/* 星屑の軌跡 */}
      {stars.map(([cx, cy, r, d], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#fcd34d" className="santa-star" style={{ animationDelay: `${d}s` }} />
      ))}
      <circle cx="-16" cy="64" r="1.2" fill="#ffffff" className="santa-star" style={{ animationDelay: "0.7s" }} />
      <circle cx="-38" cy="28" r="1.1" fill="#ffffff" className="santa-star" style={{ animationDelay: "1.1s" }} />
      {/* 手綱 */}
      <g stroke="currentColor" strokeWidth="1.3" fill="none" opacity="0.6">
        <path d="M96,50 Q150,38 198,46" />
        <path d="M96,53 Q155,50 232,57" />
      </g>
      {/* トナカイ（奥・手前） */}
      <Reindeer x={200} y={44} s={0.8} opacity={0.85} />
      <Reindeer x={238} y={58} s={0.95} />
      {/* ソリのランナーと支柱 */}
      <g stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M14,94 Q60,105 106,95 Q117,93 119,84" />
      </g>
      <g stroke="currentColor" strokeWidth="2.4">
        <line x1="36" y1="84" x2="38" y2="95" />
        <line x1="88" y1="84" x2="90" y2="95" />
      </g>
      {/* ソリ本体 */}
      <path d="M16,88 C14,72 16,60 26,52 C34,46 46,45 58,47 L92,51 C102,53 108,60 109,70 L110,79 C110,87 104,90 96,90 L26,90 C20,90 17,90 16,88 Z" />
      {/* プレゼント袋 */}
      <circle cx="31" cy="47" r="11" />
      <circle cx="23" cy="55" r="8" />
      {/* サンタ */}
      <ellipse cx="59" cy="39" rx="12" ry="14" />
      <circle cx="61" cy="23" r="7.5" />
      <path d="M63,27 q9,5 5,14 q-7,-3 -8,-9 z" />
      <path d="M52,19 Q58,3 77,7 Q65,10 65,18 Z" />
      <circle cx="78" cy="7" r="3.2" />
      <path d="M67,37 Q81,43 97,51" stroke="currentColor" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function SantaSleigh() {
  const [passId, setPassId] = useState(0);
  const [rev, setRev] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let alive = true;
    let t1 = 0;
    let t2 = 0;
    const mobile = window.innerWidth < 640;
    const schedule = delay => {
      t1 = window.setTimeout(() => {
        if (!alive) return;
        setRev(Math.random() < 0.3);
        setPassId(p => p + 1);
        t2 = window.setTimeout(() => {
          if (alive) schedule(mobile ? rand(65000, 110000) : rand(38000, 75000));
        }, 21000);
      }, delay);
    };
    schedule(rand(5000, 9000));
    return () => {
      alive = false;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);
  if (!passId) return null;
  return (
    <div key={passId} className={`santa-sleigh${rev ? " santa-sleigh--rev" : ""}`} aria-hidden="true">
      <div className="santa-sleigh__bob">
        <SantaSvg />
      </div>
    </div>
  );
}

/* ═══ エフェクト本体（Canvas＋冬はサンタ） ═══ */
function SeasonalEffect({ visible, accent }) {
  const season = getSeason(accent);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!visible || !season) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const engine = createSeasonEngine(canvas, season);
    return () => engine.destroy();
  }, [visible, season]);

  if (!visible || !season) return null;
  return (
    <>
      <canvas ref={canvasRef} className="seasonal-canvas" aria-hidden="true" />
      {season === "winter" && isChristmasSeason() && <SantaSleigh />}
    </>
  );
}

export { SeasonalScene, SeasonalEffect };
