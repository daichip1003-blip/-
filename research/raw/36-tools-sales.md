# 36 Salesカテゴリー徹底調査：HighLevel / Fathom / Calendly / Google Meet

調査日: 2026-12-08 / 担当: 情報収集役（Salesツール4サービス）
表記ルール: 数字には出典URLを付けた。【推測】は筆者の解釈。【未確認】は今回の調査で裏が取れなかったもの。「一般公開情報」は2025年以前から広く知られている事実で、今回は出典URLを取り直していないもの。

調査の制約:
- WebSearch は37回使った（上限40回）。
- WebFetch は techcrunch.com、businesswire.com、calendly.com、blog.superhuman.com のどれも、このセッションのネットワーク設定で開けなかった（DNSで解決できない）。そのため、一次情報の本文は読めていない。数字は検索結果の要約から拾っている。
- Reddit と X は直接見られなかった。評判は G2、Capterra、Trustpilot、Product Hunt と、まとめ記事から間接的に拾った。
- 第三者の料金ガイドには競合が書いたものやアフィリエイト記事が多い。料金は「複数の記事で一致している値」を採用した。

---

## 0. 要点（5行）

1. **4サービスは「会議の前・最中・後」の一本の流れを分け合っている**。予約が Calendly、会議の場が Google Meet、記録と要約が Fathom、その後の追客（CRM・SMS・自動化）が HighLevel。2026年には4社とも、自分の担当の外へ AI で手を伸ばした。Calendly は Notetaker と Callie、Meet は「Take notes for me」と音声翻訳、Fathom はボットなし録音と MCP、HighLevel は AI Employee と Agent Studio。
2. **口コミで広がる仕組みは「相手に見える画面」にある**。Calendly の予約ページと Fathom の要約メールは、どちらも**使っていない相手**にも届く。そこから新しいユーザーが生まれる。HighLevel は逆に、代理店に**自社ブランドで再販させる**ことで広がった（ホワイトラベル、SaaS モード、40%の継続アフィリエイト報酬）。
3. **料金の型は3つ**。Fathom と Meet は「個人は無料、チームから課金」。Calendly は「1席いくら」で、2026年に AI 込みの Plus プランを追加した。HighLevel は「代理店に定額 $97 / $297 / $497 ＋ 従量課金（AI・電話・SMS）」。
4. **不満の典型**: HighLevel は「覚えることが多すぎる」と「予期しない請求」。Fathom は「ボットが会議に参加してくるのが気まずい」。Calendly は「リンクを送るのは失礼」論争と、刷新した管理画面への反発。Meet は「Google アカウントが必要」と「無料だとグループ通話が60分で切れる」。
5. **盗むべき一番の型**: Calendly の「相手側の画面がそのまま広告になる」仕組み ＋ Fathom の「無料で無制限に録音し、チームから課金」 ＋ Meet の「63言語のリアルタイム音声翻訳」 ＋ HighLevel の「テンプレ一式（Snapshot）を複製して他人に配れる」仕組み。これを**メール CC で動く AI 秘書（Callie型）**でつなぐ。

---

## 1. HighLevel（GoHighLevel）

### 1-1. 機能
- **主要機能**: 代理店（マーケティング会社）と中小企業向けの「全部入り」の営業・マーケティング基盤。CRM、ファネルとサイト作成、メールと SMS、予約カレンダー、ワークフロー自動化、口コミ管理、決済、会員サイト、電話システムなど。代理店は顧客ごとに「サブアカウント」を作って運用する。
- **ホワイトラベル（自社ブランド化）と SaaS モード**: 代理店が HighLevel を自社ブランドのソフトとして顧客に月額で販売できる。モバイルアプリ（LeadConnector）もホワイトラベルにできる。
- **Snapshot（スナップショット）**: ファネル、ワークフロー、素材をまとめて別アカウントに複製できるテンプレート一式。顧客の立ち上げが数時間短くなると言われる。https://consultevo.com/gohighlevel-snapshots-new-design-system-ui/ ・ https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000007243-integrated-onboarding-for-snapshots
- **AI機能（2026年時点）**
  - **AI Employee**: Conversation AI（チャット応答）、Voice AI（電話応答）、Reviews AI（口コミへの返信）、Content AI（文章作成）などをまとめたもの。Unlimited はサブアカウントごとに月 $97。安い Growth 枠（拠点ごとに月 $50、Voice AI 100分込み）もあるという報告がある。https://botpenguin.com/blogs/gohighlevel-ai-pricing ・ https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing-update
  - **Voice AI は従量課金**: 2026/5/20 以降、音声エンジンは1分 $0.045。音声の料金はプロバイダとモデルによって1分 $0.015〜0.17。Conversation AI はトークン課金へ移行中【細部は二次情報のみで未確認】。https://botpenguin.com/blogs/gohighlevel-ai-pricing
  - **AI Agent Studio**: エージェント、ツール、ロジックをドラッグ＆ドロップで組み立てる画面。2026年2月に、ワークフローからエージェントを呼び出せるようになった。https://chat.skool.com/gohighlevel/new-ai-agent-studio-what-it-does-how-to-use-it ・ https://netpartners.marketing/gohighlevel-february-2026-releases-agents-inside-workflows-conversation-ai-transcripts-and-openrouter.md
  - **Ask AI**: 画面の中にいるアシスタント。チャットエージェントや音声エージェントを作り、管理できる。2026年4月にモバイル（ホワイトラベル版を含む）へ広がり、8月には広告キャンペーンも作れるようになった。https://www.gohighlevel.com/post/release-radar-blog-april-6 ・ https://help.gohighlevel.com/support/solutions/articles/155000005327-overview-of-ask-ai-assistant
- **最近1年の新機能（その他）**
  - **ChatGPT 公式アプリ（2026/2/27）**: ChatGPT のアプリディレクトリに公開。HighLevel の実データを ChatGPT から使える。https://www.accessnewswire.com/newsroom/en/business-and-professional-services/highlevel-brings-real-business-context-into-chatgpt-with-officia-1142281
  - **ホワイトラベルのデスクトップアプリ（2026年4月、Mac / Windows / Linux）** https://consultevo.com/?p=43421
  - **SaaS Multi-Brands（2026年8月）**: 1つの代理店アカウントで、2つの独立したブランド（ドメイン、規約ページも別）を運用できる。https://netpartners.marketing/highlevel-updates-week-august-3-7-2026/
  - 毎週「Release Radar」として更新内容を公開している。更新がとても速い。https://www.gohighlevel.com/post/release-radar-blog-april-13

