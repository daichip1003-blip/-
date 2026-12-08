# 08 個人開発・インディーアプリの成功例と失敗例

担当: 情報収集役 #8 / 調査日: 2026-12-08
注意: 調査の途中で、チーム全体で共有している WebSearch の上限（1ターン200回）に達した。さらにページ取得系（WebFetch: support.google.com や androidauthority.com はネットワーク許可外、Firecrawl は無料枠の上限）も使えなかった。そのため数字は**検索結果の要約に出た記述と出典URL**に基づいており、元ページを開いて確かめていないものもある。日本の個人開発アプリ（ゲーム以外）の事例は薄い。追加の調査が必要。売上の数字の多くは**開発者の自己申告**で、監査されたものではない。

---

## 1. 要点（5行）

1. 個人開発で大きく当たっているのは「習慣・自己改善のサブスク（HabitKit、one sec）」「1つのルールを尖らせたゲーム（Balatro、8番出口）」「AIで入力の手間をなくす単機能アプリ（Cal AI）」の3系統。どれも機能は狭いが、毎日使われる。
2. 最初のユーザーはほぼ **短尺動画（TikTok・Instagram）経由**。Locket は TikTok の使い方動画だけで米国1位、Cal AI は約250人のインフルエンサーと月額固定で契約、one sec は Instagram 広告。ストア検索だけで伸びた例は少ない。
3. 稼ぎ方は「低額サブスク＋長く続けること」と「買い切り/良心的な広告（Vampire Survivors は死んだ時に任意で見る広告だけ）」に分かれる。どちらも**ユーザーの信頼**を大事にしている。
4. 失敗の典型は**他社APIへの依存（Apollo：Reddit API の値上げで年約2,000万ドルの請求見込み→終了）**、**バズ後のサーバー代やLLM代（Infinite Craft がサーバー過負荷）**、**セキュリティ事故（Tea：Firebase の設定ミスで約7.2万枚の画像が流出→集団訴訟）**。
5. Google Play で個人がやる場合: 2023-11-13 以降に作った個人アカウントは「**12人以上のテスターが14日間続けて参加するクローズドテスト**」が本番公開の条件。さらに **Android 開発者の本人確認（developer verification）が 2027年1月から世界中で始まる**（Play 以外から配る場合も対象。無料の limited distribution アカウントは配布先が50台まで）。

---

## 2. 事例

### A. 成功例（アプリ）

