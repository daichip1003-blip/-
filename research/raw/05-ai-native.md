# 05. AIネイティブなコンシューマーアプリと端末内AI（調査日: 2026-12-08）

担当視点: AIコンパニオン / AIキーボード・音声入力 / AIカメラ・画像 / AI音楽・動画生成 / 単機能AIアプリ / 端末内AI（Gemini Nano） / スマホを操作するAIエージェント / AIハードウェア

> 調査上の制約: 本調査中にWeb検索の共有上限（1ターン200回）に達し、さらにページ取得（a16z.com、techcrunch.com、android-developers.googleblog.com など）がこの環境のネットワーク設定で弱かったため、**数字の多くは検索結果の要約（二次情報）に基づく**。各数字には出典URLを付けたが、一次ソースでの再確認を推奨。「推測」と書いたものは筆者の推測。

---

## 1. 要点（5行）

1. **お金になったのは「1つの面倒を1タップで消す」単機能AI**（Cal AI＝写真でカロリー、Plaud＝録音→議事録、Speak＝話して学ぶ、Suno＝一言で作曲）。Suno は有料200万人・ARR 3億ドル、Plaud は ARR 1億ドル超、Speak は年換算1億ドル超（いずれも会社発表）。
2. **「見せびらかしたくなる生成物」はバズるが続かない**: Nano Banana で Gemini が App Store 1位（2025年9月）。一方 Sora アプリはダウンロードが月45%減ったあと、2026年3月に終了が発表された。生成体験は**既存の大きなアプリの1機能**に吸収されやすい（Huxe は Spotify の同種機能が出た翌日に終了を発表）。
3. **スマホを操作するAIエージェントは2026年に「OS機能」になった**（Gemini の複数ステップ実行、2026年2月にベータ開始、5月に「Gemini Intelligence」発表）。ただし画面タップを真似る方式は、ByteDance の Doubao 電話が WeChat・Alipay などにブロックされたように**アプリ側の拒否に弱い**。今後の本命は AppFunctions のような「アプリが自分の機能をAIに公開する」方式。
4. **コンパニオンは「恋愛・依存」型から「成長・ウェルビーイング」型に移っている**: Character.AI は18歳未満の自由チャットを停止（2025年11月）。Tolan（非恋愛の宇宙人の友達）は ARR が数千万ドル規模で、2026年10月に3,000万ドルを調達。
5. **端末内AIは「控えめで先回りする」役目で効く**: Pixel の Magic Cue（予約番号を自動で出す）や Nothing の Essential Space（ボタン1つで保存→AIが整理）が好評。一方、Humane AI Pin・Rabbit R1・Friend のように「スマホを置き換える／ずっと聞いている」専用機は失敗するか、強い反発を受けた。

---

## 2. 事例と成功/失敗の理由

### A. 単機能AIアプリ（大当たりの型）

| # | 事例 | 結果（数字） | 成功・失敗の理由 |
|---|---|---|---|
| 1 | **Cal AI**（食事の写真からカロリーを推定） | Appfigures によると2025年2月の課金額は約200万ドル。2025年の売上は3,000万〜4,000万ドルという推計がある。MyFitnessPal による買収が報じられたが、時期（2025年末か2026年3月か）は情報源で食い違う。TechCrunch は創業者の数字を検証できていない | 「書く」作業を「撮る」に変え、記録の手間をほぼなくした。10代の創業者がインフルエンサーとショート動画で集客した。ペイウォールで「驚きの瞬間」を見せてから課金させる。**弱点**: 中身はAPIを包んだだけで真似しやすい → 既存大手へ売却する出口になった |
| 2 | **Plaud**（AI録音機＋サブスク） | 会社発表（2026年6月）: ARR 100万ドル→1億ドルを2年で達成、利用者200万人超・170か国以上。Sacra は2025年9月時点で年換算売上を約2.5億ドルと推計（ハードとソフトが約半々） | ハードは「ソフトに客を連れてくる入口」。用途を会議の記録に絞った。粗利の高いサブスクで稼ぐ。一般向けAIハードで数少ない黒字例 |
| 3 | **Speak**（話して学ぶ語学） | Forbes によると年換算売上1億ドル超（2025年11月） | 「人に話すのが恥ずかしい」という障壁をAI相手で消した。音声AIの遅延が減って、会話が成り立つようになった |
| 4 | **Gauth**（ByteDance、問題を撮ると解説） | 米国の教育アプリで上位（2025年第3四半期、FoxData）。売上は2024年1〜8月で230万ドル（Appfigures） | 「カメラ＋解説」の分かりやすさ。ただし「宿題のカンニングアプリ」という批判がある |