### 1-2. デザイン
- 機能が非常に多く、メニューの層が深い。G2 では「UI と UX がとても複雑」「層が多く、覚えるのに時間がかかる」という声がある一方、「慣れれば素晴らしい」とも言われる。https://www.g2.com/products/HighLevel/reviews
- **2025〜2026年に「New Design System」へ移行中**。Snapshot 画面では、バージョンごとに何が追加・削除・変更されたかを公開前に見比べられるようになった。https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000006589-snapshots-introducing-the-new-design-system-ui-
- **オンボーディング**: 機能の中に「クイックヒント、短い動画、ヘルプへのリンク」を埋め込んでいる（例: まだ Snapshot がないときの Snapshot 画面）。ユーザーからは「機能ごとにポップアップで説明してほしい」という要望が出ている（検討中）。https://ideas.gohighlevel.com/onboarding?status=under-review
- **相手側に見える画面**: 予約ウィジェット、ファネル、フォーム、SMS、メールは、すべて代理店のブランドで表示される。HighLevel の名前はエンドユーザーに見えない【推測: これが「代理店がこれは自社の商品だと言える」強さの源になっている】。
- **モバイル**: LeadConnector アプリには「安定しない」「連絡先の編集やワークフローの割り当てがスマホでできない」という不満がある（逸話レベル）。https://apps.apple.com/us/app/go-highlevel/id1425004076

### 1-3. 中身（何が成果を生んでいるか）
- **自社で売らず、代理店に売らせる**。創業者たちは、最初は中小企業に直接売ろうとして失敗し、代理店向けに切り替えて伸びた、と語っている。https://mixergy.com/interviews/gohighlevel-with-shaun-clark/ ・ https://castbox.fm/episode/How-GoHighLevel-Became-the-1-CRM-for-Agencies-|-CEO-%26-Co-Founder-Shaun-Clark-Explains-234-id5756807-id881088118
- **アフィリエイトが成長のエンジン**。紹介した顧客が払い続ける限り、月額の40%を払い続ける（2段目は5%）。最低支払額は $50。HighLevel は「8月に600万ドルのアフィリエイト報酬を払った」と発表している（年は未確認）。https://revenuegeeks.com/guides/gohighlevel-affiliate-program ・ https://www.gohighlevel.com/post/6m-in-affiliate-commissions-paid-out-in-august
  - 副作用として「GoHighLevel のレビューの多くは、紹介1件で月 $100〜200 を得るアフィリエイトが書いている」と指摘されている。https://www.ghlscaleup.com/blog/gohighlevel-review
  - 2026年6月に改定したアフィリエイト規約では、アフィリエイトが作ったコンテンツを AI の学習を含めて再利用できる、とされているらしい【一次情報は未確認】。https://revenuegeeks.com/guides/gohighlevel-affiliate-program
- **代理店の「AIサービス販売」を後押し**: 代理店が AI ツールを自社の SaaS プランに組み込み、月額や従量で顧客に請求できる。HighLevel は利用量から収益を得る。https://www.gohighlevel.com/post/sell-AI-services
- **コミュニティ**: Skool、Facebook グループ、LevelUp カンファレンス、"Summer of AI"、有名人との提携（Daymond John は2026年3月、Neil Patel は2026年6月）。https://www.finanznachrichten.de/nachrichten-2026-03/67868036-highlevel-llc-daymond-john-aligns-with-highlevel-to-advance-ai-powered-business-building-200.htm ・ https://techintelpro.com/news/highlevel-partners-with-neil-patel-to-expand-smb-ai-growth
- 公表されている規模: 顧客12万超、プラットフォーム上の中小企業100万超、2021→2024年の売上成長781%（いずれも第三者まとめ。会社の公表値とされる）。https://revenuegeeks.com/guides/gohighlevel-statistics

### 1-4. 料金プラン
| プラン | 月額 | 主な違い |
|---|---|---|
| Starter | $97 | サブアカウント3つまで |
| Unlimited | $297 | サブアカウント無制限、利用料を原価で顧客に転嫁できる |
| Agency Pro / SaaS Pro | $497 | SaaS モード、利用料に上乗せして請求できる |
- 年払いは約17〜20%引き（約 $80 / $247 / $414）。SMS、電話、AI は別に従量課金。https://buttondown.com/gohighlevel/archive/gohighlevel-plans-compared/ ・ https://www.apexure.com/blog/gohighlevel-pricing
- プラン名は記事によって違う（Agency Pro / SaaS Pro / Founder）。正式名は【未確認】。
- 米国・カナダの電話着信は1分 $0.01165（端数は切り上げ）。https://botpenguin.com/blogs/gohighlevel-ai-pricing

### 1-5. 評価
- **点数**: Trustpilot 4.9（15,307件、2026年11月）、G2 4.6（約650件）、Capterra 4.1（96件）。https://revenuegeeks.com/guides/gohighlevel-reviews ・ https://www.g2.com/products/HighLevel/reviews
- G2 の「2026 Best Software Awards」で総合81位。https://www.accessnewswire.com/newsroom/en/business-and-professional-services/highlevel-named-to-g2s-2026-best-software-awards-ranked-%2381-over-1143130
- **褒め言葉**: 「これ1つで十数個のツールが置き換わる」「Snapshot で顧客の立ち上げが速い」「サポートが速い」（G2 で「サポートが強み」は135件）。
- **不満の典型**:
  - 覚えることが多い（「急な学習曲線」「アップデートが多すぎて追いつけない」）。慣れるまで2〜4週間かかる、とも言われる。
  - サポートの質にばらつきがある（「あいまいな回答」が52件）。
  - 予期しない請求、チケットへの返信が遅い、解約しにくい。
  - メールの到達率。DKIM / SPF / DMARC を正しく設定しないと届かない（r/GoHighLevel のまとめによる）。
  - 出典: https://www.g2.com/products/HighLevel/reviews ・ https://revenuegeeks.com/guides/gohighlevel-reviews ・ https://www.ghlscaleup.com/blog/gohighlevel-review
- 注意: Trustpilot の点数が高いのは、アフィリエイトの報酬構造のせいかもしれない【推測】。

