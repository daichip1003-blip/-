# 07 ユーザーの不満と「こんなアプリが欲しい」の声（満たされていないニーズ）

調査日: 2026-12-08 / 担当: 情報収集役 #7（不満・要望の視点）

> **調査の制約（先に共有）**
> - Reddit本体はこの環境から直接取得できませんでした（スクレイプ不可）。Redditの声は、検索結果のスニペット、Redditミラー、Reddit投稿を引用した記事を通した**間接情報**です。
> - X（旧Twitter）、ガルちゃん、知恵袋の個別スレも直接は取得できませんでした。日本の声は手薄です（下の #29〜#31 は**推測**と明記しています）。
> - 調査の途中で、チーム全体で共有するWebSearchの上限（1ターン200回）に達しました。そのため後半の日本語ソースとAndroid固有トピック（サイドロード規制など）は未調査です。続きが必要なら、次のターンで追加検索できます。
> - 定量データは主に unitQ（6,770万件のレビュー分析）、Unstar（26カテゴリ×10か国の低評価レビュー集計）、Android Authority の読者投票によるものです。ベンダー調査のため、数字は「傾向」として扱ってください。

---

## 1. 要点（5行）

1. 低評価レビューで一番多いのは「新機能がない」ではなく「基本が壊れている」です。苦情は機能要望の6倍で、広告への苦情は2025年に100万件超（前年の約3倍）。Androidは起動失敗・インストール不可の苦情の80〜85%を占めます（unitQ）。
2. お金の不満が強烈です。例: 買い切りアプリがサブスクに変わる、無料トライアルが知らないうちに自動更新される、払ったのに広告が出る（Prime Videoの低評価の4分の1超）、払ったのに見られない。「払うのは構わない、騙されたと感じるのが嫌」という声が多いです。
3. Android固有の痛みは「OSがアプリを殺す」ことです。バックグラウンド終了やAdaptive Batteryのせいで、銀行・メッセージ・スマートホームの通知が遅れたり届かなかったりします。省電力への不満は約24%（SlashGearの投票）。
4. 「手作業がまだ残っている」系の要望が根強いです。スクショ・ギャラリーの整理、旅行準備（旅程・チケット・ID・配車がバラバラ）、自分のメモから捏造なしで答えを引き出す、サイトの更新を通知してほしい、など。
5. 「iOSにしかない名作」への渇望もあります（Procreate 23%、Flighty 22%、Overcast 13%など）。加えて「監視ではない見守り」「人間のサポートに届かない」「AIスロップ疲れ」「休憩を促してほしい」といった、信頼と人間らしさを求める声が増えています。

---

## 2. 不満・要望の一覧

凡例: 【規模】= どれくらい多くの人が言っているか（根拠つき。根拠が弱いものは「推測」と書いています）

### A. お金・マネタイズへの怒り

| # | 不満/要望 | 規模 | 既存の解決策とその欠点 | 出典 |
|---|---|---|---|---|
| 1 | **広告が多すぎる**。ゲームでは「30秒ごとに広告」。ゲームでは今や、クラッシュより広告への苦情のほうが多い | 大。2025年の広告苦情は100万件超、前年の約3倍。全業種で苦情1位 | 有料の広告除去はあるが、サブスク化されたり、払っても広告が残ったりする | unitQ（MacTech）、Unstar、Android Authority「terrible ads」 |
| 2 | **買い切りがサブスクに変わる**。基本的なアプリまで月額を要求する | 大。r/CasualConversationのスレが500超のupvote・150コメント。Android Authorityでも投票記事あり | 買い切りアプリのまとめ記事はあるが、探しにくい。ストアに「買い切り」フィルタがない | Daily Dot、Tom's Guide、Android Authority（poll）、stora.sh |
| 3 | **無料トライアルの罠**。気づかないうちに自動更新される。自動更新をオフにしても更新された（VPN） | 中〜大。健康・フィットネスで頻出 | 手動でGoogle Playの定期購入画面を見るしかない。横断的な警告や「解約代行」がない | Unstar、TechRadar（VPNの料金苦情分析） |
| 4 | **払ったのに広告が出る／払ったのに見られない** | 中。Prime Videoの実質的な低評価の4分の1超が「払っても広告」。ESPNでは詳細な苦情1,591件中476件が支払い関連、うち約107件が「払ったのにアクセス不可」 | なし（各サービス側の問題） | Unstar（Prime Video・ESPNの分析） |
| 5 | **基本機能まで課金の壁の向こう**。データは大量に取るのに、肝心の機能は有料 | 中。健康系で特に多く、r/Anticonsumptionでも話題 | 「良い無料枠」があるアプリは低評価が比例して少ない（＝そこが差別化になる） | Unstar、Daily Dot |
| 6 | **ゲームのスタミナ（エナジー）制、Pay-to-win、課金者とのマッチング** | 大。2026年のゲームのトレンドとして、エナジー制への反発が指摘されている | 買い切りゲーム（Play Pass等）はあるが少数派 | Unstar |
| 7 | **同じ店でも配達アプリによって20〜40%値段が違う**。手数料・チップの内訳がわかりにくい | 中。2026年の傾向としてレビューで比較する人が増えている | 比較アプリは地域が限られ、API制約もある | Unstar |
| 8 | **サブスクが多すぎて把握できない**（1人6〜8個が平均） | 大（記事多数）。解約リマインダーは、ベンダーの「アイデア上位」の常連 | Rocket Money系は米国中心で、銀行連携が前提。日本ではまだ弱い（推測） | stora.sh、bigideasdb（検索スニペット） |

