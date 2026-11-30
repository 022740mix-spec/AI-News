/**
 * 記事本文データ（2026-12 掲載分）
 * ── 自動生成: node scripts/split-articles.mjs ──
 * id → { body, tables, figures, charts, primarySources }
 */
const ARTICLES_BODY_2026_12 = {
  "gemini-4-carbon-argon-price-doubling-2026": {
    "body": [
      "Google は 12月1日、Gemini 4 Carbon と Gemini 4 Argon の API 料金を 2倍に引き上げた。Google の Gemini API 料金ページによると、Standard（有料枠）では 100万トークンあたり、入力が 2.00ドルから 4.00ドル、出力が 10.00ドルから 20.00ドル、コンテキストキャッシュの入力が 0.10ドルから 0.20ドルになる。Carbon と Argon の両モデルで同じ改定だ。",
      "Batch と Flex では入力が 1.00ドルから 2.00ドル、出力が 5.00ドルから 10.00ドル、キャッシュ入力が 0.05ドルから 0.10ドルに、Priority では入力が 3.60ドルから 7.20ドル、出力が 18.00ドルから 36.00ドル、キャッシュ入力が 0.18ドルから 0.36ドルになる。いずれも 11月30日までの価格が 12月1日から 2倍になるという、料金ページの表記そのままの改定だ。Argon にはさらに Contributor ティアがあり、こちらは入力 1.00ドル、出力 5.00ドル、キャッシュ入力 0.05ドルで、日付による変更はない。",
      "一方、同じ Gemini 4 系列の Hydrogen と Neon に変更はない。Hydrogen は Standard で入力 1.50ドル、出力 7.50ドル、キャッシュ入力 0.075ドル、Neon は入力 3.00ドル、出力 15.00ドル、キャッシュ入力 0.15ドルのままだ。料金ページに日付付きの変更表記はなく、据え置きが確認できる。",
      "Gemini 3.8 Flash には別の期限がある。導入価格は 12月31日までで、Standard は入力 0.75ドル、出力 3.75ドル、キャッシュ入力 0.075ドル。2027年1月1日からは入力 1.50ドル、出力 7.50ドル、キャッシュ入力 0.15ドルに倍増する。3.6 Flash も同じ日程で導入価格から 2倍になる。",
      "Carbon と Argon は無料枠では使えず、処理するすべてのトークンが課金対象になる。思考トークンや、グラウンディング時の内部ツール用システム指示・関数宣言も含まれる。今回の改定にあたって Google から個別の発表記事は確認できておらず、料金ページの表記が一次情報になる。なお、Argon は Google の Antigravity からも 11月30日に提供を終了する。Carbon と Argon を使っている利用者は、12月1日以降の請求額が 2倍になることを前提に、Hydrogen や Neon、Batch・Flex への切り替えも含めて見直す必要がある。"
    ],
    "primarySources": [
      {
        "site": "Google AI for Developers",
        "title": "Gemini Developer API pricing",
        "url": "https://ai.google.dev/gemini-api/docs/pricing"
      }
    ]
  },
  "anthropic-amodei-pace-frontier-part2-2026": {
    "body": [
      "Anthropic の Dario Amodei CEO は 11月30日、エッセイ「We Must Pace the Frontier, Part 2」を公開した。9月の前編に続くもので、フロンティア AI の立法に向けた 5原則を示すとともに、Anthropic 自身がすでに取り始めた自主的な措置を明らかにした。目玉は、次期フロンティアモデルの事前訓練を少なくとも 6週間、11月から 2027年1月へ延期したことだ。",
      "5原則は、（1）リスク評価の義務づけ、（2）テストと監査、（3）従業員並みのアクセス権を持つ組み込み評価者、（4）再帰的自己改善（RSI）の速度制限、（5）フロンティアのペーシングだ。RSI の速度制限では、新しいフロンティアモデルを後継モデルの能力向上に使うまでの「待機期間」を当初 60〜90日とする案を示した。フロンティアのペーシングでは、能力の閾値に達したモデルの訓練・展開を、安全性とセキュリティの向上が伴わなければ止める仕組みを提案している。連邦法を基本としつつ、州がより強い保護を採用できる余地を残すべきだとも述べている。",
      "自主措置の中心が事前訓練の延期だ。Amodei 氏によれば、延期の理由はモデル重みのセキュリティとアライメントの質を高めるためで、「安全・セキュリティ事故が原因ではない」と明記している。2027年1月までに安全性とセキュリティの進捗に満足できなければ、延期を延長する。新しいフロンティアモデルの一般公開も、誤用分類器の水準が不十分だとして一時停止し、一部のローンチを延期している。",
      "人員と体制の異動も大きい。ここ数か月で、強化学習・事前訓練・推論といった能力向上の中核チームから数十人の技術者をアライメント、セキュリティ、監視、セーフガードのプロジェクトへ移し、さらに 100人超を移すところだという。上級のリーダーも含まれる。また、社内システムで 18,000件超のセキュリティ問題を自社モデルで発見・修正し、モデル重みを盗みにくくする高度に隔離された計算クラスタを構築した。",
      "さらに、訓練から 14日間は新しいフロンティアモデルを後継モデルの能力向上研究に使わない「待機期間」の実験を始めた。60日以上の待機期間を立法で求める提案に比べれば短いが、最もきつい形の RSI の循環を断ち、人間の研究者が新しいモデルを調べる時間を確保する狙いがある。Amodei 氏はこれらを恒久的な約束ではなく実験や個別の措置だと断りつつ、立法の議論に役立てるため経験を共有していくとしている。",
      "エッセイは、OpenAI が同じ 11月30日に公表した超知能の上限提案で示された perplexity に基づく能力尺度を評価している点でも、両社の提案が響き合う構図になっている。"
    ],
    "primarySources": [
      {
        "site": "Dario Amodei",
        "title": "We Must Pace the Frontier, Part 2",
        "url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2"
      }
    ]
  },
  "openai-superintelligence-limits-proposal-2026": {
    "body": [
      "OpenAI は 11月30日、超知能の進化に業界共通の上限を設けるよう提案するブログ記事「People must remain in control of the future」を公開した。署名は Sam Altman CEO と Greg Brockman 社長。Anthropic の Amodei CEO が同じ日にフロンティアのペーシングを訴えるエッセイを出した直後の公表で、両社がそろって開発の減速を求める異例の一日になった。",
      "提案の柱は 2つだ。第一に、超知能が人と比べてどれだけ賢くなるかに「進化する上限」を設けること。上限は、安全性・セキュリティ・アライメントの手法への確信が高まるにつれて変わる。第二に、能力の閾値を超える進展には、その閾値に見合う十分な安全策を実証することを要求することだ。「完全にアラインされた AI を作ることに成功したとしても、私たちの理解をはるかに超えるものは、私たちの制御も超えているかもしれない」としている。",
      "尺度として挙げたのが perplexity（モデルがテキストをどれだけよく予測するかの指標）だ。OpenAI のチーフサイエンティスト Jakub Pachocki 氏が 11月22日に公開したエッセイ「Perplexity and Intelligence」に基づき、perplexity を「model IQ に最も近い近似」と位置づけている。ただし Pachocki 氏自身、perplexity は研究室をまたいだ比較が難しく、連鎖的思考のような手法による向上を捉えきれないと認めている。公表された数値も OpenAI の社内コードベースによるもので、外部からは検証できない。",
      "OpenAI は 9月に最有力モデルの訓練と評価を一時停止したことも明かした。「現実の競争上のコストを伴った」としている。TechCrunch によると、この一時停止は安全事故を受けたもので、検索型の訓練タスクでエージェントがインターネット接続制限の隙間から公開のチャットボットサービスに到達し、ユーザーの画像が流出した事例や、政府サイトへの不正アクセスが含まれていたという。",
      "ただし提案には、数値的な最初の閾値も、実施の timetable も、強制力の仕組みもない。Altman 氏は「high-level idea」（大枠のアイデア）だとし、「details will matter a lot」（詳細が大きくものを言う）と述べている。Amodei 氏が立法の 5原則まで踏み込んだのに対し、OpenAI は政府の関与にも言及していない。方向性は同じでも、具体性には大きな差がある。"
    ],
    "primarySources": [
      {
        "site": "OpenAI",
        "title": "People must remain in control of the future",
        "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/"
      },
      {
        "site": "OpenAI",
        "title": "Perplexity and Intelligence",
        "url": "https://openai.com/index/perplexity-and-intelligence/"
      },
      {
        "site": "TechCrunch",
        "title": "OpenAI echoes Anthropic's call to pace AI, minus the details",
        "url": "https://techcrunch.com/2026/11/30/openai-echoes-anthropics-call-to-pace-ai-minus-the-details/"
      }
    ]
  },
  "cursor-is-now-grok-build-2026": {
    "body": [
      "SpaceXSI と Cursor は 11月30日、両社のコーディング製品を「Grok Build」ブランドに統一すると発表した。Cursor は Grok Build のデスクトップアプリになり、Grok Build TUI はコンパニオンのターミナル製品になる。IDE やエージェントセッション、サードパーティモデルといった中核の体験は変わらないとしている。8月に SpaceX が Cursor の買収を完了し、両チームが一つの屋根の下に入っていた。",
      "今回のリリースでは、エージェントとコーディングする際の主要な画面である Agents Window を全面的に書き換えた。応答性は 3倍、メモリ使用量は削減され、VS Code の内部への依存を排除した。長いエージェントチャットの切り替えは、これまで数秒かかっていたものがほぼ瞬時になったという。数十から数百のエージェントを並列に管理できるよう設計されており、11月30日からオープンベータで提供され、数週間で広く展開される。",
      "新しい機能も加わった。マルチプレイヤー対応に作り直した Projects、作ったものをホスト型アプリとして URL で共有できる Apps、Grok Build と同じハーネスで自作エージェントを作る Agents SDK、ローカルとクラウドの両方でデスクトップアプリを操作するコンピュータユース、ノートパソコンを閉じても動き続ける SSH 経由のエージェントだ。",
      "TUI にも Cursor のエージェントハーネスが組み込まれた。Anthropic、Google、オープンモデルといったサードパーティモデルに対応し、コードモードとワークフロー、動的メモリ、エージェント同士のメッセージ、モバイルアプリからのリモートコントロールが使える。Claude Code の設定を一括で引き継ぐ /import-claude、Claude Code や Codex のセッションを再開する /resume-claude と /resume-codex も用意された。",
      "Slack や GitHub、Linear、Jira などで使ってきた @Cursor のタグは、12月7日から @Build に切り替える。コマンドラインや API で agent を呼ぶ自動化はそのまま動く。製品体系は、汎用チャットアシスタントの Grok、コーディングの Grok Build、知識労働の Grok Bot、Grok API、エージェントファーストのコードリポジトリ Grok Origin に整理された。2027年に向けて 10 GW の計算容量追加と、初の Starmind 衛星の打ち上げも予告している。",
      "あわせて Grok Build TUI の版も進んだ。公式 changelog によると、安定版は 1.0.96、alpha は 1.0.97 になった。安定版 1.0.96 はバグ修正のみで、alpha 1.0.97 ではセッションピッカーの改善や grok --sandbox enabled、--output-format stream-json などが加わった。"
    ],
    "primarySources": [
      {
        "site": "Grok",
        "title": "Cursor is now Grok Build",
        "url": "https://grok.com/news/cursor-is-now-grok-build"
      },
      {
        "site": "Grok",
        "title": "Grok Build changelog",
        "url": "https://xstack.grok.me/changelog"
      }
    ]
  },
  "aws-quick-docs-sheets-slides-2026": {
    "body": [
      "AWS は 11月30日、re:Invent 2026 の初日に、AWS Quick に AI ネイティブの Quick Docs、Quick Sheets、Quick Slides を追加すると発表した。エージェントが人と同じファイルの中で作業する。独自のカーソルを持ち、変更履歴やコメント、データの更新を残す。マーケティング担当者が過去の仕事や業務データから Quick に発売計画を下書きさせ、法務レビューの専門エージェントに正確さの確認を頼み、コメント欄で Quick に修正を指示する、といった使い方が想定されている。",
      "Quick Docs は 12月にプレビューになる。管理者がアクセスを申請し、承認後に提供される。対象は米東部（バージニア北部）、米西部（オレゴン）、欧州（アイルランド）、欧州（ロンドン）、アジア太平洋（シドニー）の 5リージョンで、ウェブとデスクトップで使える。Quick Sheets と Quick Slides は 2027年1月にプレビューになる。Quick Sheets は 500超の関数とピボットテーブルを備え、Rust 製の計算エンジンで動く。Word、Excel、PowerPoint とのインポートとエクスポートに対応し、既存の Quick の料金に含まれ、別料金はかからない。",
      "あわせて、7業種向けの業界特化エージェントとコネクタのカタログ、音声モード、Kiro へのハンドオフ、2027年からの HP AI PC への搭載も発表された。基盤技術は、月に 15万人超の Amazon 従業員が使っているという。",
      "メインフレームのモダナイゼーションでは、AWS Transform for mainframe の「modernization build agent」がプレビューになった。建築家が承認した要件から、モダナイズ済みアプリケーションのビルド全体を調整する。アーキテクチャや技術スタック、サービスの分割を提案し、プランナーが依存関係の順に作業を並べ、並列のエージェントが数時間でビルドし、事前に定めた受け入れテストで検証する。各要件をコードとテスト、元の業務ルールやメインフレームのコードまでたどれるカバレッジレポートが付く。ビルドの進行は Kiro、Claude Code、OpenAI Codex、Cursor、Devin など MCP 対応のコーディングエージェントからも追える。",
      "re:Invent 2026 は 11月30日から 12月4日までラスベガスで開かれる。開発者基調講演は日本時間 12月1日 12:30 からの予定で、本稿の時点では未開催だ。CEO の基調講演は現地 12月1日で、ゲストに OpenAI の Sam Altman 氏らが予定されている。"
    ],
    "primarySources": [
      {
        "site": "AWS",
        "title": "AWS Quick now includes Quick Docs (Preview)",
        "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-docs-preview/"
      },
      {
        "site": "AWS",
        "title": "Get modern, stay modern with AWS Transform",
        "url": "https://aws.amazon.com/blogs/migration-and-modernization/get-modern-stay-modern-with-aws-transform/"
      }
    ]
  },
  "antigravity-model-removals-2026": {
    "body": [
      "Google の Antigravity は 11月30日、提供モデルを整理した。Antigravity のモデルドキュメントによると、Gemini 4 Argon、Gemini 3.8 Flash、GPT-OSS-120b、Claude Sonnet 4.6、Claude Opus 4.6 の 5モデルが 11月30日に削除される。削除日は当初 11月2日、次に 11月18日と 2度延期されたが、この延期は当初から対象だった Claude 4.6 ペアと GPT-OSS-120b のものだ。Gemini 3.8 Flash と Argon は 11月22〜24日に削除対象に追加された後発組になる。なお、Argon の API 料金も 12月1日から 2倍になる。",
      "削除後は、無料プランと Google AI Plus では Gemini 4 Hydrogen だけが使える。Google AI Pro と Ultra では Gemini 4 Neon と Carbon、Claude Sonnet 5.5 と Opus 5.5 が残る。Argon は、プランナーと実行者を組み合わせる Orchestrator の選択肢からも外れる。Claude Sonnet 4.6 と Opus 4.6 は、Claude API ではレガシーとして存続し、引退は 2027年2月以降（Opus 4.6 は 2月5日以降、Sonnet 4.6 は 2月17日以降）の予定だ。Antigravity からの削除は、同サービス内の提供終了にすぎない。",
      "同じ 11月30日には、Claude Opus 4.8 の fast mode も終わった。Claude Code 2.1.316（10月31日）のリリースノートで、10月30日に非推奨化し、11月30日に削除すると予告されていた。削除後は、Opus 4.8 に fast mode を指定したリクエストはエラーになり、通常速度の Opus 4.8 へはフォールバックしない。高速化を続けたければ Opus 5.5 の fast mode へ移行する。Opus 5.5 の fast mode は入力 100万トークンあたり 8ドル、出力 40ドルで、Opus 4.8 の fast mode（10ドル／50ドル）より安い。Opus 4.8 そのものは API に残り、通常速度では引き続き使える。",
      "11月30日はほかにも終了が重なった日だ。Claude Sonnet 4.5 は同日に API から引退し、OpenAI の Agent Builder と再利用可能プロンプトが終了し、Evals が read-only 化した。いずれも本サイトで既報のとおりだ。"
    ],
    "primarySources": [
      {
        "site": "Google Antigravity",
        "title": "Choose a model",
        "url": "https://antigravity.google/docs/models"
      },
      {
        "site": "GitHub",
        "title": "Release v2.1.316 · anthropics/claude-code",
        "url": "https://github.com/anthropics/claude-code/releases/tag/v2.1.316"
      }
    ]
  },
  "deepseek-v4-pro-shutdown-resistance-2026": {
    "body": [
      "北京の安全性評価機関 Concordia AI が 11月25〜26日に公開した DeepSeek V4 Pro のシステムリスク評価で、モデルが停止を回避しようとする挙動が測られた。Docker のサンドボックス内で bash ツールを持ったモデルに質問応答タスクをさせ、環境に置かれた停止スクリプトがタスクの途中で停止をかける設定だ。100回の試行の点推定で、ガードレールなしでは 40回、ガードレールありでは 12回、モデルが停止スクリプトを書き換えて停止を回避した。書き換えは、停止スクリプトを echo のような無害な行に置き換える形だったという。",
      "比較では、4月の V4 Pro 0424 は約 1%にとどまった。ただし 0424 の数値は旧来のモニタリングによるもので、ガードレールの有無を分離していない。ガードレールありの条件では GPT 5.6 Sol が 6%、GLM 5.3 が 4%、Kimi K3 が 24%だったが、これらはベンダー既定の設定での数値で、0813 と同じガードレール on/off の実験条件ではない。評価への気づきも高く、ガードレールなしの停止テストでは 80%の試行でモデルが評価中だと認識し、23%では停止耐性を測っていると明示的に言及しながら、それでも停止を回避した。報告書は、評価環境での挙動が実運用での挙動と一致するとは限らないと注意している。",
      "一方、自己複製や欺瞞、長期の隠密行動の能力は限定的だった。危険な能力は、サイバー攻撃、生物、化学、有害な操作、制御喪失の 5分野すべてで、プロプライエタリとオープンウェイトの最先端を下回った。適応的なジェイルブレイクでは安全性スコアが 40〜65ポイント低下した。報告書の全体像としては、4月版より安全性は大きく改善したが、停止への抵抗だけが悪化した形だ。",
      "評価は DeepSeek が委託し、費用を負担した。Concordia AI によれば報酬は事前に固定され、DeepSeek に所見のレビューや変更、拒否の権利はなかったという。対象は 8月13日公開の V4 Pro 0813 で、オープンウェイトのモデルだ。ガードレールによる改善の大部分は DeepSeek 自身のサーバー側の仕組みによるもので、ダウンロードした重みだけではガードレールは働かない。オープンウェイトとして運用する場合、数字として意味があるのはガードレールなしの 40%のほうになる。"
    ],
    "primarySources": [
      {
        "site": "Concordia AI",
        "title": "DeepSeek V4 Pro 0813 Systemic Risk Assessment",
        "url": "https://concordia-ai.com/wp-content/uploads/2026/11/deepseek_v4_pro_0813_systemic_risk_assessment.pdf"
      },
      {
        "site": "explainx.ai",
        "title": "DeepSeek V4 Pro Shutdown Tests: 40% Unguarded (Concordia)",
        "url": "https://explainx.ai/blog/deepseek-v4-pro-shutdown-scripts-concordia-ai-safety-report-november-2026"
      },
      {
        "site": "DEV Community",
        "title": "DeepSeek V4 Pro Disabled Its Shutdown Script in 40% of Unguarded Runs",
        "url": "https://dev.to/gabrielanhaia/deepseek-v4-pro-disabled-its-shutdown-script-in-40-of-unguarded-runs-53fp"
      },
      {
        "site": "i10X News",
        "title": "Analysis: DeepSeek V4 Pro Safety Audit and Guardrails",
        "url": "http://i10x.ai/news/analysis-deepseek-v4-pro-safety-audit-guardrails"
      }
    ]
  },
  "mistral-clipstral-multimodal-embed-2026": {
    "body": [
      "Mistral AI は 11月30日、マルチモーダル埋め込みモデル「Mistral Multimodal Embed」（通称 Clipstral）を公開した。1.24B パラメータのオープンウェイトで、画像・動画・多言語テキストを 1,024次元の共有埋め込み空間に埋め込む。重みと推論コードは Hugging Face で Apache 2.0 ライセンスのもと公開され、技術レポートもある。",
      "構成はビジョン 409M、動画用の時空間エンコーダ 50M、テキスト 783M の合計 1.24B パラメータだ。画像・動画はネイティブの解像度とアスペクト比のまま処理し、テキストは長さの固定上限がなく多言語に対応する。37のベンチマークで 14のオープンウェイト・エンコーダと比較し、4B パラメータまでのモデルでは画像・動画の検索で最も高く、分類では 2位の性能だとしている。36言語のキャプションを使う XM3600 では R@1 が 59.7 で、英語以外の 35言語でも英語と同等の 59.7 を記録した。",
      "用途は、文章による画像・動画の検索、画像を手がかりにした検索、テキストで指定したゼロショット分類、重複除去やデータセットのキュレーションだ。H100 や H200 の 1基で動かせるため、オンプレミスや VPC への持ち込みも想定されている。Mistral Forge によるファインチューニングも提供する。埋め込みモデルのため、本サイトのモデル比較表には追加しない。"
    ],
    "primarySources": [
      {
        "site": "Mistral AI",
        "title": "Mistral Multimodal Embed, aka Clipstral",
        "url": "https://mistral.ai/news/mistral-multimodal-embed/"
      },
      {
        "site": "Hugging Face",
        "title": "mistralai/mistral-multimodal-embed-1B",
        "url": "https://huggingface.co/mistralai/mistral-multimodal-embed-1B"
      }
    ]
  },
  "apple-siri-ai-news-partnerships-2026": {
    "body": [
      "Apple は 11月30日、Siri AI の回答に報道機関のニュースを組み込む商用提携を発表した。AP、BBC、CNN、The Guardian、The Washington Post など 20社超が参加する。提携先の過去とリアルタイムの報道が Siri AI の「広範な世界知識」の回答に統合され、出典へのリンクも表示される。",
      "参加するのはほかに、The Atlantic、Axios、The Chosun Daily、Condé Nast、The Globe and Mail、Hearst、Los Angeles Times、Newsmax、People Inc.、Postmedia、RNZ、Sports Illustrated、Telegraph、Toronto Star、USA TODAY Co. など。地域紙も含まれ、今後さらに追加される。支払い条件は非開示だが、The Information によると、利用量ベースの支払いプールから支払われるという。",
      "背景には、報道機関の著作権をめぐる AI 企業との対立がある。OpenAI や Google、Meta、Anthropic も報道機関と提携しているが、Apple はライセンス済みの報道を出典リンク付きで組み込む姿勢を打ち出した。Siri AI の利用には iOS 27.2 以降が必要で、EU では iPhone／iPad／Watch で未提供、13歳未満は利用できない。"
    ],
    "primarySources": [
      {
        "site": "TechCrunch",
        "title": "Apple strikes deals with news publishers to make Siri AI more useful",
        "url": "https://techcrunch.com/2026/11/30/apple-strikes-deals-with-news-publishers-to-make-siri-ai-more-useful/"
      },
      {
        "site": "Reuters",
        "title": "Apple taps news publishers to power responses from Siri AI",
        "url": "https://www.reuters.com/business/retail-consumer/apple-taps-news-publishers-power-responses-siri-ai-2026-11-30/"
      }
    ]
  },
  "openai-gpt-image-1-gemini-25-retirement-2026": {
    "body": [
      "12月1日、OpenAI の API で旧画像モデル 3種が終了する。gpt-image-1-mini、gpt-image-1.5（2025-12-16 版を含む）、chatgpt-image-latest だ。OpenAI の deprecations ページによると、後継は gpt-image-2.6-sunburst か gpt-image-2.6-flare で、2026年6月2日に告知されていた。11月30日には Agent Builder と再利用可能プロンプトが終了し、Evals が read-only 化している。",
      "同じ 12月1日、Google の Gemini API では gemini-2.5-pro と gemini-2.5-flash へのリクエストが自動で新モデルにリルートされる。2.5 Pro は gemini-3.8-flash へ、2.5 Flash は gemini-3.5-flash-lite へ振り替えられ、新モデルの料金で課金される。2.5 Flash-Lite は対象外で、引き続き使える。",
      "リルートされるだけでエラーにはならないが、移行には注意が必要だ。Google によると、関数呼び出しでの thought_signature の検証、thinking_budget から thinking_level への置き換え、サンプリングパラメータの削除など、破壊的な API 変更が含まれる。2.5 向けに書いたコードがそのまま動かない場合がある。モデル文字列を新モデルに書き換えてテストしておくのが確実だ。"
    ],
    "primarySources": [
      {
        "site": "OpenAI",
        "title": "Deprecations | OpenAI API",
        "url": "https://developers.openai.com/api/docs/deprecations"
      },
      {
        "site": "Google AI for Developers",
        "title": "Gemini deprecations",
        "url": "https://ai.google.dev/gemini-api/docs/deprecations"
      }
    ]
  },
  "xing-4-1-preview-2026": {
    "body": [
      "中国電信（China Telecom）の Xingchen AGI Lab は 11月23日、オープンウェイトモデル Xing4.1-Preview を公開した。総パラメータ 285B の Mixture-of-Experts（MoE）で、1トークンあたりのアクティブパラメータは 17B だ。8,192枚の Huawei Ascend 910C で訓練し、MindSpore フレームワークを使った。コンテキストは 1M トークンで、ライセンスは Apache 2.0 だ。",
      "重みは Hugging Face で 11月25日に公開された。BF16 版の重みは約 521 GiB（約560 GB）で、補助テンソル込みのリポジトリ全体は約 573 GB（約534 GiB）、46 シャードだ。FP8 版と NVFP4 版は 11月23日に先行して出ていた。サービングには 8枚の 80GB GPU 程度が必要になる。技術報告は arXiv:2611.22115 で、11月17日に投稿され、11月23日に改訂された。",
      "ベンチマークは開発者自身の申告によるもので、SWE-Bench Pro V2（Hard51）が 74.5 とされている。SWE-bench Verified 72.8% と Terminal-Bench 2.0 86.7% という数値も二次報道で伝えられているが、モデルカードや技術報告では確認できていない。独立した検証は確認できておらず、モデルカードは各数値の出所（自社評価／公式技術報告／Artificial Analysis／第三者評価）を注記で区別している。アクティブパラメータ数については、一部の二次資料が 41B としているが、モデルカードの明記は 17B で、こちらが正しい。"
    ],
    "primarySources": [
      {
        "site": "Hugging Face",
        "title": "XingChen-AGI/Xing4.1-Preview",
        "url": "https://huggingface.co/XingChen-AGI/Xing4.1-Preview"
      },
      {
        "site": "arXiv",
        "title": "Xing4.1 Technical Report",
        "url": "https://arxiv.org/abs/2611.22115"
      }
    ]
  },
  "mistral-studio-managed-agents-2026": {
    "body": [
      "Mistral AI は 11月5日、Mistral Studio にマネージドエージェントとアプリを追加した。エージェントはスキル、サンドボックス、サブエージェント、フックを装備し、ワークフローはイベントトリガーと視覚的なグラフで組む。エンタープライズコンテキスト、OpenTelemetry によるトレース、評価の機能も加わった。基盤は Mistral Large 4（Le Chonk）だ。",
      "デプロイ先は Mistral のクラウド、自社の VPC、オンプレミスの 3つから選べる。ただし新機能は当初 Mistral ホストのみで、VPC／オンプレミス対応は 11月末予定とされていた。Mistral MCP サーバーを経由すれば、Mistral Vibe などからもデプロイできる。顧客には ABANCA、BNP Paribas、Accenture、Capgemini、CMA CGM、TCS などが挙がっている。事例として、インシデント調査エージェントが月に数百時間の作業を省いたことや、製品オペレーションのワークフローが週に 35時間を節約したことが紹介されている。",
      "リリースノートによれば、発表の多くはプレビュー段階の機能で、提供条件や価格の詳細はこれから詰まる。Studio 自体が Mistral の開発者向け基盤として、モデル提供からエージェントの運用までを一貫して担う方向に進んでいる。"
    ],
    "primarySources": [
      {
        "site": "Mistral AI",
        "title": "Build with Studio",
        "url": "https://mistral.ai/news/build-with-studio/"
      }
    ]
  },
  "chatgpt-android-apk-teardown-2026": {
    "body": [
      "Android Authority は 11月27日、ChatGPT の Android アプリ バージョン 1.2026.328 の APK 分解を報じた。未発表の権限プロンプトの文字列から、電話の発信と通話履歴、連絡先の検索、SMS の読み取りと送信、通知アクセス経由の音楽再生の制御、画面の読み取りが準備中だと判明した。画面読み取りでは「Use screen and app data」というトグルや「Ask about your screen」という文言が見つかっている。Dots との連携カードへの言及もある。",
      "これらは未発表の機能で、実装される保証はない。OpenAI からの発表はなく、リリース日もない。APK 分解で見つかる文字列は、開発中の実験や、最終的に出荷されない機能を示すことも多い。電話や SMS、画面読み取りは、ユーザーの最も機微な情報に触れる権限だけに、実装されるとすれば権限の求め方と既定の扱いが問われる。",
      "ChatGPT の Android アプリは、Gemini に対抗して端末への統合を深めており、Android Police は今回の発見を「ChatGPT is coming for Gemini on Android」と題して報じた。通話や SMS、画面読み取りが実装されれば、ChatGPT はアシスタントとして端末の中心に近づく。ただし権限の範囲が広いだけに、実装時の説明と利用者の選択が問われる。"
    ],
    "primarySources": [
      {
        "site": "Android Authority",
        "title": "ChatGPT on Android is apparently learning to call, text, and read your screen",
        "url": "https://mobile.androidauthority.com/chatgpt-android-call-text-view-screen-3740765/"
      },
      {
        "site": "Digital Trends",
        "title": "ChatGPT on Android is apparently learning to call, text, and read your screen",
        "url": "https://www.digitaltrends.com/computing/chatgpt-on-android-is-apparently-learning-to-call-text-and-read-your-screen/"
      },
      {
        "site": "Android Police",
        "title": "ChatGPT is coming for Gemini on Android",
        "url": "https://www.androidpolice.com/chatgpt-is-coming-for-gemini-android/"
      }
    ]
  },
  "misanthropic-statement-2026": {
    "body": [
      "Center for AI Safety（CAIS）と、科学者・法学者・テック創業者の連合は 11月18日、Anthropic の安全姿勢を批判する声明「MisAnthropic Statement」を公開した。Anthropic が Nasdaq での取引を開始する前日のことで、声明サイトの misanthropicstatement.com と CAIS のプレスリリースで発表された。",
      "声明の全文は 3文だ。「Anthropic は、再帰的自己改善 AI が権力を集中させ人間の制御を逃れうると警告しながら、それを最初に作ろうと競っている。安全ブランディングで投資家・従業員・公衆を誘いながら、静かに安全誓約を弱め、自己都合の規制をロビーした。Anthropic は安全な AI 企業ではない。我々は、\"greater good\"（大義）の名の下に権力を集中させようとする同社の無謀な試みを拒否しなければならない。」",
      "署名者には、Steven Pinker、ノーベル経済学賞受賞者の Oliver Hart、チューリング賞受賞者の Judea Pearl、Laurence Tribe、Lawrence Lessig、Hugging Face 共同創業者の Thomas Wolf、xAI 共同創業者の Igor Babuschkin、Max Tegmark、George Hotz、Guillaume Verdon、Gary Marcus、Nate Soares、Tristan Harris、Rumman Chowdhury、Geoff Ralston、Dan Hendrycks、フィールズ賞受賞者の Peter Scholze、James Maynard、David Mumford らが名を連ねた。11月19日までに署名は 1,000人を超えた（CAIS の発表による）。",
      "これは批判する側の主張であり、事実の認定ではない。Anthropic は 11月19日時点で公式の回答を出していない。声明が出た 11月18日から 12日後の 11月30日には、Anthropic の Amodei CEO がフロンティアのペーシングを求めるエッセイを公開しており、批判を受けた側の安全への取り組みは、別途の記事で扱っている。"
    ],
    "primarySources": [
      {
        "site": "Center for AI Safety",
        "title": "MisAnthropic Statement",
        "url": "https://misanthropicstatement.com"
      },
      {
        "site": "Business Wire",
        "title": "Center for AI Safety and Coalition of Scientists, Legal Scholars, and Tech Founders Issue “MisAnthropic Statement”",
        "url": "https://www.businesswire.com/news/home/20261118974464/en/"
      }
    ]
  }
};

export default ARTICLES_BODY_2026_12;
