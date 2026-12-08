# 31 AIカテゴリー徹底調査：Claude / ChatGPT / Gemini / Perplexity

調査日: 2026-12-08 / 担当: 情報収集役（AIツール4アプリ）
表記ルール: 数字には出典URLを付けた。【推測】は筆者の解釈、【未確認】は今回の調査で裏が取れなかったもの。「一般公開情報」は2025年以前から広く知られている経歴・事実で、今回は出典URLを取り直していないもの。
調査の制約:
- WebSearch は40回をすべて使った。
- apps.apple.com と play.google.com は、このセッションのネットワーク設定で WebFetch から開けなかった。そのためストアの数字の多くはサードパーティ集計（Bitrise、Appfollow）による。
- Firecrawl（キーなし）で App Store ページを1件（ChatGPT）だけ取得できたが、その後に日次上限に達した。
- Reddit と X は直接開けていない。評判は、スレッドを引用した報道やまとめ記事から間接的に拾った。

---

## 0. 要点（5行）

1. **規模の順位**: ChatGPT（週9億人超・有料5,000万超）＞ Gemini（月10億人超）≫ Claude（月2.5億前後と推定）＞ Perplexity（月1億超、自己申告）。**企業評価額の順位は逆転**しており、Anthropic 9,650億ドル ＞ OpenAI 8,520億ドル ≫ Perplexity 200〜300億ドル。Gemini は Google の一部門。
2. **2026年の主戦場は「チャット」から「放っておいても働くエージェント」へ移った**。Claude Duet、Gemini Spark と Daily Brief、ChatGPT Pulse、Perplexity Teammates と Computer。4社とも「先回りして動き、大事な操作の前だけ確認を求める」方向にそろった。
3. **料金は4社ほぼ同じ階段になった**。無料 → 約5〜8ドルの廉価版（Go / AI Plus）→ 20ドル → 100ドル（5倍）→ 200ドル（20倍）。不満の1位はどのアプリも**「上限が見えない・知らないうちに減らされる」**こと。
4. **デザインの勝ち筋は「機能を増やしても迷わせない」こと**。ChatGPT のデスクトップ統合は「めちゃくちゃ」と社長自身が認めるほど不評だった。Gemini の Neural Expressive は見た目は好評だが、機能を「＋」の中に隠して批判された。Claude は iOS 26 対応のタブバーに作り直した。
5. **盗むべき一番の型**: Perplexity の「出典つき回答」＋ Claude の「中身を自分で編集できる記憶」＋ Gemini の「朝のブリーフィング（Daily Brief）」＋ ChatGPT の「グループチャットと音声」。そこに「お金・送信・削除だけ承認を求める」というエージェントの安全設計を組み合わせる。

---

## 1. Claude（Anthropic）

### 1-1. 機能
- **主要機能**: チャット、Projects（資料つきの作業場所）、Artifacts（その場で作る文書やミニアプリ）、Claude Code（コーディングエージェント）、Cowork（作業を代行するエージェント）、コネクタ（外部アプリ連携）、記憶（memory）。
- **最近1年の新機能**
  - **Fable 5 騒動**: 2026/6/9 に Claude Fable 5 を公開したが、3日後の6/12 に提供を止め、7/1 に再開した（eWeek / Appbot）。https://www.eweek.com/news/claude-fable-5-relaunch-guardrails-neuron/ ・ https://appbot.co/blog/anthropic-claude-fable-5-model-app-review-analysis/
  - **Opus 5（2026/7/24）と Opus 5.5（2026/9/22）**: Opus 5.5 は「Fable 5.1 並みの性能を、Opus 5 より40%安く」。努力レベルを5段階（low〜max）で選べる。生成文に統計的な透かしを入れる。https://techcrunch.com/2026/09/22/anthropic-releases-opus-5-5-with-lower-prices-and-fable-level-performance/ ・ https://www.deeplearning.ai/the-batch/claude-opus-5-5-leaps-forward
  - **記憶をチャットと Cowork で共有（2026/8/25）**: Free / Pro / Max / Ultra は初期設定でオン。設定 > Memory で、覚えている内容がトピックごとに一覧になり、編集・削除できる。センシティブな話題はオプトインした場合だけ保存し、保存したときは通知する。https://claude.com/changelog/memory-across-chat-and-cowork ・ https://techcrunch.com/2026/08/25/claude-cowork-finally-remembers-what-you-told-the-app-in-chat/
  - **Cowork を全会話から使えるように（2026/9/16）**: Pro / Max から順次、Web・デスクトップ・モバイルで展開（Claude changelog、検索結果の要約による）。
  - **Claude Duet（2026/10/21 発表、研究プレビュー）**: 先回りして自分から話しかけてくるエージェント。iOS / Android の独立アプリと claude.ai で使える。米国の Pro / Max 向けにウェイトリスト方式。Opus 5.5 で動く。「送る・払う・署名する・消す」の操作だけ承認を求める。接続先アカウントを数時間ごとに確認する。チャットと同じ利用枠を消費する。https://claude.com/blog/claude-duet ・ https://9to5google.com/2026/10/21/claude-duet-anthropic-ai-agent-waitlist
  - **Reflect（月ごとの振り返り）**: 設定 > Reflect で、よく話した話題・最も使った曜日と時間帯・使い方の傾向を見せる（Claude changelog、検索要約による）【細部は未確認】。
  - **Artifact を Mac / Windows アプリとしてインストール（ベータ）**、個人向けコネクタ（Audible、Spotify、Uber など）。
