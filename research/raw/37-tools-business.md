# 37. Businessカテゴリー調査: Stripe / Notion / Obsidian / Google Drive

調査日: 2026-12-08 ／ 担当: 情報収集役 ／ WebSearch 使用回数: 39回（すべて standard）

表記ルール:
- 数字には出典URLを付けた。
- 【推測】は筆者の推測。【未確認】は公開情報で裏付けできなかったもの。
- 調査環境の制約: stripe.com / notion.com / obsidian.md への直接アクセス（WebFetch）はネットワーク設定で遮断された。このため公式ページの内容は検索結果の抜粋経由でしか確認できていない。料金などは公式ページでの再確認を推奨する。
- App Store / Google Play の数値は第三者トラッカーの値で、国・日付によって差がある。

---

## 0. 一行サマリー

| サービス | 一言でいうと | 熱狂の源泉 |
|---|---|---|
| Stripe | 「7行のコードで決済」から始まった、インターネット経済のインフラ | 開発者体験（ドキュメント・API・CLI）と、細部まで作り込まれたデザイン |
| Notion | 「LEGOブロック」で自分専用のツールを組めるワークスペース。今はAIエージェントの土台 | テンプレート文化、クリエイター経済、美しいミニマルデザイン |
| Obsidian | ローカルのMarkdownファイルで動く「第二の脳」。VC資金ゼロ、ユーザーが支える | 「File over app」の思想、プラグイン生態系、データ主権 |
| Google Drive | 世界標準のクラウドストレージ兼共同編集基盤 | 無料5GB→15GB、Docs/Sheets連携、どこでも開ける普遍性、Gemini |

---

## 1. Stripe

### 1-1. 機能
**主要機能**
- Payments（オンライン・対面決済）、Billing（サブスク課金）、Invoicing、Connect（プラットフォーム向け送金）、Radar（不正検知）、Tax、Treasury、Atlas（会社設立）、Link（ワンクリック決済ウォレット）。
- 2025年の決済総額（TPV）は **1.9兆ドル、前年比+34%**。出典: https://stripe.com/newsroom/news/stripe-2025-update ／ https://techcrunch.com/2026/02/24/stripes-valuation-soars-74-to-159-billion/
- 「Revenue suite」（Billing・Invoicing・Taxなど）は年換算 **10億ドル** に届く見込み。出典: https://www.fxcintel.com/research/analysis/stripe-annual-letter-2025

**最近1年の新機能（Stripe Sessions 2026: 288件の発表）** 出典: https://stripe.com/newsroom/news/sessions-2026
- **エージェント用ウォレット**（Link基盤）: AIエージェントが代わりに支払う時代向け。
- **Agentic Commerce Suite**: Wix・BigCommerce・WooCommerce上の店舗が、AIアプリの中で商品を売れる。Googleにも対応。
- **ストリーミング決済**: Metronome の使用量計測と、Tempo ブロックチェーン上のステーブルコイン少額決済を組み合わせたもの。「AIネイティブなビジネスモデル」と位置づけている。
- **Stripe Treasury**: 15通貨を持てるグローバル事業口座。米国の事業者どうしで、Stripe上の送金が無料・即時。
- **Stripe Projects** 一般提供開始。Render、Twilio、GitLab、ElevenLabsなど14社と提携。
- **Radar** の対象をトークン窃取にも拡大。Stripeによれば、Stripeを使うAIサービスでは登録の試み6件に1件が悪意ある利用者によるもの。
- 買収: Bridge（ステーブルコイン、2024年10月）、Privy（ウォレット、2025年。1.1億超のウォレットを支える）、Metronome（使用量課金、2026年1月、報道で約10億ドル）。出典: https://www.saastr.com/5-interesting-learnings-from-stripe-at-6-8-billion-in-revenue-33-growth-47-free-cash-flow-margins-and-a-53b-bid-for-payp... ／ https://stripe.com/newsroom/news/stripe-2025-update
- ステーブルコイン決済の量は2025年に世界で倍増し、約4,000億ドルになった（Stripeの推計）。Bridgeの取扱量は4倍超。出典: https://techcrunch.com/2026/02/24/stripes-valuation-soars-74-to-159-billion/

**AI機能**: Radar（機械学習による不正検知）、エージェント決済、AI企業向けの使用量課金（Metronome）。「AIの経済インフラ」が2026年の看板。

**モバイル版**: 「Stripe Dashboard」アプリ（iOS/Android）。売上の確認、支払いや返金の確認、通知が中心。レビューには「基本的なダッシュボードしか見られない」という不満もある。出典: https://apps.apple.com/ca/app/id978516833?l=en-ca ／ https://docs.stripe.com/dashboard/mobile

### 1-2. デザイン（なぜ高く評価されるのか）
- **ブランド色**: 「Blurple」（blue + purple）#635BFF。第三者の解析では、現行サイトはやや深い #533AFD とされる【未確認】。出典: https://madegooddesigns.com/stripe-brand-guidelines/ ／ https://www.shadcn.io/design/stripe/raw
- **書体**: Klim Type Foundry の **Söhne**（Kris Sowersby 設計の有料書体）。以前は Camphor を使っていた。出典: https://fontalternatives.com/inspiration/stripe-sohne/ ／ https://madegooddesigns.com/stripe-brand-guidelines/
- **評価される理由（具体）**
  1. **「シンプルな設計＋少数の見せ場＋驚く細部」**: 4カラムのグリッドを全体で貫き、グリッド線をうっすら見せている。出典: https://anthonyhobday.com/blog/20220810
  2. **文字のヒエラルキー**: 太さと色だけで十分なコントラストを作り、文字で凝りすぎない。（同上）
  3. **シグネチャーのグラデーション**: 動くメッシュグラデーションがブランドの記憶点。ただし「ユーザーはグラデーションを見に来るのではなく、仕事を片付けに来る」という批判的な見方もある。出典: https://eleken.co/blog-posts/making-it-like-stripe
  4. **ドキュメント＝プロダクト**: 3カラムのAPIドキュメントで、左に説明、右にすぐ動くコードを並べる。G2では「おそらくどのソフトよりも最高のAPIドキュメント」という声がある。出典: https://g2.com/products/stripe-billing/reviews
  5. **文章文化**: Patrick Collison の社内メールは論文のような構成で、細部は脚注に回す。CEOが基準を示し、社員がそれに倣う。出典: https://slab.com/blog/stripe-writing-culture
