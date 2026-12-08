# 35. ツール調査: マーケティングカテゴリー（Meta Ads / Instantly / Apollo.io / Google Maps・ビジネスプロフィール）

- 調査日: 2026-12-08
- 担当: 情報収集役（Marketing）
- 方法: WebSearch 37回（standard のみ）。WebFetch は外部ホストへの接続がネットワーク設定でブロックされた（arr.club、saastr.com）ため、検索結果の抜粋のみを使った
- 表記ルール: 数字は出典URLつき。【推測】= 筆者の推測。【未確認】= 一次情報で確認できなかったもの
- 注意: 多くの数字は第三者推計（Sacra、Latka など）や競合ベンダーのブログ（ZoomInfo、Smartlead、Instantly 自身の比較記事）から来ている。ベンダー由来のものはその旨を書いた

---

## 0. 結論を先に（3行）

1. **4つとも「目的を言えば、あとはAIがやる」方向に進んでいる。** Meta は「商品画像と予算と目的だけ」、Apollo は「AIアシスタントがリスト作成から送信まで」、Instantly は「AI Sales Agent」、Google は「Gemini にビジネスプロフィールを任せる」。
2. **成果の源泉はデータの網（ネットワーク効果）。** Meta は30億人超の行動データ、Apollo は連絡先データベース、Instantly はウォームアップ網（送信者プール）、Google は口コミと地図データ。UIはその「蛇口」にすぎない。
3. **共通の弱点は「人のサポートがない」「ブラックボックス」「突然の停止（アカウント停止・口コミ消失）」。** ここを逆手に取るのが、新しいアプリの勝ち筋になる。

---

## 1. Meta Ads（広告マネージャ / Advantage+）

### 1-1. 機能

**主要機能**
- 3階層の構造: キャンペーン（目的）→ 広告セット（予算・ターゲット・配置）→ 広告（クリエイティブ）。Facebook、Instagram、Messenger、Threads、Audience Network にまとめて配信できる
- **Advantage / Advantage+**: Advantage は人が選んだ設定を「広げる」機能、Advantage+ は人の選択を「置き換える」機能（ppc.land の整理）。https://ppc.land/advantage/
- 新しいキャンペーンでは Advantage+ が標準の設定に組み込まれ、たいてい最初からオンになっている。https://www.socialmediatoday.com/news/meta-integrates-more-ai-powered-options-into-its-ad-flow/806464/
- パートナーシップ広告（クリエイター投稿を広告にする）: 前年比97%以上伸び、年換算で150億ドルを超えた（2026年第3四半期、CFO Susan Li）。https://bestmediainfo.com/mediainfo/mediainfo-digital/meta-q3-ad-revenue-rises-26-to-631-bn-as-ad-volumes-grow-10-prices-climb-14-12716460

**最近1年の新機能（2025年末〜2026年）**
- **AIビジネスアシスタント**: 全広告主とエージェンシーに世界展開。広告マネージャ、Business Suite、Business Support Home から使える。2026年10月6日にはエージェント型になったと報じられ、キャンペーンの計画と作成、画像とテキストの生成、ターゲティングや予算の変更までできる。https://www.emarketer.com/content/meta-expands-ai-business-assistant-all-advertisers-its-latest-push-toward-automation / https://www.mediapost.com/publications/article/418580/meta-unveils-enhanced-ai-business-assistant-autom.html
  - Meta によると、アシスタントを使う広告主はコンバージョン単価を変えずに**コンバージョンが5%多い**（Advertising Week 2026 での Meta 自身の主張）。https://www.mediapost.com/publications/article/418580/
- **Ads Creative Studio のインサイトを Meta AI ビジネスアシスタントに統合**（2026年10月、Advertising Week NY）。https://about.fb.com/ltam/news/2026/10/advertising-week-new-york-2026-nuevas-capacidades-de-ia-para-guiar-campanas-y-llegar-a-los-clientes/amp/
- **中小企業向けの Business AI エージェント**: 既存の投稿や広告から学習する。https://www.techjuice.pk/meta-ai-advertising-tools-advertising-week-2026/
- **Manus AI の統合**: 2026年2月、広告マネージャの「管理」メニューに Manus のショートカットが見つかった。自然な言葉でデータ分析を頼める。https://ppc.land/manus-ai-lands-inside-meta-ads-manager-changing-how-advertisers-work/ / https://www.mediapost.com/publications/article/412845/meta-integrates-manus-ai-in-ads-manager.html
- **Ads CLI**（2026年4月29日）: 外部のAIエージェントがキャンペーンを作成できる書き込み権限を持つ。https://ppc.land/advantage/
- **Business Agents**（メッセージで接客や販売をするAI）: 週に100万社以上が利用（2026年第2四半期）。https://ppc.land/meta-q1-2026-56-3b-revenue-as-ai-tools-double-advertiser-adoption/ 周辺の報道

**AI（裏側の仕組み）**
- **Andromeda**（候補を絞る検索）→ **GEM**（広告の基盤モデル。軽い推論モデルに知識を移す）→ **Lattice**（約100の広告モデルを統合）。https://www.fool.com/earnings/call-transcripts/2026/01/28/meta-meta-q4-2025-earnings-call-transcript/ / https://adexchanger.com/ai/meta-has-a-new-ad-ranking-system-built-on-llms-plus-upgrades-to-andromeda-and-gem
- 2026年第2四半期: ランキングの改善で、Facebook のクリックが8.3%、コンバージョンが15.7%増えた。2026年第3四半期: Andromeda で Facebook のコンバージョンが +1.4%、GEM の拡張でオフサイトのコンバージョンが +1.7%、アプリ広告のコンバージョンが +9.6%。指標の範囲が違うので、足し合わせてはいけない。https://socialmediatoday.com/news/meta-says-its-expanded-processing-capacity-is-driving-ad-results/873133
- GEM の技術記事では、コンバージョン +18.9%、CTR +12% とされる（Meta 自身の数字）。https://ppc.land/meta-says-its-gem-ads-model-lifted-conversions-18-9-across-its-apps/
- 生成AIクリエイティブツールの利用者: 2026年第2四半期に中小企業900万社超。第3四半期は「約1,000万の広告主」と報じられている（Meta の資料では【未確認】）。https://bestmediainfo.com/mediainfo/mediainfo-digital/meta-q3-ad-revenue-rises-26-to-631-bn-as-ad-volumes-grow-10-prices-climb-14-12716460
- **ビジョン**: WSJ は2025年に「2026年末までに、商品画像と予算を渡せば、画像、動画、テキスト、ターゲティングまで全部AIが作る」と報じた。Zuckerberg は「どんな企業も目的を伝えるだけでいい。成果に応じて支払う」という未来を語っている。https://www.campaignasia.com/article/meta-aims-to-fully-automate-ad-creation-with-ai-by-2026/502831 / https://www.eweek.com/news/meta-ads-ai-automation 。2026年12月時点で完全自動化が実現したかは【未確認】