### 1-6. 会社と人物
- **運営**: HighLevel, Inc.（米国ダラス）。https://dallasinnovates.com/dallas-sales-marketing-software-company-highlevel-gets-minority-growth-investment-from-general-atlantic/
- **共同創業者**: Shaun Clark（CEO）、Varun Vairavan、Robin Alex（COO と紹介されることもある）。3人が最大の株主。https://www.gohighlevel.com/about-us ・ https://www.generalatlantic.com/media-article/highlevel-announces-minority-growth-investment-from-general-atlantic/
  - Clark の前の事業は InvoiceSherpa（未払い請求書の回収ツール）。最初の原型は2日で作ったと語られている。共同創業は2018年頃とされる【年は未確認】。https://mixergy.com/interviews/gohighlevel-with-shaun-clark/ ・ https://www.clay.com/fr/dossier/highlevel-ceo
  - 2024年に EY の Entrepreneur of the Year（Southwest 地区）の最終候補になった。
  - 考え方: 「顧客と企業がもっと意味のある形でつながれるようにすることが使命の中心」（General Atlantic の出資発表より。文言は転載元によって少し違う）。
- **資金調達**: 2021年11月、PeakEquity Partners などが6,000万ドル超を出資して少数株主になった。2024/4/11、General Atlantic が少数株主として出資した（金額は非公開。同社の Asher Hecht 氏と Preston McKenzie 氏が取締役に就任）。https://www.privsource.com/acquisitions/deal/q5SaR2 ・ https://businesswire.com/news/home/20240411881533/en/HighLevel-Announces-Minority-Growth-Investment-from-General-Atlantic
- **評価額**: 公表されていない。ブログで見る「10億ドル」には一次情報がない【未確認】。売上の推定は、2025年が3.115億ドル（RocketReach）、年2.85億ドル（Techlist）とばらつきがあり、どちらも会社は認めていない。https://rocketreach.co/answers/what-is-the-annual-revenue-of-gohighlevel_b45b2d5efc5a8495 ・ https://techlist.ai/gohighlevel.com
- **IPOの準備か**: 2026/6/8、IPOを6回経験した CFO の Mike Kourey 氏を取締役（監査委員長）に迎えた【IPOの準備をしている可能性がある。推測】。https://www.prnewswire.com/news-releases/highlevel-appoints-mike-kourey-seasoned-tech-cfo-and-six-time-ipo-leader-to-board-of-directors-as-audit-chair-302794361.html

### 1-7. 盗めるポイント
- **機能**: Snapshot 方式。「設定一式を丸ごと複製して他人に配れる」ので、上手な人の設定がそのまま商品になる。
- **機能**: AI の利用料に上乗せして転売できる。プラットフォームとして、利用量から収益を得る。
- **成長**: 使ってくれる人を「販売代理人」にする。40%を顧客が続く限り払い続ける。さらに、自社ブランドで売れる。
- **成長**: 毎週の Release Radar で「止まらず進化している」と見せ、コミュニティの熱量を保つ。
- **反面教師**: 機能を積み上げすぎて覚えることが増えた。従量課金がわかりにくく、予期しない請求への不満につながっている。

---

## 2. Fathom（AI会議メモ）

### 2-1. 機能
- **主要機能**: Zoom、Google Meet、Microsoft Teams の会議を録画・文字起こし・要約する。ハイライト（クリップ）、アクションアイテム、CRM 連携（Salesforce、HubSpot）、会議後の要約メール、チームでの共有と検索。
- **Fathom 3.0（2026/4/15）**
  - **ボットなし録音**: AI のボットを会議に参加させずに文字起こしする。話者の判別とミュートの認識は保ったまま。Granola への対抗策と報じられた。https://techcrunch.com/2026/04/15/fathom-adds-a-bot-less-meeting-mode-in-a-bid-to-take-on-granola/ ・ https://www.businesswire.com/news/home/20260415965820/en/
  - **対面の会議を録音**し、**デスクトップアプリを作り直した**（会議中と会議後の両方）。
  - **Ask Fathom を全会議に**: 過去の会議すべてに会話で質問できる。外出先から聞ける iOS アプリも出した。
  - **ライブ要約**: 会議中に要約が出て、自分のメモも要約に混ぜ込まれる。
  - **公開 API と MCP**: Claude、ChatGPT、CRM、AI エージェントにつなげる（公開 API は2025年10月に全ユーザーへ開放）。https://www.businesswire.com/news/home/20251008689349/en ・ https://hunted.space/dashboard/fathom
- **2026年9月以降**: Superhuman（旧 Grammarly）が買収。会議のデータを Superhuman Go（先回りして動く AI アシスタント）やメール、ドキュメントのエージェントにつなぐ計画。Fathom は単体の製品としても続く。https://www.morningstar.com/news/business-wire/20260914813498/superhuman-acquires-fathom-ai-notetaker ・ https://tbreak.com/superhuman-fathom-acquisition/

### 2-2. デザイン
- **オンボーディング**: 「数分で使い始められた」とよく言われる。Product Hunt では「マーケターやプロダクト担当者から見て見事なオンボーディング」と褒められている。https://www.capterra.com/p/276054/Fathom/reviews/?page=2 ・ https://www.producthunt.com/p/fathom/fathom-2
- **会議中の UI**: 画面の横にパネルを出し、ボタンを押すと「ここ大事」とハイライトを付けられる。クリップを Slack やメールに共有して、ToDo にできる。https://www.producthunt.com/p/fathom/fathom-2-0-2
- **相手側に見える画面**: ボットの参加者「Fathom Notetaker」と、会議後に参加者全員へ届く要約メール。参加者がこのメールを見て「これ何？」と興味を持ち、新規登録につながる経路になっている【推測。会社の公表値は未確認】。G2 では「参加者への自動要約メールで時間を大きく節約できる」と評価されている。https://g2.com/products/fathom-video/reviews
- 弱点: 文字起こしの全文がもっと目立つ場所にあってほしい、クリップの提案が手作業、という声がある。