### B. 生成系（バズるが、続くかどうかが分かれ目）

| # | 事例 | 結果 | 理由 |
|---|---|---|---|
| 5 | **Suno**（AI作曲） | 会社発表（2026年2月）: 有料200万人・ARR 3億ドル・累計1億人超。2026年6月に54億ドルの評価額で4億ドル超を調達 | 「一言で自分の曲」は感情に響き、人に共有され、何度も作りたくなる。消費ではなく**創作の習慣**にした |
| 6 | **Gemini × Nano Banana**（画像編集） | 2025年9月12日に米 App Store 1位。9月のダウンロードは1,260万（8月は870万）。Nano Banana 利用者のうち1,000万人以上が Gemini の新規ユーザー（Google 発表） | 「自分の写真をフィギュア風にする」などの**型（テンプレ）が SNS で広まった**。キラー機能1つがアプリ全体への入口になった |
| 7 | **OpenAI Sora アプリ**（AI動画SNS） | 2025年12月にダウンロード32%減、2026年1月に45%減（約120万）。2026年3月24日に終了を発表。Disney との提携も解消 | 見る側として続ける理由が弱い。ディープフェイクの懸念。生成コストが重い。「AIだけのSNS」は友達関係を作れなかった（推測を含む） |
| 8 | **Huxe**（元NotebookLMチームのパーソナル音声ニュース） | 2025年に公開 → 2026年5月21日に終了を発表（調達額は約460万ドルとの報道） | 「話題からポッドキャストを作る」は**どこにでもある機能になった**。Spotify が同種機能を出した翌日に終了を発表した |
| 9 | **モバイル版バイブコーディング（Anything / Rork / Vibecode）** | Anything は最初の2週間で ARR 200万ドル（2025年9月）。ただし TechCrunch は2025年9月に「スマホ専用のバイブコーディングアプリは伸びていない」と報じ、最大の例でも1.6万DL・課金1,000ドル | スマホの小さな画面で「アプリを作る」のは作業として重い。成功しているのはWeb版（Lovable など） |

### C. コンパニオン

| # | 事例 | 結果 | 理由 |
|---|---|---|---|
| 10 | **Character.AI** | 月間アクティブ約2,000万人で、うち18歳未満は約10%。2025年11月25日から18歳未満の自由チャットを停止し、「ロールプレイのプラットフォーム」へ転換。純売上が月100万ドルを初めて超えた（2025年8月、Appfigures） | 依存性と、10代の死亡事例をめぐる訴訟、FTCの命令 → 規制リスクが事業の前提を崩した |
| 11 | **コンパニオン市場全体** | Appfigures（2025年8月）: 2025年上期の売上8,200万ドル、通年では1.2億ドル超の見込み。上位10%のアプリが売上の89%を占める。ダウンロードは前年比88%増 | 偏りが大きい。勝つのはキャラクターと記憶の質 |
| 12 | **Tolan**（Portola、性格診断で選ぶ宇宙人の友達） | 公開直後の2025年に300万DL超・有料10万人超・月100万ドル超（GeekWire）。2026年10月に3,000万ドルを調達し、ARRは数千万ドル規模（TechCrunch） | **恋愛ではない**。「人生をうまく進める手助け」という位置づけ。アニメ調のキャラで「人間のふり」をしない。利用者は若い女性が多いとの報道 |

### D. 端末内AI・OSに組み込まれたAI