- **モバイル版の特徴**: iOS 26 以上を前提にした新デザインが順次配信されている。下部のタブバー（Chat / Projects / Code / Artifacts）からホームで直接 Claude Code のセッションを始められ、モデル選択は長押しで努力レベルを選ぶ小さなホイールになった。https://claude.com/changelog/claude-for-ios-design-refresh ・ https://designcompass.org/en/2026/11/23/claude-mobile-app-tab-bar-redesign/

### 1-2. デザイン
- ブランドは、クリーム色の背景、テラコッタ（粘土色）のアクセント、放射状の「スパーク（アスタリスク型）」マーク、回答本文はセリフ体寄りの書体で「落ち着いた書斎」の雰囲気【一般公開情報。書体名と色コードは未確認】。
- 2026年11月のモバイル刷新で、タブバーと努力レベル選択ホイールを追加した。「デスクトップのデザイン作業を土台にした」と説明している（上記 changelog / Design Compass）。
- オンボーディング: アカウント登録が必須で、メールか Google でログインする【2026年時点の細部は未確認】。記憶の中身を一覧で見せ、ユーザーが編集できる設計は、「信頼して任せられる」という評価につながっている【推測】。

### 1-3. 中身（出力の質）
- 得意: 文章の質、構成、コーディング、長い作業をこなすエージェント。比較記事でも「文章品質が最良」「コーディングに強い」がほぼ共通している。https://www.techtarget.com/ai/tip/The-best-AI-chatbots-for-2026-Compare-features-and-costs
- 不得意: 画像をネイティブで生成できない。外部連携の数は ChatGPT より少ない（同上）。
- コンテンツ方針: 安全性を最優先する文化。2026年2月、国防総省による自律兵器や国内監視への利用を断り、政府と対立した。これが逆に消費者の支持を集め、App Store 1位につながった（後述）。
- LMArena: 2026年10月時点で Claude Opus 5.5 (High) が3位、上位に Claude の派生モデルが多数並んでいた（集計サイト）。https://hellogithub.com/en/report/lm-rank

### 1-4. 料金
| プラン | 価格 | 備考 |
|---|---|---|
| Free | $0 | 数時間ごとにリセットされる利用枠 |
| Pro | $20/月（年払いで約$17） | Claude Code・Cowork を含む |
| Max | $100（Pro の5倍）/ $200（Pro の20倍） | |
| Ultra | 【価格未確認】 | 公式の比較表に列はある |
出典: https://claude.com/pricing ・ https://www.tomsguide.com/ai/claude/claude-free-vs-claude-pro-vs-claude-max-whats-the-difference

### 1-5. 評価
- App Store（米国）: ★4.72、約27.9万件（Bitrise 集計）https://bitrise.io/resources/tools/app-navigator/apps/ios/com.anthropic.claude
- Google Play: ★4.6、約53.4万件（検索スニペットによる）https://play.google.com/store/apps/eventdetails/4828600112956501587
- 期間を区切った評価: 2026/5/15〜6/14 の15,514件のレビューでは、平均が Google Play で3.8、App Store で3.1 に下がった。Fable 騒動の時期で、レビューの話題は料金・課金・アカウント・提供状況が中心だった（Appbot）。https://appbot.co/blog/anthropic-claude-fable-5-model-app-review-analysis/
- **2026年2〜3月の急上昇**: 国防総省との対立を受けて、2/28 に米国 App Store で1位になった。3/2 の米国の1日あたりDLは約14.9万で、ChatGPT（約12.4万）を上回った（Appfigures）。Anthropic は「1日100万人超が新規登録」と発表した。https://techcrunch.com/2026/03/06/claudes-consumer-growth-surge-continues-after-pentagon-deal-debacle/
- 有料ユーザーが急増: 米国の消費者約2,800万人のカード決済データから、Claude の有料新規が過去最多と分析された。新規の多くは Pro（$20）。https://techcrunch.com/2026/06/25/anthropics-claude-is-winning-over-paid-consumers-a-market-owned-by-chatgpt/
- 月間ユーザー（推定）: Sensor Tower の推定で約2.45億（Web とモバイルの合計）。First Page Sage は2026年8月に2.713億（Claude Code を含む）。Pro の1年継続率は61%、Max は70%（First Page Sage）。**いずれも会社の公表値ではない**。https://demandsage.com/claude-ai-statistics/
- 褒め言葉の典型: 「文章が一番うまい」「分析と構成力は比べるものがない」。
- 不満の典型: **利用上限**。週の上限が1〜2日で尽きる、Max x5 でも2〜3日でなくなる、ピーク時間帯に5時間枠を調整される。https://www.devclass.com/ai-ml/2026/04/01/anthropic-admits-claude-code-users-hitting-usage-limits-way-faster-than-expected/5213575 ・ https://www.pcworld.com/article/3100787/anthropic-confirms-its-been-adjusting-claude-usage-limits.html

