/**
 * プリレンダリング: vite build の後に実行し、記事ごとの静的 HTML を
 * dist/a/<記事id>/index.html に書き出す。
 *
 * SPA のままだと JavaScript を実行しないクローラー／AI 取得ツールには
 * タイトルと説明文だけの空の殻が返り、本文が読めない。静的 HTML を
 * 併設することで、JS なしでも本文・表・出典まで読めるようにする。
 * 既存の ?a=<記事id> リンクと SPA の動作は変更しない。
 *
 * あわせて:
 * - dist/index.html の #root に最新記事の静的見出し一覧を注入する
 *   （React の createRoot が描画時に置き換える。JS なしでも読める）
 * - dist/llms.txt を生成する（AI 向けのサイト概要と最新記事リンク集）
 *
 * 取り下げ記事（status: "retracted"）は生成しない。
 */
import { writeFileSync, readFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ARTICLES,
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  getArticlePublishYmd,
  getArticleNewsYmd,
} from "../src/data/aiToolsData.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
const BASE = SITE_URL.replace(/\/$/, "");

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** 記事本文の軽い Markdown（**強調**、[text](url)、`code`）だけを HTML 化する */
function renderInline(text) {
  let html = escapeHtml(text);
  html = html.replace(
    /\[([^\]]+)\]\((https?:[^)\s]+)\)/g,
    '<a href="$2" rel="noopener noreferrer">$1</a>',
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  return html;
}