### 1-2. デザイン（UI・操作感・オンボーディング・ブランド）
- **UI**: 表の形のダッシュボード（列のカスタマイズ、内訳、比較）。上級者には強力だが、新しい人には「ドロップダウン、タブ、選択肢が多すぎる」。Capterra のレビューでも「この4〜5年で複雑になった」と書かれている。https://www.capterra.com/p/213257/Facebook/reviews?page=2
- **流れの変化**: AIアシスタントは左のナビゲーションにパネルとして置かれた。設定の手順も「Advantage+ が標準でオン」に変わっている。2026年第2四半期には「フォーマットの新しい表示、Flexible の削除」などのUI変更が報じられた。https://au.pattern.com/?p=19675 【この変更の詳細は未確認】
- **評価**: 表形式の分析ダッシュボードは「プロ向けの Excel」として非常に優秀。一方で、初心者が作業を始めるまでの導線は弱く、その穴をAIアシスタントが埋めつつある。【推測】
- **ブランド**: 「パフォーマンスマーケティング」という言葉をやめる動きがある（Meta の CMO のインタビュー）。https://www.marketingweek.com/meta-cmo-ai-performance-marketing/

### 1-3. 中身（何が成果を生んでいるか）
- 広告収入は2026年第3四半期に631億ドル（前年比 +26%）。インプレッションは +10%、平均価格は +14%。https://bestmediainfo.com/mediainfo/mediainfo-digital/meta-q3-ad-revenue-rises-26-to-631-bn-as-ad-volumes-grow-10-prices-climb-14-12716460
- Advantage+ は2024年第4四半期に年換算200億ドルを超えた（前年比 +70%）。https://www.adexchanger.com/platforms/q4-meta-minted-money-and-improved-its-monetization/ 2025年には、AIを使った広告ソリューション全体で年換算600億ドル超（Zuckerberg）。https://www.marketingdive.com/news/meta-ai-bets-supercharge-marketing-efficiency-costs/804238/ 2026年第2四半期に750億ドル超という記事もあるが【未確認】。https://ppc.land/advantage/
- 成果の源泉は、30億人超（ファミリー全体のDAPは2026年6月平均で36億人）の行動データと、ランキングモデルへの巨額の投資。https://www.mediapost.com/publications/article/416925/meta-boosts-advertising-in-q2.html
- **使われ方**: エージェンシーによっては Meta の出稿の60〜70%が Advantage+。https://www.emarketer.com/content/meta-faces-backlash-automated-ad-system-drains-budgets-with-little-payoff

### 1-4. 料金
- 利用は無料。オークション型で、CPM、CPC、成果のどれかに対して支払う
- 2026年の目安（第三者による推計）: トラフィック目的の CPC は約0.60ドル（WordStream/LocaliQ、前年比 −14.29%）。CPM は約11〜14ドル。目的をまたいだ平均 CPC は約1.72ドル。https://www.wordstream.com/wp-content/uploads/2026/09/ws-guide-facebook-ads-benchmarks-2026.pdf / https://blog.coupler.io/facebook-ads-statistics/
- Q4 の繁忙期には「有料のカスタマーサービス」という仕組みも報じられた。https://www.adexchanger.com/online-advertising/metas-ad-platform-glitches-spur-q4-angst-and-a-customer-service-fee-scheme/

### 1-5. 評価
- Capterra の Meta for Business は 4.4（2,372件）、G2 の Facebook for Business は 4.2（1,392件）。https://capterra.com/p/213257/Facebook/reviews/
- **褒め言葉**: 規模と精度。AIで自動化される。分析が細かい
- **不満の典型**:
  1. **予算の使いすぎや異常**: 1日の予算の150〜200%を消化する、予算が勝手に戻る。https://www.adexchanger.com/social-media/metas-ad-platform-is-going-haywire-in-time-for-the-holidays-again/
  2. **頼んでいないAI生成クリエイティブ**: 変な画像や不正確な画像が出る。一度オフにしたAIの設定が勝手にオンに戻るという報告もある。https://thenextweb.com/news/meta-ai-ad-tools-brands-chaos / https://commonthreadco.com/blogs/coachs-corner/meta-ai-ad-tools-auto-enrollment-audit-2026
  3. **人のサポートがない**: 年に数千万ドル使う広告主でも人間の担当者に届かない。https://www.adexchanger.com/online-advertising/meta-has-lost-the-pulse-of-its-customer-base-as-automation-replaces-human-services/ / https://ppc.land/metas-disappearing-support-act-leaves-advertisers-stranded/
  4. **アカウントの突然の停止**: 初日に停止された例もある。Trustpilot と Shopify コミュニティ。https://community.shopify.com/t/facebook-banned-ad-account-on-my-first-day-need-help-to-appeal/64475
- Reddit（r/FacebookAds、r/PPC）は直接取得できなかった【未確認】。業界メディアによると、公式のサポートが機能しないので、広告主どうしで助け合う場として Reddit が使われている。

### 1-6. 会社と人物
- 運営: Meta Platforms（創業者・CEO Mark Zuckerberg）
- **John Hegeman**: CRO（2024年12月に就任）。https://www.axios.com/2024/12/16/meta-new-cro-hegeman 2026年に退任して起業するという報道があり、後任は広告プロダクトのトップだった Andrew Bocking とされる（報道は Digit の1社のみなので【要確認】）。https://www.digit.in/news/general/metas-revenue-chief-quits-after-17-years-heres-why.html
- CFO Susan Li は決算説明会で広告AIのKPIを開示している
- 考え方: Zuckerberg は「目的と予算だけを渡して、成果に応じて払う」完全自動の広告を目指している（上の WSJ 報道を参照）

