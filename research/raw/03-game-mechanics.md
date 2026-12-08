# 03. ゲームの「やめられない」設計をアプリに応用する

調査日: 2026-12-08 / 担当: ゲームメカニクス視点
注意:
- 数値の多くは Sensor Tower・AppMagic・Appfigures などの推定値か、業界メディアによる二次報道。企業の公式開示ではないものが多い。
- 調査中にセッションの Web 検索上限に達したため、Wordle・BeReal/Locket・Snapchat・Balatro・EU CPC 原則などは追加検索できていない。これらは【一般知識・出典未取得】と明記した（数値は載せていない）。
- WebFetch はネットワーク制限で使えず（lennysnewsletter.com, pocketgamer.biz, sensortower.com, gamedevreports.substack.com が名前解決不可）、本文の確認は検索結果の要約に頼っている。重要な数値は一次ソースで確認し直すこと。

---

## 1. 要点（5行）

1. 「やめられない」の中心は、**毎日の小さな約束**（ストリーク・デイリー無料パック・寝て起きたら報酬）と**他人とのつながり**（フレンドストリーク・協力イベント・クラブ）の2つ。Duolingo ではフレンドストリークを持つ人は日課の完了率が22%高い。
2. 2025〜26年のヒットは、新しい仕組みより**イベントを回す運用（ライブオペ）**で勝っている。Monopoly GO は毎日約12本のイベントを並行して回し、協力イベントで6日間の売上が67%増えた（第三者分析）。
3. 非ゲームでの成功例は「**現実の行動 → ゲーム内の成長・収集**」の変換器。Pokémon Sleep（睡眠→ポケモン図鑑、累計1億ドル超）、Pikmin Bloom（歩行→花、2025年が過去最高の年）、Finch（セルフケア→ペット育成）、Forest（集中→木、実際の植樹約210万本）。
4. 規制は「**有料のランダム報酬**」と「**誤タップを誘う課金UI**」に集中している。EU の DFA 案（2026年11月）は未成年への有料ルートボックス禁止・確率表示・全ユーザーがオフにできる機能を求め、ブラジルは2026年3月から18歳未満への販売を禁止、日本は2012年からコンプガチャを禁止、Epic は FTC に2.45億ドルを支払った。
5. 健全に使える型は「**無料・確定・許しがある・現実の価値と結びつく**」もの。ストリークは「失う恐怖」で動くので、フリーズ・修復・休息日など**許しの設計**を最初から入れるのが必須。

---

## 2. メカニクス別の解説と実例

### 2-1. ストリーク（連続記録）
**抽象化**: 「毎日少しやる」を数字で見える化し、途切れることを損失として感じさせる（損失回避）。

- **Duolingo**
  - 365日以上ストリークのユーザーは1,000万人超（2026年2月の報道。一次発表は未確認）。https://www.pocketgamer.biz/more-than-10-million-duolingo-users-have-a-365-day-streak
  - Streak Wager（ジェムを賭けて7日続けば倍返し）の2017年A/Bテストでは、Day7リテンションが**+14%**（Duolingo公式ブログ）。https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/
  - ストリークフリーズは同時に2個まで装備できるようになった（公式ブログ）。https://blog.duolingo.com/how-duolingo-streak-builds-habit
  - フリーズを2個にしたことでデイリーアクティブ学習者が+0.38%（二次要約。一次ソースは未確認）。https://yukaichou.com/gamification-study/master-the-art-of-streak-design-for-short-term-engagement-and-long-term-success/
  - 7日ストリークに達した人は「コース完了が3.6倍」という主張は**相関であって因果ではない**、という批判がある。https://hosdocumentary.com/articles/duolingo-streak
  - 障害でストリークが切れないよう、運営側が保護する仕組みがある（公式）。https://blog.duolingo.com/protecting-streaks-from-site-issues/
  - DAU/MAU は約37%（2025年Q2、経営陣の説明）。2026年の DAU 成長見通しは約20%に減速。https://fool.com/earnings/call-transcripts/2025/08/06/duolingo-duol-q2-2025-earnings-call-transcript / https://finance.yahoo.com/news/duolingo-q4-earnings-call-highlights-041400802.html