### 2-3. 中身（何が成果を生んでいるか）
- **「文字起こしのコストは下がり続ける」と読み、個人には無料で無制限に録音させた**。そのうえで8〜10席くらいのチームに1席 $25 前後で課金する。https://founderpath.com/resources/richard-white-fathom-free-ai-notetaker-30m-arr/watch
- **改善の順番**: ①無料ユーザーの継続率 → ②オンボーディングと有効化 → ③獲得 → ④紹介 → ⑤課金。継続率を最初に直したことが、ARR 100万ドル到達の鍵だったと語っている。https://pocketcasts.com/podcast/the-saas-podcast-build-launch-scale-your-saas/772437b0-1d9b-0132-b2f6-5f4c86fd3263/449-fathom-why-fixing-retention-first-was-the-key-to-hitting-1m-arr-with-richard-white/7cb8367f-a337-4441-9663-08e49b2ba173
- **教訓**: Zoom から1か月に10万人の登録が来たのに、残ったのは100人だけだった。https://pocketcasts.com/podcast/saas-interviews-with-ceos-startups-founders/7f3463b0-1a25-0133-26bb-059c869cc4eb/he-lost-50user-to-build-a-30m-arr-ai-empire-fathom/de19d10b-001d-47d8-b00d-a76c74942d37
- **チャネル**: Zoom Marketplace で最上位の評価を取り、Product Hunt でも上位に入った。https://www.starterstory.com/uservoice-breakdown
- **ユーザーを株主にする**: 資金を集めるたびに、一部をユーザーの投資枠に回す。2024年の Series A では10%を Wefunder に回し、2週間で200万ドル超が集まった。2026年の取材では「毎回15%」と語っている。https://www.businesswire.com/news/home/20240919574576/en/Fathom-Raises-$17-Million-Series-A-to-Continue-Transforming-Meetings-with-AI ・ https://wefunder.com/fathomvideo
- **ARR の推移（Latka の取材による自己申告）**: 2022〜23年に0→100万ドル、2024年に100万→1,000万ドル、2025年に1,000万→3,000万ドル。https://getlatka.com/interviews/fathomai-richard-white-2026
- **規模**: 月間アクティブユーザー40万超、録音した人は累計100万人超（買収時の報道）。https://techcrunch.com/?p=3163060

### 2-4. 料金プラン（第三者の集計。公式ページでは未確認）
| プラン | 月払い | 年払い（月あたり） | 主な内容 |
|---|---|---|---|
| Free | $0 | — | 録音と文字起こしは無制限。高度な AI 要約は月5件まで |
| Premium | $20 | $16 | 要約と Ask Fathom が無制限。共有ワークスペースはない |
| Team | $19/人 | $15/人 | 2人から。チームでの共有、SSO |
| Business | $34/人（$28 という記事もある） | $25/人 | Salesforce / HubSpot の項目単位での同期 |
- 出典: https://sonix.ai/resources/fathom-pricing/ ・ https://www.lindy.ai/blog/fathom-pricing
- Premium は登録から30日間試せる。

### 2-5. 評価
- **点数**: G2 5.0（6,942件）、Capterra 5.0（869件）、Product Hunt 5.00（284件、第三者の集計）。https://www.g2.com/products/fathom-video ・ https://capterra.com/p/276054/Fathom/reviews/
- **褒め言葉**: 「無料なのに高性能」「自動で参加してくれる」「要約メールを自分で書かなくていい」「クリップで共有が簡単」。
- **不満の典型**:
  - ボットが参加者として現れ、顧客に説明が必要になる。1対1の会議で3人目として画面を取る。
  - 複数のユーザーがいると、Fathom のボットが4〜5体参加して記録が重複する。
  - ボットなしモードでは画面共有が記録されない。
  - 手動で追加しないと参加しない（161件）。カレンダーとの衝突。
  - 出典: https://g2.com/products/fathom-video/reviews ・ https://www.trustpilot.com/review/fathom.video?page=7
- **買収後の不安**: 競合の Fireflies が「データの扱いとモデルの学習について説明がない」と指摘している。https://fireflies.ai/blog/superhuman-fathom-acquisition-what-it-means

### 2-6. 会社と人物
- **運営**: Fathom Video, Inc.（2020年創業、YC W21）。2026年9月から Superhuman の傘下。https://ycombinator.com/companies/fathom
- **創業者・CEO の Richard White**: 前の会社 UserVoice（顧客の要望を集めるツール）を10年以上経営した後、2020年に Fathom を始めた。「森の中の小屋から1億ドル企業をつくった」と題したポッドキャストもある。https://www.buzzsprout.com/698554/episodes/16817094-richard-white-ceo-of-fathom-ai-notetaker ・ https://www.buzzsprout.com/2390489/episodes/18903100-487-he-built-a-100m-ai-company-from-a-cabin-in-the-woods-with-richard-white
  - 考え方: 原価が下がることに賭けて、無料で惜しまず提供する。継続率を最優先にする。ユーザーを株主にする。
- **資金調達**: 2022年1月にシード470万ドル（Zoom の初期投資家が参加）、2024年9月に Series A 1,700万ドル（Telescope Partners が主導）。累計は3,000万ドル超。2024年の評価額は9,400万ドル（PitchBook）。https://www.businesswire.com/news/home/20220124005098/en ・ https://techcrunch.com/2024/09/19/ai-notetaker-fathom-raises-17m
- **買収**: 2026/9/14 に Superhuman が発表。金額は非公開。Superhuman CEO の Shishir Mehrotra は「社内で自前の notetaker を試したが、良いものを作るのがどれほど難しいかがわかった」と語った。Superhuman にとって、2025年10月にリブランドしてから3件目の買収（Rows、GPTZero に続く）。https://www.reworked.co/collaboration-productivity/superhuman-buys-ai-notetaker-fathom-to-bring-meeting-insights-into-work/ ・ https://www.goodwinlaw.com/en/news-and-events/news/2026/09/announcements-otherindustries-goodwin-advises-fathom-on-acquisition-by-superhuman

### 2-7. 盗めるポイント
- **機能**: 会議中に「ここ大事」ボタンを押すだけでクリップができ、共有できる。後から全部を見返さなくていい。
- **機能**: 過去の会話すべてに質問できる（Ask Fathom）。自分のメモが要約に混ざる。
- **機能**: ボットあり／なしを選べる。「録音しているのが見える気まずさ」を減らすため。
- **成長**: 個人には無料で惜しまず、チームに課金する。継続率から先に直す。
- **成長**: 参加者全員に届く要約メールが、そのまま広告になる。
- **信頼**: ユーザーが出資できる枠をつくる。口コミとロイヤルティを強くする。

---

## 3. Calendly