| # | アプリ / 作り手 | 何を作ったか | どう広まったか | どう稼いだか・数字 | 出典 |
|---|---|---|---|---|---|
| 1 | **HabitKit**（Sebastian Röhl、ソロ） | 習慣トラッカー（GitHub の草のようなマス目で記録） | 前作が不発→燃え尽き→作り直し、そこから少しずつ伸びた（RevenueCat のインタビュー） | 2025年: 総売上 約 $602,000、MRR $28,000、有料会員 25,100人（本人のまとめ） | [Substack 2025まとめ](https://sebastianroehl.substack.com/p/2025-the-year-that-changed-everything) / [RevenueCat](https://www.revenuecat.com/blog/growth/sebastian-rohl-habitkit-launched-podcast-2026) |
| 2 | **Habit Pixel**（ソロ） | ピクセルアート風の習慣トラッカー | 開発予算ゼロで始めた | 2025年5月リリース→8か月で MRR $1K（自己申告） | [Indie Hackers](https://www.indiehackers.com/post/from-0-to-1k-mrr-in-8-months-bootstrapping-habit-pixel-as-a-solo-dev-684b6c056d) |
| 3 | **one sec**（Frederik Riedel、元はソロ） | SNSを開こうとすると一呼吸置かせる「介入」アプリ。スクリーンタイムを減らす | 自分の悩みを週末で試作。伸びたのは Instagram 広告。50〜100本アプリを作った後の当たり | 本人いわく「売上が毎月ほぼ倍になった」。100万DL超、iOSで時間あたり約40万アクティブ、Androidで約10万（TelemetryDeck） | [RevenueCat](https://www.revenuecat.com/blog/growth/frederik-riedel-expected-12-his-app-cut-screen-time-by-57) / [TelemetryDeck](https://telemetrydeck.com/casestudies/one-sec) / [nextpit](https://nextpit.com/german-developer-saves-2000-years-life-with-app) |
| 4 | **Cal AI**（Zach Yadegari ほか10代2〜数人） | 食事を撮るだけでカロリーを出すAIアプリ | 「コミュニティが濃い」ニッチなインフルエンサー約250人と月額固定で契約。月200万ドルで伸びが止まった後、運用型広告で再び伸びた | 2024年5月リリース。1か月目 $28K、2か月目 $115K。のちに「月$2M超」（TechCrunch は検証できていない）。年$30M超で **MyFitnessPal に売却**（TechCrunch） | [TechCrunch](https://techcrunch.com/?p=2979629) / [Starter Story](https://www.starterstory.com/cal-ai-breakdown) / [TechCrunch 2026-10](https://techcrunch.com/2026/10/08/cal-ais-19-year-old-founder-just-raised-10m-for-his-new-ai-startup/) / [YPulse](https://www.ypulse.com/newsfeed/2025/03/20/two-high-schoolers-founded-cal-ai-a-calorie-tracking-app-with-millions-of-downloads-and-2m-in-revenue/) |
| 5 | **Locket Widget**（Matt Moss、最初はソロ） | 友達のホーム画面ウィジェットに写真を直接送るアプリ（恋人へのプレゼントとして作った） | 2022年元日に公開、数日で米 App Store 総合1位、200万ユーザー超。TikTok の使い方動画が自然に広まった（有料の広告やインフルエンサーは使っていない） | 最初は無料・広告なし。のちに $12.5M を調達しチーム化。2026年は広告収入が前年比+87%という報道あり（要確認） | [TechCrunch 2022-01](https://techcrunch.com/2022/01/11/locket-an-app-for-sharing-photos-to-friends-homescreens-hits-the-top-of-the-app-store) / [OMR](https://omr.com/de/locket-social-app-tiktok/) / [TechCrunch 2025-11](https://techcrunch.com/2025/11/03/lockets-social-app-is-picking-up-steam-with-gen-alpha) |
| 6 | **アプリ・ポートフォリオ型**（個人） | 小さなアプリを何本も出す | Apple にアカウントを凍結された後に立て直した | 2025年12月の手取りが $60.1K超（自己申告） | [Indie Hackers](https://www.indiehackers.com/post/tech/building-an-app-portfolio-to-60k-mo-after-apple-froze-his-developer-account-LD7oNYzKSmWucRfKV1AO) |
| 7 | **30本ポートフォリオ**（個人） | 失敗したアプリの後に、小さなアプリを量産 | — | 12か月で30本、月 $22K（自己申告、IH+会員限定記事） | [Indie Hackers](https://www.indiehackers.com/post/myy3U7K9evxGOVOHti8s) |
| 8 | **Vanity**（海外の個人開発者） | 女性向けアプリ | ピーク時は1日2万DL近く | その後 iOS 16本・Android 1本を公開。累計100万DL（Medium の振り返り） | [Medium](https://medium.com/@tavshande/crossing-one-million-downloads-lessons-learned-from-an-indie-app-developer-a8c7df1759d9) |
| 9 | **Show HN のiOSアプリ**（ソロ） | — | 何週間も売上ゼロで、やめかけた | 90日で $1,400。普通の個人開発の現実 | [HN](https://hn.svelte.dev/item/43201194) |
| 10 | **日本: React Native 初アプリ**（Zenn） | 個人のスマホアプリ | ストアに出して2週間で少しずつDL | 「微小だが毎日自動で入る」収益。日本の個人開発の多くはこの規模（月5万円が現実的な目標という記事もある） | [Zenn](https://zenn.dev/non777non/articles/c540ad2ed58753) / [マネーフォワード](https://biz.moneyforward.com/tax_return/basic/81242/) |

### B. 成功例（ゲーム）

| # | タイトル / 作り手 | 何を作ったか | どう広まったか | どう稼いだか・数字 | 出典 |
|---|---|---|---|---|---|
| 11 | **Balatro**（LocalThunk、匿名のソロ開発。パブリッシャーは Playstack） | ポーカーの役を使うローグライク型デッキ構築ゲーム | 2024年2月にPC/家庭用で出して評判を作り、2024年9月26日にスマホへ移植 | 買い切り。スマホ版は初週 約$1M、2か月で約$4.4M（App Store＋Google Play）。全機種で2025年1月に500万本超（その後3,500万本超という PocketGamer.biz の見出しもあるが、本文は未確認） | [PocketGamer.biz](https://www.pocketgamer.biz/balatro-exceeds-5-million-in-sales-on-all-platforms) / [Instant Gaming](https://news.instant-gaming.com/en/articles/9437-balatro-is-said-to-have-generated-around-4-4-million-revenue-on-mobile-since-its-release) / [Gematsu](https://gematsu.com/2025/01/balatro-sales-top-five-million) |
| 12 | **8番出口**（KOTAKE CREATE、日本。パブリッシャーは PLAYISM。小規模開発として知られるが、今回の出典では「個人開発」とは確認できていない） | 地下通路の「異変」を見つけるだけのループ型ゲーム | 実況動画・SNSで広まる→スマホ版（iOS 2025-03-28、400円）→実写映画（2025-08-29公開）→続編『8番のりば』 | 買い切り。累計150万本（2025-03）→200万本（2025-08）→**300万本**（2026-09） | [GameBusiness 150万](https://www.gamebusiness.jp/article/2025/04/01/24038.html) / [200万](https://www.gamebusiness.jp/article/2025/08/30/24971.html) / [300万](https://www.gamebusiness.jp/article/2026/09/07/27930.html) / [App Store](https://apps.apple.com/jp/app/%EF%BC%98%E7%95%AA%E5%87%BA%E5%8F%A3/id6670469064) |
| 13 | **Vampire Survivors**（poncle、小規模チーム） | 自動で攻撃するシンプルな弾幕サバイバル | Steam でヒット→2022年12月にスマホへ突然リリース | 基本無料で、**広告は任意（死んだ時の復活、ゴールドを残す時だけ）**。「搾取的でない」移植の相手が見つからず自分たちで作った。300万DL超、週40万DL（売上は非公開） | [PC Gamer](https://pcgamer.com/vampire-survivors-studio-says-it-couldnt-find-a-non-predatory-mobile-developer-so-it-did-the-job-itself) / [Game World Observer](https://gameworldobserver.com/?p=17364) / [PocketGamer.biz](https://www.pocketgamer.biz/vampire-survivors-developer-takes-new-approach-to-monetisation) |
| 14 | **PICO PARK**（三宅俊輔、日本・個人。2021年の記事なので参考） | みんなで協力するパズルアクション | 会社員プログラマーとして作り→2021年に独立。友達と遊ぶ配信で広まる | 累計100万本突破（2021年） | [ファミ通](https://www.famitsu.com/news/202110/27238163.html) |
| 15 | **Infinite Craft**（Neal Agarwal、ソロ。Web） | 要素を組み合わせるとLLMが新しい要素を作るクラフトゲーム | 2024年にバイラル | 1日3億レシピが作られ、**サーバーが過負荷**に（Wikipedia）。LLMは Llama を使用。費用対策の詳細は見つからなかった | [Wikipedia](https://en.wikipedia.org/wiki/Infinite_Craft) |

### C. 失敗例・痛い教訓

| # | 事例 | 何が起きたか | 教訓 | 出典 |
|---|---|---|---|---|
| 16 | **Apollo**（Christian Selig、ソロ） | Reddit の API が値上げされ、請求見込みが**年約$20M**（50M リクエストあたり $12,000、前月70億リクエスト）。売上は有料会員約5万人×年$10＝約$50万。2023-06-30 に終了 | **他社APIに頼りきったアプリは、規約や価格が変わると一晩で終わる** | [TechCrunch](https://techcrunch.com/2023/05/31/popular-reddit-app-apollo-may-go-out-of-business-over-reddits-new-unaffordable-api-pricing/) / [MacRumors](https://www.macrumors.com/2023/05/31/reddit-api-changes-pricing-apollo/) / [Wikipedia](https://en.wikipedia.org/wiki/Apollo_(app)) |
| 17 | **Tea**（女性向けデート安全アプリ、2025年7月） | 古い **Firebase のストレージが公開状態**で、約7.2万枚（自撮りや身分証 約1.3万枚＋投稿画像 約5.9万枚）が流出。続いてDM約110万件の流出も報じられた。集団訴訟に（チーム規模は未確認） | **バズった瞬間に攻撃者も来る。** 身分証や写真を集めるアプリは、設定ミス1つで会社が終わる | [Engadget](https://www.engadget.com/cybersecurity/tea-app-suffers-breach-exposing-thousands-of-user-images-190731414.html) / [Security Affairs](https://securityaffairs.com/180539/data-breach/hackers-leak-images-and-comments-from-women-dating-safety-app-tea.html) / [SC World](https://www.scworld.com/brief/more-tea-app-user-info-spilled-in-new-leak) |
| 18 | **バズ後のLLM代**（一般） | 「ツールがバズって Anthropic/OpenAI の費用が1週間で数十万ドルに膨らんだ創業者が何人もいる」。Exa は重いユーザーだけ高い有料モデルに回し、他は安いオープンモデルにしてトークン代を90%減らした | **AIアプリは「ユーザーが増えるほど赤字」になりやすい**。モデルの振り分け、キャッシュ、端末内での推論、使用量の上限を最初から設計する | [inference.net](https://inference.net/blog/infinite-context/) / [ngrok: prompt caching](https://ngrok.com/blog/prompt-caching/) |
| 19 | **Locket の初期**（参考） | 1位になったが最初は無料・広告なし→VC調達で乗り切った | **バズ時に課金の仕組みがないと、サーバー代は自腹か資金調達**。個人なら初日から課金や上限を用意したい（推測） | [TechCrunch 2022-08](https://techcrunch.com/2022/08/02/locket-app-that-lets-yor-post-photos-to-your-loved-ones-homescreens-raises-12-5m) |

### D. Google Play / Android の個人開発者向けの新しい要件（2026-12 時点）

- **クローズドテストの要件**: 2023-11-13 以降に作った**個人**アカウントは、本番公開を申請する前に「**12人以上のテスターが、14日間続けて参加**」するクローズドテストが必要。もとは20人だったが、Google が12人に減らした（ブログ追記は 2024-12-11）。**組織（ビジネス）アカウントは対象外**。
  - 出典: [Play Console ヘルプ](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) / [Android Developers Blog 2023-11](https://android-developers.googleblog.com/2023/11/ensuring-high-quality-apps-on-google-play.html)
  - 実務: 12人を集める手間が、個人にとって最初の壁。家族や友人、コミュニティ（Discord、X）、テスター交換コミュニティで集めるのが一般的（このやり方は推測で、出典では確認していない）。**最初の12人を「熱心な最初のファン」にする設計**が効くはず。
- **Android 開発者の本人確認（developer verification）**:
  - 2025年8月に発表。2026年3月に全開発者に公開（Play Console ＋ 新しい Android Developer Console）。
  - **2026-09-30 にブラジル・インドネシア・シンガポール・タイで施行**。**2027年1月から世界中に広げる**（まず Google Play、Galaxy Store など→その後すべての配布元）。
  - Play 以外から配る（サイドロード）場合も、認証済みの Android 端末では対象になる。未登録のアプリは adb か「advanced flow」でのみ入れられる。
  - 費用: 組織は $25。学生や趣味の人向けに無料の **limited distribution アカウント**（身分証も費用も不要、**配布先は50台まで**。最初は20台だったのが50台に増えた）。
  - 出典: [Android Developers Blog 2026-03](https://developer.android.com/blog/posts/android-developer-verification-rolling-out-to-all-developers-on-play-console-and-android-developer-console) / [Help Net Security 2026-06](https://www.helpnetsecurity.com/2026/06/19/android-developer-verification-rollout-markets/) / [heise](https://www.heise.de/en/news/Starting-January-2027-Google-expands-Android-developer-verification-worldwide-11534186.html) / [Android Developers Blog 2025-11 early access](https://android-developers.googleblog.com/2025/11/android-developer-verification-early.html) / [The Register 2025-08](https://www.theregister.com/2025/08/26/android_developer_verification_sideloading) / [公式ヘルプ](https://support.google.com/android-developer-console/answer/16561738)
- （未調査）手数料の15%枠、米国での外部決済の扱い、ターゲットAPIレベルの要件は今回は確認できていない。別担当か追加調査に任せる。

---

## 3. 見えたパターン（個人が勝てる領域）

1. **「毎日の小さな悩み」×サブスク**: 習慣（HabitKit）、スマホ依存（one sec）、食事記録（Cal AI）。作り手自身の悩みから始まった例が多い（one sec、Locket）。継続率が高いほどサブスクが積み上がる。
2. **1つのルールを尖らせたゲーム**: Balatro（ポーカー×ローグライク）、8番出口（異変を探すだけ）、Vampire Survivors（自動攻撃だけ）。**ルールを一言で説明できて、動画映えする**。PC/Steam で評判を作ってからスマホに移植する流れが王道。
3. **動画で一瞬で伝わる体験**: Locket（ホーム画面に写真が届く）、Infinite Craft（組み合わせると意外な結果が出る）、8番出口（実況で見て面白い）。「見た瞬間にわかる」ものが TikTok や実況で広まる。
4. **AIで入力の手間をなくす**: Cal AI は「撮るだけ」。昔からある記録系アプリが、AIで「手入力ゼロ」に変わったところに大きなチャンスがあった。
5. **良心的な課金は口コミになる**: Vampire Survivors の任意広告、買い切りのゲーム。「搾取しない」ことがブランドになる。
6. **量産と継続**: 本数を出す（30本、16本、50〜100本作った後の当たり）。ほとんどのアプリは $1,400/90日程度で、少数が大きく当たる。**最初の失敗作の後に当たる例が多い**（HabitKit、Apollo 以外のポートフォリオ型）。
7. **負けパターン**: 他社APIへの依存（Apollo）、サーバー/LLM代がユーザー数に比例する作り（Infinite Craft の過負荷、LLM代の急増）、個人情報を集めるのにセキュリティが甘い（Tea）、ストアのアカウント凍結（ポートフォリオ型の事例）。

---

## 4. 良いとこ取りアイデアの種（7個）

1. **「端末だけで動くAI記録アプリ」**（Cal AI ＋ 負けパターンの回避）: 写真・音声から自動で記録するが、推論は**端末内**（Gemini Nano など）を中心にして、サーバー/LLM代がユーザー数に比例しないようにする。プライバシーも売りにできる（Tea の逆）。
2. **ホーム画面ウィジェットで「親しい人とだけ」共有**（Locket ＋ HabitKit）: 友達の習慣の進み具合（草）がホーム画面のウィジェットに届く「ゆるい見守り」。Android のウィジェットは iOS より自由度が高く、Android ならではの強みになる（推測）。
3. **開く前に一呼吸＋ゲーム化**（one sec ＋ Balatro）: SNSを開く前に10秒のミニゲーム/パズルを挟み、解けたら開ける。Android のアクセシビリティ/使用状況APIを使える（Play のポリシー審査には注意）。
4. **「異変探し」を現実世界で**（8番出口 ＋ 写真AI）: いつもの通勤路やいつもの部屋で「昨日と違うところ」を見つける日課ゲーム。動画映えして、短尺動画で広まりやすい。
5. **良心的な広告を「ユーザーが選ぶ」だけにする**（Vampire Survivors）: 広告は「復活」や「報酬」の時だけ、強制なし。買い切りで広告を消すオプションも。「搾取しない」を最初から看板にする。
6. **最初のテスター12人を「創設メンバー」にする仕組み**（Play の要件を逆手に取る）: クローズドテストの参加者に名前入りのクレジット、限定バッジ、永久割引を出して、最初のファン兼口コミ役にする。
7. **AIの組み合わせ結果をみんなで共有して、生成代を減らす**（Infinite Craft の対策）: 一度AIが作った結果は全員で共有して使い回し（キャッシュ）、「世界で最初に発見した人」の名前を残す。発見の自慢がバズの元になり、生成代も減る。
8. **API依存しない「自分のデータ」型**（Apollo の教訓）: 他社の SNS API に頼らず、端末内のデータ（写真、歩数、通知、カレンダー）だけで成り立つアプリにする。

---

## 5. 出典URL一覧

### 個人アプリ・事例
- https://sebastianroehl.substack.com/p/2025-the-year-that-changed-everything
- https://www.revenuecat.com/blog/growth/sebastian-rohl-habitkit-launched-podcast-2026
- https://www.indiehackers.com/post/from-0-to-1k-mrr-in-8-months-bootstrapping-habit-pixel-as-a-solo-dev-684b6c056d
- https://www.indiehackers.com/post/tech/building-an-app-portfolio-to-60k-mo-after-apple-froze-his-developer-account-LD7oNYzKSmWucRfKV1AO
- https://www.indiehackers.com/post/myy3U7K9evxGOVOHti8s
- https://hn.svelte.dev/item/43201194
- https://medium.com/@tavshande/crossing-one-million-downloads-lessons-learned-from-an-indie-app-developer-a8c7df1759d9
- https://www.revenuecat.com/blog/growth/frederik-riedel-expected-12-his-app-cut-screen-time-by-57
- https://telemetrydeck.com/casestudies/one-sec
- https://nextpit.com/german-developer-saves-2000-years-life-with-app
- https://techcrunch.com/?p=2979629
- https://techcrunch.com/2026/10/08/cal-ais-19-year-old-founder-just-raised-10m-for-his-new-ai-startup/
- https://www.starterstory.com/cal-ai-breakdown
- https://www.ypulse.com/newsfeed/2025/03/20/two-high-schoolers-founded-cal-ai-a-calorie-tracking-app-with-millions-of-downloads-and-2m-in-revenue/
- https://techcrunch.com/2022/01/11/locket-an-app-for-sharing-photos-to-friends-homescreens-hits-the-top-of-the-app-store
- https://techcrunch.com/2022/08/02/locket-app-that-lets-yor-post-photos-to-your-loved-ones-homescreens-raises-12-5m
- https://techcrunch.com/2025/11/03/lockets-social-app-is-picking-up-steam-with-gen-alpha
- https://omr.com/de/locket-social-app-tiktok/
- https://zenn.dev/non777non/articles/c540ad2ed58753
- https://biz.moneyforward.com/tax_return/basic/81242/
- https://devtools.shingoirie.com/blog/indie-game-hit-success-patterns/

### ゲーム
- https://www.pocketgamer.biz/balatro-exceeds-5-million-in-sales-on-all-platforms
- https://www.pocketgamer.biz/balatro-has-sold-over-35-million-copies
- https://news.instant-gaming.com/en/articles/9437-balatro-is-said-to-have-generated-around-4-4-million-revenue-on-mobile-since-its-release
- https://gematsu.com/2025/01/balatro-sales-top-five-million
- https://www.gamebusiness.jp/article/2025/04/01/24038.html
- https://www.gamebusiness.jp/article/2025/08/30/24971.html
- https://www.gamebusiness.jp/article/2026/09/07/27930.html
- https://apps.apple.com/jp/app/%EF%BC%98%E7%95%AA%E5%87%BA%E5%8F%A3/id6670469064
- https://pcgamer.com/vampire-survivors-studio-says-it-couldnt-find-a-non-predatory-mobile-developer-so-it-did-the-job-itself
- https://gameworldobserver.com/?p=17364
- https://www.pocketgamer.biz/vampire-survivors-developer-takes-new-approach-to-monetisation
- https://www.famitsu.com/news/202110/27238163.html
- https://en.wikipedia.org/wiki/Infinite_Craft

### 失敗・リスク
- https://techcrunch.com/2023/05/31/popular-reddit-app-apollo-may-go-out-of-business-over-reddits-new-unaffordable-api-pricing/
- https://www.macrumors.com/2023/05/31/reddit-api-changes-pricing-apollo/
- https://en.wikipedia.org/wiki/Apollo_(app)
- https://www.engadget.com/cybersecurity/tea-app-suffers-breach-exposing-thousands-of-user-images-190731414.html
- https://securityaffairs.com/180539/data-breach/hackers-leak-images-and-comments-from-women-dating-safety-app-tea.html
- https://www.scworld.com/brief/more-tea-app-user-info-spilled-in-new-leak
- https://inference.net/blog/infinite-context/
- https://ngrok.com/blog/prompt-caching/

### Google Play / Android の要件
- https://support.google.com/googleplay/android-developer/answer/14151465?hl=en
- https://android-developers.googleblog.com/2023/11/ensuring-high-quality-apps-on-google-play.html
- https://developer.android.com/blog/posts/android-developer-verification-rolling-out-to-all-developers-on-play-console-and-android-developer-console
- https://android-developers.googleblog.com/2025/11/android-developer-verification-early.html
- https://support.google.com/android-developer-console/answer/16561738
- https://www.helpnetsecurity.com/2026/06/19/android-developer-verification-rollout-markets/
- https://www.heise.de/en/news/Starting-January-2027-Google-expands-Android-developer-verification-worldwide-11534186.html
- https://www.theregister.com/2025/08/26/android_developer_verification_sideloading