### 1-7. 盗めるポイント
- **機能**: 「Advantage（人の選択を広げる）と Advantage+（人の選択を置き換える）」という2段階の自動化。ユーザーがどれだけ任せるかを選べる設計
- **機能**: Ads CLI や外部エージェント向けの書き込みAPI。「AIエージェントから操作される前提」で作る
- **デザイン**: プロ向けの表形式ダッシュボードの上に、会話型アシスタントをパネルとして重ねる「2階建てのUI」
- **成長**: クリエイターのコンテンツを広告に転用するパートナーシップ広告（UGC × 広告）
- **反面教師**: 勝手にオンになる設定、人のサポートがないこと、予算の暴走。新しいアプリでは「AIが何を変えたかの変更履歴」と「いつでも人と話せる」を差別化にする

---

## 2. Instantly（Instantly.ai）

### 2-1. 機能
**主要機能**
- **メールアカウントを無制限に接続し、無制限にウォームアップできる**（全プラン）。複数のアカウントからローテーションで送信する
- **Unibox**: 全アカウントへの返信を1画面に集める受信箱。https://instantly.ai/pricing
- **ウォームアップ網**: 会社によると、送信者のプールは「420万アカウント以上」とも「55万以上」とも言われ、数字は出典によって違う【未確認】。https://instantly.ai/blog/best-cold-email-software-for-founders-2026-7-tools/
- **SuperSearch**（リードDB）: 自然言語で検索でき、AIによるWebリサーチで情報を補う。ただし Instantly 自身も「Apollo や ZoomInfo ほど深くない」と認めているという指摘がある。https://amplemarket.com/blog/what-does-instantly-really-do
- CRM、AI Reply Agent、AI Copilot（2025年リリースとされる）。https://amplemarket.com/blog/what-does-instantly-really-do

**最近1年の新機能（集約サイト yespress.io による。公式の日付は【未確認】）**
- AI Deliverability Agent（2026年6月）: DNS、ブラックリスト、ウォームアップスコア、バウンス、文面、苦情を見張る
- SuperSearch Autofill、ワークフローの AND/OR 条件（2026年6月）
- Lead Finder Agent（2026年7月）: アクティブなリードが一定数を下回るとキャンペーンを自動で補充する
- Copilot に普通の言葉で頼むと自動化を組んでくれる（2026年7月）
- **AI Sales Agent**（2026年の目玉）: Webサイトと理想の顧客像を読み取り、SuperSearch で買い手を見つけ、文面を書き、フォローして、商談を予約する。評価はまだ「実証途中」。https://yespress.io/products/instantly.md / https://pipeline.zoominfo.com/sales/instantly-ai-review

### 2-2. デザイン
- G2 では「セットアップが簡単」「使いやすい」「直感的なダッシュボード」という褒め言葉が数百件ずつある。https://www.g2.com/products/instantly/reviews
- **UIの特徴**: 機能を「送信（Outreach）」「リード（Leads）」「CRM」に分け、それぞれの画面をシンプルに保っている。Unibox のおかげで「複数のタブを見張る必要がない」。【推測を含む: 実際の画面は確認していない】
- **オンボーディングと教育**: Cold Email Masterclass の Facebook グループ、ウェビナー、Academy、ライブ番組を軸にした「教育ファネル」。https://www.openaitoolshub.org/ai-product-research/instantly-ai
- **ブランド**: 「シンプルな料金」「無制限」を大きく打ち出す。料金ページのタイトルも「Simple Pricing for Everyone」

### 2-3. 中身（何が成果を生んでいるか）
- **料金の発明**: それまでのツールは「メールアカウントごとの課金」だった。創業者2人はリード獲得代行の会社を経営していて、この課金に困っていた。そこで「定額でアカウント無制限」にした。代行会社が顧客の受信箱をいくら増やしても費用が増えない。https://instantly.ai/blog/instantly-agency-pricing/
- **自分のツールで営業**: 自社ツールで大量のコールドメールを送り、顧客獲得コストをほぼゼロにした（2022年のインタビュー）。https://getlatka.com/blog/new-cold-email-saas-instantly-goes-0-to-2-4m-in-9-months-using-genius-growth-strategy
- **AppSumo のライフタイムディール**で初期の認知を得た。https://whatastartup.substack.com/p/how-this-cold-email-saas-instantly
- **創業者のLinkedIn投稿を有料で拡散**して、思想的リーダーとしてのブランドを築いた。https://saasfluencer.beehiiv.com/p/instantly-ai-millions-of-views-on-linkedin
- **アフィリエイト**（1登録あたり25〜100ドルとされるが、低品質な出典なので【未確認】）と、YouTuber やニュースレターによる紹介。https://www.openaitoolshub.org/ai-product-research/instantly-ai

### 2-4. 料金（2026年。出典によって違いがあるので、公式ページで確認すること）
- **Outreach**: Growth は月47ドル（年払いなら月37.60ドル）でアップロード連絡先1,000件、月5,000通。Hypergrowth は月97ドル（107ドルとする出典もある）で連絡先10万件。Light Speed は月358ドル（年払いなら286.30ドル）で連絡先10万件、月50万通。Enterprise は個別見積もり。年払いは20%引き。https://www.landbase.com/blog/instantly-ai-pricing / https://instantly.ai/pricing
- **Leads（クレジット）**: 1,500クレジットで月47ドル、5,000で97ドル、10,000で197ドル（ただし197ドルで5,000とする出典もある）。月払いなら購入から2か月、年払いなら1年で失効する
- **追加**: 月87ドルで連絡先2.5万件と月12.5万通を追加
- **CRM** も別売り。送信、リード、CRM の3つに分けて売っている。https://www.smarte.pro/blog/instantly-ai-review