- **オンボーディング**: テストモードとテスト用APIキーがすぐ使え、本番前に全フローを試せる【推測: 一般によく知られる仕様。今回は一次確認していない】。

### 1-3. 中身（熱狂の源泉）
- 開発者体験への執着（API一貫性、CLI、ドキュメント）。G2のレビューには「開発者体験はクラス最高」とある。出典: https://g2.com/products/stripe-billing/reviews
- **Stripe Press**（2018年〜）: 技術進歩や経済をテーマにする出版レーベル。ミッション「インターネットのGDPを増やす」と結びつけている。出典: https://slab.com/blog/stripe-writing-culture ／ https://newsletter.failory.com/p/stripe-created-book-publishing-house
- 年次書簡（Annual Letter）で、数字と思想を毎年公開する。それ自体が業界イベントになっている。

### 1-4. 料金（米国）
- オンラインカード決済: **2.9% + 30¢**／件。海外カードは +1.5%、通貨換算ありは +1%。
- 対面（Terminal）: 2.7% + 5¢。
- Invoicing: 0.4%／支払い済み請求書。Billing: 0.7%（カナダのページの値。米国での適用は【未確認】）。
- 出典: https://stripe.com/pricing ／ https://stripe.com/ca/pricing
- 月額基本料なしの従量課金。大口は個別見積もり。

### 1-5. 評価
| 指標 | 値 | 出典 |
|---|---|---|
| Google Play（Stripe Dashboard） | 4.53★、約3.25万件、260万+インストール（2026年1月時点） | https://appgoblin.info/apps/com.stripe.android.dashboard |
| App Store | 星の平均は【未確認】（香港のストアで約695件） | https://apps.appfollow.io/ios/stripe-dashboard/978516833?country=hk |
| G2 Stripe Payments | 約4.2／5（約450〜475件） | https://www.g2.com/products/stripe-stripe-payments |
| G2 Stripe Connect | 4.3（249件） | https://www.g2.com/products/stripe-connect/reviews_and_filters |

- **褒め言葉の典型**: 「ドキュメントが最高」「API一貫性」「CLIでテストしやすい」「導入が速い」。
- **不満の典型**: 突然のアカウント凍結、資金の留保（リザーブ）、理由の説明がない、サポートに人が出ない。BBB、Trustpilot、英国金融オンブズマンに多数の事例がある。出典: https://prod.bbb.org/us/ca/south-san-francisco/profile/payment-processing-services/stripe-inc-1116-437157/complaints ／ https://www.trustpilot.com/review/stripe.com?page=1
- Hacker News / Reddit / X の個別スレッドは今回の検索では取得できなかった【未確認】。HNでは「凍結」の話題が定番だと言われている【推測】。

### 1-6. 会社と人物
- **Stripe, Inc.**（サンフランシスコ／ダブリン）。2010年創業（2009年とする資料もある）。
- **Patrick Collison（CEO）／John Collison（President）**: アイルランドのティペラリー州出身、10代をリムリックで過ごした兄弟。10代で Shuppa（のち Auctomatic、eBay向けツール）を起業し、2008年に約500万ドルで売却した。Stripeは「本来あるべきなのに存在しないもの」として構想された。出典: https://wikiwand.com/en/Patrick_Collison ／ https://wikipedia.com/wiki/John_Collison
- **考え方**: ミッションは「インターネットのGDPを増やす」。Patrickは「創業者神話」を避けたがる。細部を大事にする文化、文章で考える文化、進歩研究（Progress Studies）への関心。出典: https://haas.berkeley.edu/culture/culture-kit-podcast/posts/bonus-episode-3-stripe-ceo-patrick-collison-on-crafting-a-culture-that-prizes-details ／ https://www.irishtimes.com/business/technology/the-most-expensive-thing-i-own-today-is-a-bicycle-says-limerick-internet-entrepreneur-1.1517522
- **資金・評価額**:
  - 2025年2月のテンダーオファー: 915億ドル。
  - 2026年2月のテンダーオファー: **1,590億ドル（+74%）**。資金の主な出し手は Thrive、Coatue、a16z。自社でも株を買い戻す。
  - 「しっかり黒字」と自社で表明。IPOは急いでいない様子。
  - 出典: https://www.theblock.co/news/business/2026-02-24-stripe-valuation-jumps-to-159-billion-on-back-of-tender-offer-391075 ／ https://techcrunch.com/2026/02/24/stripes-valuation-soars-74-to-159-billion/
- 2025年売上（純額）の推計は **68億ドル（+33%）、EBITDA 約12億ドル**（The Information / Sacra の推計）。出典: https://www.sacra.com/c/stripe
- 従業員は約8,500人（第三者推計）。出典: https://searchengineland.com/guide/stripe-users
- BloombergはPayPal買収の検討を報じたが、両社とも未確認。出典: https://techcrunch.com/2026/02/24/stripes-valuation-soars-74-to-159-billion/

