/**
 * 校閲チェックスクリプト
 * aiToolsData.js の記事品質を自動検証する。
 * コミット前に Hook で自動実行される。
 *
 * チェック項目:
 *  1.  primarySources が1件以上あるか（Error）
 *  2.  body が3段落以上か（Error）
 *  3.  newsDate が設定されているか（news 記事のみ、週刊・ガイド除外）
 *  4.  生の ?a= リンクが body に残っていないか
 *  5.  charts に推定値が含まれていないか
 *  6.  excerpt の太字が5箇所以下か
 *  7.  id が全記事で一意か
 *  8.  ?a= の参照先が ARTICLES に存在するか
 *  9.  取り下げ済み記事への ?a= 参照がないか
 *  10. category が定義済み値か（必須）
 *  11. type が定義済み値か（必須）
 *  12. heroScope:"week" に weekRoundupPeriod があるか
 *  13. 同日に pinned:true が2件以上ないか
 *  14. 取り下げ記事の heroScope が "none" か
 *  15. 比較記事（review）に lastReviewed があるか
 *  15b. reviewCadence:"monthly" の記事が31日以内に見直されているか（Footer の公約）
 *  16. date が YYYY-MM-DD 形式か
 *  17. newsDate が date より未来でないか
 *  18. figures / coverImage が参照する画像が実在するか（Error）
 *  19. tables / figures / charts / embeds / videos / demos に afterParagraph があるか（Error）
 *  20. 本文に生の Markdown（フェンス単独段落・h1・表・外部リンク）が残っていないか
 *  21. primarySources の url が外部 https URL か
 *  22. review の rating が ratings の加重平均と一致するか
 *  23. videos / demos の src が public/ 配下に実在するか、サイズが過大でないか、
 *      demos の HTML が外部通信をしていないか（AI 生成コードを iframe で読むための安全確認）
 *  24. タグが正規タグ辞書（scripts/tag-synonyms.json）の非正規形でないか（警告）
 *
 * 18〜22 は 2026-08 の棚卸で発覚した問題を機械的に再発防止するために追加した。
 * いずれも「データとしては正常だが、読者の画面では壊れている」種類の欠陥で、
 * 従来の検査では検出できなかった。
 */

import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { ARTICLES, CATEGORIES } from "../src/data/aiToolsData.js";
import { RATING_EXPLAINER } from "../src/constants.js";

const PUBLIC_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..", "public");

/** RATING_EXPLAINER の "AI品質（30%）" 形式のラベルから軸名と重みを取り出す */
function parseAxisWeights(categoryId) {
  const data = RATING_EXPLAINER[categoryId];
  if (!data?.axes) return null;
  const weights = {};
  for (const [label] of data.axes) {
    const m = label.match(/^(.+?)（(\d+)%）$/);
    if (!m) return null;
    weights[m[1]] = Number(m[2]) / 100;
  }
  return weights;
}

let errors = 0;
let warnings = 0;

function error(id, msg) {
  console.error(`❌ [${id}] ${msg}`);
  errors++;
}

function warn(id, msg) {
  console.warn(`⚠️  [${id}] ${msg}`);
  warnings++;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// 事前に全記事IDのセットを作成
const allIds = new Set();
const idDuplicates = new Set();
const retractedIds = new Set();
const validCategories = new Set(Object.keys(CATEGORIES));
const validTypes = new Set(["news", "feature", "review"]);

// タグの正規タグ辞書（非正規形 -> 正規形）。新しい同義語が見つかったらここに追加する。
const TAG_SYNONYMS = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), "tag-synonyms.json"), "utf-8")
);

// 7. id 一意性チェック（事前パス）
for (const a of ARTICLES) {
  if (allIds.has(a.id)) {
    idDuplicates.add(a.id);
  }
  allIds.add(a.id);
  // 取り下げ済み記事を記録（status フィールド or title 先頭で判定）
  if (a.status === "retracted" || (a.title && a.title.startsWith("【取り下げ】"))) {
    retractedIds.add(a.id);
  }
}