function stripMarkdown(text) {
  return String(text ?? "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

/** public/ 配下の相対パスを記事ページ（a/<id>/）からの相対パスに直す */
function assetPath(src) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  return `../../${src.replace(/^\.?\//, "")}`;
}

const CSS = `
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;margin:0;color:#18181b;background:#fff;line-height:1.8}
main{max-width:760px;margin:0 auto;padding:24px 20px 64px}
header.site{border-bottom:1px solid #e4e4e7;padding:14px 20px}
header.site a{color:#18181b;text-decoration:none;font-weight:700}
h1{font-size:1.6rem;line-height:1.45;margin:16px 0 8px}
.meta{color:#71717a;font-size:.85rem;margin-bottom:20px}
.lead{font-size:1.02rem;border-left:3px solid #e4e4e7;padding-left:14px;margin:20px 0}
p{margin:0 0 1.1em}
table{border-collapse:collapse;width:100%;margin:16px 0;font-size:.9rem;display:block;overflow-x:auto}
th,td{border:1px solid #e4e4e7;padding:6px 10px;text-align:left;vertical-align:top}
th{background:#fafafa}
caption,figcaption{caption-side:top;text-align:left;color:#52525b;font-size:.85rem;margin-bottom:6px}
figure{margin:16px 0}
figure img{max-width:100%;height:auto}
.sources{border-top:1px solid #e4e4e7;margin-top:32px;padding-top:16px;font-size:.9rem}
footer{border-top:1px solid #e4e4e7;margin-top:32px;padding-top:16px;font-size:.9rem}
code{background:#f4f4f5;padding:1px 5px;border-radius:4px;font-size:.9em}
ul.headlines{list-style:none;padding:0}
ul.headlines li{border-bottom:1px solid #f0f0f2;padding:14px 0}
ul.headlines a{color:#18181b;text-decoration:none;font-weight:600}
ul.headlines .d{color:#71717a;font-size:.8rem}
ul.headlines .x{color:#3f3f46;font-size:.9rem;margin:4px 0 0}
`.trim();

function renderTable(table) {
  const head = (table.headers || [])
    .map((h) => `<th>${renderInline(h)}</th>`)
    .join("");
  const rows = (table.rows || [])
    .map(
      (row) =>
        `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`,
    )
    .join("\n");
  const caption = table.caption
    ? `<caption>${renderInline(table.caption)}</caption>`
    : "";
  return `<table>${caption}<thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
}

function renderFigure(figure) {
  const caption = figure.caption
    ? `<figcaption>${renderInline(figure.caption)}</figcaption>`
    : "";
  return `<figure><img src="${escapeHtml(assetPath(figure.src))}" alt="${escapeHtml(figure.alt || "")}" loading="lazy">${caption}</figure>`;
}

function renderChart(chart) {
  const rows = (chart.bars || [])
    .map(
      (bar) =>
        `<tr><td>${renderInline(bar.label)}</td><td>${escapeHtml(bar.value)}${escapeHtml(chart.unit || "")}</td></tr>`,
    )
    .join("\n");
  const caption = [chart.title, chart.subtitle].filter(Boolean).join(" — ");
  return `<table>${caption ? `<caption>${renderInline(caption)}</caption>` : ""}<tbody>${rows}</tbody></table>`;
}

function renderEmbed(embed) {
  const caption = embed.caption ? ` — ${renderInline(embed.caption)}` : "";
  return `<p class="embed"><a href="${escapeHtml(embed.url)}" rel="noopener noreferrer">${escapeHtml(embed.url)}</a>${caption}</p>`;
}

/** afterParagraph 付きメディアを段落の合間に差し込む */
function renderBody(article) {
  const media = [
    ...(article.tables || []).map((m) => ({ ...m, kind: "table" })),
    ...(article.figures || []).map((m) => ({ ...m, kind: "figure" })),
    ...(article.charts || []).map((m) => ({ ...m, kind: "chart" })),
    ...(article.embeds || []).map((m) => ({ ...m, kind: "embed" })),
  ];
  const byParagraph = new Map();
  for (const item of media) {
    const at = Number.isInteger(item.afterParagraph)
      ? item.afterParagraph
      : article.body.length - 1;
    if (!byParagraph.has(at)) byParagraph.set(at, []);
    byParagraph.get(at).push(item);
  }
  const renderers = {
    table: renderTable,
    figure: renderFigure,
    chart: renderChart,
    embed: renderEmbed,
  };
  const parts = [];
  article.body.forEach((paragraph, index) => {
    parts.push(`<p>${renderInline(paragraph)}</p>`);
    for (const item of byParagraph.get(index) || []) {
      parts.push(renderers[item.kind](item));
    }
  });
  // 段落数を超えた afterParagraph のメディアも落とさない
  for (const [at, items] of byParagraph) {
    if (at >= article.body.length) {
      for (const item of items) parts.push(renderers[item.kind](item));
    }
  }
  return parts.join("\n");
}

function articleHtml(article) {
  const url = `${BASE}/a/${article.id}/`;
  const description = stripMarkdown(article.excerpt || "").slice(0, 200);
  const publishYmd = getArticlePublishYmd(article) || article.date || "";
  const newsYmd = getArticleNewsYmd(article) || "";
  const metaBits = [
    publishYmd ? `掲載日: ${publishYmd}` : "",
    newsYmd && newsYmd !== publishYmd ? `ニュース発生日: ${newsYmd}` : "",
    article.author || "",
    article.readTime ? `読了目安: ${article.readTime}` : "",
  ].filter(Boolean);
  const tags = (article.tags || []).join(", ");
  const sources = (article.primarySources || [])
    .map((s) => {
      const label = [s.site, s.title].filter(Boolean).join(": ") || s.url;
      const note = s.note ? `（${renderInline(s.note)}）` : "";
      return `<li><a href="${escapeHtml(s.url)}" rel="noopener noreferrer">${renderInline(label)}</a>${note}</li>`;
    })
    .join("\n");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description,
    datePublished: publishYmd || undefined,
    author: { "@type": "Organization", name: article.author || SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: url,
    inLanguage: "ja",
  }).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(article.title)} | ${escapeHtml(SITE_NAME)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">
<meta property="og:locale" content="ja_JP">
<meta property="og:title" content="${escapeHtml(article.title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:image" content="${BASE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(article.title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${BASE}/og.png">
${tags ? `<meta name="keywords" content="${escapeHtml(tags)}">` : ""}
<link rel="alternate" type="application/atom+xml" title="${escapeHtml(SITE_NAME)}" href="../../feed.xml">
<script type="application/ld+json">${jsonLd}</script>
<style>${CSS}</style>
</head>
<body>
<header class="site"><a href="../../">${escapeHtml(SITE_NAME)}</a></header>
<main>
<article>
<h1>${escapeHtml(article.title)}</h1>
<div class="meta">${escapeHtml(metaBits.join(" / "))}${tags ? `<br>タグ: ${escapeHtml(tags)}` : ""}</div>
${article.excerpt ? `<p class="lead">${renderInline(article.excerpt)}</p>` : ""}
${renderBody(article)}
${sources ? `<section class="sources"><h2>一次ソース</h2><ul>\n${sources}\n</ul></section>` : ""}
</article>
<footer>
<p><a href="../../?a=${encodeURIComponent(article.id)}">インタラクティブ版で読む</a> / <a href="../../">トップへ戻る</a></p>
</footer>
</main>
</body>
</html>
`;
}

function byPublishDesc(articles) {
  return [...articles].sort((a, b) =>
    (getArticlePublishYmd(b) || b.date || "").localeCompare(
      getArticlePublishYmd(a) || a.date || "",
    ),
  );
}

function injectTopPage(liveArticles) {
  const indexPath = join(DIST, "index.html");
  if (!existsSync(indexPath)) {
    console.warn("[prerender] dist/index.html がないためトップ注入をスキップ");
    return;
  }
  const latest = byPublishDesc(liveArticles).slice(0, 30);
  const items = latest
    .map((a) => {
      const ymd = getArticlePublishYmd(a) || a.date || "";
      return `<li><span class="d">${escapeHtml(ymd)}</span><br><a href="./a/${a.id}/">${escapeHtml(a.title)}</a><p class="x">${renderInline(a.excerpt || "")}</p></li>`;
    })
    .join("\n");
  const staticBlock = `<div id="root"><main><h1>${escapeHtml(SITE_NAME)}</h1><p>${escapeHtml(SITE_DESCRIPTION)}</p><h2>最新記事</h2><ul class="headlines">\n${items}\n</ul><p>全記事は <a href="./sitemap.xml">sitemap.xml</a>、更新フィードは <a href="./feed.xml">feed.xml</a>、AI向け概要は <a href="./llms.txt">llms.txt</a> を参照。</p></main></div>`;
  const html = readFileSync(indexPath, "utf8");
  if (!html.includes('<div id="root"></div>')) {
    console.warn("[prerender] #root が見つからないためトップ注入をスキップ");
    return;
  }
  writeFileSync(indexPath, html.replace('<div id="root"></div>', staticBlock));
}

function writeLlmsTxt(liveArticles) {
  const latest = byPublishDesc(liveArticles).slice(0, 50);
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "AI開発ツール・モデルのニュースを一次ソースに基づいて日本語で伝えるサイト。朝刊・夕刊の2回更新する。",
    "各記事は静的HTML（/a/<記事id>/）で本文まで読める。インタラクティブ版は /?a=<記事id> 形式。",
    "",
    "## 主要ページ",
    "",
    `- [トップ](${BASE}/)`,
    `- [Atomフィード](${BASE}/feed.xml)`,
    `- [サイトマップ（全記事URL）](${BASE}/sitemap.xml)`,
    "",
    "## 最新記事",
    "",
    ...latest.map((a) => {
      const ymd = getArticlePublishYmd(a) || a.date || "";
      return `- [${stripMarkdown(a.title)}](${BASE}/a/${a.id}/)（${ymd}）: ${stripMarkdown(a.excerpt || "").slice(0, 120)}`;
    }),
    "",
  ];
  writeFileSync(join(DIST, "llms.txt"), lines.join("\n"));
}

function main() {
  if (!existsSync(DIST)) {
    console.error("[prerender] dist/ がありません。vite build の後に実行してください。");
    process.exit(1);
  }
  const liveArticles = ARTICLES.filter((a) => a.status !== "retracted");
  let totalBytes = 0;
  for (const article of liveArticles) {
    const dir = join(DIST, "a", article.id);
    mkdirSync(dir, { recursive: true });
    const html = articleHtml(article);
    totalBytes += Buffer.byteLength(html);
    writeFileSync(join(dir, "index.html"), html);
  }
  injectTopPage(liveArticles);
  writeLlmsTxt(liveArticles);
  console.log(
    `[prerender] 記事静的HTML ${liveArticles.length}件を生成（合計 ${(totalBytes / 1024 / 1024).toFixed(1)} MB）、トップ注入と llms.txt 完了`,
  );
}

main();