### 3-1. 機能
- **主要機能**: 予約リンク（イベントタイプ）、一度だけ使えるリンク、日程投票（Meeting polls）、ルーティングフォーム（回答に応じて担当者を振り分ける）、チームでの順番割り当て、ワークフロー（リマインダー）、CRM 連携、決済、ブラウザ拡張機能。
- **2026年の新機能**
  - **MCP サーバー（2026年3月）**: Claude などの AI クライアントから Calendly を操作できる。https://community.calendly.com/developer-faq-62/announcing-the-calendly-mcp-server-5450
  - **「新しい Calendly」と AI スイート（2026/8/19）**: https://calendly.com/newsroom/press-release/calendly-new-ai-product-suite
    - **Callie（AI アシスタント、ベータ）**: メールの CC に callie@calendly.com を入れるだけで、候補日時を出して返信をやり取りする。相手には「AI アシスタントです」とはっきり伝える。空いていない時間には入れない。承認なしに予定を変えない。複雑な調整は Callie、単純な調整は従来のリンク、という使い分け。https://calendly.com/help/how-to-schedule-with-callie ・ https://calendly.com/help/callie-ai-assistant-overview
    - **Calendly Notetaker**: Zoom、Meet、Teams の会議を録音・文字起こし・要約する。ベータでは録音10万件超、週3〜4時間の節約（会社の発表値）。
    - **Payments と Contacts**（事業者向けの決済と連絡先管理）。
    - 当初は英語のアカウントだけ。
  - **ナビゲーションと画面の刷新**: スケジューリング画面がタブ（Event types / Single-use links / Meeting polls / Routing forms）にまとまった。Meetings 画面を作り直した。モバイルアプリも刷新し、ダークモードに対応した。https://calendly.com/help/meet-the-new-calendly ・ https://calendly.com/release-notes

### 3-2. デザイン
- **相手側に見える予約ページが主役**。左に主催者の名前、写真、会議の説明。右に月のカレンダー → 日を選ぶと時刻が並ぶ → 名前とメールを入れて確定。相手のタイムゾーンは自動で判定する。登録しなくても予約できる【一般公開情報】。新しい予約ページでは、月と日の空き状況を同じ画面で見られる。https://calendly.com/blog/new-scheduling-page-ui
- **"Powered by Calendly"**: 無料プランの予約ページにはバッジが入る【一般公開情報。2026年時点の表示条件は未確認】。
- ブランドは青を基調にしたシンプルなデザイン【一般公開情報】。
- **管理画面の刷新は反発を受けた**。コミュニティでは Meetings 画面の新デザインが「事故現場（car crash）」「主要機能が壊れた」と批判された。https://community.calendly.com/featured-tips-tricks-32/see-what-s-new-on-your-meetings-page-5192
- **AI のデザイン原則**: Callie は相手に AI だと名乗る。承認なしに動かない。空いている時間の外には入れない。「AIの透明性」と「人が最終決定する」ことを設計に組み込んでいる。

### 3-3. 中身（何が成果を生んでいるか）
- **「露出型のバイラル」**。予約リンクを受け取った人は、必ず Calendly の画面を体験する。その一部が自分でも使い始める。Calendly 自身が「正式なグロースチームができるずっと前から、バイラルループが最初の成長手段だった」と書いている。https://calendly.com/blog/engineering-calendlys-experimentation-evolution ・ https://openviewpartners.com/blog/how-calendly-harnesses-plg-and-virality-for-growth/
- この仕組みで1,000万人 → 2,000万人に広がり、Fortune 500 の86%で使われるようになった、と分析されている（Sacra）。https://sacra.com/chat/h/ffa1c7d7-8a19-4716-95f3-3d1ed37f89de/
- **PLG から始め、エンタープライズへ広げ、また SMB へ戻る**。Awotona は SaaStr で、セルフサーブと営業の両立について語っている。https://www.saastr.com/from-plg-to-enterprise-to-smb-the-calendly-playbook-insights-from-ceo-tope-awotona
- **「リンクを送るのは失礼か」論争**: 2020年4月ごろは賛否が半々だったが、好意的な方向に動いている、と Calendly は書いている。一方で、Andy Brown 氏の調査では32%が「冷たい・やや失礼」と答えた。批判の中心は「自分の方が偉い、というメッセージになる」（Sam Lessin 氏）。https://calendly.com/blog/scheduling-etiquette ・ https://blog.superhuman.com/calendly-links-pretentious-or-not ・ https://theamericangenius.com/?p=147080
  - Callie は、この「相手にリンクを押しつける」問題への答えでもある【推測】。AI が人間の秘書のようにメールでやり取りするので、送る側の印象が柔らかくなる。

### 3-4. 料金プラン（2026年）
| プラン | 年払い（1席・月） | 月払い（1席・月） | 主な内容 |
|---|---|---|---|
| Free | $0 | $0 | イベントタイプ1つ |
| Standard | $10 | $12 | イベントタイプ無制限、連携 |
| Teams | $16 | $20 | チームでの割り当て、ルーティング、CRM |
| Standard Plus（新） | $18 | $24 | Standard ＋ Notetaker ＋ Callie |
| Teams Plus（新） | $24 | $32 | Teams ＋ Notetaker ＋ Callie |
| Enterprise | 個別見積もり | — | 50席から、年 $15k 程度から |
- 出典: https://www.usagepricing.com/blueprint/calendly ・ https://www.jotform.com/blog/calendly-pricing/
- 「AI エージェントは月 $35 から、席ではなくアカウント単位」という記事もある【未確認】。https://www.usecarly.com/blog/calendly-callie-notetaker-launch
- AI 機能を個人がオフにすることはできない（管理者は組織全体で Notetaker を無効にできる）。https://calendly.com/help/ai-at-calendly

### 3-5. 評価
- **点数**: G2 4.7（2,641件）、Capterra 4.7（約4,160件。好意的96%、否定的1%）。https://www.g2.com/products/Calendly/reviews ・ https://www.capterra.com/p/148036/Calendly/
- Product Hunt にも「The New Calendly」として出品した。https://www.producthunt.com/p/calendly/the-new-calendly
- **褒め言葉**: 「やり取りの往復がなくなる」「相手が使いやすい」「Google / Outlook カレンダーとの連携が確実」。
- **不満の典型**: カスタマイズが限られる（複雑な予約、一括削除）。高度な設定は覚えるのが大変。料金（席単価、機能の出し惜しみ）。サポートに連絡しにくい。新しい管理画面への反発。「リンクを送るのは失礼」という社会的な抵抗感。
- Reddit と X の生の声は直接見られなかった【未確認】。