### 1-7. 盗めるポイント
- **機能**: 「テストモード」をアプリにも取り入れ、本番データに触れずに全機能を試せるサンドボックスを置く。エージェントが支払える設計（エージェント用ウォレット）を最初から入れておく。
- **デザイン**: 1色のシグネチャーカラー＋有料の個性的なグロテスク書体＋動くグラデーションを「1画面に1つだけ」使う。細部（数字の桁揃え、空状態、エラーメッセージ）で差をつける。
- **成長**: ドキュメントをマーケティングとして扱う。年次書簡で数字と思想を公開してファンを作る。出版（Stripe Press）でブランドの知的イメージを作る。
- **反面教師**: アカウント凍結時の説明不足。「止める時こそ丁寧に理由と期限を示すUX」が差別化になる。

---

## 2. Notion

### 2-1. 機能
**主要機能**: ページ／ブロックエディタ、データベース（表・ボード・カレンダー・ギャラリー・タイムライン）、Wiki、プロジェクト管理、フォーム、Notion AI、Notion Calendar（2024年1月に単独アプリ化）、テンプレートマーケットプレイス。

**最近1年の新機能**
- **Notion 3.0（2025-09-18）**: AIを「エージェント」として作り直した。出典: https://notion.com/releases/2025-09-18
- **オフラインモード（2025年8月、v2.53）**: デスクトップとモバイルで、ページをダウンロードしてオフライン編集できる。有料プランは「最近」「お気に入り」を自動でダウンロード。リリース当初は、DBはオフライン時に既定で50行まで保持。出典: https://techcrunch.com/2025/08/20/finally-notion-now-works-without-an-internet-connection/ ／ https://www.notion.com/releases/2025-08-19
- **Custom Agents（3.3、2026-02-24）**: スケジュールやトリガーで自動で動くエージェント。Slack、Notion Mail/Calendar、MCP経由で Linear・Figma・HubSpot などとつながる。2026-05-04から「Notion credits」で課金。出典: https://www.notion.com/releases/2026-02-24
  - 作られたCustom Agentは100万を超える（Wikipedia）。出典: https://en.wikipedia.org/wiki/Notion_(productivity_software)
- 3.6 External Agents、3.7 エージェントスキル、3.8 エージェントへのコンテキスト（2026年10月）。出典: 同上（検索の抜粋。詳細は【未確認】）
- **Notion Mail の終了**: 2025年4月にGmailベースで登場したが、2026-09-22 に Web・デスクトップ・iOS で終了した。理由は「Mail利用者の半数以上が、受信箱を開かずエージェントにメールを任せている」こと。Mailブロックとエージェントのメール機能は残る。出典: https://www.notion.com/help/notion-mail-inbox-is-going-away-what-to-do-next ／ https://9to5mac.com/2026/06/25/notion-shutting-down-its-ai-powered-email-client-including-mac-and-ios-apps/ ／ https://alternativeto.net/news/2026/6/just-over-a-year-after-launch-notion-is-killing-notion-mail-as-it-shifts-to-ai-agents/
  - → **重要な示唆**: 「アプリを開かせる」から「エージェントに任せる」への移行が、実際の利用データで起きている。

**AI機能**: Notion Agent、AI Meeting Notes、Enterprise Search、Custom Agents / Workers。AIトークンの消費が速すぎるという不満がr/Notionで相次ぎ、Notionは効率化を約束した。出典: https://www.tomsguide.com/ai/notion-confirms-itll-make-ai-token-usage-more-efficient-following-community-feedback

**モバイル版**: オフライン対応、Notion Calendar、エージェント用のiOSアプリ（詳細は【未確認】）。レビューでは「ノートPCより重くもたつく」という声がある。出典: https://www.capterra.com/p/186596/Notion/reviews/

### 2-2. デザイン（なぜ高く評価されるのか）
- **思想: LEGOブロック**。Ivan Zhaoは「専用ツールをもう1つ作るのではなく、LEGOのようなソフトウェアのブロック一式を作りたかった」と語る。Notionは機能の寄せ集めではなく「システム」になっている。出典: https://nesslabs.com/notion-featured-tool ／ https://designcompass.org/en/2025/01/20/notion/
- **抑制**: Zhaoは「賢すぎるデザイン」に懐疑的で、主要な動線まで削ぎ落とすよう求める。出典: https://designerfounders.substack.com/p/ivan-zhao-notion
- **デザイン責任者 Randy Hunt（2026年）**: 「デザインが個性的であることは目標ではない」。新しさより品質を優先する。出典: https://fortune.com/2026/06/12/it-isnt-our-goal-for-design-to-be-distinctive-says-notion-design-head-randy-hunt-on-prioritizing-quality-over-novelty-when-building-ai-apps/
- **イラスト**: ロンドン在住のアルメニア人アーティスト **Roman Muradov** による白黒の線画。社員が数人の頃から使っている。Order Design と組んでイラストライブラリを体系化し、キャラクターがブロックを「押す・運ぶ・組む」。キャンペーンの合言葉は「Think it. Make it.」。出典: https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign ／ https://order.design/project/block-by-block
- **色と書体**: 白黒を基調にした、絵文字アイコンとカバー画像で個性を出す仕組み。本文のフォントは Default / Serif / Mono の3択【推測: 一般によく知られる仕様。今回は一次確認していない】。
- **オンボーディング**: 最初の3問（仕事／個人／学校 → 用途「何に使う？」）で、用途に合うテンプレートを事前に入れておく。これで「白紙の不安」を解消する。出典: https://onboardme.substack.com/p/how-notion-solved-the-blank-page-product-strategy-deepdive ／ https://candu.ai/blog/how-notion-crafts-a-personalized-onboarding-experience-6-lessons-to-guide-new-users
  - 批判: 余白が多すぎて、新規ユーザーは機能の場所がわからない。出典: https://goodux.appcues.com/blog/notions-lightweight-onboarding
- **「/」スラッシュコマンド**: すべてのブロックをキーボードから呼び出せる操作感。現在は業界標準になった【推測】。