| # | 事例 | 結果 | 理由 |
|---|---|---|---|
| 13 | **Pixel 10「Magic Cue」**（Gemini Nano） | 2025年8月に公開。Gmail・カレンダー・スクリーンショットの情報を、電話やメッセージの場面で先回りして表示する。2026年7月にはベータ版コードで「Proactive Assistance」に改名し、他機種へ広げる兆し | 「見つからなければ何も出さない」控えめな設計。端末内で処理するので、プライバシーの説明がしやすい |
| 14 | **ML Kit GenAI Prompt API**（Gemini Nano を任意のアプリから使う） | 2025年10月30日にアルファ版。Pixel 10（nano-v3）で最も高い性能 | オフライン・無料・プライバシー保護の推論を一般アプリが使えるようになった。用途は分類・要約・通知のタイトル作りなど「小さな判断」 |
| 15 | **Nothing Essential Space / Essential Key / Essential Apps** | Essential Space はレビューで「AIアプリの正しい形」と好評（Engadget）。2026年には自然言語でミニアプリを作り、Playground で共有・改変できるようになった | **専用の物理ボタン1つ**で「保存→AIが整理・リマインド」。ただしボタンの位置や出来には不満もある |
| 16 | **Apple の個人向け Siri** | 2024年に発表 → 何度も延期。2026年1月に Google Gemini の採用を発表（年約10億ドルとの報道）、2026年2月には iOS 26.4 にも入らなかったと報道 | 個人データをまたいで動くエージェントは信頼性の基準が高く、大手でも出荷に苦労する |

### E. スマホを操作するAIエージェント

| # | 事例 | 結果 | 理由 |
|---|---|---|---|
| 17 | **Gemini の複数ステップ実行**（Android） | 2026年2月の Galaxy Unpacked でベータ開始（Pixel 10 / Galaxy S26、米国・韓国、フードデリバリー・食料品・配車アプリ）。購入前にユーザーへ確認する。2026年5月に「Gemini Intelligence」として発表し、夏から腕時計・車・メガネへ展開予定 | 対象アプリをしぼり、課金前に必ず確認させる。開発者向けには **AppFunctions** でアプリが機能をAIに公開する |
| 18 | **ByteDance Doubao 電話（ZTE nubia M153）** | 2025年12月1日に発売 → WeChat・Alipay・淘宝・銀行アプリなどが「自動操作スクリプト」とみなしてブロック。ByteDance は金融・ゲーム・報酬系の自動化を制限した | 画面を読んでタップを真似る方式は、アプリ側から見ると**不正ボットと区別できない**。アプリにとって大事な「利用者の注目」を奪う |
| 19 | **Open-AutoGLM**（Zhipu / Z.ai） | 2025年12月8日にスマホ操作エージェントをオープンソース化（9Bモデル、ADB経由、Android のみ、多言語版あり） | 誰でもスマホ操作エージェントを試せるようになった。ただし PC と ADB 経由の構成で、一般向けではない |

### F. AIハードウェア・常時聞き取り型（反面教師）

| # | 事例 | 結果 | 理由 |
|---|---|---|---|
| 20 | **Humane AI Pin / Rabbit R1** | Humane は2025年2月28日にサービスを終了し、端末は使えなくなった。R1 は中身がほとんど無いと酷評された | 「スマホを置き換える」という前提が間違いで、ポケットにはもっと強力なAI端末がある。遅延が大きく、画面がなく、未完成のまま出した |
| 21 | **Friend**（常に聞いているAIペンダント） | NYの地下鉄に約100万ドルで1.3万枚超の広告 → 「AIはあなたが死んでも気にしない」と落書きされた。レビューでは聞き取りの不具合が指摘された | 監視されている感じと孤独を商品にしたことへの反発。肝心の音声認識も不安定 |
| 22 | **Bee → Amazon、Limitless → Meta** | Bee（約50ドルのリストバンド）を Amazon が2025年7月に買収。Limitless を Meta が買収し、販売は終了 | 「生活ログAI」は単独では事業として厳しく、プラットフォームに吸収された |

### 参考: 市場全体の数字