### 1-6. 会社と人物
- **Anthropic**（2021年創業、本社サンフランシスコ）。創業者は Dario Amodei（CEO、元 OpenAI 研究担当VP、物理学・神経科学の博士）と Daniela Amodei（社長、元 OpenAI）ほか、OpenAI 出身者たち【一般公開情報】。
- 考え方: 「安全性と有用性は両立する」。公益法人（PBC）として運営している。Dario のエッセイ「Machines of Loving Grace」（2024）は、AI が科学や健康を大きく前進させるという楽観的な未来像を描いた【一般公開情報】。2026年の国防総省との対立は、この姿勢が消費者向けのブランド価値になった例。
- 資金調達と評価額:
  - 2026/2: シリーズGで300億ドルを調達、評価額3,800億ドル。年換算の売上は140億ドル。Claude Code 単体で25億ドル超。https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation
  - 2026/5/28: シリーズHで650億ドルを調達、**評価額9,650億ドルで OpenAI を上回った**。年換算の売上は470億ドル超。主幹事は Altimeter、Dragoneer、Greenoaks、Sequoia。IPO 前の最後の非公開調達と報じられた。https://www.anthropic.com/news/series-h ・ https://techcrunch.com/2026/05/28/anthropic-raises-65-billion-nears-1t-valuation-ahead-of-ipo/

### 1-7. 盗めるポイント
- **記憶を「見える化」して編集できるようにする**（トピック一覧、センシティブな話題は同意したときだけ保存、保存時に通知）。
- **承認ポイントを4つの動詞に絞る**（送る・払う・署名する・消す）。エージェントを安心して任せられる最小限の設計。
- **月ごとの振り返り（Reflect）**: 使ったこと自体を「自分を知る楽しさ」に変え、継続率を上げる仕掛け。
- **価値観をブランドにする**: 立場をはっきりさせたことで一晩で1位になった。

---

## 2. ChatGPT（OpenAI）

### 2-1. 機能
- **主要機能**: チャット、音声（Advanced Voice）、画像生成、検索、Deep Research、エージェント、Projects、記憶、Apps in ChatGPT（2025/10〜）、Pulse（2025/9〜）、グループチャット、Codex。
- **最近1年の新機能**
  - **モデル**: GPT-5.5 → GPT-5.6（2026/7）→ GPT-6 Astra（9月）→ GPT-6.1 Sol（9/29）→ **GPT-6.2 Astra / Sol（2026/11/17）**。Astra は専門的な仕事向け、Sol は日常向け。https://siliconangle.com/2026-11-17/openai-rolls-out-gpt-6-2-astra-for-professional-work-and-gpt-6-2-sol-for-everyday-work/
  - **グループチャット**: 最大20人で使える。記憶や個人設定は各自のものが他の人には見えない。「@ChatGPT」と呼ぶと応答する。Free / Go / Plus / Pro すべてで使える（検索要約による。原典は OpenAI のリリースノート）。
  - **Pulse**: ユーザーが寝ている間にパーソナライズされたレポートを作る。最初は Pro 限定。カレンダーや Gmail と連携できる。
  - **広告**: 2026年1月に米国でのテストを発表した。回答とは分けて明示し、医療・メンタルヘルス・政治の話題の近くには出さない。Go プランは広告つき、Plus 以上は広告なし。https://tech-insider.org/chatgpt-go-vs-plus-vs-pro-100-200-500-2026/
  - **Library（2026/3）**: 過去の会話に出てきたファイルを横断して探し、再利用できる。**横断検索（2026/7）**、映画の上映時間検索（2026/12/1）。https://help.openai.com/en/articles/6825453-chatgpt-release-notes
  - **デスクトップの「スーパーアプリ」化**: ChatGPT、Codex、Atlas ブラウザを1つのアプリに統合する方針（2026/3 の Fidji Simo の社内メモ）。https://www.techspot.com/news/111758-openai-building-desktop-superapp-combines-chatgpt-atlas-codex.html
- **モバイル版の特徴**: 2026/12/2 から新デザインを順次配信。下部のバーと「Dots」タブが加わり、Codex や Projects をピン留めできる。設定で旧デザインに戻せる。https://androidauthority.com/chatgpt-app-redesign-rollout-3737931

### 2-2. デザイン
- ブランドは白黒のモノトーンと、花のような結び目のロゴ。OpenAI 独自の書体を使う【一般公開情報。2025年のブランド刷新の細部は未確認】。
- **デスクトップ版刷新（2026/7）は大不評**。Gruber は「信じられないほど分かりにくい雑な混乱」と評した。インストール容量が159MBから1.5GBに増え、最近の会話が深い階層に埋もれた。社長の Greg Brockman 自身が「ちょっとめちゃくちゃ」と認め、後からサイドバーに履歴と Projects を戻し、Work / Chat のタブを追加した。https://9to5mac.com/2026/07/29/openai-president-admits-new-chatgpt-desktop-app-is-kind-of-a-mess-teases-tab-free-design/ ・ https://daringfireball.net/linked/2026/07/11/evans-chatgpt
- オンボーディング: Web ではログインせずにすぐ使える入口がある【2026年時点は未確認】。
- 教訓: **機能を統合すると、ヘビーユーザーの手に馴染んだ操作を壊しやすい**。新デザインを「オフにできる」逃げ道を用意したのは良い判断。