### 2-3. 中身（熱狂の源泉）
- **テンプレート経済**: 公式マーケットプレイスでテンプレートを販売できる。審査制で、Stripeで受け取る。Thomas Frank は累計100万ドル超、Easlo は50万ドル超と言われる（いずれもベンダーブログの主張で【未確認】）。出典: https://fungies.io/sell-notion-templates/ ／ https://kajabi.com/blog/can-you-make-money-selling-notion-templates ／ https://www.notion.com/help/selling-on-marketplace
  - 一方で「大半の販売者は総額100ユーロ未満」とする指摘もある。出典: https://dev.to/fermainpariz/how-to-make-money-selling-notion-templates-in-2026-realistic-guide-5g09
- YouTube・SNS上の「Notionセットアップ見せ合い」文化（勉強・手帳・ライフOS）。r/Notion は約50万人。出典: https://www.tomsguide.com/ai/notion-confirms-itll-make-ai-token-usage-more-efficient-following-community-feedback
- 公式のアンバサダー／チャンピオン制度は、今回の検索では確認できなかった【未確認】。

### 2-4. 料金（2026年）
| プラン | 価格（年払い／月払い） | AI |
|---|---|---|
| Free | $0 | 試用のみ |
| Plus | $10 / $12 per seat | 試用のみ |
| Business | $20 / $24 per seat | Notion Agent、AI Meeting Notes、Enterprise Search を含む |
| Enterprise | 個別見積もり | SAML SSO、SCIM、LLM側でのデータ保持ゼロ |
| Notion credits（Custom Agents / Workers） | 1,000クレジットあたり $10（月）／$13（年）。購入はBusiness以上のみ | — |

出典: https://www.notion.com/pricing ／ https://www.eesel.ai/blog/notion-pricing ／ https://www.breeze.pm/articles/notion-ai-pricing （第三者ブログ間で細部に揺れがある）

### 2-5. 評価
| 指標 | 値 | 出典 |
|---|---|---|
| App Store | 約4.8★（約7.6万〜8.95万件） | https://chrome-stats.com/d/id1232780281 ／ https://apps.appfollow.io/ios/notion-notes-tasks-ai/1232780281?country=us |
| Google Play | 4.6★（約34.4万件）。インストール数は約1,000万とする資料があるが過小の可能性あり【未確認】 | https://apppricinglab.com/app/google_play/notion.id |
| G2 | 4.6（12,145件、2026年7月） | https://www.g2.com/products/notion/reviews |

- **褒め言葉の典型**: 「直感的」「何にでも使える」「カスタマイズ性」「初心者も上級者も満足」。
- **不満の典型**: 大きなDB（5,000〜1万行超）で重い。オフラインがまだ不安定。学習コストが高い。高度なプロジェクト管理機能が足りない。AIクレジットの消費が速い。モバイルがもたつく。出典: https://dev.to/onsen/notion-review-2026-honest-opinion-after-3-years-of-daily-use-3322 ／ https://www.capterra.com/p/186596/Notion/reviews/

### 2-6. 会社と人物
- **Notion Labs, Inc.**（サンフランシスコ）。2013年に Ivan Zhao（CEO）、Simon Last、Akshay Kothari が共同創業。出典: https://research.contrary.com/reports/notion
- **転機**: 最初のバージョンはスケールしない技術基盤で落ちやすかった。2015年ごろに会社が潰れかけ、ZhaoとLastはサンフランシスコのオフィスを畳んで **京都** に移り、ゼロから作り直した（移転時期は2015年説と2016年説がある）。2016年3月に Notion 1.0、2018年に 2.0。出典: https://figma.com/blog/design-on-a-deadline-how-notion-pulled-itself-back-from-the-brink-of-failure/ ／ https://www.lennysnewsletter.com/p/the-notion-story-from-near-death
- **Ivan Zhao の考え方**: ダグラス・エンゲルバートやアラン・ケイの系譜にある「人間の知性を拡張する」こと。ノーコードで誰もが道具を作れる世界。出典: https://sequoiacap.com/article/notion-spotlight
- **数字**:
  - ユーザーは1億人、50か国以上。Fortune 100 の62%が利用。出典: https://aimagazine.com/news/notion-ai-agents-for-a-workspace-used-by-100-million-people ／ https://notion.com/blog/100-million-of-you
  - 評価額: 2021年に約100億ドル。2026年1月に従業員株式の買い取り（2.7億ドル）が完了し、評価額は **110億ドル**（GIC が参加）。出典: https://www.taskade.com/blog/notion-ai-history.md ／ https://www.saastr.com/notion-and-growing-into-your-10b-valuation-a-masterclass-in-patience
  - ARR: 2025年12月に6億ドル超（Forbes、Latka経由）。Sacraの推計では **2026年7月に8.65億ドル（前年比+82%）**。出典: https://sacra.com/research/notion-at-865m-year-growing-82-yoy/ ／ https://getlatka.com/companies/notion
  - セカンダリー市場での評価額は90億ドル（TrueUp、2026年10月推計）とする資料もあり、数値は揺れている。出典: https://www.trueup.io/co/notion
  - 2026年に人員を約30%増やす計画。出典: https://cryptobriefing.com/notion-30-percent-headcount-increase-ai-development/

### 2-7. 盗めるポイント
- **機能**: 何でもブロックにする設計（1つのデータモデルで、文書・DB・タスク・AIの成果物を表す）。最初の3問で「中身入りのワークスペース」を作って白紙問題を消す。「アプリを開かずにエージェントが処理」を前提にした設計（Mail終了の教訓）。
- **デザイン**: 白黒＋手描きの線画イラストで温かみを出す。UIは控えめにして、ユーザーのコンテンツを主役にする。絵文字とカバー画像で、ユーザー自身が個性を出せる余地を残す。
- **成長**: テンプレートマーケットプレイスでクリエイターに稼がせ、そのクリエイターに宣伝してもらう（UGCの宣伝ループ）。学生を無料にして、社会人になってから職場に持ち込んでもらう【推測】。
- **反面教師**: AIを使った分だけ課金する仕組み（クレジット）がユーザーの不満を生んだ。オフライン対応が後回しで、10年近く批判され続けた。

