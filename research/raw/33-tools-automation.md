# 33. Automationカテゴリー調査: n8n / Make / Zapier / Firecrawl

調査日: 2026-12-08 / 担当: 情報収集役（Automation）
凡例: 数字には出典URL。【推測】= 筆者の推測、【未確認】= 一次情報で確認できなかったもの。
調査メモ: WebSearch 37回使用。料金ページ・Firecrawl changelog・Firecrawl About は 2026-12-08 時点のページ本体を取得して確認。WebFetch は多くのドメイン（siliconangle.com、firecrawl.dev など）がこの環境から到達不可だったため、一部は検索スニペット経由の確認にとどまる。

---

## 0. 3行サマリー

1. 4社とも2026年に「人がノードを並べる」から「AIエージェントが作る→人がキャンバスで検査・承認」へ移った。Zapier は Next Gen Zaps（Claude/ChatGPT から作る）、Make は Maia とキャンバス内エージェントで「glass box」を掲げ、n8n は Assistant と Agents タブ、Firecrawl は「エージェントのための知識インフラ（Alexandria）」。
2. 熱狂の源泉はそれぞれ違う。n8n は「無料セルフホスト＋実行単位課金＋YouTube の“稼げる自動化”文化」、Zapier は「10,000+ アプリと圧倒的な分かりやすさ」、Make は「見て分かるビジュアル」、Firecrawl は「OSS＋開発者/エージェント向けの最短導線」。
3. 盗むべき核は4つ。①会話で作って、キャンバスで見える化（Make/n8n）、②失敗したら課金しない・1回の実行で1カウント（n8n）、③AIエージェントにも人にも同じ入口（Firecrawl の「Are you an AI agent?」導線、Zapier MCP）、④毎日ちいさく出す changelog マーケティング（Firecrawl）。

---

## 1. n8n（エヌエイトエヌ）

### 1-1. 機能
- **主要機能**: ノード型ワークフローエディタ、コードステップ（JS/Python）、HTTP/GraphQL リクエスト、Webhook トリガー、AI Agent ノード、MCP Server Trigger / MCP Client、データテーブル、評価（Evaluations）、Insights。セルフホスト（Community Edition）とクラウドの両方がある。出典: https://n8n.io/pricing
- **GitHub スター**: 213,460（料金ページ表示、2026-12-08 取得）。出典: https://n8n.io/pricing
- **最近1年の新機能**
  - **n8n 2.0（2025-12）**: beta 12/8、stable 12/15。「保存」と「公開」を分けた（Save＝下書き、Publish＝本番）。セキュリティ既定値の強化（Code ノードからの環境変数アクセス無効化、Execute Command ノードを既定で削除）、キャンバスの見た目刷新、サイドバー UX。出典: https://blog.n8n.io/introducing-n8n-2-0 / https://docs.n8n.io/2-0-breaking-changes
  - **Assistant**: 自然言語でワークフローを作成・編集・テスト・デバッグする「ワークフロー構築エージェント」。旧 AI Workflow Builder の後継。出典: https://community.n8n.io/t/introducing-the-ai-assistant-the-workflow-building-agent-inside-n8n/302667?tl=en / https://alternativeto.net/news/2026/9/n8n-launches-ai-powered-assistant-to-build-run-and-debug-automations-from-plain-language/
  - **n8n Agents（2.40、2026-09-21）**: AI Agent ノードとは別物として、専用ビルダー・専用メモリを持つ「エージェント」を、プロジェクト内のワークフロー横の独立タブで管理できる。出典: https://community.n8n.io/t/introducing-n8n-agents-a-new-way-to-build-agents-you-set-up-once-and-use-anywhere/306323
  - ガバナンス（2026-10〜11）: 使えるノードや認証情報の制限（2.44）、エージェントのアーカイブと復元（3.3）。3.0 は 2026-10。出典: https://docs.n8n.io/changelog/release-notes
  - 料金表には「AI models without API keys」「Gateway credits」「Human approval for tool calls」「Hosted and embedded chat」がある。APIキーなしでAIを使え、ツール呼び出しを人が承認できる。出典: https://n8n.io/pricing
  - 2026年にブランドを刷新した（新ロゴ・書体・色。後述）。出典: https://blog.n8n.io/n8n-brand-refresh-2026/

### 1-2. デザイン
- **ブランド**: 2026年のリフレッシュで新ロゴを導入。8つの接続点と8つのノードで、名前の「8」を表す。アクセントのピンクは #FF91AC（ガイドライン記載とされる）、書体は EK Baumer をカスタムした「n8n Baumer」。旧色 #EA4B71 は二次情報で、日付不明。出典: https://blog.n8n.io/n8n-brand-refresh-2026/ / https://vectorseek.com/rebranding/n8n-logo-rebrand-2026/ / https://www.designyourway.net/blog/n8n-logo/ 【ガイドライン原本は未確認】
- **エディタ**: 左→右に流れるノードグラフ。各ノードの入出力データ（JSON/テーブル/スキーマ）をその場で確認して「ピン留め」できるのが開発者に好かれている【推測：一般に知られた仕様。今回は一次確認なし】。
- **評価**: 2.20.9 更新後に「キャンバスのコントラストと付箋色が劣化した」というフィードバックがある。出典: https://community.n8n.io/t/canvas-contrast-ui-feedback-after-update-to-2-20-9/295850 。テーマ編集機能や縦向きレイアウトの要望も出ている。出典: https://community.n8n.io/t/custom-themes-and-visual-customization-n8n/206296?tl=en
- **オンボーディング**: クラウドは無料トライアル、クレジットカード不要。トライアルは 1,000 実行・Assistant 800 クレジット付き。出典: https://n8n.io/pricing
- **操作設計の総評【推測】**: 「エンジニアが気持ちよく使えるビジュアル」。非エンジニアには JSON のマッピングが壁になる（G2 の不満と一致）。AI の Assistant はこの壁を下げる役割だ。