- **批判**: Mobbin が859種類のストリーク設計を調べ、「ストリークの本質は失うこと（損失回避）」と分析している（2026年12月、査読なし）。https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs.md
  - PLOS One（2026年、Ingalls ら）は、長く続けたランニングストリークをやめた17人に聞き取りを行い、逆効果がありうると報告している。
  - 習慣が自動化するまでの日数は中央値で約66日、幅は18〜254日（Lally ら 2010）。つまり「1日休んだら台無し」は科学的な根拠がない。https://dev.to/22gstudios/streak-apps-taught-me-one-missed-day-undoes-six-weeks-the-science-says-it-doesnt-so-i-rebuilt-my-53ol
  - 「アプリが不安型の恋人のようにふるまう」という文化批評もある。https://networkcultures.org/blog/2026/01/19/baby-please-dont-break-the-streak/

### 2-2. ソーシャルストリーク・協力クエスト
**抽象化**: 1人の約束を2人の約束にする。相手を裏切りたくない気持ちがエンジンになる。

- **Duolingo フレンドストリーク**: フレンドストリークを1つ以上持つ学習者は、その日のレッスンを完了する確率が**22%高い**。枠を5人までに絞ったのは、大人数で活発に交流する層が少ないとデータで分かったため（公式ブログ）。https://blog.duolingo.com/product-lessons-friend-streak/
- **Friend Quests**: 週1回、友達とペアで共同目標を達成すると特別報酬がもらえる。https://blog.duolingo.com/friends-social-features/
- **Monopoly GO パートナーイベント**: 5〜6日間、パートナーと協力してポイントを貯める。Baking Partners は6日間で**ゲーム全体の売上を67%押し上げた**（第三者分析）。月1回ほど開催。https://www.pocketgamer.biz/partner-events-are-the-latest-trend-in-monopoly-go-royal-match-and-project-makeover / https://www.pocketgamer.biz/boosting-your-game-with-a-single-event
- 同じ形式が Royal Match や Project Makeover にも広がった（同上）。
- 【一般知識・出典未取得】Snapchat のストリーク（毎日やりとりしないと🔥が消える）は、10代に強い圧力を与えると批判されてきた代表例。

### 2-3. リーグ・ランキング（降格・昇格つき週次競争）
**抽象化**: 似たレベルの少人数グループ（人数は【一般知識】で約30人）と、1週間で区切って競う。全体ランキングと違い「勝てそう」と思える。

- **Duolingo リーグ**: 週ごとのリーダーボードで、上位は昇格、下位は降格する。FarmVille 2 の仕組みを簡略化して取り入れたとされる（二次情報）。https://medium.com/@theniteshknows/how-duolingo-reignited-user-growth-a-masterclass-in-gamification-strategy-2bc2d40e1876
- **Monopoly GO トーナメント**: 1〜3日間。25〜30のマイルストーン報酬と順位報酬の二本立て。https://afkgaming.com/gaming/general/current-monopoly-go-events-and-tournaments
- **Strava セグメント**: 道の区間ごとのランキング。2025年度のKOM/QOM（区間1位）は760万件。https://www.bikeradar.com/news/strava-year-in-sport-2025

### 2-4. デイリー無料ガチャ／時間で回復する「パック」
**抽象化**: 1日に1〜2回、無料で「開ける楽しみ」をもらえる。待ち時間は課金ではなく「戻ってくる理由」になる。