### 2-5. 評価
- G2: **4.8/5（約4,000〜4,100件）**。https://www.g2.com/products/instantly/reviews_and_filters
- Product Hunt: 4.5（レビュー2件のみで、参考にならない）。https://www.producthunt.com/products/instantly/reviews?page=2
- **褒め言葉**: セットアップが簡単、ダッシュボードが直感的、サポートの反応が速い（乗り換えの手伝いが決め手になった人もいる）、ウォームアップで到達率が上がる
- **不満**: サポートの質にばらつきがある（G2 の「サポートが悪い」は62〜85件）、CRM連携が少ない、バグと読み込みの遅さ、料金体系がわかりにくい（3製品に分かれている、クレジットが失効する）、Copilot の答えがライブチャットのサポートと食い違う
- **Reddit（間接的な情報）**: 共有ウォームアッププールのせいで開封率が30〜40%下がったという報告が r/coldemail で言及されている（競合寄りの記事による引用なので【未確認】）。https://www.smartlead.ai/blog/instantly-alternatives
- 到達率については「Instantly と Smartlead は基本が整えば互角」という見方もある。https://tomba.io/blog/instantly-vs-smartlead

### 2-6. 会社と人物
- 2021年創業。**Raul Kaevand**（2022年時点のCEO・共同創業者）と **Nils Schneider**（CB Insights では現CEO）。2人ともリード獲得代行の会社を経営していて、創業者のオンラインコミュニティで出会った。2022年時点の持ち分は、開発担当の共同創業者が50%、マーケティングと営業の共同創業者3人で残り50%。https://getlatka.com/companies/instantly-ai/interviews/instantly-ai-raul-kaevand-2022 / https://www.cbinsights.com/company/instantly/people
  - ※依頼文の「Raul Kaltenegger」は「Raul Kaevand」の間違いと思われる
- **資金調達: なし（完全にブートストラップ）**。Tracxn も「資金調達なし」としている。https://tracxn.com/d/companies/instantly/__W8_j0FA52BsTLlNZ4VjEFiXkJxitEgeAec1lb6FS2iI / https://instantly.ai/blog/bootstrapped-saas-sales-hurdles/
- **成長の経緯**: 2022年10月時点で ARR 240万ドル、月額の有料顧客2,900社（平均月70ドル、AppSumo 購入者を除く）。https://getlatka.com/blog/new-cold-email-saas-instantly-goes-0-to-2-4m-in-9-months-using-genius-growth-strategy
  - 「2年で ARR 2,000万ドル」（StarterStory）。https://www.starterstory.com/stories/instantly-ai-breakdown
  - 2026年は推計 ARR 3,820万ドル、従業員約200人（Latka の推計）。Tracxn は従業員396人としていて食い違う。https://getlatka.com/companies/instantly.ai / https://industry-lens.com/reports/instantly-hits-38-2m-september-2026
- **考え方**: 外部資金に頼らず、自社ツールで自社を売る。料金はシンプルにして、上限を気にしなくていい「無制限」を売りにする

### 2-7. 盗めるポイント
- **料金**: 「業界の常識だった単位あたりの課金」を外して無制限にする。ヘビーユーザー（代行会社）が最大の宣伝役になる
- **ネットワーク効果**: ユーザーどうしが互いのウォームアップ相手になる「相互扶助ネットワーク」。ユーザーが増えるほど製品が強くなる
- **成長**: 自社ツールで営業する（ドッグフーディング）＋ AppSumo ＋ 創業者の発信 ＋ コミュニティと教育。広告にほぼ頼らない
- **機能**: 受信箱を1つにまとめる Unibox。リードが減ったら自動で補充するエージェント。到達率を見張るエージェント（「問題が起きる前に知らせる」系のAI）
- **反面教師**: 製品を分けすぎて料金がわかりにくい。クレジットの失効

---

## 3. Apollo.io

### 3-1. 機能
**主要機能**
- 連絡先と企業のDB（B2B）、検索フィルター、メールと電話番号の取得、データ補完、シーケンス（自動送信）、ダイヤラー、会議、Chrome/LinkedIn 拡張、CRM連携、シグナル（購買の兆し）
- 「オールインワンの GTM プラットフォーム」。データ、インテリジェンス、実行を1つのエンジンにまとめる

**最近1年の新機能**
- **CEO交代**（2026年2月3日）: Matt Curl がCEOに就任し、共同創業者の Tim Zheng は会長になった。https://www.apollo.io/newsroom/announcements/apollo-appoints-matt-curl-as-chief-executive-officer-co-founder-tim-zheng-to-continue-as-chairman
- **Claude 用のネイティブコネクター**（2026年2月24日、ベータ）: 複数の手順にまたがるアウトバウンドの作業を Claude の会話の中で実行できる。https://www.apollo.io/newsroom/announcements/apollo-delivers-gtm-outbound-execution-to-claude
- **AIアシスタント**（2026年3月4日）: 「完全にエージェント型の GTM OS」。ベータでは商談が2.3倍になったとされる（会社提供の数字）。https://techintelpro.com/news/ai/agentic-ai/apolloio-launches-fully-agentic-ai-assistant-as-first-ai-native-gtm-operating-system
- **ChatGPT 内のアプリ**（2026年4月29日、ベータ）。https://www.apollo.io/newsroom/announcements/apollo-launches-app-in-chatgpt
- **Pocus の買収**（GTM OS 構想のため）。https://www.apollo.io/newsroom/announcements/apollo-acquires-pocus-to-advance-its-vision-for-an-ai-native-gtm-operating-system
- **ApolloNEXT 2026**（9月30日、サンフランシスコ）:
  - **Builder Studio**: 自然言語でGTMアプリやワークフローを作れる（早期アクセス）
  - **Intelligence Layer**: 次に何をすべきかを判断する（提供開始）
  - **Messaging OS**: 購買シグナルを常に集め、誰に、いつ、どのチャネルで連絡するかをAIが決める。重複したアプローチを防ぐ
  - https://siliconangle.com/2026/09/30/apollo-debuts-ai-app-builder-intelligence-layer-and-signal-based-outreach-system/
- **AI GTM System と Bulk Send API**: エージェントがキャンペーンを実行できる。https://www.apollo.io/newsroom/announcements/apollo-reveals-the-ai-gtm-system-bringing-data-intelligence-and-execution-into-a-single-engine-ushering-in-the-future-of-go-to-market
- 補足: Apollo は2024年にネイティブのウォームアップをやめ、送信量を少しずつ増やす「ramp-up」に切り替えた。https://instantly.ai/blog/instantly-vs-apollo-vs-smartlead-comparison/ （競合の記事）