### 1-3. 中身（熱狂の源泉）
- **無料でセルフホストでき、課金は「実行単位」**: 何ステップあっても1回の実行は1カウント。「If it doesn't run, you don't pay（動かなければ払わない）」。出典: https://n8n.io/pricing
- **AI への全振り**: TechCrunch によると、2025年3月時点で ARR は前年比5倍、直前2か月で倍増した。出典: https://techcrunch.com/2025/03/24/fair-code-pioneer-n8n-raises-60m-for-ai-powered-workflow-automation
- **クリエイター経済**: YouTube や Skool で「n8n で AI インフルエンサーを作って稼ぐ」系のコンテンツが量産され、再現欲を刺激している。出典: https://ai.plainenglish.io/how-a-21-year-old-made-over-27-000-building-an-ai-influencer-using-n8n-09b6e6cf9ed2 / https://100-school.beehiiv.com/p/the-digest-why-is-everyone-obsessed-with-n8n-5627
- **テンプレート**: 第三者トラッカーの集計では約 8.5K テンプレート・約 1.7K クリエイター。別の集計では 13,113 件。テンプレートには有料価格フィールドもある。出典: https://n8n-pulse.gui.do/templates / https://community.n8n.io/t/i-indexed-13-113-n8n-workflow-templates-heres-what-people-actually-automate/323360 / https://apify.com/johnvc/n8n-workflow-templates-scraper 【公式の総数は未確認】
- **コミュニティ**: フォーラムは 170,000 人以上。出典: https://n8n.io/pricing

### 1-4. 料金（2026-12-08、n8n.io/pricing。年払い時の月額）
| プラン | 価格 | 実行数/月 | 主な特徴 |
|---|---|---|---|
| Community | 無料（セルフホスト） | 無制限 | GitHub 版 |
| Starter | €20 | 2.5K | 同時実行5、Assistant 1,600 クレジット |
| Pro | €50 | 10K | 同時実行最大50、Assistant 最大9,600 |
| Business | €667 | 40K | セルフホストのみ、SSO、Git、Queue mode |
| Enterprise | 要相談 | カスタム | 200+ 同時実行、SLA |

出典: https://n8n.io/pricing 。社員20人未満のスタートアップは Business が50%オフ。ユーザー数は全プラン無制限。

### 1-5. 評価
- **G2**: 4.7/5（約328件、2026-11 時点のスナップショット）。出典: https://www.g2.com/products/N8N/reviews
- **褒め言葉**: 柔軟性。セルフホストなら実行制限や課金がない。統合が豊富。「学習曲線は急だが、JSON や API が理解できるようになる」。Reddit/Discord の助け合いも評価されている。出典: https://www.g2.com/products/n8n/reviews_and_filters / https://www.capterra.com/p/198028/n8n-io/reviews/
- **不満**: 非エンジニアには急な学習曲線（複雑な JSON マッピング）。セルフホストの運用負担（SSL、環境変数、アップデート）。クラウド限定機能がある。出典: 同上 / https://community.latenode.com/t/self-hosted-n8n-users-whats-your-experience-thinking-of-switching-to-alternatives/38723
- **HN / OSS 界隈**: Sustainable Use License（fair-code）は OSI 承認ではなく、「オープンソースを名乗るのは誤解を招く」という批判が根強い。n8n は「クラウド事業者のただ乗りを防ぐため」と反論している。出典: https://blog.n8n.io/announcing-new-sustainable-use-license / https://lists.opensource.org/pipermail/license-discuss_lists.opensource.org/2020-July/021812.html / https://www.activepieces.com/blog/n8n-license-fair-code-community-enterprise-2026

### 1-6. 会社と人物
- **運営**: n8n GmbH（ベルリン）。
- **創業者 Jan Oberhauser**: 単独創業の CEO。Stuttgart Media University で Audiovisual Media を専攻し、VFX 業界とソフトウェア開発を経験。前職は link.fish の創業者。出典: https://www.crunchbase.com/person/jan-oberhauser / https://tech.eu/2025/12/01/i-definitely-want-a-european-listing-says-nvidia-backed-n8n-ceo/
  - 原体験は「VFX の現場で、時間の 90% が既存のものの再実装に消えた」こと。有能な同僚がパイプラインエンジニアに依存している状況に問題意識を持った。出典: https://www.taskade.com/blog/n8n-workflow-automation-history.md（二次情報）
  - 考え方: コミュニティ主導のプロダクトづくりと fair-code。上場は欧州でしたい。「IPO 後には別の人が経営する方が良い時期が来るかもしれない」とも発言。出典: https://tech.eu/2025/12/01/i-definitely-want-a-european-listing-says-nvidia-backed-n8n-ceo/ / https://sequoiacap.com/podcast/training-data-jan-oberhauser
  - 投資家 Felicis は AI 以前の同社を「成長は悪くないが突出してはいない」と表現した。出典: https://www.felicis.com/blog/how-jan-oberhauser-and-n8n-became-essential-to-the-ai-revolution
- **資金調達と評価額**
  - 2025-03 Series B $60M（Highland Europe 主導）。当時の評価額は資料により $270M〜$355M と食い違う。出典: https://techcrunch.com/2025/03/24/fair-code-pioneer-n8n-raises-60m-for-ai-powered-workflow-automation / https://sifted.eu/articles/n8n-2bn-valuation
  - 2025-10-09 Series C $180M、評価額 $2.5B（Accel 主導、NVentures〈NVIDIA〉、Meritech、Redpoint、Sequoia、Felicis など）。累計 $240M。出典: https://blog.n8n.io/series-c/ / https://www.bloomberg.com/news/articles/2025-10-09/ai-agent-startup-n8n-nets-2-5-billion-valuation-with-backing-from-nvidia
  - 2026-05-12 SAP が戦略投資（セカンダリー）、評価額 $5.2B。SAP の Joule Studio に n8n を組み込む複数年契約付き。投資額は非公開で、Handelsblatt は $60M と報道【未確認】。出典: https://tech.eu/2026/05/12/n8n-s-valuation-doubles-to-5-2bn-following-sap-strategic-investment/ / https://www.bloomberg.com/news/articles/2026-05-12/sap-invests-in-ai-automation-startup-n8n-at-5-2-billion-value / https://heise.de/-11294028