---

## 3. Obsidian

### 3-1. 機能
**主要機能**: ローカルのMarkdownファイルを「Vault」（フォルダ）として扱う。双方向リンク、グラフビュー、Canvas（ホワイトボード、.canvas はオープン形式）、Bases（ノートのプロパティをDBのように表示）、コアプラグインとコミュニティプラグイン、テーマ。有料アドオンとして Sync（暗号化同期）、Publish（Web公開）、Web Clipper。

**最近1年の新機能**
- **CLI（v1.12.0、2026-02-10）**: ターミナルからObsidianを操作して、スクリプト・自動化・外部ツール連携に使える。1.12.2では rename や daily:path などが追加された。出典: https://obsidian.md/changelog/2026-02-10-desktop-v1.12.0/ ／ https://obsidian.md/changelog/2026-02-18-desktop-v1.12.2/
- Bases に検索ツールバーとドラッグ&ドロップでの取り込み。画像はドラッグでリサイズ可能に。「Vaultを切り替え／開く」コマンドを追加（1.12.4）。出典: https://obsidian.md/changelog/2026-02-27-desktop-v1.12.4/
- **新 Obsidian Community（2026年5月）**: 公開後、プラグインとテーマが倍増して8,000を超えた（公式、2026年10月）。出典: https://obsidian.md/blog/2026-obsidian-october/
  - コミュニティの集計では、2026-11-21時点でプラグイン10,683個。出典: https://forum.obsidian.md/t/there-are-10-683-plugins-as-of-2026-11-21-feeling-sad-and-overwhelmed/118891 （スレッド名は「多すぎて悲しい・圧倒される」）
- **AIエージェント用の公式コネクタ（2026-11-25）**: Claude、ChatGPT、Grok、Hermes、Cursor、GitHub Copilot などから自分のVaultを扱える。中身はオープンソースのスキル。アプリ本体にAI機能は入れない方針を維持している。出典: https://betanews.com/article/obsidian-ai-agent-connectors/ ／ https://obsidian.md/help/connectors ／ https://notebookcheck.net/Obsidian-now-works-with-AI-agents-What-they-can-do-in-your-notes.1462162.0.html

**AI機能**: 本体には無い。コミュニティプラグイン（Copilot、Smart Connections、Ollamaと連携するローカルLLMプラグインなど）と、公式の外部エージェント用コネクタで対応する。出典: https://www.eesel.ai/blog/en/obsidian-ai.md

**モバイル版**: iOS/Androidで同じVaultを開け、コミュニティプラグインもモバイルで動くものが多い。オフラインで完結する。不満は「ウィジェットが無い」「同期が有料」。出典: https://worldsapps.com/reviews-obsidian-connected-notes

### 3-2. デザイン
- ダークテーマ基調で紫のアクセント（クリスタル状のロゴ）。CSSで全部のスタイルを変えられ、テーマとCSSスニペットの文化がある【推測: 一般によく知られる仕様】。
- 「ファイル＝真実」なので、UIはエディタとして最小限に抑えている。グラフビューは「自分の知識が育つ様子」を目で見せる、感情に訴える機能になっている。
- 初回体験は「Vaultを作る／開く」の選択から始まる。Notionよりとっつきにくい。Capterraには「ユーザーフレンドリーでない」というレビューがある。出典: https://www.capterra.com/p/220063/Obsidian/reviews/

### 3-3. 中身（熱狂の源泉）
- **「File over app」**（CEO Steph Ango のエッセイ）: デジタルの作品は、自分が管理できるファイルに、後からでも開きやすい形式で置くべきだという考え。同じファイルが、書き出し作業なしで別のアプリでも開けることを約束する。出典: https://stephango.com/file-over-app
- **100%ユーザーが支える**: VCからの出資なし。テレメトリー無し（プラグインにもテレメトリーを禁止している）。そのため、利用者数やインストール数は公式には存在しない。出典: https://obsidian.md/about ／ https://forum.obsidian.md/t/add-an-active-users-metric-for-community-plugins/110039.md
- PKM（個人の知識管理）／「第二の脳」ムーブメント、Zettelkasten の実践者コミュニティ。フォーラム、Discord、Publishで公開されたHub。
- プラグインが多すぎて「選べない・メンテされない」問題がある。プラグイン保守の学術研究まで出ている。出典: https://arxiv.org/html/2602.17018v1

### 3-4. 料金
| 項目 | 価格 | 備考 |
|---|---|---|
| アプリ本体 | 無料（個人・商用とも） | 商用ライセンスは「必須ではないが推奨」。$50／ユーザー／年 |
| Sync Standard | $4／月（年払い）／$5（月払い） | 2026年に単一プランへ統合されたとの情報もあり【未確認】 |
| Sync Plus | $8／月（年払い）／$10（月払い） | |
| Publish | $8／サイト／月（年払い）／$10（月払い） | |
| Catalyst | 一度きり $25〜 | 支援用。早期版へのアクセス |
| 学生・教員・非営利 | Sync / Publish が40%引き | |

出典: https://obsidian.md/pricing ／ https://www.eesel.ai/blog/obsidian-pricing ／ https://recurdash.com/subscription-pricing/obsidian