### 3-6. 会社と人物
- **運営**: Calendly LLC（米国アトランタ、2013年創業）。https://en.wikipedia.org/wiki/Calendly
- **創業者・CEO の Tope Awotona**: ナイジェリア生まれ。EMC などで営業をしていて、商談の日程調整に苦労したことから起業した。貯金約20万ドルと小口の融資で始め、401(k) を取り崩してクレジットカードを限度まで使った、という逸話もある。2021年までの外部調達は約55万ドルだけだった。https://en.wikipedia.org/wiki/Tope_Awotona ・ https://fortune.com/2020/11/19/calendly-founder-tope-awotona-startup-unicorn
  - 考え方: セルフサーブ（PLG）を土台に、営業を足していく。2026年には「AI 時代に、会議を中心にした仕事のやり方を作り直す」と発表した。https://calendly.com/newsroom/press-release/calendly-new-ai-product-suite
- **資金調達・評価額**: 2021年1月、Series B 3.5億ドル（OpenView と ICONIQ が主導）、評価額30億ドル。https://nairametrics.com/2021/01/27/calendly-a-cloud-scheduling-platform-raises-350m-on-3b-valuation
  - Sacra の推定では、2024年末の ARR が3.49億ドル（前年比40%増）、評価額は約42億ドル。会社の公表値ではない。https://sacra.com/c/calendly
- **規模**: ユーザー2,000万超、230以上の国と地域（2026年8月の会社発表）。https://calendly.com/newsroom/press-release/calendly-new-ai-product-suite
- 2026年の人員削減や経営陣の交代は確認できなかった【未確認】。

### 3-7. 盗めるポイント
- **成長**: 相手に見える画面を、最高の体験にする。受け取った人が「自分も使いたい」と思う。そこにさりげなくブランドを置く。
- **機能**: CC するだけで動く AI 秘書。アプリを入れなくても、メールという既存の場所で AI が働く。相手には AI だと名乗り、承認がなければ動かない。
- **機能**: ルーティングフォーム。予約の前に質問して、答えに応じて担当者と時間を振り分ける。営業の見込み客を選別できる。
- **料金**: 既存のプランはそのままにして、AI 込みの「Plus」プランを横に並べる。
- **反面教師**: 管理画面を一気に変えると、ヘビーユーザーが反発する。段階的に変えて、元に戻せるようにする。

---

## 4. Google Meet

### 4-1. 機能
- **主要機能**: ブラウザだけで参加できるビデオ会議。Gmail と Google カレンダーに組み込まれていて、カレンダーの予定に自動でリンクが付く。録画、字幕、ブレイクアウトルーム、投票、挙手、ライブ配信、ノイズキャンセル。iOS、Android、Web、会議室端末で使える。
- **2026年の Gemini 機能**
  - **音声翻訳（Speech translation）**: 字幕ではなく、元の声に重ねて**翻訳した音声を流す**。2026年2月に企業向けで一般提供、4月にモバイルへ。10月には Gemini 3.5 Live Translate で**63言語**に広がり、言語を自動で判定する。同じ会議の中で、63言語のどの組み合わせでも翻訳できる。参加者が自分のツールバーで個別にオンにする。ライブ配信、録画、クライアント側暗号化、電話参加では使えない。https://workspaceupdates.googleblog.com/2026/10/real-time-speech-translation-in-google-Meet-expands-to-63-languages-with-automatic-language-detection.html ・ https://workspaceupdates.googleblog.com/2026/04/speech-translation-in-google-meet-is-now-rolling-out-to-mobile-devices.html
  - **Take notes for me**: 2026/6/29 から、個人向けの Google AI Pro / Ultra でも使える。要約とアクションアイテムを Google ドキュメントに保存し、カレンダーの予定に添付して、会議後にメールで送る。https://blog.google/products-and-platforms/products/workspace/take-notes-for-me/ ・ https://www.eweek.com/news/google-meet-gemini-ai-notes-pro-ultra/
  - **Take notes with me（対面の会議、2026/8/13）**: Meet のホーム画面から始めると、対面の会話を要約、アクションアイテム、全文の文字起こしにまとめる。https://workspaceupdates.googleblog.com/2026/08/take-notes-with-me-for-in-person-meetings-is-now-available.html
  - **Ask Gemini in Meet**: 遅れて参加したときに「ここまでの話」を教えてくれる。目的、話題、決まったことを聞ける。2026年1月に Business Standard へ広がり、日本語を含む7言語が追加され、モバイルでも使えるようになった。5月に Web では入力欄を左下へ移した。https://workspaceupdates.googleblog.com/2026/01/ask-gemini-google-meet-expansion-business-standard.html ・ https://atmarkit.itmedia.co.jp/ait/articles/2601/23/news056.html
  - **共同発表者の提案（2026/9/1）**: 発表者が「次は○○さんお願いします」と言うと、Gemini がワンクリックでスライドの操作を渡すよう提案する（英語のみ、Chrome / Edge）。https://workspaceupdates.googleblog.com/2026/08/add-co-presenters-in-google-meet-with-one-click.html
  - **管理者向け**: Gemini を Meet でどれくらい使ったかを、レポートで見られるようになった。https://workspaceupdates.googleblog.com/2026/01/view-google-meet-usage-metrics-gemini-reports.html

### 4-2. デザイン
- **Material 3 Expressive（M3E）**: Meet は「M3E を最初に広く展開したアプリ」とされる。会議前の画面で音声・ビデオのボタンを大きくし、ホームでは通話ごとに大きな縦長のカードを並べた。2026年1月に Android 版に検索バーが付いた。https://9to5google.com/2025/06/21/google-meet-material-3-expressive/ ・ https://9to5google.com/2026/01/16/google-meet-m3-expressive-search/
- **Web のホームを刷新（2026年7月）**: 過去の会議の「Gemini のメモ、録画、文字起こし」をすぐ見つけられるようにし、予定の一覧（アジェンダビュー）を加えた。**「会議に入る入口」から「会議の記録を探す場所」へ**変わりつつある。https://9to5google.com/2026/07/21/google-meet-homepage-redesign/
- **相手側に見える画面**: リンクを開けば、インストールしなくてもブラウザで参加できる。待機画面で映りとマイクを確認してから入る【一般公開情報】。参加者に録音や Gemini のメモが「オンになっている」ことを表示する【一般公開情報。2026年の表示の細部は未確認】。