- **ARR**: Sacra の推定では 2025年末 $70M → 2026年4月 $100M【会社は未確認】。出典: https://sacra.com/research/n8n
- **顧客**: アクティブユーザー 230,000 人以上、エンタープライズ顧客 3,000 社以上（Microsoft、KPMG、Vodafone、Volkswagen など）。出典: https://sacra.com/c/n8n/ / https://enterprisedna.co/resources/ai-map/company/n8n

### 1-7. 盗めるポイント
- **機能**: 「1回の実行＝1課金」というシンプルな単位。データをピン留めして、外部 API を叩かずにテストする仕組み。ツール呼び出しの前に人が承認する（Human approval）。
- **デザイン**: 名前の「8」をロゴの8ノードにかけたように、ブランドとプロダクト構造を一致させる。
- **成長**: 無料のセルフホスト版で開発者の母集団を作り、組織向け機能（SSO、Git、環境分離）で収益化する。クリエイターに「稼げるテンプレート」を作らせてマーケティングを外部化する。

---

## 2. Make（旧 Integromat）

### 2-1. 機能
- **主要機能**: シナリオ（ビジュアルなワークフロー）、ルーター/フィルター、イテレーター/アグリゲーター、3,500+ アプリ、サブシナリオ、Make Code App（JS/Python）、Make Grid（自動化全体の地図）、MCP Server、AI Content Extractor、AI Web Search（beta）。出典: https://www.make.com/en/pricing
- **最近1年の新機能**
  - **Maia by Make**: 会話で自動化と AI エージェントを作る「AI 同僚」。全ユーザーに公開。既存シナリオの修正や失敗ステップのデバッグにも対応。2026-10 のアップグレードで記憶を持ち、毎回ゼロから説明しなくてよくなった。出典: https://www.make.com/en/maia-by-make-announcement / https://www.make.com/en/blog/plan-and-build-better-workflows-with-maia-by-make-upgraded
  - **次世代 Make AI Agents（2026-02-11）**: シナリオのキャンバス内でエージェントを構築・実行・デバッグできる。Reasoning パネルで判断の過程を1ステップずつ表示し、キャンバス上でチャットしてテストできる（open beta）。出典: https://make.com/en/blog/announcing-next-generation-make-ai-agents / https://help.make.com/meet-the-new-make-ai-agents-app.md
  - MCP ツール対応、AI サブエージェント（専門エージェントへの委譲）、組織全体での共有、エージェントライブラリ。出典: https://make.com/whats-new
  - **Make Grid**: 自動化の全体像を自動で描く地図。2026-03 にアプリやモジュールを並べ替えられるようになった。出典: https://help.make.com/explore-make-grid?hl=en
  - **Waves '26（プラハ、2026-10-19〜20）**: 「glass box」構想を発表。自律的な業務を「見える・統制できる」状態に置くというもの。エージェント評価（evals）なども予告。出典: https://diginomica.com/waves-2026-make-sets-out-its-glass-box-vision-deeper-enterprise-ai-adoption / https://www.make.com/en/blog/waves26-the-glass-box-for-the-agentic-era
  - 2025-10 にナビゲーションを刷新（紫の左メニュー、ボタンやドロップダウンの改善、段階的にオプトイン）。出典: https://www.make.com/en/blog/product-navigation-redesign-2025

### 2-2. デザイン
- **ブランド**: 2022年に Integromat から Make へ改名。ロゴは「倒れるドミノ」で、小さな動作が連鎖を起こすことを表す。色は紫〜ピンクのグラデーションに黒のワードマーク。出典: https://www.make.com/en/integromat-evolves-to-make / https://digidop.com/blog/make-integromat-new-no-code-automation-tool-2022
- **エディタ**: モジュールを丸いアイコンで表し、点線でつないで流れを見せる。実行中は各モジュールに処理件数の吹き出しが出て、データの流れを「アニメーションのように」追える【推測：一般的に知られる UI。今回は一次確認なし】。Grid では紫の矢印リンク＝トリガー、バイオレットのリンク＝データと色で意味を分けている。出典: https://help.make.com/explore-make-grid?hl=en
- **評価**: G2・Capterra で最も褒められるのは「直感的なビジュアルとドラッグ&ドロップ」。一方、複雑なシナリオでは見づらく、エラー処理が直感的でないという声もある。出典: https://www.g2.com/products/make/reviews / https://www.capterra.com/p/154278/Make/
- **CEO の問題提起**: Waves 2026 で Veit は「ドラッグ&ドロップ開発の時代は終わりに近い」と示唆した。キャンバスは「作る場所」から「エージェントが作ったものを検査・修正する場所」へ変わる。出典: https://diginomica.com/waves-2026-make-sets-out-its-glass-box-vision-deeper-enterprise-ai-adoption

### 2-3. 中身（熱狂の源泉）
- 「見て分かる」複雑な自動化を、Zapier より安く作れる。代理店やフリーランスの自動化屋に支持されている【推測】。
- スタートアッププログラムは Teams プランを最大6か月無料、その後3か月50%オフ。出典: https://www.make.com/en/pricing
- コミュニティとカンファレンス（Waves）を自社で持っている。出典: https://waves.make.com/

### 2-4. 料金（2026-12-08、make.com/pricing。年払い時の月額、10,000クレジット/月の場合）
| プラン | 価格 | 単価 | 特徴 |
|---|---|---|---|
| Free | $0 | 1,000クレジット/月 | アクティブシナリオ2、最短15分間隔 |
| Core | $12 | $1.20/1K | 無制限シナリオ、1分間隔、API |
| Pro | $21 | $2.10/1K | 優先実行、カスタム変数、全文ログ検索 |
| Teams | $38 | $3.80/1K | チームとロール |
| Enterprise | 要相談 | — | SSO、監査ログ、超過保護、オンプレエージェント |