### 2-3. 中身
- 得意: 何でもこなす万能型で、ツールの種類が最も多い。音声、画像、検索、エージェントまで揃う。
- 不得意: 最良の機能は有料。Web の出典を引用するとき自信過剰になりがち。https://www.techtarget.com/ai/tip/The-best-AI-chatbots-for-2026-Compare-features-and-costs
- 性格の揺れ: 2025年4月は「ゴマすり（迎合）」で更新を撤回した。2026年6〜7月には逆に「失礼になった」という苦情が広がった（直しすぎた可能性）。https://openai.com/index/sycophancy-in-gpt-4o/ ・ https://startupfortune.com/chatgpt-users-are-calling-the-chatbot-rude-and-openai-has-yet-to-explain-why/
- GPT-6.2 は、OpenAI の Preparedness Framework でサイバー能力が「Critical」の基準に達したため、保護策を強めて出荷された（SiliconANGLE、上記）。

### 2-4. 料金
| プラン | 価格 | 備考 |
|---|---|---|
| Free | $0 | 広告テストの対象 |
| Go | $8/月 | 広告つき |
| Plus | $20/月 | 広告なし |
| Pro | 「$100〜」（$200 / $500 の階層があるとの報道もあり、情報が割れている） | 【未確認】 |
出典: https://tech-insider.org/chatgpt-go-vs-plus-vs-pro-100-200-500-2026/ ・ https://openai.com/index/introducing-chatgpt-go

### 2-5. 評価
- App Store（米国）: **★4.8、1,300万件**（2026-12-08 時点のキャッシュを Firecrawl で取得）。https://apps.apple.com/us/app/chatgpt/id6448311069
- Google Play: 評価と件数は【未確認】。2026年10月の Google Play のDLは約7,792万で、WhatsApp に次ぐ2位（Mobidictum）。https://mobidictum.com/october-2026-global-app-rankings/
- 世界で最もDLされたアプリ: 2026年1月に5,600万（過去最高）、4月に5,300万。4月の課金額は3.01億ドル（Appfigures）。ただし**2025年9月以降は、競合の合計DLが毎月 ChatGPT を上回っている**。https://appfigures.com/resources/insights/most-downloaded-highest-earning-apps-april-2026
- ユーザー数: 週9億人超、有料5,000万超（2026/3 の OpenAI 発表）。https://openai.com/index/accelerating-the-next-phase-ai/ 。Sensor Tower は「月10億に最速で到達したモバイルアプリ」（2026/5）と推定（検索要約による）。
- 褒め言葉: 「万能」「迷ったらこれ」「音声が自然」。
- 不満: 広告や広告に見える提案（2025/12 に Plus ユーザーへ Target のリンクが出て炎上し、提案を停止）https://techcrunch.com/2025/12/07/openai-says-its-turned-off-app-suggestions-that-look-like-ads 。旧モデルが消えること（GPT-4o の廃止騒動）、性格の揺れ、デスクトップ版の UI 混乱。

### 2-6. 会社と人物
- **OpenAI**（2015年に非営利として創業）。CEO は Sam Altman（元 Y Combinator 社長）。共同創業者で社長の Greg Brockman【一般公開情報】。
- **Fidji Simo**（元 Instacart CEO、元 Facebook アプリ責任者）が「アプリケーション部門CEO」として ChatGPT を「本物の個人スーパーアシスタント」にする計画を率いた。その後、病気療養のため非常勤の顧問に退き、職務は Brockman、Friar、Kwon に引き継がれたと報じられた【日付は未確認】。https://www.digit.in/news/general/chatgpt-will-evolve-into-personal-super-assistant-in-2026-says-openais-fidji-simo.html ・ https://finimize.com/content/openais-fidji-simo-steps-back-from-a-key-ai-role
- 資金調達: 2026/3/31 に1,220億ドルを調達、評価額8,520億ドル（Silicon Valley 史上最大）。うち約30億ドルは個人投資家から。月の売上は約20億ドル、2025年の売上は131億ドルで赤字。法人が売上の40%超を占める。https://builtin.com/articles/openai-raises-122b-852b-valuation-20260401
- ハードウェア: Jony Ive の io を2025年5月に約65億ドルで買収。初のデバイスは2026年後半に発表予定で、出荷は2027年2月以降（裁判資料）。最初の製品はカメラつきスマートスピーカーになる可能性がある。https://www.macrumors.com/2026/02/10/openais-jony-ive-designed-device-delayed-to-2027/ ・ https://www.macrumors.com/2026/02/20/jony-ive-openai-smart-speaker-2027/

### 2-7. 盗めるポイント
- **グループチャットに AI を1人入れる**（@で呼ぶ、記憶は各自に閉じる）。友達を招くこと自体が口コミになる。
- **価格の階段に「広告つき廉価版（$8）」を置き、新興国やライト層を取り込む**。
- **新 UI を「オフにできる」スイッチ**で、刷新への反発を和らげる。
- **Pulse（寝ている間に作る朝のレポート）**: 毎日アプリを開く理由を作る。

---

## 3. Gemini（Google）

