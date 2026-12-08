# 14. 健康・睡眠・メンタル（担当: 健康/睡眠/メンタル視点）

調査日: 2026-12-08 ／ 対象: iOS・Android・Web 全機種（Android はユーザーの端末というだけで、事例は機種を問わない）
注意: 数字の多くは AppMagic・Appfigures などの第三者推計か、企業の自己申告です。監査済みの数字は Sleep Cycle（上場企業）と FDA 文書くらいしかありません。「推測」と書いたものは筆者の推測、「未確認」は出典で裏付けが取れなかったものです。Firecrawl は使っていません。調査は WebSearch のみ（約24回）です。

---

## 1. 要点5行

1. **「健康のために」ではなく「キャラや世界のために」行動させる型が一番お金を生んでいる。** Pokémon Sleep は3年で約2.35億ドル（推計）、Pikmin Bloom は2025年が過去最高の年、Finch は月商約100万ドル（推計）。健康行動はキャラの成長やコレクションの「燃料」として組み込まれ、ユーザーが自分の努力を直視しなくて済む設計になっている。
2. **計測（センサー）は普及品になり、勝負どころは「解釈して次に何をするかを言ってくれる AI コーチ」に移った。** Fitbit/Google の Gemini コーチ、Oura Advisor、Bevel（ハード不要・DAU 10万）、ChatGPT Health がその例。一方、純粋な計測アプリの Sleep Cycle は2025年に売上 −5.2%、有料会員も減少している。
3. **入力の手間をゼロに近づけたアプリが一気に伸びた。** Cal AI は「写真1枚でカロリー」だけで約1,500万DL・年商3,000万ドル超（自己申告）に達し、2026年3月に MyFitnessPal が買収した。
4. **規制は2系統。** ①「医療っぽい数値」を出すと FDA から警告を受ける（WHOOP の血圧機能、2025年7月）。ただし2026年1月の General Wellness ガイダンス改訂で、ウェアラブルのウェルネス表示の範囲は広がった。②「AI セラピー」は州法で禁止・制限が進んでいる（イリノイ・ネバダ・ユタ、カリフォルニア SB 243 は2026年1月施行）。日本では薬機法上の「プログラム医療機器」に当たるかどうかが分かれ目。
5. **狙い目は「ウェルネス（治療しない）」と明言した上で、①キャラ育成 ②ゼロ入力の自動計測（Health Connect）③AI の"相棒"（ただしセラピストを名乗らない）④協力型のソーシャル、の4つを組み合わせること。** 医療アプリになると承認コストで潰れる（Woebot は FDA 対応コストが主因で2025年6月に一般向けアプリを終了）。

---

## 2. 事例（名前／内容／伸びた理由／数字／盗めるポイント）

### 2-1. Pokémon Sleep（株式会社ポケモン／開発 SELECT BUTTON。iOS・Android）
- **内容**: スマホを枕元に置いて眠るだけで睡眠を計測するゲーム。昼間はきのみや料理でカビゴンの「ちから」を育て、`ちから × 睡眠スコア = ねむけパワー` になる。ねむけパワーが大きいほど、多くの、または珍しいポケモンが「寝顔」を見せに来て、その寝顔を図鑑に集める。睡眠タイプ（うとうと／すやすや／ぐっすり＋バランス）と同じタイプのポケモンが現れる。毎週日曜にカビゴンがリセットされ、新しい週が始まる。周辺機器 Pokémon GO Plus + にも対応。
- **伸びた理由**: 「寝るだけで報酬がもらえる」ので、毎日の行動コストがほぼゼロ。寝顔コレクションという眺めて楽しいご褒美がある。毎週リセットで「今週の目標」が自動で生まれる。日本の強い IP を使っている。
- **数字**:
  - Guinness 認定「最もダウンロードされたゲーム化睡眠アプリ」。2025年5月15日時点で2,800万DL超、総睡眠セッション10億回超。
  - 1年で約1億ドル。2年で約1.828億ドル（2年目は1年目の77%）。3年（2026年7月）で約2.349億ドル（いずれも AppMagic 推計の報道ベース）。
  - 1.5年時点で売上の73%が日本、米国14%、台湾4%。
- **盗めるポイント**: ①「寝ている間の受け身のデータ」を翌朝のガチャ・図鑑イベントに変える。②週単位のリセットで中だるみを防ぐ。③睡眠の"質"の評価を「タイプ」に変換し、良し悪しではなく個性として見せる。悪い睡眠でも出会えるキャラがいるので罪悪感が出にくい。