### 3-5. 評価
| 指標 | 値 | 出典 |
|---|---|---|
| App Store（米国） | 4.5★（約1,400〜1,500件） | https://worldsapps.com/reviews-obsidian-connected-notes ／ https://splitmetrics.com/apps/obsidian-connected-notes/id1557175442 |
| Google Play | 4.0〜4.32★（約1.6万〜1.7万件）、約513万インストール | https://appgoblin.info/apps/md.obsidian ／ https://apppricinglab.com/app/google_play/md.obsidian |
| Product Hunt | 4.9（161件） | https://producthunt.com/products/obsidian/reviews |
| Capterra | 4.5（26件） | https://www.capterra.com/p/220063/Obsidian/reviews/ |

- **褒め言葉の典型**: 「オフラインで全部使える」「プレーンテキストで一生残る」「速い」「プラグインで何でもできる」「プライバシーが守られる」。
- **不満の典型**: 学習コストが高い。同期が有料。共同編集が弱い（企業のコンプライアンスや権限管理の要件に合わない）。プラグインが多すぎる。ウィジェットが無い。出典: https://snowan.gitbook.io/study-notes/ai/ai-article-analysis/file-over-app/file-over-app-analysis
- Reddit（r/ObsidianMD）と HN の個別スレッドは今回取得できなかった【未確認】。

### 3-6. 会社と人物
- **Obsidian（Dynalist Inc.）**。Dynalist（アウトライナー）の副業プロジェクトとして始まった。出典: https://www.taskade.com/blog/obsidian-history.md
- **Shida Li（Licat）**: 共同創業者・CTO。**Erica Xu（Silver）**: 共同創業者・COO。**Steph Ango（kepano）**: CEO（公式Aboutページの記載）。カナダ・ウォータールーの出身とされる【未確認】。出典: https://obsidian.md/about
- チームは約18人（2025〜2026年の第三者情報）。「エンジニア3人、資金ゼロ、会議なし、評価額3.5億ドル」と報じる記事もあるが、評価額は推計で【未確認】。出典: https://www.36kr.com/p/3755031628005892 ／ https://www.besthub.dev/articles/how-obsidian-thrives-with-3-engineers-no-funding-and-no-meetings-at-a-350m-valuation-f891711298f3 ／ https://getlatka.com/companies/obsidian.md/team
- ユーザー数は公式には無い。「100万〜150万超」とする推計（信頼性は低い）。出典: https://fueler.io/blog/obsidian-usage-revenue-valuation-growth-statistics
- 日本のユーザーが増えている（THE BRIDGE による Steph Ango インタビュー）。出典: https://thebridge.jp/2025/06/interview-with-steph-ango-ceo-of-note-taking-app-obsidian-gaining-popularity-among-japanese-users

### 3-7. 盗めるポイント
- **機能**: 「データはユーザーの端末にあるオープンなファイル」＋「同期だけ有料」というモデル。AIを本体に入れず、外部エージェント用のコネクタで開く（AI嫌いとAI好きの両方を取り込む）。CLIで自動化できるようにする。
- **デザイン**: グラフビューのように「蓄積が目に見える」演出。テーマとCSSで見た目を完全に変えられる。
- **成長**: VCに頼らず、ユーザーに直接課金してプライバシーを売りにする（「テレメトリーなし」を宣言すること自体がマーケティングになる）。プラグインの公開プラットフォームを作り、コミュニティに機能開発を任せる。少人数でも回る仕組み。
- **反面教師**: 選択肢が多すぎて初心者が離脱する。キュレーション（おすすめの組み合わせ）が必要。

---

## 4. Google Drive

### 4-1. 機能
**主要機能**: クラウドストレージ、Docs/Sheets/Slides/Formsとの統合、共有と権限管理、共有ドライブ（Workspace）、デスクトップ同期、ファイルのバージョン履歴、全文検索とOCR、モバイルの書類スキャナー（Androidで複数ページの同時スキャンに対応）。出典: https://www.androidauthority.com/google-drive-on-mobile-new-features-3683405/

**最近1年の新機能（Gemini中心）**
- 2025年12月: Gemini がフォルダの要約や分析（Insights）を作成。出典: https://workspaceupdates.googleblog.com/2025/12/gemini-insights-google-drive-folders.html
- 2026年3月: Drive検索の上に「AI Overviews」（出典付きの要約）と「Ask Gemini in Drive」（複数ファイルを選んで質問）をベータ公開（米国のみ）。出典: https://blog.google/products-and-platforms/products/workspace/gemini-workspace-updates-march-2026/ ／ https://techcrunch.com/2026/03/10/google-rolls-out-new-gemini-capabilities-to-docs-sheets-slides-and-drive
- 2026年4月: Ask Gemini in Drive を一般提供開始。あわせて **Drive projects**（関連ファイルとフォルダをまとめた、常に最新の共有ナレッジベース）を追加。出典: https://workspaceupdates.googleblog.com/2026/04/ask-gemini-in-drive-now-generally-available.html
- 2026-06-30: Ask Gemini と AI Overviews が Android/iOS アプリにも。英語＋28言語。出典: https://workspaceupdates.googleblog.com/2026/06/ask-gemini-in-drive-now-available-on-mobile.html

**モバイル版**: スキャナー、オフライン指定、Geminiによる要約と質問。2025年9月からモバイルでも文書やフォルダを要約できる。出典: https://workspaceupdates.googleblog.com/2025/09/collaborate-with-gemini-drive-mobile-ios-android.html

### 4-2. デザイン
- Material Design（Material 3 / Material You）に準拠。Google Sans 系の書体と、Googleの4色（青・赤・黄・緑）を使い、三角形のロゴ【推測: 一般によく知られる仕様】。
- 強み: 誰でも迷わない、どこでも同じ見た目、共有リンク1本で届く。
- 弱み: 個性がなく、フォルダ階層と権限が複雑。「共有が全か無か」になりがちで、継承された権限で意図せずオーナー権限が付く、といった不満がある。出典: https://community.latenode.com/t/looking-for-opinions-what-frustrates-you-about-google-drive/10824 ／ https://www.g2.com/discussions/can-google-drive-provide-more-security-and-some-extra-free-storage-to-users