出典: https://www.make.com/en/pricing 。2025-08-27 に課金単位を operations からクレジットへ変更した。1モジュールの処理＝1クレジットで、AI 機能は多めに消費する。Router とエラーハンドラはカウントしない。Maia や AI Agents（beta）は全プランに含まれる。

### 2-5. 評価
- **G2**: 約4.6/5（件数はスナップショットにより約275〜500件）。**Capterra**: 約4.8。出典: https://www.g2.com/products/make/reviews / https://www.capterra.com/p/154278/Make/
- **褒め言葉**: ビジュアル、手頃で分かりやすい価格、シンプルに始めて徐々に高度にできる。
- **不満**: 初心者には学習曲線がある。デバッグ、複数トリガーの不在、エラー処理の分かりにくさ。**クレジット移行への反発**として「影響がないなら、なぜ変えるのか」「イテレーターがクレジットを食う」という声がある。出典: https://community.make.com/t/credit-based-billing-a-jab-to-non-enterprise-creators/90182 / https://dev.to/alifar/makecom-credits-explained-why-your-automations-suddenly-cost-more-4dho

### 2-6. 会社と人物
- **運営**: Celonis（ミュンヘンのプロセスマイニング企業）の事業部。本拠はプラハ。2020-10-14 に Celonis が Integromat を買収（金額非公開。Wikipedia は「$100M超」とするが【未確認】）。2022-02 に Make へ改名し、独立した事業部として発足。出典: https://www.davispolk.com/experience/celonis-acquisition-integromat / https://www.businesswire.com/news/home/20220222005231/en/Integromat-Evolves / https://en.wikipedia.org/wiki/Make_(platform)
- **創業**: Integromat はチェコで創業。創業者 Ondřej Gazda らの現在の役職は【未確認】。
- **CEO Fabian Veit**: Celonis 出身。オペレーション統括、または Corporate Development の VP だったとされ、資料で記述が異なる。出典: https://www.make.com/en/authors/fabian-veit / https://sia.hackernoon.com/empowering-business-agility-an-interview-with-fabian-veit-ceo-at-make
  - 考え方: 「AI を全員に配ることと、組織が深く変わることは別物」。glass box（見えて統制できる AI 業務）を掲げる。「1年で売上と顧客を50%伸ばし、人員は増やさなかった」とも発言。出典: https://diginomica.com/waves-2026-make-sets-out-its-glass-box-vision-deeper-enterprise-ai-adoption / https://podcast.ausha.co/clef-de-voute/inside-make-s-ai-operating-model-50-revenue-growth-same-headcount-fabian-q-veit-ceo-atmake-com
- **規模**: 顧客 400K+（会社発表）。ARR は €100M に接近（TNW）。出典: https://thenextweb.com/news/make-automation-station-f-mentorship-office-paris
- 2026-04 にパリの Station F でメンタリング拠点を開設。出典: 同上

### 2-7. 盗めるポイント
- **機能**: 判断の過程を可視化する「Reasoning パネル」。自動化の全体を地図にする「Grid」。実行のたびにデータが流れる様子を見せる体験。
- **デザイン**: 色で線の意味を分ける（トリガーとデータ）。ドミノというブランドの物語（小さな一手が連鎖する）をプロダクトの体験と一致させる。
- **成長**: 「glass box」という一言で、エンタープライズ向けの信頼を物語にする。自社カンファレンスでコミュニティを囲い込む。
- **反面教師**: 課金単位の変更は丁寧に。「影響なし」と言いながら実際には値上がりすると、強い反発を招く。

---

## 3. Zapier

### 3-1. 機能
- **主要機能**: Zaps（トリガー＋アクション）、Paths/Filter/Formatter、Tables（DB）、Interfaces（フォーム/ポータル）、Chatbots、Agents、Canvas（全体設計図）、Copilot、10,000+ アプリ連携。出典: https://zapier.com/pricing
- **最近1年の新機能**
  - **Copilot（ZapConnect 2025）**: プラットフォーム全体の文脈を理解し、チャット履歴を記憶する。Canvas、Zaps、Tables、Interfaces、Agents をまたいでシステムごと生成する。出典: https://sdtimes.com/zapier-adds-copilot-assistant-and-enterprise-grade-governance-to-ai-orchestration-platform/
  - Agents の更新（2025-12）: Copilot が変更するたびにチェックポイントを作り、差分を表示。出典: https://zapier.com/blog/december-2025-product-updates/
  - 2026-02: Agents テンプレートを Zap テンプレートと統合。Canvas がフォルダ内の資産の関係図を1クリックで自動生成。出典: https://zapier.com/blog/february-2026-product-updates/
  - **Next Gen Zaps（ZapConnect 2026、2026-09-23 発表、2026-12-01 に公開 beta）**: Claude、ChatGPT、Cursor など MCP 対応の AI に「やりたいこと」を話すと、Zapier 上で動く Zap を作って保守してくれる。ループや無制限の分岐、コードでの編集、ステップ単位の実行履歴、バージョン履歴を備える。2026-12-31 まで無料アカウントに Professional トライアルを付与。出典: https://community.zapier.com/product-updates/the-next-generation-of-zaps-is-here-53832 / https://community.zapier.com/next-gen-zaps-144/now-in-open-beta-next-gen-zaps-54150 / https://vendordirectory.shrm.org/company/890455/news/3916293/zapier-opens-public-beta-of-zaps-built-and-maintained-by-ai-agents
  - **Zapier MCP / Zapier SDK（beta）**: AI エージェントやコードから 10,000+ アプリを認証込みで呼び出せる（`npm install @zapier/zapier-sdk`）。MCP のツール呼び出しは 2027-01-05 まで無料、以降は1回1タスク。出典: https://zapier.com/pricing / https://zapier.com/sdk
  - 料金ページのキャッチコピーは「Automation for the agentic era. Build workflows in your agent, run them on Zapier」。出典: https://zapier.com/pricing