### 2-2. Finch: Self-Care Pet（Finch Care PBC。創業者 Nino Aquinas・Stephanie Yuan。iOS・Android）
- **内容**: 小鳥のペットを育てるセルフケアアプリ。自分で決めた小さな目標（水を飲む、深呼吸、日記など）を達成すると「エネルギー」が貯まり、鳥が冒険に出かける。帰ってくると冒険の話をしてくれる。報酬の虹色コインで服や家具を買える。気分記録、呼吸法、日記プロンプトもある。フレンドの鳥に「good vibes」を送れる。
- **伸びた理由**: 「自分のため」は続かなくても「鳥のため」なら続く、という利他の動機づけ。Slate は「疲れ切った人のためのたまごっち」と評した。課題を極端に小さくでき、できなかった日も罰がない。無料部分が厚い。
- **数字**:
  - 月商約100万ドル・月60万DL超（Adapty の推計）。
  - iOS 評価4.95（約84万件、AppGoblin）。
  - Premium は月9.99ドル。
  - 年商1,200万ドル・500万DL・8回失敗後の成功（Medium の記事。**未確認**）。
  - 外部資金なし（Tracxn。**一部未確認**）。
- **評価**: 熱狂的な支持がある一方で、「自分をケアしているのではなく、アプリに餌をやっている感覚」（Slate）という批判もある。臨床ツールではない。
- **盗めるポイント**: ①ケアの対象を自分からキャラにずらす。②"冒険"という非同期の物語で翌日の起動理由を作る。③罰のない設計（連続記録が切れても怒らない）。④公益法人（PBC）という姿勢が信頼につながっている（推測）。

### 2-3. Cal AI（創業 Zach Yadegari ほか、10代で創業 → 2026年に MyFitnessPal が買収。iOS・Android）
- **内容**: 食事の写真を撮るとカロリーと PFC（たんぱく質・脂質・炭水化物）を推定する。
- **伸びた理由**: 従来のカロリー計算の「検索して入力する」手間をカメラ1回に置き換えた。TikTok とインフルエンサーで拡散した。
- **数字**:
  - 2025年初めに月商200万ドル超（創業者の申告。TechCrunch は検証できずと明記）。
  - 年商約3,000万ドル（創業者の申告。4,000万ドル説もある）。
  - 約1,500万DL。
  - 料金は月10ドル／年30ドル（Starter Story）。
  - 2026年3月2日、MyFitnessPal が買収を発表（2025年12月に完了という報道もある）。社員約7人が合流し、アプリは独立したまま運営されている。
- **盗めるポイント**: 記録系の機能は「1タップ・1撮影」まで圧縮すると化ける。推定の精度より、続けられるかどうかが勝つ。ただし誤差が大きい点は批判の的になりやすい（推測）。

### 2-4. Pikmin Bloom（Niantic → 2025年に Scopely 傘下、任天堂協力。iOS・Android）
- **内容**: 歩くとピクミンが育ち、歩いた道に花が咲く。デコピクミン集め、キノコ協力バトル、毎月のコミュニティデイ（大きな花・限定バッジ）がある。
- **伸びた理由**: 「歩いた跡が地図上に花として残る」という可視化。協力バトルの報酬見直しでプレイ時間が増えた。限定イベント。中華圏の口コミ（台湾で上半期の課金が+902%）。台湾メディアは「トークンもマイニングもない"歩いて花を植える"が"歩いて稼ぐ"に勝った」と論じている。
- **数字**:
  - 2025年に約3,480万〜3,810万ドル（過去最高）。
  - 2025年12月1日に累計1億ドル突破、2026年中頃に累計1.394億ドル（AppMagic）。
  - 2022→2025年でインストールは約2倍、売上は4倍以上。
  - 2026年5月に月商の過去最高8.7百万ドル（56%が台湾）。
  - MAU 約120万（2026年1月、台湾報道。**未確認**）。
- **盗めるポイント**: ①運動の結果を「世界に残る美しい痕跡」にする。②協力型のレイドで、競争ではない一体感を作る。③月例イベントによる"季節"の運営。