- Sensor Tower（State of Mobile 2026）: 生成AIアプリのアプリ内課金売上は2025年に約3倍の50億ドル超、ダウンロード38億、利用時間480億時間。ChatGPT 単体で34億ドル。アプリ（ゲーム以外）への支出が初めてゲームを上回った（約1,670億ドル）。
- a16z Top 100 第7版（2026年10月）: Claude の課金者のうち7.3%が月100ドル以上の Max プランを契約（Google は1.3%、ChatGPT は1.1%）。上位1%の課金者が支出全体の19.5%を占める。→ **ヘビーユーザーは高額でも払う**。
- AI音声入力: Wispr Flow は2026年2月23日に Android 版を公開。通常のキーボードを置き換えず、**浮かぶボタンとして重ねる**設計。Typeless も2026年1月に Android 版を公開。Wispr は2026年8月に評価額20億ドルでシリーズB（2.8億ドル）を調達したとの記載があるが、出典が Wikipedia のみで未検証。

---

## 3. 見えたパターン（AIで初めて可能になった体験）

1. **入力を「撮る・話す」に置き換える**: カロリー（Cal AI）、宿題（Gauth）、議事録（Plaud）、文章（Wispr Flow）。昔は「記録が面倒で続かない」が定番の失敗だったが、マルチモーダルAIでその手間が消えた。**習慣アプリが成立する条件が変わった**。
2. **「型」が広まる生成**: Nano Banana のフィギュア化のように、プロンプトではなく**共有しやすいテンプレ**が拡散を生む。ただし単体アプリは大手の1機能に吸収されやすい（Sora、Huxe）。
3. **先回りするAI（頼まなくても出てくる）**: Magic Cue、Huxe の朝のブリーフィング、ChatGPT Pulse 型（Pulse はこの調査で未確認）。成功の条件は「**外れたら黙る**」こと。
4. **ボタン1つで「とりあえず保存」→ AIが後で整理**: Nothing Essential Key、Plaud のボタン。整理の手間はAIに任せる。
5. **キャラクターと記憶で続ける**: Tolan・Suno・Speak は「1回きりの驚き」ではなく、関係や作品が**たまっていくこと**で解約を防ぐ。
6. **エージェントがアプリを代わりに操作**: 技術的にはできるが、**アプリ側の協力（AppFunctions、MCP などの API）なしでは規模を広げられない**（Doubao の教訓）。課金前の確認を挟むことと、対象アプリをしぼることがよく使われる設計。
7. **端末内AIは「無料で、プライバシーを守れる小さな判断」向き**: 分類・要約・通知の言い換え。重い推論はクラウド（Claude など）で行う**二段構え**が現実的。
8. **AIの失敗パターン**: ①「スマホを置き換える」専用機、②常に聞いていて監視されている感じ、③依存させる恋愛コンパニオン（規制リスク）、④中身が API を包んだだけで、既存アプリの1機能に吸収される、⑤スマホでのアプリ作り（作業が重すぎる）。

---

## 4. 良いとこ取りアイデアの種（7個）