### 4-3. 中身（熱狂の源泉）
- 熱狂というより「インフラとして当然そこにある」。Gmail、Photos、Androidのバックアップと容量を共有しているため、どのGoogleユーザーにとっても入口になっている。
- 2012年のローンチは招待制で、招待トークンを他の人に配れる仕組みだった。出典: https://blog.google/products/drive/a-decade-of-drive
- Google Workspace は月間アクティブユーザー30億人超（2026年初頭）。Drive単体の数字は【未確認】。出典: https://venturebeat.com/ai/google-upgrades-gemini-for-workspace-allowing-it-to-pull-data-from-multiple （検索の抜粋による）

### 4-4. 料金（米国・個人向け Google One）
| プラン | 価格 | 容量 | AI |
|---|---|---|---|
| 無料 | $0 | 15GB（Gmail・Photosと共有） | — |
| Basic | $1.99／月 | 100GB | Geminiなし |
| Google AI Plus | $9.99／月で2TB、とする表記がある一方、$4.99で400GBへ値下げとの報道もあり【要確認】 | — | Gemini |
| Google AI Pro | $19.99／月 | 5TB（容量を増量） | Gemini、Drive上のAsk Gemini |
| Google AI Ultra | 高価格帯【未確認】 | — | 最上位 |

出典: https://one.google.com/about/plans ／ https://9to5google.com/2026/06/09/google-one-best-subscription-value-ai/
- 法人向け（Workspace Business Starter など）の2026年価格は今回【未確認】。

### 4-5. 評価
| 指標 | 値 | 出典 |
|---|---|---|
| App Store | 4.78★（約780万件、2026年9月） | https://bitrise.io/resources/tools/app-navigator/apps/ios/com.google.Drive |
| Google Play | 4.0★（約1,058万件）、累計ダウンロード約122.9億（MixRankの推計） | https://mixrank.com/playstore/apps/com.google.android.apps.docs |
| G2 | 総合スコアは【未確認】 | — |

- **褒め言葉の典型**: 「どこからでもアクセスできる」「共同編集が楽」「検索が強力」（Capterra）。
- **不満の典型**: 容量不足（空きがあるのに「容量がいっぱい」と表示されるバグも）。共有権限の複雑さ。検索が期待外れという声もあり、評価が割れている。出典: https://piunikaweb.com/2022/10/07/google-drive-account-storage-is-full-message-keeps-popping-up/ ／ https://www.capterra.com/p/161425/Drive/reviews/

### 4-6. 会社と人物
- 運営は **Google LLC（Alphabet）**。2012-04-24 に公開、無料5GBから始まった。2011年8月に Chromium のコードに drive.google.com が登場し、「GDrive」として長年噂されていた。出典: https://www.wikipedia.com/wiki/GDrive ／ https://googleblog.blogspot.com/2012/04/introducing-google-drive-yes-really.html
- Google Docs の源流は Writely（Sam Schillace らが創業し、2006年にGoogleが買収）だが、今回の検索では一次確認できなかった【未確認】。
- 現在の Drive の責任者名は今回確認できなかった【未確認】。

### 4-7. 盗めるポイント
- **機能**: 「Projects」のように、フォルダを超えて関連ファイルを生きたナレッジベースにまとめる。検索結果の上にAIの要約（出典付き）を出す。モバイルのスキャナーで紙を即デジタル化する。
- **デザイン**: 誰でも迷わない保守的なUIは、マス向けには正解。そのうえで、権限はプリセットで「見える化」すべき（Driveの弱点の裏返し）。
- **成長**: 無料容量をメール・写真と共有にして、有料化の動機を自然に作る（容量のアップセル）。招待制のローンチで特別感を演出する。AIを容量プランとまとめて売る（Google AI Pro）。

---

## 5. 比較表

### 5-1. 基本比較
| 項目 | Stripe | Notion | Obsidian | Google Drive |
|---|---|---|---|---|
| 主な対象 | 開発者・事業者 | チーム・個人・学生 | 個人の知識労働者・PKM層 | 全員 |
| データの置き場所 | Stripeのクラウド | Notionのクラウド | ユーザーの端末（ローカル） | Googleのクラウド |
| 収益モデル | 決済額への手数料（2.9%+30¢） | 1席あたりのSaaS＋AIクレジット | 本体無料＋Sync/Publish課金＋寄付型ライセンス | 容量＋AIのサブスク、Workspace |
| 資金調達 | VC。評価額1,590億ドル（2026/2） | VC。評価額110億ドル（2026/1） | VCなし（100%ユーザー支援） | Alphabet |
| 規模 | TPV 1.9兆ドル（2025） | 1億ユーザー | 公式数値なし（テレメトリーなし） | Workspace 30億MAU、Android DL 約120億 |
| チーム | 約8,500人（推計） | 増員中（+30%計画） | 約18人（推計） | 巨大 |

### 5-2. 機能・AI比較
| 項目 | Stripe | Notion | Obsidian | Google Drive |
|---|---|---|---|---|
| AI戦略 | AI経済のインフラ（エージェント決済・使用量課金） | エージェントが働く場（Custom Agents） | 本体はAIなし。外部エージェント用の公式コネクタ | Geminiによる要約・質問・AI Overviews |
| 2026年の目玉 | Sessionsで288件発表、Treasury、ストリーミング決済 | Custom Agents、Mail終了→エージェントへ移行 | CLI、新Community、エージェント用コネクタ | Ask Gemini の一般提供とモバイル対応、Projects |
| オフライン | 不要（オンラインサービス） | 2025年8月に対応（制限あり） | 完全対応（ローカルが基本） | 指定したファイルのみ |
| 拡張性 | API、Stripe Apps | API、MCP、テンプレート | 1万超のプラグイン、CSS、CLI | Workspaceアドオン、API |
| モバイル | 確認用のダッシュボード | ほぼ全機能 | ほぼ全機能＋プラグイン | 閲覧・スキャン・Gemini |