### 2-5. ドラゴンクエストウォーク（スクウェア・エニックス×コロプラ。主に日本。iOS・Android）
- **内容**: 位置情報 RPG。歩いて敵と戦い、"おみやげ"を集める。
- **数字**: 5年未満で累計20億ドル超（Sensor Tower、2024年4月）。初月は Pokémon GO の73%。
- **盗めるポイント**: 日本の大人向けには「健康アプリ」ではなく「通勤中に遊べる RPG」として提供した方が強い。

### 2-6. Sweatcoin（英国。iOS・Android）
- **内容**: 歩数を独自通貨に変え、ショップ・寄付・暗号資産（SWEAT）に交換できる。
- **数字**:
  - 1,000歩＝1 Sweatcoin（手数料5%）。無料ユーザーは1日10コインが上限。
  - 登録ユーザーは1.4億〜2億と諸説あり（いずれも第三者情報で**未確認**）。
  - 過去に1,300万ドルを調達し Web3 に転換。
- **盗めるポイント／教訓**: 「歩いて稼ぐ」は獲得には強いが、インフレと換金目的のユーザーで価値が薄まる（Pikmin Bloom との対比。推測）。報酬はお金より「愛着・美しさ・物語」の方が長く持つ。

### 2-7. トリマ（ジオテクノロジーズ。日本。iOS・Android）
- **内容**: 移動距離・歩数でマイルが貯まり、ギフト券などに交換できる。アンケートやミッションも付いている。
- **数字**: ユーザー数は公開情報で**未確認**。レビューでは広告の多さが不満点。
- **盗めるポイント**: 日本では「ポイ活×歩数」の需要がはっきりある。ただし広告疲れが UX の天井になっている。

### 2-8. Calm（米国。CEO David Ko（2022〜）。iOS・Android・Web）
- **内容**: 瞑想、Sleep Stories（有名人の朗読）、音楽。2025年9月に単独の睡眠アプリ「Calm Sleep」（iOS）を出した。法人・保険向けの Calm Health も展開。
- **数字**:
  - Sleep Stories は累計10億回超再生（TechCrunch 2025年9月）。
  - Calm 本体は1.8億DL（Fast Company）。
  - 有料会員400万超（Sacra、時期不明・**未確認**）。
  - Calm Health の対象者は3,900万人超（2025年中頃は1,700万人。Sacra 経由の情報）。
  - 最も再生された作品はマシュー・マコノヒーの「Wonder」と言われる。
- **盗めるポイント**: 「眠れない夜の音声コンテンツ」は強力な習慣枠。セレブ朗読は話題作りとして効く。総合アプリから"睡眠専用アプリ"を切り出すというアンバンドル戦略。

### 2-9. Headspace ＋ AI 相棒「Ebb」（米国。CEO Tom Pickett。iOS・Android・Web）
- **内容**: 瞑想アプリに AI コンパニオン Ebb を搭載（2024年10月〜）。2025年4月に英国展開、5月に法人向け（2,000社超・800万人が対象）。2025年6月に全米50州で D2C セラピーを開始し、Ebb はセッションの合間を担う。2025年12月に音声モードとメモリー強化。
- **数字**:
  - 2025年は Ebb との会話が1,150万分、マインドフルネスなどのセッションが1.68億回（自社の年次振り返り）。
  - 2025年初めに従業員の約13%を削減し、セラピストを契約・パートタイムに移行。
- **規制面**: 公式に「Ebb は AI セラピストではなく、診断・治療しない」と明言している。人間のセラピストと AI を段階的に組み合わせる設計。
- **盗めるポイント**: AI は「治療者」ではなく「人間のケアの合間を埋める相棒」という位置づけ。音声で話せること、記憶を持つことが2025年の標準になった。

### 2-10. Woebot（米国。創業 Alison Darcy）＝失敗・撤退事例
- **内容**: CBT（認知行動療法）ベースのチャットボット。2025年6月30日に一般向けアプリを終了した。
- **理由**: 創業者は STAT に対し「FDA の販売承認要件を満たすコストと難しさが主因」と語った。生成 AI の進化に規制が追いつかないとも。
- **教訓**: 「治療」を名乗るとコストと時間が爆発する。一般向けは「ウェルネス」側に留まるのが現実的。