### 3-1. 機能
- **主要機能**: チャット、Gemini Live（音声とカメラ）、Nano Banana（画像生成・編集）、Veo（動画）、Deep Research、Canvas、Gmail / カレンダー / ドライブ連携、Android と Chrome への組み込み。
- **最近1年の新機能**
  - Gemini 3（2025/11）、Gemini Agent（Ultra から提供）。
  - **I/O 2026（5/19）**: Gemini 3.5 Flash を初期設定のモデルに。**Gemini Spark**（クラウドの仮想マシンで24時間動く個人エージェント。専用の Gmail アドレスにメールで仕事を頼め、スマホがロック中でも動く）、**Daily Brief**（Gmail、カレンダー、タスクから作る朝のまとめ。AI Plus 以上）、**Neural Expressive** デザイン。https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/ ・ https://techcrunch.com/2026/05/19/google-introduces-gemini-spark-a-24-7-agentic-assistant-with-gmail-integration/
  - **Gemini 4 Argon（2026/10/13 にアプリへ）**: AI Pro / Ultra 向け。40以上のアプリと連携し、macOS 版にコーディング画面を追加。https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/ 。Gemini 4 Neon（11/18）は【未確認】。
  - Pixel で Google アシスタントから Gemini への強制移行（2026/10）に不満の声。https://www.droid-life.com/2026/10/03/pixel-owners-vent-over-forced-switch-from-google-assistant-to-gemini/
- **モバイル版の特徴**: Android では OS に組み込まれている（電源ボタン長押しで起動、画面の内容を共有して質問）。Neural Expressive では、キーボードから離れて浮かぶ錠剤型の入力欄、流れるようなアニメーション、触覚フィードバックを採用。Gemini Live の円形音声ビジュアライザーもテスト中。https://www.androidauthority.com/gemini-neural-expressive-android-app-hands-on-3668985/

### 3-2. デザイン
- アイコンは Google の4色グラデーションの「きらめき（スパークル）」。書体は Google Sans 系【一般公開情報。2026年の書体名は未確認】。
- Neural Expressive の評価は割れている。Fast Company は「長い文字の壁からの脱却」と好意的。Android Authority は「見た目は良いが、道具と添付が『＋』の中にまとめられ、初心者には分かりにくい」「細い書体で使いやすさが後退した」と批判した。Dezeen など建築・デザイン系メディアも取り上げた。https://www.fastcompany.com/91544692/google-gemini-ai-redesign ・ https://androidauthority.com/gemini-new-design-makes-me-worried-future-android-ui-3677170 ・ https://www.dezeen.com/2026/05/19/google-rolls-out-neural-expressive-redesign-of-gemini-ai-tool/
- オンボーディング: Google アカウントでそのまま始められ、登録の手間がほぼない【推測】。これが最大の流通上の強み。

### 3-3. 中身
- 得意: Google のサービスとの統合（受信箱やファイルの中身を最初から知っている）、画像と動画の生成（Nano Banana がバイラルを起こした）、コーディング系のアリーナ（2026/11/22 に Gemini 4 Carbon (High) が1位、1,567点）。https://arena.ai/leaderboard/text/coding?rankBy=models
- 不得意: ハルシネーション（もっともらしい誤答）への不満が最も多い。ベンチマークの AA-Omniscience で誤答率が高いという指摘（開発者フォーラム）。2026年6月の iOS 更新後に評価が3.66から2.87に下がったという報告（集計サイトによる、精度は低い）。記憶の弱さ、チャット履歴が消える不具合。https://discuss.ai.google.dev/t/geminis-performance-gap-between-hype-and-reality/178037 ・ https://www.theregister.com/2026/02/23/gemini_users_say_their_chat/
- 比較記事では「単純な推論では ChatGPT や Claude にまだ劣る」という評価もある（techtarget、上記）。

### 3-4. 料金（米国）
| プラン | 価格 | 備考 |
|---|---|---|
| 無料 | $0 | |
| AI Plus | $4.99/月（2026/6 に $7.99 から値下げ） | 400GB |
| AI Pro | $19.99/月 | 5TB、YouTube Premium Lite つき |
| AI Ultra | $99.99（Pro の5倍）/ $200（Pro の20倍。$250 から値下げ） | 20TB |
出典: https://9to5google.com/2026/06/08/google-ai-plus-price-drop/ ・ https://www.engadget.com/2176060/
→ **ストレージや YouTube と束ねて売る**のが Google だけの武器。

### 3-5. 評価
- App Store（米国）: ★4.72、約220万件（Bitrise、2026/9/9 更新）https://bitrise.io/resources/tools/app-navigator/apps/ios/com.google.gemini
- Google Play: 【未確認】
- G2: 4.4/5 https://www.g2.com/compare/google-gemini-vs-perplexity
- ユーザー数: 月4億（2025/5）→ 6.5億 → 7.5億（2025年第4四半期）→ 9億（I/O 2026）→ 9.5億（2026年第2四半期）→ **10億超（2026/8/11）**。Google 史上最速で伸びた製品。https://blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users/ ・ https://9to5google.com/2026/08/11/gemini-app-1-billion/
- 褒め言葉: 速い、Google 連携が便利、画像が楽しい。
- 不満: ハルシネーション、記憶、Google アシスタントからの強制移行、「＋」に隠れた機能。