// 13. 同日 pinned チェック（事前パス）
const pinnedByDate = {};
for (const a of ARTICLES) {
  if (a.pinned) {
    const d = a.newsDate || a.date;
    if (!pinnedByDate[d]) pinnedByDate[d] = [];
    pinnedByDate[d].push(a.id);
  }
}

for (const a of ARTICLES) {
  const isRetracted = retractedIds.has(a.id);

  // 1. primarySources が1件以上あるか（news は Error、feature/review は Warn）
  if (!isRetracted && (!a.primarySources || a.primarySources.length === 0)) {
    if (a.type === "news") {
      error(a.id, "primarySources がありません（news 記事は必須）");
    } else {
      warn(a.id, "primarySources がありません");
    }
  }

  // 2. body が3段落以上か（news は Error、feature/review は Warn）
  if (!isRetracted && (!a.body || a.body.length < 3)) {
    if (a.type === "news") {
      error(a.id, `body が ${a.body?.length ?? 0} 段落しかありません（news 記事は3段落以上必須）`);
    } else {
      warn(a.id, `body が ${a.body?.length ?? 0} 段落しかありません（3段落以上推奨）`);
    }
  }

  // 3. newsDate が設定されているか（news 記事のみ。feature/review/週刊/ガイドは除外）
  const isWeekly = a.heroScope === "week";
  const isGuide = a.id.startsWith("guide-");
  const isNews = a.type === "news";
  if (isNews && !isWeekly && !isGuide && !a.newsDate) {
    warn(a.id, "newsDate が設定されていません（news 記事は設定推奨）");
  }

  // 4. 生の ?a= リンクが body に残っていないか
  for (const p of a.body ?? []) {
    const bare = p.replace(/\[[^\]]+\]\(\?a=[^)]+\)/g, "");
    if (/\?a=[a-z0-9-]+/.test(bare)) {
      error(a.id, `body に生の ?a= リンクが残っています: ${bare.match(/\?a=[a-z0-9-]+/)[0]}`);
    }
  }

  // 5. charts のデータにソースがあるか
  if (a.charts) {
    for (const chart of a.charts) {
      if (chart.subtitle && chart.subtitle.includes("推定")) {
        warn(a.id, `チャート「${chart.title}」に推定値が含まれています`);
      }
    }
  }

  // 6. excerpt の太字チェック
  const boldCount = (a.excerpt.match(/\*\*/g) || []).length / 2;
  if (boldCount > 5) {
    warn(a.id, `excerpt の太字が ${boldCount} 箇所あります（5箇所以下推奨）`);
  }

  // 7. id 重複チェック
  if (idDuplicates.has(a.id)) {
    error(a.id, "id が重複しています");
  }

  // 8. ?a= 参照先の存在チェック + 9. 取り下げ済み記事への参照チェック
  for (const p of a.body ?? []) {
    const refs = p.matchAll(/\?a=([a-z0-9-]+)/g);
    for (const m of refs) {
      const targetId = m[1];
      if (!allIds.has(targetId)) {
        error(a.id, `内部リンク ?a=${targetId} の参照先が存在しません`);
      }
      // 編集履歴（【訂正】等）から取り下げ告知へのリンクは、読者が取り下げを
      // 確かめるための正当な参照である。これを警告すると毎回同じ行が並び、
      // 本当に直すべき参照が埋もれる。
      if (retractedIds.has(targetId) && !/^【(訂正|追記|取り下げ)/.test(p)) {
        warn(a.id, `内部リンク ?a=${targetId} は取り下げ済み記事を参照しています`);
      }
    }
  }

  // 10. category が定義済み値か（必須）
  if (!a.category) {
    error(a.id, "category が未設定です");
  } else if (!validCategories.has(a.category)) {
    error(a.id, `category "${a.category}" は未定義です（有効値: ${[...validCategories].join(", ")}）`);
  }

  // 11. type が定義済み値か（必須）
  if (!a.type) {
    error(a.id, "type が未設定です");
  } else if (!validTypes.has(a.type)) {
    error(a.id, `type "${a.type}" は未定義です（有効値: ${[...validTypes].join(", ")}）`);
  }

  // 24. タグが正規タグ辞書の非正規形（同義語）でないか
  for (const t of a.tags ?? []) {
    if (Object.hasOwn(TAG_SYNONYMS, t)) {
      warn(a.id, `タグ "${t}" は非正規形です。正規タグ "${TAG_SYNONYMS[t]}" を使ってください（scripts/tag-synonyms.json）`);
    }
  }

  // 12. heroScope:"week" に weekRoundupPeriod があるか
  if (a.heroScope === "week" && !a.weekRoundupPeriod) {
    warn(a.id, 'heroScope が "week" ですが weekRoundupPeriod が設定されていません');
  }

  // 14. 取り下げ記事の heroScope が "none" か
  if (isRetracted) {
    if (a.heroScope !== "none") {
      error(a.id, '取り下げ記事の heroScope が "none" ではありません');
    }
    if (a.pinned) {
      error(a.id, "取り下げ記事に pinned: true が残っています");
    }
  }

  // 15. 比較記事（review）に lastReviewed があるか
  if (a.type === "review" && !a.lastReviewed) {
    warn(a.id, "review 記事に lastReviewed が設定されていません");
  }

  // 15b. reviewCadence:"monthly" の記事が31日以上見直されていないか
  //      Footer で「主要な比較記事・料金記事は毎月1回以上見直す」と公言しているため、
  //      その対象記事の鮮度は機械的に検査する。
  if (a.reviewCadence === "monthly") {
    if (!a.lastReviewed) {
      error(a.id, 'reviewCadence:"monthly" ですが lastReviewed がありません');
    } else if (DATE_RE.test(a.lastReviewed)) {
      const elapsed = Math.floor(
        (Date.now() - new Date(`${a.lastReviewed}T00:00:00Z`).getTime()) / 86400000,
      );
      if (elapsed > 31) {
        warn(
          a.id,
          `月次見直し対象ですが ${elapsed} 日間更新されていません（Footer の公約に抵触）`,
        );
      }
    }
  }

  // 16. date が YYYY-MM-DD 形式か
  if (!a.date || !DATE_RE.test(a.date)) {
    error(a.id, `date "${a.date}" が YYYY-MM-DD 形式ではありません`);
  }
  if (a.newsDate && !DATE_RE.test(a.newsDate)) {
    error(a.id, `newsDate "${a.newsDate}" が YYYY-MM-DD 形式ではありません`);
  }

  // 17. newsDate が date より未来でないか
  //     ニュースの発生日が公開日より後になるのは論理矛盾。
  if (a.newsDate && a.date && DATE_RE.test(a.newsDate) && DATE_RE.test(a.date) && a.newsDate > a.date) {
    warn(a.id, `newsDate (${a.newsDate}) が date (${a.date}) より未来です`);
  }

  // 18. figures / coverImage が参照するファイルが実在するか
  //     参照先が存在しなくてもデータ上は正常なため、従来は検出できなかった。
  //     実際に figures 4件すべてが画像切れの状態で公開されていた。
  for (const f of a.figures ?? []) {
    if (!f.src) {
      error(a.id, "figures に src がありません");
    } else if (!/^https?:\/\//i.test(f.src) && !existsSync(join(PUBLIC_DIR, f.src))) {
      error(a.id, `figures の画像が存在しません: ${f.src}`);
    }
  }
  if (a.coverImage?.src && !/^https?:\/\//i.test(a.coverImage.src)) {
    if (!existsSync(join(PUBLIC_DIR, a.coverImage.src))) {
      error(a.id, `coverImage の画像が存在しません: ${a.coverImage.src}`);
    }
  }

  // 19. tables / figures / charts / embeds に afterParagraph があるか
  //     ArticleDetail.jsx は afterParagraph === i で描画位置を決めるため、
  //     未設定だとどの段落にも描画されず、永久に非表示になる。
  for (const key of ["tables", "figures", "charts", "embeds", "videos", "demos"]) {
    for (const [idx, item] of (a[key] ?? []).entries()) {
      if (typeof item.afterParagraph !== "number") {
        error(a.id, `${key}[${idx}] に afterParagraph がありません（描画されません）`);
      } else if (item.afterParagraph >= (a.body?.length ?? 0)) {
        warn(
          a.id,
          `${key}[${idx}] の afterParagraph (${item.afterParagraph}) が本文の段落数 (${a.body?.length ?? 0}) を超えています`,
        );
      }
    }
  }

  // 23. videos / demos が参照するファイル
  //     - 実在しなければ動画は再生できず、iframe は空白になる（データ上は正常）
  //     - 動画が大きすぎると GitHub Pages 経由でモバイル回線の読者に負担をかける
  //     - demos は AI が生成したコード。sandbox（allow-scripts のみ）で隔離するが、
  //       外部通信・外部スクリプトを含むものは「自己完結」の前提が崩れるため警告する
  const VIDEO_MAX_BYTES = 15 * 1024 * 1024;
  const DEMO_MAX_BYTES = 2 * 1024 * 1024;
  const resolvePublic = (src) => {
    const full = resolve(PUBLIC_DIR, src.replace(/^\.\//, "").replace(/^\/+/, ""));
    return full.startsWith(PUBLIC_DIR + "/") ? full : null;
  };
  for (const [idx, v] of (a.videos ?? []).entries()) {
    if (!v.src) { error(a.id, `videos[${idx}] に src がありません`); continue; }
    if (/^([a-z]+:)?\/\//i.test(v.src)) { error(a.id, `videos[${idx}] の src は public/ 配下の相対パスにしてください: ${v.src}`); continue; }
    if (!/\.(webm|mp4)$/i.test(v.src)) warn(a.id, `videos[${idx}] の拡張子が webm / mp4 ではありません: ${v.src}`);
    if (!v.caption) warn(a.id, `videos[${idx}] に caption がありません`);
    const full = resolvePublic(v.src);
    if (!full || !existsSync(full)) { error(a.id, `videos の動画が存在しません: ${v.src}`); continue; }
    const size = statSync(full).size;
    if (size > VIDEO_MAX_BYTES) warn(a.id, `videos[${idx}] が大きすぎます (${(size / 1048576).toFixed(1)}MB > 15MB): ${v.src}`);
    if (v.poster) {
      const pf = /^https?:\/\//i.test(v.poster) ? null : resolvePublic(v.poster);
      if (/^https?:\/\//i.test(v.poster)) warn(a.id, `videos[${idx}] の poster は public/ 配下のファイルにしてください: ${v.poster}`);
      else if (!pf || !existsSync(pf)) error(a.id, `videos の poster が存在しません: ${v.poster}`);
    }
  }
  for (const [idx, d] of (a.demos ?? []).entries()) {
    if (!d.src) { error(a.id, `demos[${idx}] に src がありません`); continue; }
    if (/^([a-z]+:)?\/\//i.test(d.src)) { error(a.id, `demos[${idx}] の src は public/ 配下の相対パスにしてください: ${d.src}`); continue; }
    if (!/\.html?$/i.test(d.src)) warn(a.id, `demos[${idx}] の拡張子が .html ではありません: ${d.src}`);
    if (!d.title) warn(a.id, `demos[${idx}] に title がありません`);
    if (!d.caption) warn(a.id, `demos[${idx}] に caption がありません`);
    const full = resolvePublic(d.src);
    if (!full || !existsSync(full)) { error(a.id, `demos の HTML が存在しません: ${d.src}`); continue; }
    const size = statSync(full).size;
    if (size > DEMO_MAX_BYTES) warn(a.id, `demos[${idx}] が大きすぎます (${(size / 1048576).toFixed(1)}MB > 2MB): ${d.src}`);
    const html = readFileSync(full, "utf8");
    // xmlns 名前空間（SVG 等）は通信ではないので除外して外部 URL を探す
    const stripped = html.replace(/xmlns(:\w+)?\s*=\s*["'][^"']*["']/g, "");
    const ext = stripped.match(/(?:https?:)?\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+[^\s"'<>)]*/gi) ?? [];
    if (ext.length) warn(a.id, `demos[${idx}] (${d.src}) に外部 URL があります（自己完結にしてください）: ${[...new Set(ext)].slice(0, 3).join(", ")}`);
    if (/<script\b[^>]*\bsrc\s*=/i.test(html)) warn(a.id, `demos[${idx}] (${d.src}) が <script src=…> を使っています（インライン化してください）`);
    if (/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon)\b/.test(html)) warn(a.id, `demos[${idx}] (${d.src}) に外部通信 API (fetch / XMLHttpRequest / WebSocket 等) があります。iframe 内の文書には親ページの CSP が及ばないため、意図を確認してください`);
    if (!/<meta[^>]+http-equiv\s*=\s*["']?Content-Security-Policy/i.test(html)) warn(a.id, `demos[${idx}] (${d.src}) に CSP の <meta> がありません（default-src 'none' 等で自ら外部通信を封じることを推奨）`);
    if (/\b(?:window\.)?(?:parent|top)\s*\.|window\.(?:parent|top)\b/.test(html)) warn(a.id, `demos[${idx}] (${d.src}) が親ウィンドウ (parent / top) を参照しています`);
  }

  // 20. 本文に生の Markdown が残っていないか
  //     レンダラが解釈しない記法は、記号のまま読者の画面に出る。
  for (const [i, p] of (a.body ?? []).entries()) {
    const s = String(p);
    if (/^```/.test(s) && !s.includes("\n")) {
      error(a.id, `p${i}: コードフェンスが単独の段落になっています（記号がそのまま表示されます）`);
    }
    if (/^#\s+/.test(s)) {
      warn(a.id, `p${i}: 見出しが h1（#）です。レンダラは ## 〜 #### のみ対応します`);
    }
    if (/^\s*\|.*\|/.test(s)) {
      warn(a.id, `p${i}: 本文に Markdown テーブルが直接記述されています（tables への移行が必要）`);
    }
    // 外部 Markdown リンクはレンダラが対応済み（richText.jsx）。
    // ただし http:// は https:// に統一する。
    for (const link of s.match(/\[[^\]]+\]\(http:\/\/[^)\s]+\)/g) ?? []) {
      warn(a.id, `p${i}: 本文の外部リンクが http:// です: ${link.slice(0, 60)}`);
    }
  }

  // 21. primarySources の URL が妥当か
  //     内部リンクを一次ソースとして登録している例があった。
  for (const [idx, s] of (a.primarySources ?? []).entries()) {
    if (!s.url) {
      error(a.id, `primarySources[${idx}] に url がありません`);
    } else if (!/^https:\/\//i.test(s.url)) {
      if (/^https?:\/\//i.test(s.url)) {
        warn(a.id, `primarySources[${idx}] が http:// です: ${s.url}`);
      } else {
        error(a.id, `primarySources[${idx}] が外部 URL ではありません: ${s.url}`);
      }
    }
  }

  // 22. rating が ratings の加重平均と一致するか
  //     サイトは「5軸の加重平均で総合スコアを算出」と公表しているため、
  //     公表値が式と乖離していると読者への説明が虚偽になる。
  if (a.type === "review" && a.rating != null && a.ratings && a.reviewCategory) {
    const weights = parseAxisWeights(a.reviewCategory);
    if (weights) {
      let sum = 0;
      let covered = 0;
      for (const [axis, w] of Object.entries(weights)) {
        if (typeof a.ratings[axis] === "number") {
          sum += a.ratings[axis] * w;
          covered += w;
        }
      }
      if (covered > 0.99) {
        const diff = Math.abs(sum - a.rating);
        if (diff > 0.25) {
          warn(
            a.id,
            `rating ${a.rating} が5軸の加重平均 ${sum.toFixed(2)} と ${diff.toFixed(2)} 乖離しています`,
          );
        }
      }
    }
  }
}

// 13. 同日 pinned:true が2件以上
for (const [date, ids] of Object.entries(pinnedByDate)) {
  if (ids.length >= 2) {
    warn(ids[0], `${date} に pinned:true が ${ids.length} 件あります（${ids.join(", ")}）`);
  }
}

console.log("");
console.log(`校閲チェック完了: ${ARTICLES.length} 記事`);
console.log(`  エラー: ${errors} 件`);
console.log(`  警告: ${warnings} 件`);

if (errors > 0) {
  console.error("\n❌ エラーがあります。修正してからコミットしてください。");
  process.exit(1);
}

if (warnings > 0) {
  console.warn("\n⚠️  警告があります。確認してください。");
}

process.exit(0);