### 2-11. Wysa（インド発・英国。iOS・Android）
- **内容**: ペンギンキャラの AI 相談＋CBT ツール。法人・NHS 向けに展開し、セラピスト向けの Copilot もある。
- **数字**: 2021年時点で累計900万ドル調達・約300万ユーザー。App Store の表記は「100万人超」。
- **盗めるポイント**: 可愛いキャラ×AI 相談で敷居を下げる。B2B（企業・公的医療）で収益化。

### 2-12. Rosebud（米国。創業 Chrys Bader・Sean Dadashi。iOS・Android・Web）
- **内容**: 対話型の AI ジャーナリング。書くと AI が問いを返し、振り返りや傾向を示す。
- **数字**: 2025年6月に600万ドルのシード調達（TechCrunch）。累計5億語・3,000万分超が記録されたとの報道（自己申告）。
- **盗めるポイント**: 「日記」を「対話」に変えると続く。長期記憶を使ったパターン指摘（「この3週間、日曜夜に不安が強い」など）。

### 2-13. Awarefy（日本。iOS・Android）
- **内容**: CBT ベースのセルフケアと AI メンタルパートナー。2024年8月に「AI メモリー」（話すほど理解が深まる）を追加。
- **数字**: 2024年12月にシリーズAで約4億円調達（リードは Dual Bridge Capital）。2025年にリアル拠点を展開予定と発表。利用者は2021年時点で8万人（最新は**未確認**）。
- **盗めるポイント**: 日本語で「AI相談＋人の専門家へのエスカレーション」を組む先行例。

### 2-14. Oura（フィンランド。CEO Tom Hale。リング＋アプリ）
- **内容**: 睡眠・回復・心拍・体温などを計測。AI「Oura Advisor」、血液検査「Health Panels」（50項目、Quest Diagnostics、米国で約99ドル）、周期インサイトがある。
- **数字**:
  - 2025年の売上は10億ドル超の見込み（2024年は5億ドル）。売上の約20%がサブスク。
  - 累計550万本販売。
  - 2025年10月にシリーズEで9億ドル超を調達、評価額110億ドル。
  - IPO の秘密申請が報じられている（評価額160億ドル超狙いとの報道）。
- **盗めるポイント**: 「ハード＋月額＋AI 解説＋検査」で生活データと医療データをつなぐ。ただし医療寄りの部分は臨床医のレビューを挟み、「診断ではない」と明記している。

### 2-15. WHOOP（米国。バンド＋サブスク）＝規制の事例
- **内容**: Blood Pressure Insights（日々の血圧推定）。
- **規制**: 2025年7月14日に FDA が警告書を出した。「血圧推定は低リスク機能ではない」として、未承認の医療機器と判断。WHOOP は「FDA の越権」と反論。2026年6月17日付で追加の書簡が出ている（内容は**未確認**）。「medical-grade（医療グレード）」という宣伝文句も問題視された。
- **教訓**: 数値の種類と言い回しが、医療機器かどうかの分かれ目になる。

### 2-16. Bevel（米国。iOS）
- **内容**: ハードを持たず、Apple Watch・Garmin などのデータを統合して睡眠・運動・栄養を AI が一本化して解説する（Bevel Intelligence）。
- **数字**: 2025年10月に General Catalyst 主導で1,000万ドルのシリーズA。DAU 10万、年8倍成長（自社発表）。2025年12月に大半の機能を無料化。
- **盗めるポイント**: **Android の Health Connect 版を作れば同じ立ち位置を狙える**（推測）。ハードを売らずに「既存センサーの解釈係」になる。

### 2-17. Fitbit → Google Health アプリの Gemini パーソナルヘルスコーチ
- **内容**: 2025年8月に発表、10月28日に米国 Premium 向けパブリックプレビュー（Android から開始）。運動・睡眠・健康を会話でコーチングする。月10ドル／年80ドル。アプリは「Google Health」に改称（ストア表記。時期は**未確認**）。
- **示唆**: プラットフォーマー自身が AI コーチを内蔵してくる。単なる「AI がデータを要約する」だけのアプリは差別化できなくなる。

### 2-18. ChatGPT Health（OpenAI。Web・iOS、Android は Health Connect 対応の記載あり）
- **内容**: Apple Health や医療記録（米国のみ、b.well 経由）と接続して健康の質問に答える。データは学習や広告に使わないと明言。2026年6月29日以降、接続データを通常の会話でも参照できるようになった。
- **示唆**: 「健康データ×汎用 AI」の入り口を巨人が押さえ始めた。小さなアプリは「楽しさ・キャラ・特定の習慣」で勝負すべき（推測）。