### 3-2. デザイン
- **オンボーディング**: 登録時のアンケートで役割を聞き、2画面構成で最初に使う機能へ案内する。まず核心の価値にたどり着かせ、それから範囲を広げる。https://candu.ai/blog/apollo-onboarding-how-the-sales-platform-masters-plg
- 元リードデザイナーのポートフォリオ（本人の申告）: 文脈に合わせたガイド、情報設計の作り直し、ペルソナ別のトップ画面で、エンゲージメント +55%、エンタープライズのトライアル登録が3倍。https://contra.com/p/EqUONLBe-accelerating-developer-activation-reducing-onboarding-drop-off
- 別のデザイナーの申告: 登録から有効化までの率が +15.7%（オンボーディング、検索フィルター、アップグレードの促し、LinkedIn 拡張）。https://contra.com/p/AUgEXQkZ-apolloio-growth-experiments-for-a-sales-platform
- 無料ユーザーにはウェビナー、Apollo Academy、24時間のAIサポート、Slack コミュニティ。有料ユーザーには1対1のオンボーディング。https://apollo.io/onboarding
- **ダッシュボードの評価**: 左にフィルター、右に結果の表という検索エンジン型の画面。「検索してすぐ結果が出る」体験そのものが有効化の瞬間になっている。【推測】

### 3-3. 中身（何が成果を生んでいるか）
- **2020年の危機と転換**: 営業主導のやり方では「1ドルかけて0.8ドルの売上」しか得られず、資金はあと6か月分だった。高額なエンタープライズ契約から、フリーミアムでセルフサーブ、中小企業向けの月99ドルに切り替えた（PLG）。https://www.stacksync.com/blog/the-catastrophe-moat-the-origin-story-of-apollo-io / https://loud-particle-7d0.notion.site/From-Near-Bankruptcy-to-a-1-6B-Unicorn-3728d2b9402b8030b738caa1a757151f 。SaaStr のタイトルは「売上を25倍にして ARR 1億ドル超」。https://www.saastr.com/transitioning-from-sales-led-to-product-led-growth-and-scaling-to-100m-arr-with-apollos-ceo
- 無料ユーザーが大量のデータ（誰がどの連絡先を検索し、どれがバウンスしたか）を生む。それがDBの精度を上げるという循環。【推測】
- 有料顧客は約10万社（2026年2月時点、Sacra）。https://sacra.com/c/apollo/
- 2025年に「AIによるプロスペクティングの操作が4,700万回」（Apollo 自身の発表）。https://apollo.io/magazine/apollo-ai-platform-500-percent-growth-2025

### 3-4. 料金（2026年、年払い、1席あたり月額）
- Free 0ドル、Basic 49ドル、Professional 79ドル、Organization 119ドル（最低3席、月払いはなし）。月払いなら Basic 59〜65ドル、Professional 99ドル前後（出典によって違う）。https://www.eesel.ai/blog/apollo-pricing / https://www.capterra.com/p/158696/Apollo/pricing/
- クレジット（年間、1席あたり）: Free 900、Basic 3万、Professional 4.8万、Organization 7.2万で、チームで共有できる（出典によって違うので【要確認】）
- クレジットの消費: メール1、電話番号8、データ補完1〜8、AIリサーチ1回あたり1、米国ダイヤラー1分あたり2。https://fullenrich.com/content/apollo-pricing

### 3-5. 評価
- G2: **4.7/5（約9,600〜9,700件）**。https://www.g2.com/products/apollo-io/reviews
- **褒め言葉**: 無料で始められる、DBが大きい、オールインワン、コスパ、Chrome 拡張
- **不満の典型**:
  1. **データの精度**: 「verified」なのにバウンスする、古いデータ、スタートアップや小さな会社に弱い、携帯番号が不正確（特にEMEA）
  2. Reddit（2024年12月）: Apollo の verified リードで「バウンス率80%」という報告（Instantly の比較記事経由の引用）。https://instantly.ai/blog/instantly-vs-apollo-vs-smartlead-comparison/
  3. 自分で共有していない番号に営業電話がかかってくる、というプライバシーの不満（ZoomInfo の記事経由で、競合のバイアスがある）。https://pipeline.zoominfo.com/sales/apollo-reviews
  4. クレジットの「隠れたコスト」（電話番号は8クレジット）
- 認証: ISO 27001、SOC 2 Type II、GDPR

### 3-6. 会社と人物
- 2015年創業。サンフランシスコ（リモート中心）。YC W16。前身は ZenProspect
- **Tim Zheng**（共同創業者、2026年2月から会長）: MITでコンピュータサイエンスを学んだ。K-12向けの教育スタートアップ BrainGenie を作り、その営業用に自作したプロスペクティングツールが Apollo の原型になった。「教育の会社のつもりが、全営業チームの共通の課題を解いていた」。https://research.contrary.com/company/apollo.io
- **Ray Li**（共同創業者、CTO）: 元 Square の決済インフラのエンジニア
- **Matt Curl**（CEO、2026年2月から）。**Mark Sieglock**（CPO）。https://www.apollo.io/newsroom/announcements/apollo-appoints-mark-sieglock-as-chief-product-officer
- **資金調達**: 2023年8月に Series D 1億ドル、評価額16億ドル（Bain Capital Ventures がリード。Sequoia、Tribe、Nexus も参加）。調達総額は約2.51億ドル。2025〜2026年の新しいラウンドは確認できなかった。https://techcrunch.com/2023/08/29/apollo-io-a-full-stack-sales-tech-platform-bags-100m-at-a-1-6b-valuation/ / https://sacra.com/c/apollo/
- **ARR**（Sacra の推計）: 2023年9,600万ドル → 2024年末1.34億ドル → 2025年5月1.5億ドル（Apollo 自身も発表）→ 2025年末1.94億ドル → 2026年9月2.65億ドル。https://sacra.com/research/apollo-io-at-134m-arr/ / https://www.apollo.io/magazine/apollo-reaches-150-million-arr-fueled-by-ai
- YC 在籍中に ARR 100万ドルに達し、その期で3番目に速く伸びた会社だった。https://research.contrary.com/company/apollo.io
- **考え方**: 1.5億ドルから10億ドル超を目指す（Pavilion の Topline）。「全企業が収益の潜在力を発揮できるようにする」。https://www.joinpavilion.com/blog/how-apollo-plans-to-grow-from-150m-to-1b-in-arr