### 3-6. 会社と人物
- **Google / Alphabet**。Gemini の基盤モデルは Google DeepMind（CEO は Demis Hassabis。2024年ノーベル化学賞、DeepMind 共同創業者で、元ゲーム開発者・神経科学者）【一般公開情報】。
- **Josh Woodward**: Gemini アプリ、Google Labs、AI Studio の責任者。NotebookLM を育てた人物として知られる【経歴の細部は一般公開情報】。I/O 2026 で Spark を実演し、自分の文体でメールを下書きさせたり、出欠を自動更新される文書にまとめさせたりした。https://gizmodo.com/google-comes-for-openclaw-with-gemini-spark-a-personal-ai-agent-2000760778
- 成長の型: Android、Chrome、Workspace、検索の AI Mode という**既存の流通にすべて組み込む**。そこに Nano Banana のようなバイラルな「型」を重ねる。

### 3-7. 盗めるポイント
- **Daily Brief**: 朝いちばんに「今日やること＋次の一手の提案」を見せ、高評価・低評価で学習させる。
- **メールで頼めるエージェント（Spark 専用の Gmail アドレス）**: 新しい操作を覚えさせない入口。
- **入力欄を浮かせる、触覚フィードバック、なめらかな動き**で「気持ちよさ」を出す。ただし**機能を「＋」の中に隠しすぎない**。
- **ストレージなど生活インフラと束ねる**（自分たちなら、クラウド保存や他の特典とのセット）。

---

## 4. Perplexity（Perplexity AI）

### 4-1. 機能
- **主要機能**: 出典つきの回答エンジン（Ask）、Pro Search、Deep Research、Spaces、Discover（ニュース）、Comet（AI ブラウザ）、Computer（タスク実行エージェント）、ショッピング、Finance。
- **最近1年の新機能**
  - **Comet**: 2025/7 に $200 の Max 会員向けに公開し、2025/10 に全員無料にした。Amazon が買い物エージェント機能をめぐって提訴（2025/11）。https://techcrunch.com/2025/10/02/perplexitys-comet-ai-browser-now-free-max-users-get-new-background-assistant/
  - **Perplexity Computer**: クレジット制のタスク実行機能。2026/3/13 に Pro 全員へ開放。Mac で動く Personal Computer（2026/4〜）、完全ローカル版（2026/11/6）。https://datacamp.com/tutorial/perplexity-computer
  - **Teammates（2026/11/4〜5）**: 「仕事の担当」を任せる常駐エージェント（成長施策の運用、バグの仕分け、指標の監視など）。Slack、GitHub、Linear、Gmail と連携し、エージェント同士で仕事を分担する。最初は Max の Web 版だけ。https://www.perplexity.ai/en-GB/hub/blog/teammates-are-agents-for-complex-ongoing-work
  - **Samsung Galaxy S26 に標準搭載**。「Hey Plex」で呼び出せ、Bixby の裏側でも Perplexity の API が動く。Motorola Razr（2025）にも先に入っていた。https://9to5google.com/2026/02/22/samsung-galaxy-s26-perplexity-integration/
- **モバイル版の特徴**: ログインなしでも検索できる【2026年時点は未確認】。音声で質問でき、Android ではアシスタントに設定できる【未確認】。

### 4-2. デザイン
- ブランドは Smith & Diction（米フィラデルフィア）が担当。ロゴは「カーソル」「アスタリスク（＝出典）」「開いた本（＝知識）」を組み合わせた記号。書体は FK Grotesk / FK Display 系のグロテスク体。https://medium.com/smith-diction/branding-perplexity-ai-70eb2cb2ef48
- 公式カラー: Turquoise #20808D、オフブラック #121516、オフホワイト #FAF8F5。https://www.perplexity.ai/hub/brand
- AI 企業なのに「ロボット感」も「ネオン感」もない、上品で落ち着いたブランドとして評価されている。https://offmenu.substack.com/p/perplexity-the-ai-brand-everyone
- UI: 回答の上に出典カードを並べ、本文に番号つきの引用を入れる型を最初に確立した。これが「信頼できる」という印象の中心にある【推測】。

### 4-3. 中身
- 得意: 調べもの、最新情報、出典の提示。「会話ではなく事実を見つけるための回答エンジン」と評される（techtarget、上記）。
- 不得意: 自前で最先端モデルを訓練しておらず、他社モデル（Claude、GPT、Gemini）を組み合わせて使う。利用上限を超えると**安いモデルに黙って切り替わる**という不満がある。https://www.producthunt.com/posts/perplexity-deep-research
- コンテンツ方針の摩擦: 報道機関との著作権訴訟。News Corp の訴えについて、却下を求めた Perplexity の申し立ては退けられた（検索要約による）。

### 4-4. 料金
| プラン | 価格 | 備考 |
|---|---|---|
| Free | $0 | |
| Pro | $20/月（年払いで約$16.67） | Computer を含む（クレジット制） |
| Max | $200/月（年払い $2,000） | 月1万クレジット、Teammates |
| Enterprise Pro / Max | 約$40 / 約$325（1席あたり） | |
出典: https://suprmind.ai/hub/perplexity/pricing/ ・ https://www.finout.io/blog/perplexity-pricing-in-2026 ・ https://techcrunch.com/2025/07/02/perplexity-launches-a-200-monthly-subscription-plan/

