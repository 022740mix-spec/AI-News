/**
 * 記事本文データの集約（Node 用）
 * ── 自動生成: node scripts/split-articles.mjs ──
 * 月別チャンク articlesBody-YYYY-MM.js を全て結合した default export。
 * ブラウザ側はこのファイルを import せず、loadArticleBody.js が
 * 記事の掲載月のチャンクだけを動的に読み込む。
 */
import BODY_2026_03 from "./articlesBody-2026-03.js?v=46f9ecf7b9ed";
import BODY_2026_04 from "./articlesBody-2026-04.js?v=2c2913dafaa8";
import BODY_2026_05 from "./articlesBody-2026-05.js?v=3d2ed1c55b50";
import BODY_2026_06 from "./articlesBody-2026-06.js?v=1cc0a2a61a48";
import BODY_2026_07 from "./articlesBody-2026-07.js?v=6c1cf8dcf42e";
import BODY_2026_08 from "./articlesBody-2026-08.js?v=c78b7bda5b0c";
import BODY_2026_09 from "./articlesBody-2026-09.js?v=d9110cf85d4e";
import BODY_2026_10 from "./articlesBody-2026-10.js?v=677e3ebe8166";
import BODY_2026_11 from "./articlesBody-2026-11.js?v=29df37aed046";
import BODY_2026_12 from "./articlesBody-2026-12.js?v=eacb022e6ca0";
import BODY_2027_01 from "./articlesBody-2027-01.js?v=3cd51de0b15a";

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
  ...BODY_2027_01,
};

export default ARTICLES_BODY;
