/**
 * 記事本文データの集約（Node 用）
 * ── 自動生成: node scripts/split-articles.mjs ──
 * 月別チャンク articlesBody-YYYY-MM.js を全て結合した default export。
 * ブラウザ側はこのファイルを import せず、loadArticleBody.js が
 * 記事の掲載月のチャンクだけを動的に読み込む。
 */
import BODY_2026_03 from "./articlesBody-2026-03.js?v=e24f2f1730ff";
import BODY_2026_04 from "./articlesBody-2026-04.js?v=9f9d6ed7a94a";
import BODY_2026_05 from "./articlesBody-2026-05.js?v=3d2ed1c55b50";
import BODY_2026_06 from "./articlesBody-2026-06.js?v=1cc0a2a61a48";
import BODY_2026_07 from "./articlesBody-2026-07.js?v=6c1cf8dcf42e";
import BODY_2026_08 from "./articlesBody-2026-08.js?v=c78b7bda5b0c";
import BODY_2026_09 from "./articlesBody-2026-09.js?v=35f2cad3c740";
import BODY_2026_10 from "./articlesBody-2026-10.js?v=90b3d0192765";
import BODY_2026_11 from "./articlesBody-2026-11.js?v=fb2649595a59";
import BODY_2026_12 from "./articlesBody-2026-12.js?v=1e5fb134a5ff";

const ARTICLES_BODY = {
  ...BODY_2026_03,
  ...BODY_2026_04,
  ...BODY_2026_05,
  ...BODY_2026_06,
  ...BODY_2026_07,
  ...BODY_2026_08,
  ...BODY_2026_09,
  ...BODY_2026_10,
  ...BODY_2026_11,
  ...BODY_2026_12,
};

export default ARTICLES_BODY;