### 2-19. Sleep Cycle（スウェーデン上場。iOS・Android）＝計測単体の限界
- **内容**: スマホのマイクと動きで睡眠を計測、スマートアラーム、いびき記録。
- **数字**: 2025年の売上は2億4,788万SEK（−5.2%）、営業利益率26.6%、有料会員は76.8万（Q3は83.2万で前年比−9%）。提携売上は+46%で全体の12%。2026年も微減の見通し（決算資料）。
- **教訓**: 計測精度だけでは OS やウェアラブルの標準機能に飲まれる。差別化は体験とパートナー連携へ。

### 2-20. Apple Watch（watchOS 26）／Samsung Galaxy Watch・Ring（OS 標準機能）
- **Apple**: 2025年9月に Sleep Score（時間・規則性・中断から算出、AASM などの指針準拠）を追加。高血圧通知は2025年9月に FDA クリア（30日分のデータで判定、22歳以上、診断歴なし、妊娠中は除く）。
- **Samsung**: 睡眠時無呼吸機能が2024年2月に FDA De Novo 認可（DEN230041）。2026年7月に改良版がクリアされ、Galaxy Ring にも拡大、1時間あたりの呼吸障害推定回数を表示。
- **示唆**: 医療寄りの機能は OS／メーカーが承認を取って標準搭載する。サードパーティは「その上の体験層」を担うのが合理的。

### 2-21. Forest（台湾 Seekrtech。iOS・Android）
- **内容**: 集中している間に木が育ち、スマホを触ると木が枯れる。仮想コインで現実の植樹（Trees for the Future）。
- **数字**: 現実の木を200万本超植樹（App Store）。「2014年以来6,000万人」（自社サイト）。月商5万〜10万ドル（推計）。
- **盗めるポイント**: 「我慢（スマホを触らない）」を育成の失敗リスクとして表現する。現実世界への還元（植樹）で意味づけする。**入眠前のスマホ断ちにそのまま転用できる**。

---

## 3. 見えたパターン

1. **代理動機（キャラのため／世界のため）が自己改善より強い。** Pokémon Sleep・Finch・Pikmin Bloom・Forest に共通。健康は副産物で、表に出るのは「かわいい」「集めたい」「守りたい」。
2. **受け身のデータ取得（寝るだけ・歩くだけ）＋翌朝の"開封"体験。** 行動コストがほぼゼロのまま、報酬のタイミングは毎日来る。
3. **入力の摩擦をゼロにする者が勝つ。** Cal AI の写真入力、Health Connect／HealthKit の自動取得、音声で話せる AI（Ebb の音声モード）。
4. **計測は普及品になり、価値は「解釈＋次の一手」に移った。** Sleep Cycle は減収、Bevel・Oura Advisor・Gemini コーチは伸びている。ただしプラットフォーマーも参入済み。
5. **罰のない継続設計。** 連続記録が切れても責めない（Finch）、悪い睡眠も"タイプ"として扱う（Pokémon Sleep）。メンタル領域では、罰を与えるストリークは逆効果（推測）。
6. **週・月単位の"季節"運営。** カビゴンの週次リセット、Pikmin の月例コミュニティデイ。ライブオペレーションの手法を健康アプリに適用している。
7. **協力型ソーシャル＞競争型。** Pikmin のキノコ、Finch の good vibes。歩数ランキングは疲れる人が多い（推測）。
8. **お金で報酬を払う（Move-to-Earn）より、愛着・美しさで払う方が長持ちする。** Sweatcoin・STEPN 型と Pikmin の対比。
9. **AI は「セラピスト」ではなく「相棒・日記の聞き手」。** 記憶と音声が標準化しつつある。人間へのエスカレーションと危機対応プロトコルが必須になった。
10. **地域差。** Pokémon Sleep は売上の73%が日本、Pikmin は台湾で急伸、ドラクエウォークは日本限定で20億ドル。日本・東アジアは「ゲーム化健康」の最大市場。
11. **規制の境界線**（下の表）。