### 3-7. 盗めるポイント
- **成長**: 「死にかけの営業主導」から「フリーミアムのPLG」への転換。無料ユーザーはデータを増やす供給者にもなる
- **機能**: 外部のAI（Claude、ChatGPT）の中で自社の機能が動くコネクター。ユーザーがいる場所へ機能を出しに行く
- **機能**: Messaging OS の「誰に、いつ、どのチャネルで」を決めるAIと、重複したアプローチの防止
- **機能**: Builder Studio。ユーザーが自然言語で自分用のミニアプリを作れる
- **デザイン**: 登録時のアンケートで役割に合った最初の画面に送る。検索結果がすぐ出る「最初の成功体験」
- **反面教師**: 「verified」という言葉が信用を失った。データの鮮度と精度を見せることが差別化になる（最終確認日や信頼度スコアを出すなど）

---

## 4. Google Maps（ビジネスプロフィール・ローカル集客）

### 4-1. 機能
**主要機能（ビジネスプロフィール、旧 Google マイビジネス）**
- 無料のビジネス掲載: 営業時間、写真、投稿、商品とメニュー、予約、メッセージ、口コミへの返信、Q&A
- パフォーマンス（検索、マップでの表示、通話、ルート検索、Webサイトのクリック、検索語句）
- 広告: Google 広告（ローカル）と Local Services Ads（LSA、リード単位の課金）

**最近1年の新機能**
- **Ask Maps**（2026年3月12日）: Gemini による会話型の検索。「コーヒー店で待たずにスマホを充電できる場所」のような複雑な質問に答える。保存した場所などで個人に合わせ、そのまま予約、リストへの保存、共有ができる。米国とインドから、Android と iOS で開始。https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/
- **Immersive Navigation**（同日）: 「この10年余りで最大のアップデート」。3Dの建物と地形、車線や横断歩道の表示、ランドマークを使った音声案内、ルートの違い（料金や渋滞）の説明。https://techcrunch.com/2026/03/12/google-maps-is-getting-an-ai-ask-maps-feature-and-upgraded-immersive-navigation/
- **Gemini アプリとビジネスプロフィールの連携**（2026年6月10日、Google for Brazil）: Gemini に口コミ、掲載情報、パフォーマンスを質問できる。口コミへの返信の下書き、投稿の作成、フィードバックの要約もできる。**Business notebooks** は地域の市場に基づいて価格や立ち位置を提案する。EEA と英国は対象外。当初は確認済みのプロフィール1件のみだったが、その後、複数店舗のアカウントと Workspace にも広がった。https://9to5google.com/2026/06/10/gemini-google-business-profile/ / https://support.google.com/business/answer/17142585 / https://ppc.land/google-business-profile-in-gemini-now-works-for-multi-location-accounts/
- **AIによる営業時間の編集**: 普通の言葉で説明すると、正しい欄に入力される。https://ppc.land/gemini-now-manages-your-google-business-profile-with-a-single-tap/
- **AIによる口コミ返信の提案**（テスト中）。https://searchengineland.com/google-business-profile-test-reply-to-reviews-with-ai-472167
- **詳しいパフォーマンスレポート**（テスト中）。https://seroundtable.com/google-business-profiles-new-performance-reports-42367.html
- **LSA の Performance Max への移行**（2026年8月から一部の米国広告主で開始。リード単位の目標。掲載位置は検索とマップで変わらない）。https://support.google.com/google-ads/answer/17213585
- 2025年12月から、Gemini がマップのローカル結果を視覚的に表示するようになった。https://www.seroundtable.com/google-gemini-local-results-40741.html

### 4-2. デザイン
- **消費者側**: 地図の上にカードが重なるUI。場所の詳細は写真、口コミの要約、「人気の時間帯」。Ask Maps でチャットが地図に溶け込んだ
- **事業者側**: ビジネスプロフィールは検索結果とマップのアプリの中から直接編集できる（専用の管理画面から「その場で編集」へ移った）。さらに Gemini とのチャットで管理できるようになった
- **評価**: 店主にとって「専用アプリを開かなくても、ふだん使う検索やGeminiの中で管理できる」のは導線として非常に優秀。一方で、パフォーマンス画面は指標が少なく、競合との比較もできない【推測】。そのため BrightLocal、Whitespark、Birdeye などのサードパーティ市場が成り立っている
- **ブランド**: 「信頼できる地元の情報」。2025年には10億件以上の口コミと8,000万件の情報更新がコミュニティから寄せられた。https://blog.google/products-and-platforms/products/maps/new-ways-were-protecting-businesses-on-maps/

### 4-3. 中身（何が成果を生んでいるか）
- 月間ユーザーは20億人以上（2024年第3四半期に Pichai が発表）。https://9to5google.com/2024/10/29/google-maps-2-billion/
- **ビジネスプロフィールはAIのデータ層になった**: Gemini、検索、マップのAI機能が、ビジネスプロフィールと Merchant Center のデータをリアルタイムで参照して店を推薦する。https://ppc.land/google-business-profile-is-now-a-data-layer-that-feeds-ai-maps-and-search/
- **順位の要因**（Whitespark 2026。二次的な要約による）: メインカテゴリー、近さ、店名のキーワードが上位。口コミは星の高さ（4〜5）、件数、新しさ、継続的に入ってくることが重い。2026年からは「AI検索での見えやすさ」という評価軸が加わった。https://whitespark.ca/local-search-ranking-factors/ / https://storerocket.io/learn/local-seo-ranking-factors
- つまり、成果は「口コミが継続的に入る仕組み」と「正確で充実した情報」から生まれる
- Gemini を使って管理しても順位が上がるとは Google は言っていない

### 4-4. 料金
- ビジネスプロフィールは**無料**
- Local Services Ads はリード単位の課金。価格は地域、業種、リードの種類、入札方法で変わる（固定価格はない）。https://support.google.com/localservices/answer/7195435
  - 目安（第三者）: 住宅サービスの平均は1リードあたり53ドル（SearchLight、2026年2月、888社）。一意のリードあたり62.88ドル。多くは25〜130ドル以上。https://www.vendasta.com/blog/google-local-services-ads-guide/ / https://www.housecallpro.com/learn/local-services-ads-guide/