### B. Android固有・OSレベルの不満

| # | 不満/要望 | 規模 | 既存の解決策とその欠点 | 出典 |
|---|---|---|---|---|
| 9 | **バックグラウンドのアプリが勝手に終了される**（PDFを読んでいる最中に落ちて位置を見失う、など） | 大。G2レビューで「最大の問題」。メーカーごとに挙動が違う | 「dontkillmyapp」的な手動の設定ガイドはあるが、一般の人には難しい | G2 Android reviews、Tom's Guide |
| 10 | **Adaptive Batteryが重要な通知を遅らせる**（銀行・メッセージ・スマートホーム） | 中〜大。2026年7月のMakeUseOf記事が反響を呼んだ | ユーザーがアプリごとに最適化を手動で解除するしかない | WebProNews（MakeUseOf記事の要約） |
| 11 | **電池持ち・省電力性能** | 大。SlashGearの投票（592人）で24.16%が「Androidの最大の欠点」 | 電池管理アプリは効果が疑わしく、広告だらけのものが多い | SlashGear |
| 12 | **品質・安定性の苦情がAndroidに集中**（起動しない・インストールできない） | 大。起動失敗・インストール不可の苦情の80〜85%がAndroid端末 | 端末の断片化が原因で、構造的な問題 | unitQ（MacTech） |
| 13 | **通知が多すぎる**（通知過多・やる気を出させる系の通知がスパム化） | 大（推測込み。記事多数） | OSのチャンネル設定は細かすぎて、使いこなされていない | Unstar（健康系）、各種まとめ記事 |
| 14 | **iOS→Androidの溝**。Find My/AirTag相当の体験、iPhoneとのクロス連携 | 中。AirDrop互換（Quick Share）やRCSで縮まったが、Find Myは依然として穴 | Google Find Hub、SmartTagはエコシステムがバラバラ | Android Authority、Engadget、hashout.jp |
| 15 | **アップデートが遅い・プリインストールアプリ（bloatware）が多い** | 中 | アプリでは解決しにくい | G2、各種記事 |

### C. 「こんなアプリが欲しい」系（手作業の自動化・整理）

| # | 不満/要望 | 規模 | 既存の解決策とその欠点 | 出典 |
|---|---|---|---|---|
| 16 | **スクショ・ダウンロード・ギャラリーを自動で整理してほしい** | 中〜大。HNの「2026年にまだ手作業でやっていること」スレで挙がった。iOSには専用アプリが10本以上あるのに、Androidは少ない | Android: Shots Studio（OSS、AI分類だが1日約80枚までしかスキャンできない）、Pullshot（古い）。Googleフォトの検索は「見つける」はできても「片付ける」はできない | HN #48045237、Make Tech Easier、F-Droid |
| 17 | **旅行準備がバラバラ**。旅程・荷造り・チケット・ID・配車が同期されず、カオスになる | 中 | TripIt等は旅程に特化していて、荷造りやIDは対象外。Flighty（フライト追跡の名作）はiOSのみ | HN #48045237、Android Authority（Flighty） |
| 18 | **自分のメモや知識に自然言語で質問したい。ただし捏造は困る** | 中 | Obsidian+RAGなどは技術者向け。スマホで完結する手軽なものは少ない | HN #48045237 |
| 19 | **特定の条件に合う更新をメールや通知で知らせてほしい**（UpworkがRSSを廃止したので、条件に合う求人を通知してほしい） | 小〜中（ニッチだが普遍的な型） | 公式アラートは「使い物にならない」。既存ツールは通知手段が限られる | HN #48045237 |
| 20 | **自動化ツールはすぐ壊れるし、作業そのものより設定のほうが大変** | 中 | Tasker、MacroDroidは強力だが難しい。AIエージェントは個人向けではない | HN #48045237 |
| 21 | **連続で30分使ったら休憩を促してほしい** | 小〜中（r/androidappsで繰り返し出る型） | Digital Wellbeingは「1日の合計」が中心で、「連続使用」への介入は弱い | r/androidapps（ミラー経由） |
| 22 | **ノートPCを、Androidスマホのキーボードとして使いたい** | 小 | Bluetooth HIDのアプリはあるが、設定が不安定 | r/androidapps（ミラー経由） |
| 23 | **動画から音声を抜き出す、MP3をタグで自動的にアーティスト・アルバム別のフォルダに振り分ける、サブスクなしの無料PDF編集、無料の筋トレ記録** | 小〜中（よく出る定番の「Is there an app」） | 該当アプリは多いが、広告・サブスク・権限過多で信頼できない（→ #1〜#5 に戻る） | r/androidapps（ミラー経由） |
| 24 | **積読・積みゲー・見たい映画をまとめて管理したい**（Sofaのような「余暇の整理棚」） | 小〜中 | AndroidではListyが近いが、Sofaほど洗練されていない | Android Authority |