### 3-2. デザイン
- **ブランド（2022年リブランド）**: 色は「Zap Orange」#FF4F00（international orange）。書体は Degular（ブランド/ディスプレイ）、GT Alpina（編集用セリフ）、Inter（UI/本文）【Inter は二次情報】。色とフォントを先に変える段階的ロールアウトを経て、2022-07 に新ロゴを含めて全面切り替え。出典: https://zapier.com/blog/zapiers-new-look/ / https://zapier.com/blog/zapier-rebrand-case-study/ / https://brand.zapier.com
- **エディタ**: 縦一列にステップを積むリニアなエディタ。非エンジニアでも迷わないことを最優先にしている。Canvas で全体図、Copilot でチャット構築を補う【推測：UI の一般的な特徴】。
- **オンボーディング**: アカウント作成時に Professional の14日無料トライアルへ自動登録（カード不要）。出典: https://zapier.com/pricing
- **評価**: 「技術がなくても使える」という使いやすさが最大の称賛ポイント（G2）。

### 3-3. 中身（熱狂の源泉）
- 連携アプリ数 10,000+ は業界最多。アプリごとの統合ページ（「X と Y をつなぐ」）が膨大な SEO 資産になっている【推測：広く知られた成長戦略】。
- **AI ネイティブな社内文化**: 2025-05 から全採用者に「AI 流暢性」を必須化。評価軸は mindset、strategy、building の3つで、2026-03 に accountability を追加。出典: https://zapier.com/blog/raising-ai-fluency-bar-in-hiring / https://ppc.land/zapier-mandates-ai-fluency-for-all-new-hires/ 。社内ハッカソンで AI 利用率を 10%→97% に上げた。「AI エージェントの数が社員より多い」。出典: https://gtmnow.com/?p=86953 / https://www.madrona.com/zapier-has-more-ai-agents-than-employees-heres-how-that-happened/
- 実績の数字: 340万社以上、累計2,500万以上の Zap（会社発表）。出典: https://zapier.com/press

### 3-4. 料金（2026-12-08、zapier.com/pricing。年払い、USD）
| プラン | 価格 | タスク/月 | 特徴 |
|---|---|---|---|
| Free | $0 | 100 | 2ステップ Zap、Next Gen Zaps、MCP、SDK |
| Professional | $19.99〜 | 750〜 | マルチステップ、プレミアムアプリ、Webhook、Agentic Management |
| Team | $69〜 | 2,000〜 | 25ユーザー、共有、SAML SSO |
| Enterprise | 要相談 | 年間上限 | 無制限ユーザー、監査、TAM |

出典: https://zapier.com/pricing 。課金はタスク（成功したアクション）単位で、Zaps、AI、MCP、SDK が1つのプールを共有する。Filter、Formatter、Paths、Tables はカウントしない。

### 3-5. 評価
- **G2**: 4.5/5（2,085件）。**Capterra**: 4.7（3,083件）。出典: https://www.g2.com/products/zapier/reviews_and_filters / https://www.capterra.com/p/130182/Zapier/
- **褒め言葉**: 使いやすい、統合数、時間の節約（129件で言及）。
- **不満**: 高い（183件）。機能を増やすと急にコストが上がる（142件）。「タスク量に比例して価格が攻撃的に上がる」。サポートへの不満もある。出典: 同上
- n8n や Make との比較記事では、価格面で不利とされるのが定番【推測】。

### 3-6. 会社と人物
- **運営**: Zapier, Inc.。2011年にミズーリ州コロンビアで副業として開始し、2012年にローンチ。YC S12 出身。フルリモート企業で、本社登記は SF。従業員は約730人（2025）から800人超まで資料により幅がある。出典: https://en.wikipedia.org/wiki/Zapier / https://www.ycombinator.com/companies/zapier / https://sacra.com/c/zapier/
- **創業者**: Wade Foster（CEO）、Bryan Helmig、Mike Knoop。出典: https://en.wikipedia.org/wiki/Zapier 。Knoop は Zapier を離れ、ARC Prize などで AGI 研究に関わっているとされる【今回は未確認】。
- **Wade Foster の考え方**: 外部資本に頼らない資本効率（調達は約$1.4M）。リモートファースト。AI 流暢性を採用の基準にする。人とエージェントの協働（SaaStr で「90%ルール」を語った）。出典: https://saastr.com/the-90-rule-why-zapiers-5b-ai-strategy-mixes-humans-agents-and-4-mistakes-that-kill-ai-rollouts-with-ceo-wade-foster/ / https://www.lennysnewsletter.com/p/zapiers-ceo-shares-his-personal-ai-stack
- **資金調達と評価額**: 2021年のセカンダリーで評価額 $5B（当時 ARR $140M、調達総額は約$1.4M）。2014年から黒字。Sacra は $7B の目標評価や「2026年に ARR $800M」という予測を出しているが、これは予測。売上は2024年 $310M、2025年 ~$400M と推定（第三者推計）。出典: https://sacra.com/research/zapier / https://sacra.com/research/zapier-netflix-productivity/ 【いずれも会社は非開示】
- Firecrawl の Series A にも出資している（投資家として掲載）。出典: https://www.firecrawl.dev/about

### 3-7. 盗めるポイント
- **機能**: 「自分の AI の中で作り、実行は Zapier で」。つまり自分ではチャット UI を持たず、他社の AI の“手足”になる。AI、MCP、SDK、Zap が1つのタスクプールを共有する課金。Copilot の変更ごとのチェックポイントと差分表示。
- **デザイン**: 単色（オレンジ）で強烈に覚えさせる。親しみやすい書体（Degular）で、技術ツールに温かさを出す。
- **成長**: 統合ページによる SEO。無料アカウントにトライアルを自動付与。創業以来ほぼ自己資金で黒字。採用基準に AI 流暢性を入れるなど、社内文化そのものを発信してブランドにする。

---

## 4. Firecrawl