### 4-3. 中身（何が成果を生んでいるか）
- **配布力**: Gmail、カレンダー、Android、Chrome に最初から入っている。カレンダーで予定を作るだけで Meet のリンクが付く。「選ばれる」のではなく「最初からそこにある」【推測】。
- **コロナで急成長**: 2020年1月から4月で利用が30倍になり、1日1億人が使った（当時の Zoom は1日2億人）。https://en.wikipedia.org/wiki/Google_Meet
- **AI はドキュメントへ流し込む**: メモは Google ドキュメントに保存され、カレンダーに添付されてメールで届く。会議の記録が Workspace の中にたまり、他社のツールに乗り換えにくくなる【推測】。Meet 責任者の Awaneesh Verma 氏は「会議で話されたことが、組織が積み上げられる知識（IP）になる。AI のメモや要約はまだ始まりにすぎない」と書いている。https://fortune.com/2026/01/16/google-meet-exec-on-the-knowledge-engine-hiding-in-your-calendar-meetings-become-ip/
- 月間ユーザー数の公式発表はない。「3億人超」「1日1.5億人参加」などの数字は第三者の推定で、出典がない【未確認】。https://xtendedview.com/google-meet-statistics/

### 4-4. 料金プラン
- **個人（無料）**: 3人以上のグループ通話は60分まで（参加者は100人まで）。1対1は長時間使える（24時間まで、またはモバイルでは無制限と、記事によって違う）。上限は主催者のアカウントで決まる。https://tldv.io/blog/google-meet-time-limit/ ・ https://koalendar.com/blog/google-meet-pricing-plans
- **Google AI Pro / Ultra（個人向けの AI サブスク）**: Take notes for me が使える（2026年6月から）。
- **Google Workspace（1人あたり）**: Business Starter は年払いで年 $84（月払いなら月 $8.40）、Business Standard は年 $168（月 $16.80）、Business Plus は年 $264（月 $26.40）。ただし、Google の別のページには Standard $14、Plus $22（1年契約・月額）という表示もあり、時期や地域によって違う【最新の正式価格は未確認】。会議は最長24時間、参加者は上位プランほど多い（150 / 500 / 1,000人）。https://support.google.com/a/answer/15400543 ・ https://workspace.google.com/pricing?region=US

### 4-5. 評価
- **点数**: G2 4.6（約2,790件）、Capterra 4.5（12,105件）、Software Advice 4.5（12,183件）。https://g2.com/products/google-meet/reviews ・ https://www.capterra.com/p/176572/Google-Hangouts/reviews
- **褒め言葉**: 「簡単」「ブラウザだけで入れる」「Gmail があれば無料」「カレンダーと一体になっている」。
- **不満の典型**: Google アカウントが前提になる。音声や映像が時々途切れる。Google 以外のカレンダーとの連携が弱い。高度な機能は有料。無料だとグループ通話が60分で切れる。https://www.gartner.com/reviews/product/google-meet ・ https://www.softwareadvice.com/voip/google-meet-profile/reviews/
- TechRadar は「Gemini が会議の問題を解決しにやって来る。望もうが望むまいが」と書き、AI を押しつけることへの皮肉を示した。https://www.techradar.com/nz/pro/gemini-is-coming-to-solve-all-your-google-meet-meeting-issues-whether-you-want-it-or-not

### 4-6. 会社と人物
- **運営**: Google（Alphabet）の Workspace 部門。
- **歴史**: Hangouts は2013年の I/O で始まった。2017年3月に企業向けの「Hangouts Meet」と「Hangouts Chat」に分かれた（参加者の上限は10人から30人に）。2020年4月に Google Meet へ改名し、無料化と同時にコロナ禍で急拡大した。消費者向けの Hangouts は2022/11/1 に終了した。https://techcrunch.com/2017/02/28/google-quietly-launches-meet-an-enterprise-friendly-version-of-hangouts ・ https://en.wikipedia.org/wiki/Google_Hangouts
  - 2022年に Google Duo が Meet に統合され、通話アプリが一本化された【一般公開情報。今回の検索では裏付けを取れなかった】。
- **主要人物**: Awaneesh Verma 氏（Senior Director of Product, Real Time Communication。Meet の責任者と紹介される）。社内で新機能を試し続けるやり方で知られ、Gemini が長い議論を製品仕様書にまとめた例を挙げている。https://fortune.com/2025/11/30/meet-the-executive-behind-google-meet-real-time-translation/
- 参考: Gemini アプリは2026年8月に月10億ユーザーを超え、Google で14個目の10億ユーザー製品になった（Meet 単体の数字ではない）。https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/

### 4-7. 盗めるポイント
- **機能**: 字幕ではなく「声で」リアルタイム翻訳し、言語は自動で判定する。国をまたぐ商談や友達との通話の壁がなくなる。
- **機能**: 遅れて参加した人への「ここまでの話」要約。
- **機能**: 対面の会話も同じ形でメモにできる（オンラインでも対面でも同じ）。
- **デザイン**: ホームを「次の会議」と「過去の会議の記録」を探す場所にする。
- **成長**: カレンダーで予定を作ると自動でリンクが付く。追加の手間がゼロ。
- **反面教師**: アカウントがないと参加しにくい。AI の押しつけは反感を買う。

---

## 5. 比較表

### 5-1. 基本情報
| 項目 | HighLevel | Fathom | Calendly | Google Meet |
|---|---|---|---|---|
| 役割 | 会議の後（追客・CRM・自動化） | 会議の記録（録音・要約） | 会議の前（予約） | 会議の場 |
| 主な客 | 代理店 → 中小企業 | 営業、CS、個人 | 営業、採用、個人事業主 | 全員（個人と企業） |
| 創業 | 2018年頃【未確認】 | 2020年 | 2013年 | 2017年（前身は2013年の Hangouts） |
| 本社 | ダラス | 米国（2026年9月から Superhuman 傘下） | アトランタ | Google |
| 規模 | 顧客12万超、中小企業100万超 | MAU 40万超、録音した人100万超 | ユーザー2,000万超 | 公式発表なし（2020年に1日1億人） |
| 資金・評価額 | 6,000万ドル超（2021年）＋ General Atlantic（2024年）。評価額は非公開 | 累計3,000万ドル超。2024年に9,400万ドル。2026年に買収 | 累計約3.5億ドル。2021年に30億ドル | — |
| 売上 | 推定2.85億〜3.1億ドル【未確認】 | ARR 3,000万ドル（2025年、自己申告） | 推定 ARR 3.49億ドル（2024年、Sacra） | — |