| 区分 | 安全寄り（ウェルネス） | 危険寄り（医療機器・治療） |
|---|---|---|
| 表現 | 「リラックス」「生活リズムを整える」「気づき」 | 「診断」「治療」「医療グレード」「〇〇病を検出」 |
| 数値 | 歩数・睡眠時間・主観スコア | 血圧推定・AHI（無呼吸指数）・血糖など（米国は2026年1月の改訂で一部緩和されたが範囲はあいまい） |
| AI | 相棒・ジャーナル・コーチ。AI であることを開示し、危機時は窓口を案内 | 「AI セラピー」を提供・宣伝する（イリノイ・ネバダで禁止。ネバダは違反1件1.5万ドル） |
| 日本 | 健康管理・記録（非該当の可能性が高い） | 疾病の診断・治療・予防を目的とする → プログラム医療機器（薬機法）として承認が必要 |

- 米国 FDA: 2026年1月6日に General Wellness ガイダンスと CDS（臨床意思決定支援）ガイダンスを改訂。センサー型ウェアラブルのウェルネス範囲は拡大したが、AI チャットボットへの直接の言及はない（Covington）。
- カリフォルニア SB 243（2025年10月13日署名、2026年1月1日施行）: コンパニオン型チャットボットに、AI であることの開示、自殺・自傷対策プロトコルの整備と公開、未成年向けの配慮、2027年7月からの年次報告を義務づけ、家族による私訴権も認める。訴訟の状況は**未確認**。
- ユタ州（2025年5月）: AI メンタルチャットボットに、機械であることの通知を義務化。
- 日本: 厚労省「プログラムの医療機器該当性に関するガイドライン」（令和3年、令和5年一部改正）。行動変容を促す医療機器プログラムのガイドラインもある。睡眠・メンタルに特化した判断事例は今回の調査では**未確認**。

---

## 4. 良いとこ取りアイデアの種（8個）

1. **「夢見る相棒」睡眠×育成**: Health Connect の睡眠データ（または端末のマイク・動き）を使い、夜の間に相棒キャラが"夢の世界"を冒険する。朝は「夢の報告」と拾ってきたアイテムを開封する（Pokémon Sleep の受け身データ＋Finch の冒険帰還）。睡眠スコアの良し悪しではなく「夢のジャンル」が変わるだけで、罰がない。
2. **寝る前スマホ断ち = 森を育てる**: 就寝予定の30分前からスマホを置くと、相棒が眠る準備や部屋の灯りを整えていく。触ると灯りが戻る（Forest の"我慢＝育成"を入眠衛生に転用）。Android の DND（おやすみモード）やフォーカスモードとの連携を想定（実装可否は要検証）。
3. **ゼロ入力ライフログ → 自動で日記と物語**: 歩数・移動・睡眠・写真の撮影時刻などから、AI が「今日の相棒の一日」を自動生成する。ユーザーは一言返すだけ（Rosebud の対話型日記＋Cal AI のゼロ摩擦）。
4. **歩いた跡が"共有の庭"になる協力型ウォーク**: 友人や家族の歩数を合算して、1つの庭・街を育てる。週末の協力イベントあり、ランキングなし（Pikmin のキノコ＋月例コミュニティデイ）。離れて住む親の見守りにも使える（推測）。
5. **AI 相棒は"聞き役"、危機時には人へ**: 音声で話せて記憶する AI 相棒。ただし名乗りは「相棒」で、セラピストとは言わない。SB 243 準拠の危機対応プロトコル（日本では「いのちの電話」などの窓口を案内）をあらかじめ組み込む（Headspace Ebb の位置づけ＋Wysa のキャラ）。
6. **写真1枚で「今日のコンディション」**: 食事の写真（Cal AI 型）に加えて、空や窓の写真、自撮りの表情（同意制・端末内処理）から、AI が軽い「今日の過ごし方」を提案する。数値は出さず、提案に留める（規制回避のための設計）。
7. **"季節"で回すセルフケア**: 毎週の相棒リセット（カビゴン方式）と毎月の"季節イベント"（Pikmin 方式）で、睡眠・歩数・呼吸の小目標を出題する。達成できなかった週も「別ルートの物語」が進む。
8. **ハード不要の"解釈係"（Bevel の Android 版の立ち位置）**: Health Connect に集まる Galaxy・Pixel・Fitbit などのデータを AI が横断して解説し、その結果をキャラの言葉で伝える（ガチの数値を前面に出さない）。Google の Gemini コーチとは「楽しさ・キャラ・日本語の文脈」で差別化する。
9. **（おまけ）睡眠音声コンテンツ×キャラの声**: Calm の Sleep Stories のように、相棒キャラが毎晩違うお話を朗読する（生成音声）。ユーザーの1日の出来事を物語にさりげなく織り込む。