### 4-1. 機能
- **主要機能（API）**: /scrape（Web→LLM 向け Markdown/JSON）、/crawl、/map、/search、/extract、/agent、/interact（ブラウザ操作）、/monitor（変更検知）、/parse（PDF/Office）、Browser Sandbox、MCP、CLI/Skill、SDK 多数。OSS のコアとクラウド。出典: https://www.firecrawl.dev/pricing / https://www.firecrawl.dev/changelog
- **最近1年の新機能（changelog より抜粋）**: 出典はすべて https://www.firecrawl.dev/changelog
  - 2025-08-19 v2（デフォルト高速化、summary フォーマット、ニュース/画像検索、自然言語プロンプトでのクロール）＋Series A
  - 2026-01-27 Firecrawl Skill & CLI（エージェントが1回のインストールで Web にアクセスできる）
  - 2026-01 /agent 用モデル Spark 1 Pro / Mini（Mini は60%安い）。出典: https://firecrawl.dev/blog/introducing-spark-1
  - 2026-02-17 Browser Sandbox（隔離されたマネージドブラウザ、最大20並列、1分あたり2クレジット）
  - 2026-03-25 /interact（スクレイプ後に、自然言語または Playwright でクリック・入力・遷移）
  - 2026-04 Fire-PDF（Rust 製、最大5倍高速）、/parse、web-agent（OSS のエージェントフレームワーク）
  - 2026-04-30 Lockdown Mode（自社インデックスからのみ返す、外部通信なし、ZDR）
  - 2026-05 Question/Highlights フォーマット（ページ全体を返すより最大100分の1のトークンで回答・抜粋）、/monitor
  - 2026-06〜08 Research Index（arXiv 300万本以上＋コード）、Life Sciences（論文4,100万本）、Developer Index（GitHub やドキュメントなど 7,000万以上の一次ソース）
  - 2026-07-22 新しい /search（SimpleQA 94.7%）
  - **2026-09-22 Alexandria＋$75M Series B**: 「超知能のための知識ライブラリ」。Web だけでなく、申告書類・判例・企業/人物データ・論文などの一次ソースのプロバイダをエージェントが直接呼べる。データ提供者に報酬を払う仕組み。同社テストで回答品質が21%向上。
  - 2026-09〜12: Claude/Claude Code、ChatGPT/Codex、Grok、Google Cloud、Vercel eve への統合。Universal Scrape、People/Company データ（75M社、250M人）、政府・法令インデックス、SEC filings、選挙データ、ポッドキャスト400万話、UltraSearch、Firecrawl Local（Rust 製で37倍高速、OSS）、MCP v3（3,000+ ツール、プロバイダのウォーターフォール）、スタートアップ向けに最大 $30K クレジット（2026-11-30）
- **AI エージェント機能**: /agent（Spark モデル）、FIRE-1（2025、extract 用エージェント）、/interact、Browser Sandbox、web-agent。

### 4-2. デザイン
- **トーン**: 開発者向けのモノスペース寄りでミニマルなサイト。「[ 01 /05 ]」のような番号付きセクションでドキュメント感を出している。出典: https://www.firecrawl.dev/about 【ブランドカラーは炎のオレンジ系と思われるが、公式の値は未確認】
- **エージェント向け UX（最大の特徴）**: サイトのあちこちに「Are you an AI agent? See pricing（pricing.md）」「agent-onboarding/SKILL.md」があり、AI エージェントがそのまま読める onboarding を用意している。キーなしでも使える無料枠がある。出典: https://www.firecrawl.dev/pricing / https://www.firecrawl.dev/about / https://docs.firecrawl.dev/ai-onboarding/
- **Playground**: ブラウザで URL を入れるとすぐ結果が見える。
- **評価**: Postman の AI-ready API スコアは 92/100（A+）。ただし Developer Experience は 75（B）で最も低く、llms.txt が提案仕様に完全には沿っていないと指摘された。出典: https://www.postman.com/ai/ai-ready-apis/company/firecrawl

### 4-3. 中身（熱狂の源泉）
- **OSS とバイラル**: 公開直後に GitHub トレンド入りし、数時間で1,000スター。10か月で25K、2025-08 に約50K、About ページでは 200K+（第三者は120K〜150Kとも）。出典: https://techcrunch.com/2025/02/14/a-job-ad-for-y-combinator-startup-firecrawl-seeks-to-hire-an-ai-agent-for-15k-a-year / https://techcrunch.com/2025/08/19/ai-crawler-firecrawl-raises-14-5m-is-still-looking-to-hire-agents-as-employees 【200K は 2026-11 の changelog 見出しで言及。GitHub 上では未確認】
- **話題化の上手さ**: 「AI エージェントを月$5Kで社員として採用」という求人広告が TechCrunch に載った。出典: https://techcrunch.com/2025/02/14/a-job-ad-for-y-combinator-startup-firecrawl-seeks-to-hire-an-ai-agent-for-15k-a-year
- **毎日 changelog**: 2026年11〜12月はほぼ毎営業日、新データソースや新ツールを出している。「Black Friday deal search」「Live flight tracking」など時事ネタも使う。出典: https://www.firecrawl.dev/changelog
- **規模**: 利用者 1.5M+、企業 150,000+、Fortune 100 の67%（会社発表）。出典: https://www.firecrawl.dev/about

### 4-4. 料金（2026-12-08、firecrawl.dev/pricing。年払い月額、2026-09-04 改定）
| プラン | 価格 | クレジット/月 | 同時実行 |
|---|---|---|---|
| Free | $0 | 1,000 | 2 |
| Hobby | $16（月払い $19） | 5,000 | 5 |
| Standard | $83（$99） | 100,000 | 25 |
| Growth | $333（$399） | 500,000 | 50 |
| Scale | $599（$749） | 1,000,000 | 100 |
| Enterprise | 要相談 | カスタム | カスタム |

単価: scrape/crawl/map は1ページ1クレジット、search は10件で2、interact はブラウザ1分で2、JSON/Question/Highlight フォーマットは+4/ページ。/agent は1日5回まで無料、以降は動的価格。結果がゼロのスクレイプは課金しない。Alexandria のツールは呼び出し前に価格を表示する。出典: https://www.firecrawl.dev/pricing