### 4-5. 評価
- App Store（米国）: ★4.84、約43.1万件（Bitrise）https://bitrise.io/resources/tools/app-navigator/apps/ios/ai.perplexity.app
- Google Play: 【未確認】
- G2: 4.5 / Product Hunt: 4.9（82件）/ Trustpilot は低評価が多い（星1が79%という競合サイトの集計。偏りに注意）。https://www.producthunt.com/products/perplexity-ai/reviews ・ https://www.zemith.com/en/learn/perplexity-review.md
- ユーザー: 会社発表で月1億超（Sacra 経由）。アプリ単体の月間アクティブは、Similarweb の推定で2,620万（2025/8）→ 3,790万（2026/2）。インドでは販促キャンペーンの終了後にDLが落ちた。https://sacra.com/research/perplexity
- 褒め言葉: 「出典があるから信用できる」「Google 検索の代わりになる」。
- 不満: **Pro の上限を予告なく削減**（2026年春。会社側は販促コードの不正転売への対策と説明）。「無制限」をうたっていたとして Change.org で請願が出た。https://www.androidauthority.com/perplexity-usage-limits-promo-code-crackdown-3668441/ ・ https://piunikaweb.com/2026/03/09/users-claim-perplexity-pro-downgraded/

### 4-6. 会社と人物
- **Perplexity AI**（2022年創業、サンフランシスコ）。CEO の Aravind Srinivas は IIT Madras 卒、UC Berkeley で博士号、OpenAI / Google Brain / DeepMind で研究した経験がある。共同創業者は Denis Yarats、Johnny Ho、Andy Konwinski【一般公開情報】。
- 考え方: 「最強のモデルを自分で訓練するより、最良のモデルを束ねて最良の体験を作る」。Google の型を借りる（検索 → ブラウザ → 端末への標準搭載）。
- 数字:
  - 年換算の売上: 2025年末の2.32億ドル → **2026/11/16 に10億ドル**（Srinivas 本人の発言。Sacra も同様に推定）。人員は10〜20%しか増やさずに、売上は4〜5倍になった。https://sacra.com/research/perplexity-at-1b-year/ ・ https://dealroom.co/news/173438-perplexity-crosses-1b-annual-run-rate/
  - 評価額: 2026/1 のシリーズE-6で230億ドル。Nvidia などと300億ドル超での調達を交渉中と報道。Forge には2026/11/2 に300億ドルでの F-2 ラウンドの記載あり【一次情報は未確認】。https://fastcompany.com/91600914/maybe-we-were-wrong-about-perplexity ・ https://forgeglobal.com/perplexity_stock
  - IPO: 2028年の計画だったが、2027年第1四半期の申請も否定しないと発言（2026/11、CNBC 経由）。https://inc42.com/?p=580672

### 4-7. 盗めるポイント
- **すべての主張に番号つきの出典を付ける**: 信頼を見た目で伝える。
- **端末メーカーに標準搭載してもらう、専用の呼び出し語を持つ**: ストアでの獲得競争を迂回する流通。
- **エージェントを「タスク」ではなく「役割（担当）」として雇う UI（Teammates）**。
- **反面教師**: 上限を黙って削る、黙って安いモデルに切り替える。これは信頼を一番速く失う。

---

## 5. 比較表

### 5-1. 規模・会社
| | Claude | ChatGPT | Gemini | Perplexity |
|---|---|---|---|---|
| 運営 | Anthropic | OpenAI | Google（DeepMind） | Perplexity AI |
| ユーザー | 月約2.45億〜2.7億（推定） | 週9億超・有料5,000万超 | 月10億超 | 月1億超（自己申告） |
| 年換算の売上 | 470億ドル超（会社全体） | 約240億ドル（月20億ドル × 12）【推測換算】 | ―（Alphabet の一部） | 10億ドル |
| 評価額 | 9,650億ドル（2026/5） | 8,520億ドル（2026/3） | ― | 230億ドル（2026/1）、300億ドル超を交渉中 |
| 顔となる人物 | Dario / Daniela Amodei | Sam Altman / Greg Brockman | Demis Hassabis / Josh Woodward | Aravind Srinivas |

### 5-2. 機能
| | Claude | ChatGPT | Gemini | Perplexity |
|---|---|---|---|---|
| 最新モデル（2026/12） | Opus 5.5 / Fable 5.1 | GPT-6.2 Astra / Sol | Gemini 4 Argon / 3.5 Flash | 他社モデルを選んで使う |
| 先回りエージェント | Duet、Cowork | Pulse、Agent | Spark、Daily Brief | Teammates、Computer |
| 記憶 | ◎（一覧で見えて編集できる） | ○ | △（不満が多い） | △ |
| 画像・動画生成 | ×（ネイティブではない） | ◎ | ◎（Nano Banana / Veo） | ○ |
| 出典の提示 | ○ | ○ | ○ | ◎ |
| 複数人での利用 | Projects 共有 | **グループチャット（20人）** | Workspace 共有 | Spaces |
| 流通の強み | 価値観（安全性） | 先行者の知名度、ブランド＝AI | Android / Chrome / Gmail | Samsung / Motorola の標準搭載 |