### 5-2. 料金
| | HighLevel | Fathom | Calendly | Google Meet |
|---|---|---|---|---|
| 無料 | なし（試用のみ） | 録音は無制限、AI要約は月5件まで | イベントタイプ1つ | グループ通話は60分まで |
| 入口の有料プラン | $97/月（代理店単位） | $16〜20/月 | $10〜12/席・月 | Workspace は約 $7〜8.4/人・月 |
| AI | AI Employee $50〜97/サブアカウント＋従量 | 有料プランに込み | Plus プラン（$18〜32/席） | AI Pro / Ultra、Workspace に込み |
| 課金の単位 | 代理店定額＋従量 | 席 | 席 | 人 |

### 5-3. AI機能（2026年）
| | HighLevel | Fathom | Calendly | Google Meet |
|---|---|---|---|---|
| AIの代理人 | AI Employee（チャット、電話、口コミ） | Ask Fathom（全会議に質問） | Callie（メールの CC で日程調整） | Ask Gemini（追いつき要約） |
| 会議のメモ | 会話の文字起こし | 本業。ボットなしと対面にも対応 | Notetaker（新） | Take notes for me、対面にも対応 |
| 外部の AI との接続 | ChatGPT アプリ | API ＋ MCP（Claude / ChatGPT） | MCP サーバー | Gemini（自社） |
| 独自の強み | 電話の AI 受付 | 会議中のハイライト | AI だと名乗る秘書 | 63言語の音声翻訳 |

### 5-4. 成長エンジンと評価
| | HighLevel | Fathom | Calendly | Google Meet |
|---|---|---|---|---|
| 口コミの仕組み | アフィリエイト40%＋ホワイトラベル再販 | 無料＋参加者に届く要約メール | 予約ページを見た相手が使い始める | Gmail とカレンダーに最初から入っている |
| G2 | 4.6（約650件） | 5.0（6,942件） | 4.7（2,641件） | 4.6（約2,790件） |
| 不満の1位 | 覚えることが多すぎる | ボットが参加する気まずさ | リンクは失礼か／画面の刷新 | Google アカウントが必要、60分の制限 |

---

## 6. 4つの良いとこ取りをしたらどうなるか

**コンセプト案: 「会う」をまるごと引き受ける AI 秘書（仮称: Rendezvous）。iOS・Android・Web に対応。**

1. **予約（Calendly ＋ Callie）**: 自分専用のきれいな予約ページを持つ。それに加えて、メールや LINE、DM に AI 秘書を CC するだけで日程が決まる。秘書は相手に「AI 秘書です」と名乗り、確定する前に本人の承認を取る。リンクを押しつける冷たさをなくし、人間の秘書が丁寧にやり取りしている体験にする。
2. **会う場所（Meet）**: アプリなしで、ブラウザのリンクから参加できる。**63言語のリアルタイム音声翻訳**が標準。対面の会議もワンタップで記録できる（オンラインでも対面でも同じ）。
3. **記録（Fathom）**: 個人は録音を無料で無制限にする。会議中は「ここ大事」ボタンでクリップを作る。ボットあり／なしを選べる。過去の全会話に質問できる。
4. **その後（HighLevel）**: 会議の要約から、フォローのメール・SMS・タスクを AI が下書きする。予約した人はそのまま小さな CRM に入る。上手な人の設定一式（予約の質問 ＋ フォロー文面 ＋ 自動化）を「テンプレ」として配れる、または売れる。
5. **広がる仕組み（4つの合わせ技）**:
   - 予約ページ（Calendly）と会議後の要約メール（Fathom）が、使っていない相手にも届く。そこに「あなたも自分の秘書をもてます」と控えめな入口を置く。
   - テンプレを作った人が、紹介料や売上の分け前を受け取り続ける（HighLevel 型）。
   - 個人は無料、チーム・お店・代理店から課金する（Fathom 型）。
6. **やらないこと（反面教師）**: 機能を積み上げて覚えることを増やさない（HighLevel）。従量課金で予期しない請求をしない（HighLevel）。管理画面を一気に作り変えない（Calendly）。アカウント登録を参加の条件にしない（Meet）。録音していることを隠さない（Fathom の気まずさ問題を、表示と同意の設計で解く）。
7. **ねらう市場【推測】**: 英語圏の「会議ツール」はすでに混み合っている。だから**日本やアジアの個人事業主・お店・フリーランス**（美容、教室、士業、コーチ）向けに「予約 → 通話・来店 → メモ → お礼とリピート」を1本でつなぐのに勝ち目がある。LINE とメールの両方で秘書が動くことが差別化になる。

---

## 7. 主要出典まとめ
- HighLevel: https://revenuegeeks.com/guides/gohighlevel-statistics ・ https://businesswire.com/news/home/20240411881533/en/HighLevel-Announces-Minority-Growth-Investment-from-General-Atlantic ・ https://botpenguin.com/blogs/gohighlevel-ai-pricing ・ https://www.g2.com/products/HighLevel/reviews
- Fathom: https://techcrunch.com/2026/04/15/fathom-adds-a-bot-less-meeting-mode-in-a-bid-to-take-on-granola/ ・ https://www.morningstar.com/news/business-wire/20260914813498/superhuman-acquires-fathom-ai-notetaker ・ https://getlatka.com/interviews/fathomai-richard-white-2026 ・ https://sonix.ai/resources/fathom-pricing/
- Calendly: https://calendly.com/newsroom/press-release/calendly-new-ai-product-suite ・ https://calendly.com/help/how-to-schedule-with-callie ・ https://www.usagepricing.com/blueprint/calendly ・ https://sacra.com/c/calendly
- Google Meet: https://workspaceupdates.googleblog.com/2026/10/real-time-speech-translation-in-google-Meet-expands-to-63-languages-with-automatic-language-detection.html ・ https://blog.google/products-and-platforms/products/workspace/take-notes-for-me/ ・ https://9to5google.com/2026/07/21/google-meet-homepage-redesign/ ・ https://fortune.com/2026/01/16/google-meet-exec-on-the-knowledge-engine-hiding-in-your-calendar-meetings-become-ip/