### 5-3. デザイン・体験比較
| 項目 | Stripe | Notion | Obsidian | Google Drive |
|---|---|---|---|---|
| 色 | Blurple #635BFF＋グラデーション | 白黒＋絵文字 | ダーク＋紫 | Googleの4色 |
| 書体 | Söhne（Klim） | Default/Serif/Mono【推測】 | テーマで自由 | Google Sans系【推測】 |
| 記憶に残る要素 | 動くグラデーション、APIドキュメント | Muradovの線画、/コマンド | グラフビュー | 三角形のロゴ、共有リンク |
| オンボーディング | テストモード、すぐ動くコード例 | 3問で中身入りのワークスペースを作る | Vaultの作成（難しめ） | ほぼ不要（すでに使っている） |
| 設計哲学 | 細部への執着、文章文化 | LEGOブロック、抑制 | File over app | 普遍性、Material |

### 5-4. 評価・不満比較
| 項目 | Stripe | Notion | Obsidian | Google Drive |
|---|---|---|---|---|
| App Store | 【未確認】 | 約4.8 | 約4.5 | 約4.78 |
| Google Play | 4.53 | 4.6 | 4.0〜4.3 | 4.0 |
| G2 | 4.2（Payments） | 4.6 | 【未確認】（Capterraは4.5） | 【未確認】 |
| 最大の褒め言葉 | ドキュメントと開発者体験 | 万能さと美しさ | データ主権とオフライン | どこでも使える |
| 最大の不満 | 突然の凍結と資金留保 | 重い、AIクレジット | 学習コスト、同期が有料 | 容量、権限の複雑さ |

---

## 6. 4つの良いとこ取りをしたらどうなるか（「超すごいアプリ」への提案）

### コンセプト案: 「自分のファイルで動く、エージェントが働く、そのまま稼げるワークスペース」
1. **データ層（Obsidian）**: すべてのデータはオープン形式（Markdown / JSON）のファイルとして、端末でローカルファーストに保存する。iOS・Android・Webで同じファイルを扱う。同期は暗号化した有料オプション。「テレメトリーなし」を宣言して信頼を得る。
2. **構造層（Notion）**: そのファイルの上に「ブロック」と「データベースビュー」をかぶせる（ObsidianのBasesとNotionのDBの融合）。初回は3問の質問で、中身入りのワークスペースを自動生成する。/コマンドで何でも呼び出せる。
3. **エージェント層（Notion × Obsidian × Drive）**: エージェントはユーザーが選んだ外部AI（MCPコネクタ）でも内蔵AIでも動く。「アプリを開かずに処理が済む」ことを前提にする（Notion Mail終了の教訓）。Driveのように、検索結果の上に出典付きのAI要約を出す。複数ファイルに質問できる。
4. **お金層（Stripe）**: テンプレート、プラグイン、エージェントのスキルをユーザーが売れるマーケットプレイスを組み込む。決済はStripe Connect、AIの使用量課金はMetronome型にする。エージェントが自分で支払えるウォレットも持つ。クリエイターが稼ぎ、その宣伝で新規ユーザーが来る循環を作る。
5. **配布層（Google Drive）**: 共有リンク1本で、アプリを持っていない人もWebで閲覧・コメントできる。招待制のローンチで特別感を出す。無料枠の容量やAIクレジットと有料プランを分かりやすくつなぐ。
6. **デザイン層（Stripe × Notion）**: 1つのシグネチャーカラーと個性ある書体。見せ場は1画面に1つ（Stripe流）。UIは控えめにしてコンテンツを主役にし、手描きイラストで温かみを出す（Notion流）。ドキュメントやヘルプ自体をプロダクトとして作り込む。
7. **信頼層（反面教師から）**: アカウント停止や課金の上限に達した時は、理由・期限・次の手順を必ず表示する（Stripeの凍結問題への対策）。AIの消費量はリアルタイムのメーターで見える化する（NotionのAIクレジット問題への対策）。権限は「誰が・何を・いつまで」を1画面で見せる（Driveの権限問題への対策）。プラグインやテンプレートは公式キュレーションの「スターターパック」で選択疲れを防ぐ（Obsidianへの対策）。

### 成長戦略の合成
- **ドキュメント・マーケティング**（Stripe）＋**テンプレートクリエイター経済**（Notion）＋**思想を持つエッセイ**（Obsidianの「File over app」、Stripe Press）＋**招待と無料枠**（Drive）。
- 【推測】最初の1万人は、「データを自分で持ちたい × AIエージェントも使いたい」層（Obsidianユーザー、Notionに疲れた層）を狙うのが最も勝ち筋が見えやすい。

---

## 7. 主な未確認事項（次の調査担当への引き継ぎ）
- 公式サイト（stripe.com / notion.com / obsidian.md）への直接アクセスがネットワーク設定で遮断された。料金などは公式ページで再確認が必要。
- Reddit・Hacker News・X の具体的なスレッドと投稿は、今回の検索では取得できなかった。
- Stripe Dashboard の App Store の星、Google Drive の G2 スコア、Workspace の法人向け料金。
- Obsidian の評価額（3.5億ドル説）、ユーザー数、Sync のプラン統合の有無。
- Notion の Google Play インストール数（約1,000万は過小の可能性）、本文フォントの一次確認。
- Google Drive の現在の責任者と、Drive単体のユーザー数。