- **Pokémon TCG Pocket**: 12時間ごとに無料パックを1つ（5枚入り）開けられる。主な通貨はポケゴールドとパック砂時計。初期の売上は1日平均460万ドル、6週間で1.8億ドル、DL数は1億超（2026年2月）。2年目は日次売上3百万ドルを超えられず減速している。https://www.pocketgamer.biz/pokmon-trading-card-game-pocket-skyrockets-to-200m-in-first-month / https://fortune.com/asia/2024/12/18/pokemon-hit-app-60-million-downloads-180-million-revenue-6-weeks/ / https://sensortower.com/blog/pokemon-tcg-pocket-100-million-downloads
- 学び: 「開封の演出」と「無料で毎日できる」の組み合わせは強い。ただし収益の中心は有料パック（＝規制対象のランダム報酬）。非ゲームアプリで使うなら**無料・確定・または現実の行動で得たもの**に限定するのが安全。

### 2-5. 現実の行動 → ゲーム資源への変換（ゲーミフィケーション成功例）
**抽象化**: すでにやっている（またはやるべき）行動をセンサーで自動計測し、コレクションや育成の素材に変える。入力の手間がほぼない。

- **Pokémon Sleep**: スマホの加速度センサーとマイクで睡眠を測り、起きると睡眠タイプに応じたポケモンが集まる。初年度で売上1億ドル超（日本7,300万ドル、AppMagic推定）、3周年で2.349億ドルとの報道もある。睡眠トラッカー Sleep Cycle を食ったというより、「ファンをマネタイズしている別レーン」という分析。筑波大の研究（2,063人、ASKEN併用）では一部で睡眠・BMIの改善が見られたが、相関にとどまる。https://videogameschronicle.com/news/pokemons-sleep-tracking-app-has-generated-100m-in-a-year / https://appfigures.com/resources/insights/20251003?f=1 / https://www.tsukuba.ac.jp/en/research-news/20250415140000.html / https://respawn.outlookindia.com/gaming/gaming-news/pok%C3%A9mon-sleep-hits-2349m-revenue-on-3rd-anniversary
- **Pikmin Bloom（歩く→花を植える）**: 2025年12月1日に生涯売上1億ドル。2025年が過去最高の年（年間3,480万ドル）で、5年目も記録を更新したと報道（9,710万ドルという数値の扱いは原文で要確認）。2025年6月に Pokémon GO などとともに Scopely へ35億ドルで売却された。https://www.pocketgamer.biz/pikmin-bloom-hits-100m-after-four-years-as-2025-becomes-its-best-year-yet / https://www.pocketgamer.biz/pikmin-bloom-blossoms-in-fifth-year-with-record-36m/ / https://www.gematsu.com/2025/03/scopely-to-acquire-niantic-games-business
  - 学び: 「1年目より5年目の方が稼ぐ」ロングテール型。地域性・季節・ゆるい協力（グループで歩く）がうまく効いている（推測）。
- **Finch（セルフケア→鳥のペット育成）**: 推定で月約100万ドル、月60万DL。評価は4.9（31.5万件）。有料版は年39.99〜69.99ドル。公益法人（PBC）。いずれも第三者推定。https://adapty.io/paywall-library/finch/ / https://apps.apple.com/app/id1528595748 / https://builtin.com/company/finch-care/faq/stability-growth
  - 学び: 罰のないストリーク（ペットは死なない、やさしい）。メンタルヘルス領域で「責めない」設計が支持されている（推測を含む）。
- **Forest（集中→木が育つ。アプリを離れると枯れる）**: 公式によると実際の植樹は約210万本（Trees for the Future と提携）。開発者は「ゲーミフィケーションだけでは動機として足りず、本物の木を植えることにした」と話している。https://forestapp.cc/ / https://apps.apple.com/au/story/id1457945056
  - 学び: **仮想の報酬を現実の善い行い（寄付・植樹）に変える**と、罪悪感なく続けられる。
- **Idle Habits RPG / Levla / Habitica**: 現実の習慣をこなすとキャラが冒険・成長する。ただし「機能が浅い」という評価もあり、効果を示す対照研究は見つからなかった。https://apps.apple.com/app/id6736410237 / https://alternativeto.net/software/levla/about/