### 5-3. デザイン
| | Claude | ChatGPT | Gemini | Perplexity |
|---|---|---|---|---|
| 色 | クリーム＋テラコッタ | 白黒 | Google の4色グラデーション | ターコイズ #20808D ＋オフブラック |
| 雰囲気 | 書斎、知的、温かい | ニュートラル、道具的 | 明るく動きがある（Expressive） | 上品、編集デザイン的 |
| 2026年の刷新 | iOS 26 対応のタブバー（好意的） | デスクトップ統合（大不評）→ モバイル新 UI（オフにできる） | Neural Expressive（評価が割れた） | 大きな刷新は確認できず |
| 始めやすさ | 登録が必須 | ログインなしでも可【未確認】 | Google アカウントで即開始 | ログインなしで検索できる【未確認】 |

### 5-4. 料金（米国、月額）
| 段階 | Claude | ChatGPT | Gemini | Perplexity |
|---|---|---|---|---|
| 無料 | ○ | ○（広告テスト） | ○ | ○ |
| 廉価版 | ― | Go $8（広告つき） | AI Plus $4.99 | ― |
| 標準 | Pro $20 | Plus $20 | AI Pro $19.99 | Pro $20 |
| 上位 | Max $100 / $200、Ultra（価格未確認） | Pro $100〜（$200 / $500 は情報が割れている） | Ultra $99.99 / $200 | Max $200 |

### 5-5. 評価
| | Claude | ChatGPT | Gemini | Perplexity |
|---|---|---|---|---|
| App Store（米国） | 4.72 / 27.9万件 | **4.8 / 1,300万件** | 4.72 / 220万件 | **4.84** / 43.1万件 |
| Google Play | 4.6 / 53.4万件 | 未確認 | 未確認 | 未確認 |
| 褒められる点 | 文章・コーディング・誠実さ | 万能・音声 | 速さ・Google 連携・画像 | 出典・調べもの |
| 不満 | 利用上限 | 広告・性格の揺れ・UI 統合 | ハルシネーション・記憶 | 上限を黙って削る・黙ってモデルを格下げ |

---

## 6. 4つの良いとこ取りをしたらどうなるか

**コンセプト案: 「相棒（バディ）型エージェント ＋ 出典つきの記憶 ＋ みんなで使う」アプリ**【推測・提案】

1. **入口は Gemini と Perplexity から**: ログインなしで最初の1回を体験させる。Android では電源ボタン長押しや呼び出し語で起動し、共有メニューから呼べるようにする。端末メーカーとの提携は、個人開発では難しいので、まず「共有シート」と「ホーム画面ウィジェット」で代わりにする。
2. **毎日の習慣は Gemini の Daily Brief と ChatGPT の Pulse から**: 朝1枚の「今日のカード」を出す。高評価・低評価で育てられる。
3. **信頼は Perplexity と Claude から**: すべての事実に番号つきの出典を付ける。記憶はトピック一覧で見せ、編集・削除でき、センシティブな話題は同意したときだけ保存する。月末に Reflect のような「あなたの1か月」を出す（共有したくなるカード）。
4. **任せる設計は Claude Duet と Perplexity Teammates から**: エージェントを「役割」として雇う（例:「旅行担当」「家計担当」）。**送る・払う・署名する・消す**の操作だけ承認を求める。
5. **広がる仕組みは ChatGPT から**: グループチャットに AI を1人入れ、@で呼ぶ。記憶は各自に閉じる。友達を招くことが、そのまま新規獲得になる。
6. **楽しさは Gemini から**: Nano Banana のような「真似したくなる1つの型」を用意する。Neural Expressive の、浮かぶ入力欄、触覚フィードバック、なめらかな動きを取り入れる。
7. **ブランドは Claude と Perplexity から**: AI らしいネオンを避け、温かく上品な配色にする。価値観（プライバシー、安全）をはっきり言う。
8. **料金は4社の共通の型に乗りつつ、不満を逆手に取る**: 無料 → 低価格 → 標準の3段階。**残りの利用枠を常にメーターで見せ、上限の変更は事前に通知し、モデルを格下げするときは必ず表示する**。4社すべてに共通する最大の不満を、こちらの差別化の柱にできる。
9. **避けるべきこと（反面教師）**: 多機能を1画面に詰め込む（ChatGPT のデスクトップ版）、機能を「＋」に隠す（Gemini）、上限を黙って削る（Perplexity / Claude）、性格を急に変える（ChatGPT）。

---

## 7. 未確認・追加調査の候補
- ChatGPT、Gemini、Perplexity の Google Play の評価と件数（play.google.com がこの環境から開けない）。
- Claude Ultra の価格、ChatGPT Pro の階層（$100 / $200 / $500）の公式な確定値。
- Gemini 4 Neon（2026/11/18）の真偽。
- 各アプリのオンボーディング画面の実機での確認（ログインなしで使えるか、最初の画面の構成）。実機の画面録画で確かめたい。
- Reddit / X の一次投稿（今回は報道経由の間接情報のみ）。
- 補足: Firecrawl はキーなしの日次上限に達した。続けて使うには API キーの設定が必要（https://firecrawl.dev/k/z8pex5vk495c）。