### D. iOS限定の名作への渇望（Android Authority読者投票 332票）

| # | 欲しいもの | 規模 | Androidの代替とその欠点 | 出典 |
|---|---|---|---|---|
| 25 | **Procreate級のお絵描きアプリ**（買い切り・高速・AIなし） | 23%（1位） | HiPaint、Infinite Painter（Procreateの代わりにはならない）。スタイラスの規格がバラバラ | Android Authority |
| 26 | **Flighty級のフライト追跡**（遅延の予測と理由、オフライン、家族との共有） | 22% | Android版は「どれもFlightyほど魅力的ではない」 | Android Authority |
| 27 | **Overcast級のプライバシー重視ポッドキャスト**、**GarageBand級の作曲**、**Bear級のメモ**、**Halide級のカメラ**、**Infuse級のメディアプレーヤー** | 7〜13%ずつ | Pocket Casts、BandLab、ProShot、VLC/Kodi（自動で整理してくれない） | Android Authority |

### E. 信頼・人間らしさ

| # | 不満/要望 | 規模 | 既存の解決策とその欠点 | 出典 |
|---|---|---|---|---|
| 28 | **困ったときに人間のサポートにたどり着けない** | 大。全26カテゴリで共通の1位 | チャットボットは解決しない | Unstar |
| 29 | **ログインできない、アカウントの乗っ取り、身に覚えのない決済** | 大。ログイン・アカウント関連が55.5万件、乗っ取り・不正が22万件 | 2段階認証はあるが、復旧の導線が弱い | unitQ |
| 30 | **フィードがAIスロップ（AI生成の粗製コンテンツ）だらけで、フォローしている人の投稿が見えない** | 中〜大。2026年に目立つ傾向 | 時系列フィードは消えつつある | Unstar |
| 31 | **「家族の見守り」アプリが、ただの位置追跡になっている**。GPSなしでつながっていたい | 小〜中（r/Androidで「Closer」の開発者が投稿。同じ不満を持つ層がいる） | Life360等は監視色が強く、10代に嫌われる（推測） | r/Android（Telegramミラーの検索スニペット） |
| 32 | **アップデートで壊れた**（「前の更新までは良かった」） | 大。全カテゴリに出てくる定型句 | 前のバージョンに戻せない（Androidではサイドロードすれば戻せるが、一般の人には無理） | Unstar |

### F. 日本の声（**推測を含む**。直接の一次ソースは未取得）

| # | 不満/要望 | 規模 | 備考 |
|---|---|---|---|
| 33 | 「通知が来ない」（中華系端末やGalaxyの省電力でLINEや銀行の通知が遅れる） | **推測**。知恵袋の定番質問（#9・#10と同じ構造） | 日本の一次ソースは検索上限で未確認 |
| 34 | 機種変更のときのデータ・認証の引き継ぎ（LINE、銀行、ゲーム、2段階認証アプリ）が怖い・面倒 | **推測**。知恵袋の定番 | #29（アカウント復旧）と同じ構造 |
| 35 | 詐欺SMS、偽の宅配通知、サポート詐欺の見分けがつかない（特に親世代） | **推測** | unitQの「信頼が新しい品質の戦場」と符合 |

参考（ベンダーの調査で、検索スニペットのみ）: 低評価率が高いカテゴリは瞑想86.1%、食事記録64.8%、育児59.1%（bigideasdb、2026年6月）。