### 2-6. 放置系（オフライン進行・プレステージ）
**抽象化**: 離れていても進む。戻ると「たまった成果」を回収できる。負け条件がない。

- 放置ゲームは「負け条件がなく、低いプレッシャーで着実に伸びる」のが魅力。プレステージ（リセットと引き換えに永続ボーナス）は戦略的な選択になる（GDC 2016 "Idle Chatter"）。https://pt.slideshare.net/AnthonyPecorella/idle-chatter-gdc-2016-59734260
- オフライン中の稼ぎは「平均収入×不在時間」で近似できる。https://www.adjust.com/blog/how-to-make-an-idle-game
- CMU の論文は、放置・インクリメンタルゲームの要素を非ゲームで使う価値を論じている。https://press4.etc.cmu.edu/file/download/2466/b7342d8f-5c31-489f-b697-42e5370df76c
- 学び: 放置系は「アプリを開かないこと」を罰しない、数少ない継続メカニクス。睡眠・貯金・積立・植物育成と相性がいい（推測）。

### 2-7. ライブオペ（イベントカレンダー・シーズン・バトルパス）
**抽象化**: 中身は同じでも「期間限定の目標」を次々に出し、毎日開く理由を作る。

- **Monopoly GO**: イベントの57%は1〜2日。毎日約12本が並行して走り、ピーク日はない。「Reward Flow」（報酬を順番につなげていく流れ）がライブオペの中心。https://www.pocketgamer.biz/feature/82961/decoding-the-live-ops-strategy-of-monopoly-go/
- **Sensor Tower State of Gaming 2026**（二次要約）: 売上を跳ね上げた成功率は、**イベントメニュー 83.4%**、次いでエクスペディション、各種バトルパス。マッチ3にマージを混ぜる、PvE の増加、ガチャ派生は規制が強まっても増加。2025年のモバイルゲームのインストールは500億（-7%）、課金は820億ドル（+1.4%）。**非ゲームアプリへの消費額が初めてゲームを上回った**。https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026 / https://investgame.net/wp-content/uploads/2026/02/2026-02-26-sensor_tower__state_of_gaming_2026__en_wp.pdf
- **非ゲームのバトルパス**はまだ珍しい（glossary 系の情報。根拠が弱い）。https://mwm.ai/glossary/battle-pass
- Strava の「Year in Sport」（年次の振り返りレポート）も、シーズンの締めくくり（ふりかえり共有）として機能している。2025年度は Kudos（いいね）140億件（+20%）、ユーザー1.8億人超、新規クラブ約100万（ほぼ4倍）。https://www.endurancesportswire.com/strava-releases-12th-annual-year-in-sport-trend-report-revealing-that-doomscrolling-is-out-movement-is-in/ / https://www.bikeradar.com/news/strava-year-in-sport-2025

### 2-8. 2025〜26年のヒットゲームから抜き出せる型
| ゲーム | 数字（推定） | 抜き出せるメカニクス |
|---|---|---|
| Honor of Kings | 2025年 世界1位の売上 | 短時間の協力対戦と、友達・ランク帯のソーシャルグラフ |
| Last War: Survival | 2025年 約22億ドル（+42.5%） | 4X同盟。同盟ヘルプ（仲間が建設時間を短くしてくれる）、サーバー単位のシーズン |
| Whiteout Survival / Royal Match | 各約19億ドル | 寒さのサバイバル×都市建設／短いパズルと「エリアの修繕」 |
| Kingshot | 2025年の課金成長率トップ | 4Xの後発。シーズンをリセットして新規でも追いつける（推測） |
| Monopoly GO | 2025年上半期 約6.83億ドル | 毎日のイベント密度、パートナー協力、ステッカーアルバム（交換つきコレクション） |
| Block Blast | 2025年 最多DL（約3.56億） | 一手で終わる短いセッション、オフライン、振動と音のフィードバック |
| Pixel Flow | 2026年1月 米国課金20位 | 並べ替え（ソート）系のカジュアル |