1. **「撮るだけ生活ログ」**: Cal AI の撮影入力 × Nothing の「とりあえず保存」× Claude の整理。食事・レシート・薬・掲示物・名刺など**何でも撮る→AIが種類を判断して家計簿・健康・予定に振り分ける**。端末内の Gemini Nano で一次分類し、難しいものだけ Claude に送る。
2. **「外れたら黙る秘書」通知レイヤー**: Magic Cue 的な先回りを、AppFunctions や通知・共有シートの情報から行う。**1日の提案は3件まで**、採用率を学習して静かになっていく。Tolan のようなキャラの声で朝夕に短く報告する。
3. **「確認つきエージェント」＋手順の記録**: 画面を真似る方式ではなく、AppFunctions・ディープリンク・共有インテントで動く（Doubao 型のブロックを避ける）。購入・送信の前は必ず1タップで確認する。**一度うまくいった手順を「レシピ」として保存・共有**できる（Nothing の Playground の手法）。
4. **非恋愛の「成長バディ」**: Tolan の位置づけ × Speak の会話練習 × Duolingo 的な連続記録。例えば「話して英語・話して日記・話して振り返り」。**記憶がたまるほど自分の地図が育つ**。年齢確認と依存防止（1日の上限、外の友達づくりを促す）を最初から組み込む。
5. **SNSに出したくなる「型」ジェネレーター**: Nano Banana や Suno のように、**写真1枚・一言で作品になるテンプレ**を毎週入れ替える。生成物をアプリ内にためて「自分のアルバム・曲集」にし、Sora のような一発屋で終わらせない。
6. **重ねて使う音声入力**: Wispr Flow のようにキーボードを置き換えず、浮かぶボタンで話す → Claude が文脈（アプリの種類・相手）に合わせて敬語や長さを調整する。日本語の敬語の使い分けは差別化の候補（推測）。
7. **ハードなし版 Plaud**: スマホ単体で「ボタン1つで録音→要約→やることを抽出→カレンダーや連絡先に提案」。ハード不要で Plaud 型のサブスク価値を出す。周りの人への配慮として、録音中の表示と同意を求める仕組みを入れる（Friend への反発の教訓）。

---

## 5. 出典URL一覧

### 市場全体
- https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time
- https://sensortower.com/blog/state-of-ai-apps-market-overview-2025
- https://techcrunch.com/2026/01/21/consumers-spent-more-on-mobile-apps-than-games-in-2025-driven-by-ai-app-adoption
- https://a16z.com/100-gen-ai-apps-7/
- https://www.theneuron.ai/explainer-articles/a16z-just-ranked-the-100-most-popular-ai-apps-heres-the-full-list-and-what-it-tells-us-/

### 単機能AI
- https://appfigures.com/resources/insights/20250228/4-this-is-where-ai-shines-(and-generates-millions)
- https://techcrunch.com/?p=2979629 （Cal AI の創業者、数字は未検証と明記）
- https://getlatka.com/companies/calai.app/team
- https://letsdatascience.com/news/cal-ai-sells-to-myfitnesspal-after-rapid-growth-f789c949
- https://techcrunch.com/2026/06/16/plaud-says-its-software-business-topped-100m-in-arr-after-shipping-over-2m-ai-notetakers/
- https://sacra.com/research/plaud
- https://kr-asia.com/plaud-reaches-usd-100-million-arr-in-two-years-as-ai-hardware-gains-traction
- https://www.forbes.com.au/?p=166232 （Speak）
- https://www.benzinga.com/news/topics/25/11/48975908/this-1-billion-ai-startup-backed-by-openai-khosla-ventures-just-hit-100m-revenue-racing-to-beat-duolingo
- https://foxdata.com/en/blogs/bytedances-gauth-ai-study-companion-dominates-2025-us-education-charts-as-top-ai-homework-helper/
- https://appfigures.com/resources/insights/20240920/2-the-ai-study-helper-thats-riding-the-back-to-school-wave

### 生成系
- https://www.musicbusinessworldwide.com/suno-hits-2m-paid-subscribers-300m-annual-revenue/
- https://thenextweb.com/news/suno-5-4-billion-valuation-raise
- https://techcrunch.com/2025/09/16/gemini-tops-the-app-store-thanks-to-new-ai-image-model-nano-banana/
- https://www.techcrunch.com/2026/01/29/openais-sora-app-is-struggling-after-its-stellar-launch/
- https://dataconomy.com/2026/01/30/openai-sora-app-sees-45-percent-decline-in-downloads/
- https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app
- https://petapixel.com/2026/03/24/openai-kills-sora-and-loses-disneys-1b-investment/
- https://techcrunch.com/2025/09/23/former-notebooklm-devs-new-app-huxe-taps-audio-to-help-you-with-news-and-research
- https://techcrunch.com/2026/05/22/audio-generation-app-huxe-founded-by-former-notebooklm-developers-shuts-down/
- https://techcrunch.com/2025/09/29/vibe-coding-startup-anything-nabs-a-100m-valuation-after-hitting-2m-arr-in-its-first-two-weeks
- https://techcrunch.com/2025/09/23/dedicated-mobile-apps-for-vibe-coding-have-so-far-failed-to-gain-traction/