### 4-5. 評価
- **Product Hunt**: 5.0（12件）。「エージェント向けにきれいなコンテンツが返る」と好評。改善要望は、関連ソースを辿る多段検索。出典: https://www.producthunt.com/products/extract-by-firecrawl/reviews
- **G2**: 掲載あり。評点は【未確認】。出典: https://www.g2.com/products/firecrawl
- **HN/Reddit の不満**: 「高い」「生煮え」と感じて自前実装（Elixir 2,700行）に置き換えた人がいる（競合ブログ経由の引用で、原文は未確認）。セルフホスト版にはプロキシがなくエラーが多いとの声も。出典: https://thunderbit.com/blog/firecrawl-review-and-alternatives / https://hackceleration.com/labs/alternatives/firecrawl-alternatives （どちらも競合他社の記事なのでバイアスに注意）
- 「データ取得のピースの1つにすぎず、開発者向け」という見方もある。出典: https://eesel.ai/blog/firecrawl-reviews

### 4-6. 会社と人物
- **運営**: Firecrawl（旧 SideGuide Technologies, Inc.）、サンフランシスコ。YC S22。出典: https://www.firecrawl.dev/about / https://ycombinator.com/companies/firecrawl
- **創業者**: Caleb Peffer（CEO）、Eric Ciarla（Chief Growth Officer、旧 CMO）、Nicolas Silberstein Camara（CTO）。前身は「ドキュメントと対話する」AI 検索 Mendable（2022-03 創業）と SideGuide。Mendable のデータ取り込みの社内ツールを OSS として公開したのが Firecrawl の始まり。YC には、クローラーのアイデアで採択されたわけではない。出典: https://www.firecrawl.dev/about / https://techcrunch.com/2025/02/14/a-job-ad-for-y-combinator-startup-firecrawl-seeks-to-hire-an-ai-agent-for-15k-a-year / https://ycombinator.com/companies/mendable
- **考え方（About の信条）**: 「ソースへ行け」「出典を示せ」「知識を共有する価値のあるものに（提供者に支払う）」「オープンに作る」。出典: https://www.firecrawl.dev/about
- **資金調達**
  - Seed: YC など
  - 2025-08-19 Series A $14.5M（Nexus 主導、YC、Zapier、Shopify CEO の Tobi Lütke、Postman CEO などのエンジェル）。累計 $16.2M。出典: https://www.firecrawl.dev/blog/firecrawl-v2-series-a-announcement / https://techcrunch.com/2025/08/19/ai-crawler-firecrawl-raises-14-5m-is-still-looking-to-hire-agents-as-employees
  - 2026-09-22 Series B $75M（Smash Capital 主導、YC、Altos、Nexus、Freestyle、Offline）。SEC Form D の総額は約 $82.1M で、発表額との差は説明されていない。評価額は非公表（Dealroom の推定レンジは $250–500M【推定値】）。共同創業者 Nicolas は「評価額は前回の10倍以上に伸びた」と発言。出典: https://www.firecrawl.dev/blog/introducing-alexandria-series-b / https://runtimewire.com/article/scoop-firecrawl-raises-82m-after-its-14-5m-series-a-warm-up / https://dealroom.co/companies/firecrawl/ / https://startups.com.br/negocios/rodada-de-investimento/firecrawl-levanta-r-400m-para-construir-a-biblioteca-da-ia-agentica/

### 4-7. 盗めるポイント
- **機能**: 「Question / Highlights」のようにページ全体を返さず、答えと該当箇所だけ返す（トークン100分の1）。/monitor で変化があったときだけ知らせる。Lockdown Mode（外部通信ゼロ）。
- **デザイン**: 人間用 UI と並べて、AI エージェント用の入口（.md / SKILL.md / キーなし無料枠）を置く。ページの .md 版を公開する。
- **成長**: OSS で開発者の母集団を作り、クラウドで課金する。毎日 changelog を出して話題を絶やさない。「AI を社員として採用」のような PR ハック。データ提供者に支払う二面市場（Alexandria）で、スクレイパーから「知識のマーケットプレイス」へ変わろうとしている。主要 AI（Claude、ChatGPT、Grok、Gemini）すべてのプラグインマーケットに載ることを最優先する分配戦略。

---

## 5. 比較表

### 5-1. 基本プロフィール
| 項目 | n8n | Make | Zapier | Firecrawl |
|---|---|---|---|---|
| 本拠 | ベルリン | プラハ（Celonis 傘下） | フルリモート（米） | サンフランシスコ |
| 創業 | 2019【年は未確認】 | Integromat（2012頃【未確認】） | 2011–12 | 2022（YC S22） |
| トップ | Jan Oberhauser（単独創業） | Fabian Veit（CEO） | Wade Foster | Caleb Peffer |
| 直近の評価額 | $5.2B（2026-05、SAP） | 非公開（Celonis 事業部） | $5B（2021） | 非公開（推定 $250–500M） |
| 収益規模 | ARR ~$100M（推定、2026-04） | ARR は €100M に接近 | 売上 ~$400M（推定、2025） | 非公開 |
| 利用者 | 23万+ アクティブ、企業3,000+ | 顧客40万+ | 340万社+ | 150万+ ユーザー、15万社 |
| ライセンス | fair-code（SUL） | SaaS のみ | SaaS のみ | OSS コア（AGPL【未確認】）＋クラウド |

### 5-2. 機能・AI
| 項目 | n8n | Make | Zapier | Firecrawl |
|---|---|---|---|---|
| 編集 UI | ノードグラフ（左→右） | 丸アイコンのビジュアルキャンバス | 縦リニア＋Canvas | API/Playground |
| AI ビルダー | Assistant | Maia（記憶あり） | Copilot＋Next Gen Zaps（外部 AI から作る） | /agent（Spark）、Skill/CLI |
| エージェント | Agents タブ＋AI Agent ノード | キャンバス内 AI Agents＋Reasoning パネル | Zapier Agents | web-agent、Browser Sandbox |
| MCP | Server/Client/Instance | MCP Server、MCP ツール | Zapier MCP（2027-01-05まで無料） | MCP v3（3,000+ ツール） |
| 可視化/統制 | Insights、評価、人による承認 | Grid、glass box | Canvas、Workflow Manager、監査 | トレース、ZDR、Lockdown |
| 連携数 | 数百ノード＋HTTP【正確な数は未確認】 | 3,500+ | 10,000+ | Web 全体＋Alexandria 100+ プロバイダ |