出典: https://www.pocketgamer.biz/the-top-grossing-mobile-games-of-2025 / https://respawn.outlookindia.com/gaming/gaming-news/honor-of-kings-tops-highest-grossing-mobile-games-of-2025 / https://www.unb.com.bd/category/tech/2025s-top-grossing-mobile-games-so-far/175770 / https://www.pocketgamer.biz/the-most-downloaded-mobile-games-of-2025 / https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026
（ランキングは調査会社によって順位が違う。表の「抜き出せるメカニクス」の一部は推測）

### 2-9. 【一般知識・出典未取得】検索上限のため未検証の重要例
- **Wordle**: 1日1問、全員が同じ問題、ネタバレしない絵文字グリッドで共有できる。「希少性＋共通体験＋共有」のお手本。
- **BeReal / Locket**: 1日1回のランダム通知（BeReal）、友達の写真がホーム画面のウィジェットに届く（Locket）。「アプリを開かなくても関係が続く」。
- **Balatro / Vampire Survivors 系のローグライト**: 1回のラン（挑戦）は短く毎回違う。メタ進行（アンロック）で次の挑戦が少しずつ有利になる。
- **Apple Fitness のリング／Nike Run Club**: 3つのリングを閉じる、達成バッジ、友達との競争。
→ 次の調査ラウンドで数値と出典を補うこと。

---

## 3. 規制・ダークパターン（「健全に使えるもの」の線引き）

| 地域・事例 | 内容 | 出典 |
|---|---|---|
| EU Digital Fairness Act 案（2026年11月、COM(2026) 1100） | 18歳未満への有料ルートボックス禁止。確率表示。仮想通貨には実際の金額を併記。**全ユーザーが有料ランダム報酬をオフにできるツール**を義務化。無料のランダム報酬は対象外とする見方。成立は2027年見込み（予測） | https://www.pocketgamer.biz/leaked-eu-proposal-targets-loot-boxes-and-addictive-game-design / https://igamingbusiness.com/legal-compliance/eu-digital-fairness-act-tighten-rules-loot-boxes-gambling-influencer-marketing/ / https://chambers.com/articles/the-proposed-digital-fairness-act-what-video-game-companies-should-watch-out-for |
| PEGI（2026年5月） | ルートボックスを含むゲームは16歳以上指定 | https://www.osborneclarke.com/insights/games-loot-boxes-get-16-plus-age-rating-europe-under-pegi-overhaul |
| ブラジル Lei 15.211/25 | 2026年3月から18歳未満へのルートボックス販売を禁止 | https://programminginsider.com/loot-boxes-regulation-and-where-the-line-sits-in-2026/ |
| 英国 | 業界の自主規制（18歳未満の制限を推奨）。ASA が広告の規制を強化（2026年2月） | https://www.lewissilkin.com/insights/2026/02/27/new-tough-measures-brought-in-by-the-asa-on-advertising-loot-boxes-in-the-uk-102mknq |
| 日本 | コンプガチャは景品表示法の「カード合わせ」として**提供自体が禁止**（2012年、消費者庁）。有料ガチャそのものは合法 | https://game.watch.impress.co.jp/docs/news/533875.html / https://monolith.law/corporate/game-random-complete-illegal |
| 米国 FTC × Epic | わかりにくいボタン配置による意図しない課金などのダークパターンで2.45億ドルを返金（別にCOPPA違反で2.75億ドル）。明確な同意を取ることを義務化 | https://www.npr.org/2022/12/19/1144119348/fortnite-epic-games-ftc-child-privacy-dark-patterns-deceptive-design / https://ftc.gov/news-events/news/press-releases/2024/12/ftc-sends-refund-payments-consumers-impacted-epic-games-unlawful-billing-practices |
| 米国全般 | 2026年時点でルートボックスを規制する連邦法はない | https://programminginsider.com/loot-boxes-regulation-and-where-the-line-sits-in-2026/ |