### コンパニオン
- https://techcrunch.com/2025/10/29/character-ai-is-killing-the-chatbot-experience-for-minors/
- https://techcrunch.com/2025/08/12/ai-companion-apps-on-track-to-pull-in-120m-in-2025
- https://appfigures.com/resources/insights/20241025/amp?f=5
- https://www.geekwire.com/2025/ai-companionship-app-tolan-raises-20m-to-help-more-people-grow-with-a-virtual-alien-friend/
- https://techcrunch.com/2026/10/19/tolan-snags-30m-for-its-ai-companion-that-helps-users-navigate-life/

### 端末内AI・OS
- https://android-developers.googleblog.com/2025/10/ml-kit-genai-prompt-api-alpha-release.html
- https://blog.google/products/pixel/google-pixel-magic-cue-ai-feature/
- https://9to5google.com/2026/07/09/pixel-magic-cue-gemini/
- https://www.androidauthority.com/gemini-proactive-assistance-magic-cue-3686018
- https://www.engadget.com/mobile/smartphones/nothing-phone-3a-essential-spaces-ai-powered-app-done-right-163042976.html
- https://www.gizmodo.jp/2026/04/essential-app.html
- https://www.androidauthority.com/nothing-essential-space-subscription-3538293/
- https://9to5mac.com/2026/02/11/apple-reportedly-pushing-back-gemini-powered-siri-features-beyond-ios-26-4/
- https://www.macrumors.com/2026/01/12/google-gemini-next-generation-siri/

### スマホ操作エージェント
- https://android-developers.googleblog.com/2026/02/the-intelligent-os-making-ai-agents.html
- https://www.businesstoday.in/technology/news/story/geminis-agentic-era-is-here-it-can-now-automate-multi-step-tasks-on-android-apps-518098-2026-02-26
- https://www.androidauthority.com/gemini-automation-control-other-apps-3637733/
- https://gulfnews.com/technology/what-is-googles-gemini-intelligence-how-ai-agents-will-reshape-control-of-your-android-phone-1.500539178
- https://www.caixinglobal.com/2025-12-19/in-depth-bytedance-riles-smartphone-ecosystem-with-ai-pitch-102395098.html
- https://www.scmp.com/business/china-business/article/3335404/bytedances-agentic-ai-smartphone-dials-digital-backlash-chinas-top-apps
- https://www.lawfaremedia.org/article/china-s-agentic-ai-controversy
- https://github.com/zai-org/Open-AutoGLM
- https://technode.com/2025/12/09/zhipu-ai-open-sources-autoglm-an-ai-agent-model-capable-of-full-phone-operation/

### 音声入力
- https://techcrunch.com/2026/02/23/wispr-flow-launches-an-android-app-for-ai-powered-dictation
- https://9to5google.com/2026/02/23/flow-dramatically-improves-android-voice-typing-without-replacing-gboard/
- https://en.wikipedia.org/wiki/Wispr_Flow （シリーズBの記載は未検証）

### AIハード・反面教師
- https://spectrum.ieee.org/ai-gadgets-2024
- https://www.engadget.com/ai/the-humane-ai-pin-debacle-is-a-reminder-that-ai-alone-doesnt-make-a-compelling-product-190119112.html
- https://www.fastcompany.com/91231902/the-great-ai-gadget-debacle-of-2024
- https://fortune.com/2025/10/03/friend-ai-necklace-review-avi-schiffmann/
- https://futurism.com/future-society/ai-friend-startup-overwhelmed-hatred
- https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/
- https://www.engadget.com/ai/metas-latest-acquisition-suggests-hardware-plans-beyond-glasses-and-headsets-212930339.html

### 未確認（今後調べるべきこと）
- Gemini Intelligence のタスク自動化の2026年12月時点の展開状況と対応アプリ
- Cal AI 買収の正確な時期と金額
- ChatGPT Pulse や Claude モバイル版の2026年の新機能（検索上限のため未調査）