- マップのプロモートピン（地図上の広告）の2026年の料金は【未確認】

### 4-5. 評価
- G2 や Capterra の単独の評価は見つからなかった【未確認】。代わりに業界の声:
- **褒め言葉**: 無料で、集客の効果が最大。電話やルート検索に直結する
- **不満の典型**:
  1. **口コミの大量消失**（2026年7月）: 4,651件が約24時間で63件になった例がある。スパム口コミが大量に来た、または通報した後に全部消えて、新しい口コミも載らなくなる。Google は調査を認め、口コミの受付を一時停止した。https://searchengineland.com/google-is-investigating-reports-of-reviews-going-missing-and-pausing-reviews-on-local-listings-481616 / https://seroundtable.com/google-business-profile-reviews-vanish-41620.html
  2. **停止が急増**し、再審査が止まる。書類を出しても解除されない例がある。https://www.seroundtable.com/google-business-profile-suspensions-account-restrictions-41268.html / https://www.wsbtv.com/news/local/google-suspends-real-estate-businesss-profile-attempts-verify-account-are-met-with-silence/4H3EY4VROVCRVDCRD6ONJFBGYU/
  3. 偽の口コミの制裁として、「偽の口コミを削除しました」という警告がプロフィールに表示される。https://support.google.com/business/answer/14114287
  4. AIの口コミ返信は、テンプレートの重複などで黙って却下されることがある
- Reddit と X の生の声は直接取得できなかった【未確認】。業界メディアの報道では、上の1と2が同じように繰り返し出てくる

### 4-6. 会社と人物
- 運営: Google（Alphabet）。CEO は Sundar Pichai
- 地図部門（Geo）: 2021年に元 SiriusXM の CPO/CTO だった Chris Phillips が Geo チームのトップとして採用された。https://techcrunch.com/2021/06/02/google-hires-former-siriusxm-cpo-cto-to-lead-its-maps-team/ 2026年の体制は【未確認】（Jennifer Anderson を Maps の GM とする集約サイトがあるが、未検証）
- 考え方: ビジネスプロフィールを「AIの時代の地域情報の正本（データ層）」にし、管理は Gemini の会話の中へ移す

### 4-7. 盗めるポイント
- **機能**: 「店主が普段いる場所（検索や Gemini）で、そのまま管理できる」。専用アプリを開かせない設計
- **機能**: Business notebooks の「地域の市場データに基づいて、価格や立ち位置を提案する」
- **機能**: 自然言語で入力すると、構造化された欄に入る（営業時間の編集）。フォームの代わりに会話で入力する
- **成長**: 無料の掲載をデータ層にして、広告（LSA）で稼ぐ。消費者の口コミという、ユーザーが作るコンテンツが参入障壁になる
- **デザイン**: Ask Maps の「答えから予約までをその場で完了」させる流れ
- **反面教師**: 口コミの消失や停止が説明なしで起きる。「何が起きたか、どうすれば戻るか」を見せることが信頼の差別化になる

---

## 5. 比較表

### 表1: 基本情報
| 項目 | Meta Ads | Instantly | Apollo.io | Google Maps / ビジネスプロフィール |
|---|---|---|---|---|
| 主な用途 | SNS広告（集客、販売） | コールドメールの大量送信 | B2B連絡先DB ＋ 営業自動化 | 地域検索、口コミ、来店 |
| 対象 | 全業種、中小から大企業まで | 代行会社、中小企業、営業 | B2B営業、スタートアップから中堅 | 地域の店舗、サービス業 |
| 料金モデル | オークション（無料で使い、広告費は従量） | 定額でアカウント無制限、送信、リード、CRMは別売り | 席単位 ＋ クレジット（無料プランあり） | 無料（LSAはリード単位） |
| 価格の目安 | CPC 約0.6ドル、CPM 約11〜14ドル | 月47ドルから | 月0ドル、49ドルから、1席あたり | 0ドル。LSAは1リードあたり25〜130ドル |
| 資金と規模 | 上場。広告収入は2026年第3四半期に631億ドル | 外部資金なし。ARR 約3,800万ドル（推計） | 調達約2.5億ドル、評価額16億ドル（2023年）。ARR 約2.65億ドル（推計） | Alphabet の一部。月20億ユーザー以上 |
| 評価 | Capterra 4.4、G2 4.2（Meta for Business） | G2 4.8（約4,000件） | G2 4.7（約9,700件） | 単独の評価はなし【未確認】 |

### 表2: AI機能（2026年）
| 項目 | Meta Ads | Instantly | Apollo.io | Google Maps / ビジネスプロフィール |
|---|---|---|---|---|
| 会話型アシスタント | AIビジネスアシスタント（エージェント型、作成と変更まで） | Copilot（自動化を構築） | AIアシスタント（2026年3月） | Gemini との連携、Ask Maps |
| 自律エージェント | Business AI agent、Business Agents | AI Sales Agent、Lead Finder Agent、Deliverability Agent | Messaging OS、Bulk Send API | （店主向けの自律エージェントはまだない） |
| 生成 | 画像、動画、テキストのクリエイティブ | 文面、返信 | 文面、AIリサーチ | 口コミ返信、投稿の下書き |
| 外部AIとの連携 | Ads CLI、Manus | （確認できず） | Claude、ChatGPT アプリ | Gemini アプリ |
| ノーコードで作る | ― | 自然言語でワークフロー | Builder Studio（アプリを作れる） | ― |

### 表3: デザインと体験
| 項目 | Meta Ads | Instantly | Apollo.io | Google Maps / ビジネスプロフィール |
|---|---|---|---|---|
| 最初の画面 | 目的の選択（キャンペーン作成） | 受信箱の接続 → キャンペーン | 役割のアンケート → 検索 | 検索結果とマップの中でその場で編集 |
| 強み | プロ向けの表ダッシュボード | シンプル、Unibox | 検索エンジン型、すぐ結果が出る | 「普段使う場所」で管理できる |
| 弱み | 複雑、設定が勝手に変わる | 料金と製品が分かれていてわかりにくい | クレジットとデータの信頼性 | 指標が少ない、説明のない処分 |
| 教育と支援 | AI中心（人のサポートは乏しい） | コミュニティ、Academy、ライブ | Academy、Slack、24時間のAIサポート | ヘルプのみ（人のサポートは乏しい） |