**健全度の判定軸（この調査からの整理）**
- 🟢 安全: 無料の報酬、確定報酬、努力に比例する報酬、オフライン進行、協力、許しのあるストリーク、現実の善い行いとの連動
- 🟡 注意: 損失回避型の通知（「ストリークが消えます！」）、順位の降格、期間限定のFOMO、未成年が使う前提のSNS型ストリーク
- 🔴 避ける: 有料ランダム報酬（特に未成年）、コンプ（全部集めたら報酬）を有料で、紛らわしい課金ボタン、仮想通貨で値段をぼかす、解約を難しくする

---

## 4. 見えたパターン

1. **「変換器」パターン**: 成功した非ゲームアプリは、ゲーム要素を足したのではなく「現実の行動を自動で測る → 収集・育成の資源に変える」変換器になっている（Sleep・Bloom・Forest・Finch・Strava）。入力の手間がゼロに近いほど続く。
2. **1人→2人で効果が跳ねる**: フレンドストリーク+22%、パートナーイベントで売上+67%。少人数（2〜5人）の協力が、大人数のランキングより効く。Duolingo が5枠に絞った判断も示唆的。
3. **「毎日の小さな箱」＋「期間限定の大きな目標」の二層**: TCG Pocket の12時間パックや Duolingo のデイリーと、週次リーグ・月次パートナー・年次 Year in Sport。時間のリズムが入れ子になっている。
4. **許しの設計が長期の差になる**: フリーズ、修復、障害時の保護、罰のないペット。ストリーク批判が強まる中、「休んでいい」を仕組みにしたアプリが支持されている（Finch・Pikmin のロングテールは推測を含む）。
5. **効果は初週に集中する**: Streak Wager は Day7 で最大の効果。7日以降は効果が頭打ち、という第三者分析もある。「最初の7日をどう越えさせるか」と「その後は意味・つながりへ移す」で役割が分かれる。
6. **規制は「お金 × 偶然 × 未成年」の掛け算に向かっている**: 無料のランダム報酬やコレクションは対象外の方向。つまり「お金で偶然を買わせない」設計にすれば、ゲームの楽しさの大部分は使える。
7. **ライブオペが本体**: 2025〜26年のヒットは新しいメカニクスより、イベントを回す力（83.4%の成功率のイベントメニュー）で勝っている。アプリでも「季節のイベント」を回せる体制が差になる。

---

## 5. 良いとこ取りアイデアの種（8個）

1. **「ふたりストリーク」×「休日カード」**
   友達・家族・パートナーと2〜5人で同じ習慣（歩く・勉強・水を飲む）を約束する。1人が休んでも、相手が「休日カード」を渡して守れる。罰ではなく「助け合い」がエンジンになる。（Duolingo フレンドストリーク＋Monopoly GO パートナー＋フリーズ）

2. **生活ログ図鑑（行動→コレクション変換器）**
   歩数・睡眠・場所・天気・聴いた曲など、Android のセンサーやヘルスコネクトで自動取得したデータから、毎朝「今日の1枚」のカードが**確定で**生まれる（ガチャではない）。同じ日は二度と来ないので、自然にレアになる。（Pokémon Sleep＋TCG Pocket の開封演出＋Pikmin Bloom）

3. **放置で育つ「貯金の森／積立の街」**
   貯金・節約・勉強時間を積み上げると街が育つ。開かない日も育ち続け、戻ってきたら「留守中の成果」を回収する。止めても罰はない。（放置系のオフライン進行＋Forest）

4. **週替わり「ご近所リーグ」**
   同じ地域・同じレベルの約20人で、1週間だけ「歩いた距離」や「ゴミ拾い」を競う。降格はなく、昇格だけある「やさしいリーグ」。（Duolingo リーグ＋Strava セグメント＋位置情報）