---

## 3. 見えたパターン

1. **「機能が足りない」より「信頼を裏切られた」**。広告、自動更新、払ったのに使えない、アップデートで壊れた、人間に届かない。苦情の中心は機能不足ではなく、**ユーザーを騙さない・壊さないという基本**です。ここで誠実であること自体が差別化になります（Unstarは「良い無料枠を持つアプリは低評価が少ない」と指摘）。
2. **Androidの自由さが、逆に負担になっている**。バックグラウンドが殺される、通知が遅れる、メーカーごとに挙動が違う、断片化で不安定。「Androidだからこそできる深い自動化」をうたうなら、まずOSの省電力と戦って確実に動くこと（確実に通知を届けること）が大前提です。
3. **「片付け」系の需要は根強いが、Android向けが手薄**。スクショ、ギャラリー、ダウンロード、MP3、積読、旅行書類。iOSには専用アプリが乱立しているのに、Androidは少数です（市場の穴）。
4. **自動化の需要は大きいが、設定の難しさで頓挫する**。Tasker級の力を「設定ゼロ」で欲しがっています。AIエージェントへの期待はあるものの、「壊れる」「捏造する」への警戒も強いです。
5. **監視ではない「つながり」、AIではない「人間らしさ」への回帰**。AIスロップへの嫌悪、GPS監視ではない見守り、AIなしのProcreateが好まれること、など。
6. **ニッチで具体的な「Is there an app」は、汎用ツールが信頼できないから生まれている**。変換、PDF、筋トレ記録などのアプリは既にあるのに、広告・サブスク・権限過多のせいで「安心して使えるもの」が見つからない。

---

## 4. 良いとこ取りアイデアの種（7個）

1. **「Honest Mode」ユーティリティ・スイート**
   PDF、動画→音声、MP3の整理、筋トレ記録など、定番の「Is there an app」を1本に統合します。オフライン動作、広告なし、買い切り、必要最小限の権限が条件。#1〜#5と#23への回答です。
   取り入れる要素: Procreateの買い切りの潔さ、Overcastの「追跡なし」宣言、F-Droidの透明性。

2. **サブスク／トライアル見張り番（Trial Guard）**
   Google Playの定期購入、メール、SMSのレシートから、契約中のサブスクとトライアル終了日を自動で検出し、終了前日に「解約しますか？」と1タップで促します。値上げの検出や「払っているのに広告が出る」記録も付けます。
   取り入れる要素: Rocket Moneyの可視化、家計簿アプリの自動取込み、Flightyの「先回り通知」。

3. **通知の守護神（Never-Miss）**
   重要アプリ（銀行、家族、スマートホーム）の通知遅延を検知し、端末メーカー別の省電力の罠を自動診断して、1タップで修正ガイドを出します。重要な通知だけは確実に届ける最後の砦です。
   取り入れる要素: dontkillmyappの知見、Pixelの通知要約、ゲームの「実績」形式の設定チェックリスト。#9〜#13への回答です。

4. **AIデジタル片付け係（端末内で完結）**
   スクショ、ダウンロード、ギャラリーを端末内のAIで自動分類します。レシートは家計簿へ、チケットは旅行フォルダへ、ミームはアルバムへ、不要なものは「捨て候補」へ。こんまり的な「ときめき判定」UIも付けます。1日の枚数制限はなし。
   取り入れる要素: iOSのスクショ整理アプリ群、Googleフォトの検索、Tinderのスワイプ整理。#16・#17への回答です。

5. **旅の「ひとまとめ」バインダー**
   予約メール、チケット、ID、荷物リスト、配車、フライトの状況を1つのタイムラインに統合します。遅延を予測して理由も表示し、家族とライブで共有できます。オフラインでも使えます。
   取り入れる要素: Flighty（iOS限定の名作）、TripIt、Apple Wallet。#17・#26への回答です。

6. **監視しない見守り（Presence, not Tracking）**
   GPSは使わず、「起きた」「着いた」「元気」をワンタップやセンサーのゆるい推定で共有します。位置は緊急時にだけ本人の同意で開示します。10代や高齢の親が嫌がらない設計にします。
   取り入れる要素: Closer（r/Android）、BeRealの気軽さ、たまごっち的な「相手の存在感」。#31への回答で、日本の高齢の親の見守りにも応用できます（推測）。

7. **「やめどき」コーチ（連続使用への介入）**
   1日の合計ではなく「連続○分」「無限スクロールの深さ」に反応して、休憩を促すミニゲームや深呼吸を挟みます。罰ではなくゲーミフィケーションで続けやすくします。エナジー制のような搾取の仕組みを逆手に取り、ユーザーの味方として使う発想です。
   取り入れる要素: Forest、one sec、ゲームのスタミナ制の反転。#21・#6への回答です。