※ 全アイデア共通の前提: 「医療・診断・治療」を謳わない。血圧・無呼吸のような医療寄りの指標は自前で推定せず、OS やメーカーが承認済みの結果を参照するだけにする。未成年対応とデータの端末内処理を最初から設計に入れる。

---

## 5. 出典URL一覧

**Pokémon Sleep**
- https://www.pocketgamer.biz/pokmon-sleep-surpasses-230m-in-three-years/
- https://respawn.outlookindia.com/gaming/gaming-news/pok%C3%A9mon-sleep-hits-2349m-revenue-on-3rd-anniversary
- https://www.pocketgamer.biz/pokmon-sleep-sleepwalks-to-1828m-in-two-years
- https://www.pocketgamer.biz/pokmon-sleep-slumbers-over-150m-mark-despite-slowdown-since-first-anniversary
- https://www.pocketgamer.biz/pokmon-sleep-earns-100-million-with-its-eyes-shut
- https://appfigures.com/resources/insights/20251003/1-pokémon-sleep-turns-two-are-there-any-competitors-left
- https://us.oricon-group.com/news/5358/ （Guinness 認定）
- https://en.wikipedia.org/wiki/Pok%C3%A9mon_Sleep
- https://www.pokemon.com/uk/pokemon-news/pokemon-sleep-and-pokemon-go-plus-coming-summer-2023
- https://game8.co/games/Pokemon-Sleep/archives/417792
- https://serebii.net/pokemonsleep/gameplay.shtml

**Finch**
- https://adapty.io/paywall-library/finch/
- https://appgoblin.info/apps/1528595748
- https://tracxn.com/d/companies/finch/__99z2MJO89MAslUr0tpn8B2DTu6Z1evn8ivWQ1RpCRpc
- https://medium.com/@jashsak/the-12m-mental-health-app-that-broke-every-silicon-valley-rule-bd9d06e725f8 （未確認扱い）
- https://slate.com/technology/2026/09/finch-app-self-care-wellness-review.html
- https://www.bustle.com/wellness/finch-app-review-features-price
- https://apps.apple.com/app/id1528595748

**Cal AI**
- https://techcrunch.com/2026/03/02/myfitnesspal-has-acquired-cal-ai-the-viral-calorie-app-built-by-teens
- https://thenextweb.com/news/myfitnesspal-acquires-cal-ai-the-viral-calorie-tracking-app-built-by-teens
- https://dealroom.co/news/126418-myfitnesspal-acquires-teen-built-cal-ai-after-40m-in-annual-sales/
- https://www.cbsnews.com/newyork/news/zach-yadegari-cal-ai-founder-long-island
- https://www.starterstory.com/cal-ai-breakdown

**歩く系（Pikmin Bloom・ドラクエウォーク・Sweatcoin・トリマ）**
- https://www.pocketgamer.biz/pikmin-bloom-hits-100m-after-four-years-as-2025-becomes-its-best-year-yet
- https://www.pocketgamer.biz/pikmin-bloom-blossoms-in-fifth-year-with-record-36m/
- https://www.pocketgamer.biz/pikmin-bloom-skyrockets-to-record-revenue-as-taiwanese-spending-surges-902/
- https://www.bnext.com.tw/article/90135/pikminbloom-viral-reason-2026
- https://www.36kr.com/p/3845141929200136
- https://pikminbloom.com/news/nov25-communityday
- https://www.siliconera.com/dragon-quest-walk-revenue-exceeds-2-billion/
- https://sensortower.com/blog/dragon-quest-walk-first-month
- https://decrypt.co/106142/step-counter-app-sweatcoin-raises-13m-fund-leap-web3
- https://www.kucoin.com/learn/crypto/what-is-sweatcoin-sweat-and-how-does-it-work
- https://www.businessofapps.com/?p=98056
- https://app-liv.jp/5340233/