5. **シーズンパス型の「季節の目標」（無料・現実リワード）**
   3か月のシーズンごとに、季節のテーマ（春は散歩、夏は水分、秋は読書）とマイルストーン報酬を用意する。最後は Strava の Year in Sport のような「振り返りカード」を共有する。報酬は寄付・植樹・地元店のクーポンなど現実の価値にする。（バトルパス＋Year in Sport＋Forest の植樹）

6. **1日1問の「みんな同じお題」**
   全員に同じ小さなお題（「今日の空を撮る」「3行日記」など）を毎日出し、ネタバレしない形式で共有できるようにする。（Wordle/BeReal 型。【出典未取得】のため次の調査で検証が必要）

7. **ローグライト型「1週間チャレンジ」**
   毎週ランダムな縛り・ボーナス（「今週は朝型ボーナス×2」）で習慣化に挑戦する。失敗しても「アンロック」は残り、次の週が少し楽になる。（ローグライトのメタ進行。【出典未取得】）

8. **「健全モード」をセールスポイントにする**
   EU DFA 案の「有料ランダム報酬をオフにできるツール」を先取りし、通知の強さ・ランキングの表示・ストリーク表示をユーザー自身が調整できるダイヤルを付ける。「やめられない」ではなく「やめてもいい、だから戻ってくる」を打ち出す。（規制調査からの逆転の発想）

---

## 6. 出典URL一覧

**Duolingo**
- https://blog.duolingo.com/how-duolingo-streak-builds-habit
- https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/
- https://blog.duolingo.com/protecting-streaks-from-site-issues/
- https://blog.duolingo.com/product-lessons-friend-streak/
- https://blog.duolingo.com/friends-social-features/
- https://blog.duolingo.com/improving-duolingo-one-experiment-at-a-time
- https://www.pocketgamer.biz/more-than-10-million-duolingo-users-have-a-365-day-streak
- https://fool.com/earnings/call-transcripts/2025/08/06/duolingo-duol-q2-2025-earnings-call-transcript
- https://finance.yahoo.com/news/duolingo-q4-earnings-call-highlights-041400802.html
- https://yukaichou.com/gamification-study/master-the-art-of-streak-design-for-short-term-engagement-and-long-term-success/
- https://hosdocumentary.com/articles/duolingo-streak
- https://medium.com/@theniteshknows/how-duolingo-reignited-user-growth-a-masterclass-in-gamification-strategy-2bc2d40e1876

**ストリーク批判**
- https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs.md
- https://networkcultures.org/blog/2026/01/19/baby-please-dont-break-the-streak/
- https://dev.to/22gstudios/streak-apps-taught-me-one-missed-day-undoes-six-weeks-the-science-says-it-doesnt-so-i-rebuilt-my-53ol
- https://jamaica-gleaner.com/article/art-leisure/20250928/when-mental-health-apps-become-worry-engines

**ヒットゲーム・市場**
- https://www.pocketgamer.biz/the-top-grossing-mobile-games-of-2025
- https://respawn.outlookindia.com/gaming/gaming-news/honor-of-kings-tops-highest-grossing-mobile-games-of-2025
- https://www.unb.com.bd/category/tech/2025s-top-grossing-mobile-games-so-far/175770
- https://sensortower.com/blog/top10-worldwide-mobile-games-revenue-downloads-june-2025
- https://www.pocketgamer.biz/the-most-downloaded-mobile-games-of-2025
- https://foxdata.com/en/blogs/block-blast-hits-puzzle-game-14m-dau-globally/
- https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026
- https://investgame.net/wp-content/uploads/2026/02/2026-02-26-sensor_tower__state_of_gaming_2026__en_wp.pdf
- https://www.pocketgamer.biz/feature/82961/decoding-the-live-ops-strategy-of-monopoly-go/
- https://www.pocketgamer.biz/partner-events-are-the-latest-trend-in-monopoly-go-royal-match-and-project-makeover
- https://www.pocketgamer.biz/boosting-your-game-with-a-single-event
- https://afkgaming.com/gaming/general/current-monopoly-go-events-and-tournaments