（補足のタネ）「自分専用の捏造しない記憶検索」（メモ、スクショ、通知履歴を端末内RAGで検索し、回答には必ず出典を示す）。#18への回答です。

---

## 5. 出典URL一覧

### 一次・準一次（本文を取得して確認済み）
- unitQ 2026 Benchmark Report（MacTech の記事）: https://www.mactech.com/2026/02/26/unitq-report-app-users-file-6x-more-complaints-about-broken-basics-than-requests-for-new-features
- Unstar「Worst Rated Apps: 26 Categories Ranked (2026)」: https://unstar.app/blog/worst-rated-apps-of-2026-most-complained-apps-every-category
- Android Authority「9 excellent iOS apps I wish would come to Android」（2026-09-26、読者投票332票）: https://www.androidauthority.com/ios-apps-i-want-on-android-2026-3713705/
- Hacker News「Ask HN: What do you still do manually in 2026 that should be automated?」: https://news.ycombinator.com/item?id=48045237 （取得経路: https://hn.algolia.com/api/v1/items/48045237 ）

### 検索結果のスニペット経由（本文は未取得。内容は検索要約に基づく）
- Unstar ESPN分析: https://unstar.app/blog/espn-app-wont-let-me-watch-subscription-sign-in-reviews-2026
- Unstar Prime Video分析: https://unstar.app/blog/prime-video-ads-despite-paying-subscription-reviews-2026
- TechRadar VPN料金苦情: https://techradar.com/vpn/vpn-privacy-security/they-will-renew-your-subscription-even-if-you-turn-off-the-auto-renewal-which-vpn-has-the-most-price-complaints-on-the-play-store
- Android Authority 広告問題: https://www.androidauthority.com/terrible-ads-ruining-android-apps-google-doing-nothing-3687904/
- Android Authority サブスク投票: https://www.androidauthority.com/app-subscriptions-poll-results-3625306
- Android Authority 無料アプリの劣化: https://www.androidauthority.com/free-apps-getting-worse-3612373/
- Daily Dot サブスク疲れ（r/CasualConversation 500+ upvotes）: https://dailydot.com/people-say-theyre-utterly-exhausted-by-subscription-services-as-even-basic-apps-demand-monthly-payments
- Tom's Guide 買い切り→サブスク: https://tomsguide.com/phones/most-of-my-favorite-apps-are-ditching-one-time-payments-for-subscriptions-this-is-a-problem
- stora.sh サブスク疲れ: https://stora.sh/blog/2026-04-06-subscription-fatigue-one-time-purchases-comeback
- G2 Androidレビュー: https://www.g2.com/products/android/reviews
- SlashGear 投票（24.16%）: https://www.slashgear.com/963093/over-24-said-this-was-their-least-favorite-thing-about-android-phones
- WebProNews（Adaptive Battery）: https://www.webpronews.com/when-your-phones-battery-ai-guesses-wrong-one-users-revolt-against-adaptive-management/
- Tom's Guide Androidの不満: https://www.tomsguide.com/uk/us/android-annoyances,news-21311.html
- Tom's Guide アプリの不満7選: https://www.tomsguide.com/uk/computing/mobile-apps/biggest-app-annoyances
- Make Tech Easier（Shots Studio）: https://maketecheasier.com/shots-studio-organize-android-screenshots
- F-Droid Shots Studio: https://f-droid.org/uk/packages/com.ansah.shots_studio/
- Android Authority iPhone→Android（Quick Share/AirDrop）: https://www.androidauthority.com/13-years-with-iphone-finally-switching-android-quick-share-airdrop-3656189/
- Engadget iPhone→Androidの欠点: https://engadget.com/2230980/biggest-downside-switching-from-iphone-to-android
- hashout.jp iPhone→Android乗り換え: https://hashout.jp/?p=14251
- r/androidapps ミラー（Is there an app系の投稿一覧）: https://reddit.sudovanilla.org/r/androidapps （この環境からは取得できず、検索スニペットのみ）
- r/Android Telegramミラー（Closer、「欲しいニッチアプリ」スレ https://redd.it/1v3qgz8 ）: https://t.me/s/reddit_android/34453
- bigideasdb（カテゴリ別の低評価率）: https://bigideasdb.com/profitable-app-ideas-2026
- Product Hunt AppWish（要望投票プラットフォーム）: https://www.producthunt.com/posts/appwish-2