### 表4: 成果の源泉と成長戦略
| 項目 | Meta Ads | Instantly | Apollo.io | Google Maps / ビジネスプロフィール |
|---|---|---|---|---|
| 成果を生むもの | 30億人超のデータ ＋ GEM、Andromeda | ウォームアップの相互ネットワーク ＋ 無制限 | 巨大なDB ＋ 無料ユーザーのデータ循環 | 口コミ（ユーザーが作る）＋ 正確な情報 |
| 成長のエンジン | 中小企業のセルフサーブ ＋ 自動化 | 自社ツールで営業、AppSumo、創業者の発信、アフィリエイト | 2020年の PLG 転換、フリーミアム | 無料の掲載 → 広告 |
| 最大のリスク | 自動化への不信、サポート不在 | 到達率の規制（Gmail、Yahoo）、共有プールの質 | データの精度、プライバシー | 口コミ消失、停止、AI回答で店に来る人が減る |
| 一言で | 「目的を言えばAIが売る」 | 「無制限で使い放題」 | 「無料で営業DB」 | 「地域の正本データ」 |

---

## 6. 4つの良いとこ取りをしたらどうなるか

### コンセプト案: 「ひとこと集客エージェント」（仮）
**「店や個人事業の目的をひとこと言えば、地域（Maps）、SNS（Meta）、B2B（Apollo/Instantly）の全チャネルでAIが集客して、結果を1つの受信箱で返してくれる」アプリ。iOS、Android、Web で同じ体験。**

| 取り入れる要素 | 元ネタ | 新しいアプリでの形 |
|---|---|---|
| 目的だけを入力する | Meta（「目的と予算だけ」） | 「来月、平日昼の客を20%増やしたい」と言うだけで計画、文面、画像、配信を自動で作る |
| 任せる度合いを2段階で選ぶ | Meta（Advantage と Advantage+） | 「提案だけ」「承認してから実行」「全部おまかせ」を切り替えるスイッチ。**AIが変えた内容は全部、変更履歴に残す**（Meta への不満の裏返し） |
| すべての返信を1つの受信箱に | Instantly（Unibox） | 口コミ、DM、メール返信、問い合わせを1つの受信箱にまとめる。AIが返信の下書きを作る |
| 無制限の料金 | Instantly | チャネルやアカウントを足しても料金が上がらない。成果に応じた課金を選べる【推測: Meta の「成果に応じて払う」思想と融合】 |
| ユーザー同士のネットワーク効果 | Instantly（ウォームアップ網）、Google（口コミ） | 地域の店どうしで紹介し合うネットワークや、匿名の業界ベンチマーク（「同じ地域の同業者の平均はこれくらい」）。使う人が増えるほど賢くなる |
| 無料で始めて、データが循環する | Apollo（PLG） | 無料プラン ＝ 自分のビジネスプロフィールの診断と口コミの分析。最初の30秒で「あなたの店の弱点3つ」を見せる |
| 役割アンケート → 最初の成功体験 | Apollo（オンボーディング） | 業種（飲食、美容、士業、B2B SaaS）を選ぶと、その業種専用のホーム画面になる |
| 普段いる場所で動く | Google（Gemini 連携）、Apollo（Claude、ChatGPT アプリ） | LINE、WhatsApp、iMessage、Claude、ChatGPT から指示できるコネクター。アプリを開かなくても「今日の結果は？」に答える |
| 地域の市場データで提案 | Google（Business notebooks） | 「近所の競合は値上げした」「雨の日は予約が減る」など、文脈から作戦を提案する |
| 先回りの見張りエージェント | Instantly（Deliverability Agent） | 「口コミが急に減った」「広告費が使われすぎている」「アカウント停止の兆しがある」を先に知らせて、直し方も案内する |
| 自分で作れる | Apollo（Builder Studio） | 「毎週金曜に常連へクーポンを送る」のような自動化を会話で作る |
| 人のサポート | 4社すべての弱点の裏返し | AIで解決できなければ、24時間以内に人が対応すると保証する（有料オプション）。停止や口コミ消失のときの申し立て代行 |

### 差別化の核（なぜ今までにないのか）
1. **4社はチャネルごとに縦割りになっている**（SNS広告、メール、B2B DB、地図）。中小企業はこれを全部自分でつないでいる。それを「目的」で横につなぐ
2. **4社の共通の弱点は「ブラックボックス、サポート不在、突然の処分」**。ここを「透明性（変更履歴、理由の説明）＋ 人のサポート ＋ 復旧の支援」で埋めれば、信頼で勝てる
3. **AIエージェントの時代の入口になる**: Meta の Ads CLI や Apollo の Claude コネクターのように、各社はAPIをエージェントに開放し始めている。統合するエージェントを作る条件が2026年に整った【推測】

### リスクと注意点
- 各プラットフォームのAPI規約（Meta の自動化に関するポリシー、Google ビジネスプロフィールの API の制限、Gmail と Yahoo の送信者要件）に依存する
- コールドメールや連絡先DBは、国ごとのプライバシー法（GDPR、日本の特定電子メール法など）に強く制限される。B2C や地域の店舗向けには「同意を得た顧客との関係」に絞るのが安全【推測】
- 偽の口コミを生成したり誘導したりする機能は絶対に入れない（Google の Fake Engagement ポリシーで、プロフィールの制限につながる）

---

## 7. 調査の限界
- WebFetch は外部ホストに届かなかった（ネットワーク設定）。一次情報のページ本文は読めず、検索結果の抜粋に頼った。正確な数字が必要なときは、出典URLを直接確認すること
- Reddit、X、Product Hunt の生の投稿は直接取得できなかった。業界メディア、G2、ベンダーのブログを通した間接的な情報
- Instantly と Apollo の数字の多くは第三者の推計（Sacra、Latka、Tracxn）。競合ベンダーの記事（ZoomInfo、Smartlead、Instantly）にはバイアスがある
- 料金は改定が多く、出典によって違う。公式の料金ページで確認すること