**Calm・Headspace・Woebot・Wysa・Rosebud・Awarefy**
- https://techcrunch.com/2025/09/16/calm-launches-standalone-ios-app-for-sleep-support/
- https://www.fastcompany.com/91404647/calm-sleep-launch-sleep-tech
- https://www.sacra.com/c/calm
- https://techcrunch.com/2020/02/04/calm-ceo-michael-acton-smith-on-subscription-media-celebrity-collaborations-and-calms-startup-journey
- https://www.headspace.com/articles/headspace-2025-year-in-review
- https://www.businesswire.com/news/home/20251208896917/en/Headspace-Rolls-out-Voice-Feature-for-Empathetic-AI-Companion-Ebb
- https://www.businesswire.com/news/home/20250521958749/en
- https://www.managedhealthcareexecutive.com/view/headspace-joins-direct-to-consumer-therapy-space-with-ai-companion-ebb
- https://www.emarketer.com/content/headspace-cuts-13--of-its-workforce--transitions-staff-therapists-contract-part-time-roles
- https://headspace.com/ai
- https://www.statnews.com/2025/07/02/woebot-mental-health-chatbot-shuts-down-founder-says-ai-moving-faster-than-regulators/
- https://www.mobihealthnews.com/news/woebot-health-shutting-down-its-app
- https://techcrunch.com/2021/05/21/mental-health-app-wysa-raises-5-5m-for-emotionally-intelligent-ai
- https://techcrunch.com/2025/06/04/rosebud-lands-6m-to-scale-its-interactive-ai-journaling-app
- https://thebridge.jp/2024/12/awarefy-an-ai-mental-healthcare-startup-raises-400-million-yen-in-series-a-funding
- https://thebridge.jp/2021/07/awarefy-fundraising

**ウェアラブル・AI コーチ**
- https://fortune.com/2025/09/23/oura-ring-11-billion-valuation-series-e-finland-875-million-raise-unicorn/
- https://techcrunch.com/2025/10/14/smart-ring-maker-oura-raises-900m-from-fidelity
- https://thenextweb.com/news/oura-ring-confidential-ipo-filing
- https://ouraring.com/blog/health-panels/
- https://techcrunch.com/2025/10/30/bevel-raises-10m-series-a-from-general-catalyst-for-its-ai-health-companion
- https://blog.google/products/fitbit/personal-health-coach-public-preview/
- https://techcrunch.com/2025/10/27/fitbits-revamped-app-with-gemini-powered-health-coach-rolls-out-to-premium-users/
- https://store.google.com/magazine/personal_health_coach
- https://openai.com/index/introducing-chatgpt-health/
- https://help.openai.com/en/articles/20001036
- https://www.macrumors.com/2025/09/15/apple-releases-watchos-26
- https://www.macrumors.com/2025/09/15/apple-watch-hypertension-notifications-now-live/
- https://news.samsung.com/us/samsung-sleep-apnea-feature-galaxy-watch-first-its-kind-authorized-us-fda
- https://news.samsung.com/us/samsung-upgraded-sleep-apnea-feature-now-available-u-s-galaxy-ring-regulatory-approvals-korea/
- https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN230041.pdf
- https://storage.mfn.se/79dd61f8-4ccc-4bc2-b095-feedaf3fced8/sleep-cycle-year-end-report-2025.pdf
- https://storage.mfn.se/d5bebf48-cfa5-4ce7-bb55-f23b91e4ea38/sleep-cycle-annual-and-sustainability-report-2025.pdf
- https://quartr.com/events/sleep-cycle-sleep-q3-2025_3g1Z1Uz7
- https://apps.apple.com/app/866450515 （Forest）
- https://forestapp.cc/llms.txt

**規制**
- https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/whoop-inc-709755-07142025
- https://fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/whoop-inc-709755-06172026
- https://www.cov.com/news-and-insights/insights/2026/01/fda-issues-revised-guidance-on-general-wellness-products
- https://www.foley.com/insights/publications/2026/01/digital-health-policy-fda-relaxes-restrictions-over-wearables-and-ai-decision-ma/
- https://www.orrick.com/en/Insights/2026/01/FDA-Eases-Oversight-for-AI-Enabled-Clinical-Decision-Support-Software-and-Wearables
- https://www.dlapiper.com/en/insights/publications/2025/08/ai-mental-health-chatbots
- https://healthjournalism.org/blog/2025/08/states-crack-down-on-ai-for-behavioral-health-care
- https://techcrunch.com/2025/10/13/california-becomes-first-state-to-regulate-ai-companion-chatbots
- https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law
- https://legiscan.com/CA/text/SB243/2025
- https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000179749_00004.html
- https://www.meti.go.jp/policy/mono_info_service/healthcare/202303.55.pdf