**Pokémon TCG Pocket / Sleep / Pikmin Bloom**
- https://www.pocketgamer.biz/pokmon-trading-card-game-pocket-skyrockets-to-200m-in-first-month
- https://fortune.com/asia/2024/12/18/pokemon-hit-app-60-million-downloads-180-million-revenue-6-weeks/
- https://sensortower.com/blog/pokemon-tcg-pocket-100-million-downloads
- https://videogameschronicle.com/news/pokemons-sleep-tracking-app-has-generated-100m-in-a-year
- https://appfigures.com/resources/insights/20251003?f=1
- https://respawn.outlookindia.com/gaming/gaming-news/pok%C3%A9mon-sleep-hits-2349m-revenue-on-3rd-anniversary
- https://www.tsukuba.ac.jp/en/research-news/20250415140000.html
- https://sleepfoundation.org/sleep-news/can-you-catch-all-your-zzzs-with-pokemon-sleep-app
- https://www.pocketgamer.biz/pikmin-bloom-hits-100m-after-four-years-as-2025-becomes-its-best-year-yet
- https://www.pocketgamer.biz/pikmin-bloom-blossoms-in-fifth-year-with-record-36m/
- https://www.gematsu.com/2025/03/scopely-to-acquire-niantic-games-business

**非ゲームのゲーミフィケーション**
- https://adapty.io/paywall-library/finch/
- https://apps.apple.com/app/id1528595748
- https://builtin.com/company/finch-care/faq/stability-growth
- https://forestapp.cc/
- https://apps.apple.com/au/story/id1457945056
- https://www.bikeradar.com/news/strava-year-in-sport-2025
- https://www.endurancesportswire.com/strava-releases-12th-annual-year-in-sport-trend-report-revealing-that-doomscrolling-is-out-movement-is-in/
- https://apps.apple.com/app/id6736410237
- https://alternativeto.net/software/levla/about/
- https://mwm.ai/glossary/battle-pass
- https://www.revenuecat.com/blog/growth/gamification-in-apps-complete-guide.md

**放置系**
- https://pt.slideshare.net/AnthonyPecorella/idle-chatter-gdc-2016-59734260
- https://www.adjust.com/blog/how-to-make-an-idle-game
- https://press4.etc.cmu.edu/file/download/2466/b7342d8f-5c31-489f-b697-42e5370df76c

**規制・ダークパターン**
- https://www.pocketgamer.biz/leaked-eu-proposal-targets-loot-boxes-and-addictive-game-design
- https://igamingbusiness.com/legal-compliance/eu-digital-fairness-act-tighten-rules-loot-boxes-gambling-influencer-marketing/
- https://chambers.com/articles/the-proposed-digital-fairness-act-what-video-game-companies-should-watch-out-for
- https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/the-eus-proposed-digital-fairness-act-a-game-developers-guide-to-potential-imp-102ltio
- https://www.osborneclarke.com/insights/games-loot-boxes-get-16-plus-age-rating-europe-under-pegi-overhaul
- https://programminginsider.com/loot-boxes-regulation-and-where-the-line-sits-in-2026/
- https://www.lewissilkin.com/insights/2026/02/27/new-tough-measures-brought-in-by-the-asa-on-advertising-loot-boxes-in-the-uk-102mknq
- https://game.watch.impress.co.jp/docs/news/533875.html
- https://monolith.law/corporate/game-random-complete-illegal
- https://www.npr.org/2022/12/19/1144119348/fortnite-epic-games-ftc-child-privacy-dark-patterns-deceptive-design
- https://ftc.gov/news-events/news/press-releases/2024/12/ftc-sends-refund-payments-consumers-impacted-epic-games-unlawful-billing-practices