### 5-3. 料金（エントリー有料プラン）
| 項目 | n8n | Make | Zapier | Firecrawl |
|---|---|---|---|---|
| 無料 | セルフホスト無制限 | 1,000クレジット | 100タスク | 1,000クレジット |
| 入門 | Starter €20 / 2.5K 実行 | Core $12 / 10K クレジット | Pro $19.99 / 750タスク | Hobby $16 / 5K クレジット |
| 課金単位 | **ワークフロー実行（ステップ数は無関係）** | モジュールの処理＝クレジット | 成功したアクション＝タスク | ページ・検索・ブラウザ分 |
| 料金の印象 | 最安（大量処理で有利） | 安い（ループに弱い） | 高い（分かりやすさ料） | 中程度（開発者向け） |

### 5-4. 評判
| 項目 | n8n | Make | Zapier | Firecrawl |
|---|---|---|---|---|
| G2 | 4.7（~328件） | ~4.6 | 4.5（2,085件） | 未確認 |
| 典型的な褒め言葉 | 柔軟、安い、コードも書ける、コミュニティ | ビジュアルが分かりやすい、手頃 | 簡単、連携が最多 | エージェント向けにきれいなデータ、導入が速い |
| 典型的な不満 | 学習曲線、セルフホストの運用、ライセンス | 複雑になると見づらい、クレジット改定 | 高い、規模に応じて高騰 | 高い、セルフホスト版が弱い |
| 熱狂の担い手 | 開発者、YouTube の自動化クリエイター | 代理店、ノーコードの専門家 | 非エンジニアの業務担当 | AI エンジニア、エージェント自身 |

---

## 6. 4つの良いとこ取りをしたらどうなるか（超すごいアプリへの示唆）

### 6-1. コンセプト案:「話すと作られ、見えて、直せる“自動化の相棒”」（iOS・Android・Web 共通）
1. **入口は会話（Zapier の Next Gen Zaps と Make の Maia）**: 「毎朝、気になるニュースを3行でLINEに」と話すだけで作られる。自社アプリ内だけでなく、Claude や ChatGPT などの外部 AI からも MCP で作れる（Zapier の発想）。
2. **作られたものは必ず“見える”（Make の glass box、Grid、Reasoning）**: モバイルでも読める縦型のフロー表示（Zapier のリニア）と、タブレット/Web では地図表示（Make の Grid）。AI が「なぜそう判断したか」を1行ずつ表示する。
3. **直すのは指1本（n8n のピン留めデータ、Zapier のチェックポイント）**: 変更のたびにチェックポイントを作り、差分を表示。過去の実行データを固定して安全にテストできる。危険な操作の前には人の承認を求める（n8n の Human approval）。
4. **世界の知識に直結（Firecrawl の Alexandria、/monitor、Highlights）**: Web の変更検知や、一次ソース（公的データ、論文、価格）に直接当たる。「変化があったときだけ通知」でバッテリーと通知疲れを減らす。
5. **課金は「成功した1回の実行＝1」（n8n）＋失敗は無料（Firecrawl）**: ステップ数に連動しない、分かりやすい予算。上限を超えたら止まるのではなく、上限の範囲内で続ける（Make Enterprise の超過保護の大衆版）。
6. **人にも AI にも同じ入口（Firecrawl）**: アプリの全機能を .md や MCP で公開し、他社の AI エージェントからも使える。これが「AI 時代の SEO」になる【推測】。
7. **テンプレート経済（n8n、Zapier）**: ユーザーが作った自動化を「レシピ」として公開・販売でき、作者に収益を分配する（Firecrawl の「データ提供者に支払う」の応用）。

### 6-2. デザイン方針
- 単色の強いアクセント（Zapier のオレンジ、n8n のピンク）で一瞬で覚えてもらう。書体は親しみのあるもの（Degular、Baumer 系）。
- ブランドの物語と機能を一致させる（Make のドミノ＝連鎖、n8n の8ノード）。例: 「歯車がかみ合う」「糸がつながる」などのモチーフを、実際のフロー線のアニメーションに使う。
- キャンバスは「作る場所」ではなく「AI の仕事を検査する場所」（Veit の示唆）。モバイルでは検査と承認に特化し、構築は会話で行う。

### 6-3. 成長戦略
- **OSS/無料のローカル版で母集団を作る（n8n、Firecrawl）** → チーム機能、統制、SSO で収益化。
- **毎日の changelog と時事ネタ（Firecrawl）**、**AI 流暢性のような社内文化の発信（Zapier）**、**自社カンファレンス（Make Waves）**。
- **主要 AI のプラグインマーケットにすべて載る（Firecrawl、Zapier MCP）**。期間限定の無料（Zapier MCP は 2027-01-05 まで）で乗り換えコストを下げる。
- **反面教師**: 課金単位の変更で「影響なし」と言って実際は値上げ（Make）。ライセンスの「オープン」表記の曖昧さ（n8n）。規模に比例する急な値上がり（Zapier）。

---

## 7. 未確認・要追加調査
- n8n の創業年（2019年のベルリン法人化が通説）、正式なノード数、Product Hunt の評価
- Make の創業者（Ondřej Gazda ら）の現在の役職、Waves '26 で発表された製品の正式な一覧
- Zapier の 2025〜2026 年の実売上と評価額（非開示）、Mike Knoop の現在の活動
- Firecrawl の G2 評価、ブランドカラー、OSS ライセンスの種類、GitHub スター数（200K という表記の検証）
- 4社の X（Twitter）上の評判の定量データ（今回は検索で十分なデータが得られなかった）
