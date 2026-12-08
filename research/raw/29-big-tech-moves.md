# 29. 大手（Google・Samsung・Apple・OpenAI・Anthropic・Meta）の2025〜2026年の発表と次の一手

調査日: 2026-12-08 / 担当: 大手の動き・乗れる新API・大手の隙間
対象: 全プラットフォーム（iOS・Android・Web）。※Androidは利用者の端末という位置づけ

> 注意: 公式ページの多くはこの環境から直接取得できなかった（apple.com / blog.google / android-developers.googleblog.com / techcrunch / 9to5google は名前解決エラー）。developer.android.com は取得できた。それ以外は検索結果の要約とURLに基づく。数字・日付が出典間で食い違うものは「出典で食い違い」と書いた。【推測】は私の推測、【未確認】は一次情報で確かめられなかったもの。

---

## 1. 要点5行

1. **大手はみんな「OSにAIエージェントを入れて、アプリを“道具”としてAIに呼ばせる」方向に動いている。** Android の AppFunctions（端末内のMCP）、Apple の App Intents と Siri AI、ChatGPT の Plugin（Apps SDK）、MCP Apps 標準が同じ形をしている。
2. **ただし、他のアプリを呼んで組み合わせる権限は大手のアシスタントだけが持っている。** Android では他のアプリの AppFunctions を呼ぶ権限が「認可されたシステムアシスタント」だけに渡される。サードパーティは呼ばれる側にしかなれない。
3. **端末内で動く無料の小さいAIが使えるようになった。** Gemini Nano 4（ML Kit Prompt API）と Apple Foundation Models により、サーバ代なしでオフラインかつ非公開に要約・分類・構造化出力ができる。ただし対応機種には差がある。
4. **大手は「先回りして動くAI」に何度も挑んで、まだうまくいっていない。** ChatGPT は Pulse を終了して予定タスクへ移し、グループチャットも新規作成を止め、Instant Checkout は事実上縮小した。Magic Cue は Proactive Assistance に改名された。「通知の束を作るAI」より「生活の流れに溶ける体験」が空いている。
5. **これから広がる表示面は通知・ステータスバー・メガネ・車。** Live Updates（Android 16/17、意味で色分けする Semantic color）、Android Halo、Android XR／Meta Ray-Ban Display の開発者向けツール、CarPlay 上の Claude・Gemini が出そろい、「画面を開かないで使うアプリ」に乗れる場所が増えた。

---

## 2. 各社の発表と動き（具体例）

### Google（Android / Gemini / Pixel / Chrome / XR）

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| G1 | **Android 17（API 37）正式版** | 2026年6月（Android Developers Blog "Android 17 is here"） | Handoff API（端末をまたいで作業を続ける。アプリからアプリ、またはアプリからWebへ）、Live Update の Semantic color（安全=緑、注意=橙、危険=赤、情報=青）、システムの連絡先ピッカー、EyeDropper API（画面キャプチャ権限なしで画面上の色を取る）、Assistant 専用の音量ストリーム、ECH（通信先の名前を暗号化）、UWB DL-TDoA（屋内測位）、Advanced Protection Mode を検知するAPI、ProfilingManager の異常検知トリガー | https://developer.android.com/about/versions/17/features |
| G2 | **AppFunctions（「端末内のMCPサーバ」）** | 2026年2月にブログで詳しく説明。I/O Connect '26 でも解説。現在も実験的プレビュー | アプリの機能を Kotlin のアノテーションで「AIが使える道具」として公開する。Gemini から使うには Connected Apps Platform の開発者プレビューへの申請が必要。**他のアプリの関数を見つけて呼ぶには特権権限 EXECUTE_APP_FUNCTIONS が要り、システムアシスタントにしか与えられない。** Android 16 以上が対象。Samsung Gallery が Gemini 連携の例として挙がっている | https://developer.android.com/ai/appfunctions / https://android-developers.googleblog.com/2026/02/the-intelligent-os-making-ai-agents.html |
| G3 | **Google I/O 2026（5月19日）** | 2026年5月 | Gemini 3.5 Flash を全員に提供。Gemini アプリを「Neural Expressive」デザインに刷新。Android Halo（AIエージェントの状況をステータスバーに出す）。Android Auto に Gemini を組み込み、声で食事を注文できる。Android XR のオーディオグラスは秋に発売予定。「Gemini Intelligence」をウォッチ・車・メガネ・ノートPCへ広げる（ブランド名の正確さは【未確認】） | https://www.macrumors.com/2026/05/19/google-io-2026-roundup/ / https://www.engadget.com/2171038/everything-announced-at-android-show-google-io-2026/ |
| G4 | **Android Halo** | I/O 2026 でプレビュー。Android 17 系で年内予定 | エージェントは「指定したアプリに結びついたコンテナ」の中で動き、ステータスバーに縮んで進み具合を見せたり入力を受けたりする。エージェントはコンテナの外に出られない。サードパーティ向けの Halo API も検討中（二次情報） | https://www.androidauthority.com/google-android-halo-details-3683294/ / https://techorijin.com/2026/08/11/android-halo-explained-how-it-tracks-your-ai-agent/ |
| G5 | **ML Kit GenAI Prompt API（Gemini Nano 4）** | 2025年10月にアルファ版、2026年7月に Nano 4 と構造化出力 | 端末内でマルチモーダルの指示を送れる。オフラインで動き、データは端末に残る。音声認識APIもある。高機能版は Pixel 10 などに限られ、基本モードは API 31 以上の多くの端末で使える | https://developer.android.com/blog/posts/ml-kit-s-prompt-api-unlock-custom-on-device-gemini-nano-experiences / https://android-developers.googleblog.com/2026/07/android-on-device-inference.html |
| G6 | **Pixel 11（Made by Google 2026）** | 2026年8月（12日か13日かで出典が食い違い） | Magic Cue を Proactive Assistance に改名。Gemini が40以上のアプリをまたいで複数手順の作業をこなす。Rambler（話し言葉をその場で整える口述筆記）。Magic Capture（約400フレームを合成）。手話をテキストにする機能を端末内で実行。開いているアプリの中に提案カードを出す | https://techcrunch.com/2026/08/12/pixel-11-has-few-hardware-changes-and-more-gemini/ / https://www.techrepublic.com/article/news-google-pixel-11-ai-features-gemini/ |
| G7 | **Gemini in Chrome の auto browse（Android）** | 5月12日に予告、8月18日に米国で一般提供 | Chrome がWeb上の作業を代わりに進める（例: 駐車場の予約、定期注文の変更）。購入の前には確認を求める。米国の AI Pro / Ultra 加入者のみ。実験的な機能 | https://blog.google/products-and-platforms/products/chrome/gemini-in-chrome-android-auto-browse/ / https://9to5google.com/2026/08/18/gemini-chrome-android-us/ |
| G8 | **Gemini アプリ（2026年11月）** | 2026年11月 | Tasks in Gemini（電話や支払いを代行する）が日本を含む6か国で無料に。Mac 版で computer use を開始（11月19日）。Memory summary で「AIが自分について覚えていること」を見て直せる。Gemini 4 系（Carbon・Neon・Hydrogen）。CarPlay に対応。モデル名などは二次情報を含み【一部未確認】 | https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/ / https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/ |
| G9 | **Android 16 の Live Updates（進み具合を見せる通知）** | I/O 2025 で発表 | 配達・配車・ナビの進み具合を ProgressStyle の共通テンプレートで表示。Maps、Waymo、Uber Eats が先行。Wear OS への展開は2026年後半の予定 | https://www.macrumors.com/2025/05/13/android-16-live-activity-copy/ / https://9to5google.com/2025/05/20/android-16-live-updates-demo-maps-uber/ |
| G10 | **Android XR SDK（Developer Preview 4）とメガネ** | I/O 2026 | ディスプレイ付きとオーディオのみ、両方のメガネ向けAPI（Jetpack Projected と Glimmer UI）。Android Studio にエミュレータがある。XREAL Project Aura、Samsung、Warby Parker、Gentle Monster と組む。ディスプレイ付きメガネが2026年か2027年かは出典で食い違い | https://9to5google.com/2025/12/08/android-xr-glasses-displays-2026/ / https://byteiota.com/android-xr-glasses-at-i-o-2026-sdk-is-ready-to-use/ |

### Samsung

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| S1 | **Galaxy S26 と One UI 8.5** | Unpacked は2026年2月25日、発売は3月11日 | **Bixby・Gemini・Perplexity の3つのAIを並べて使える**（Perplexity はプリインストール。ブラウザにも統合）。複数のエージェントが連携する例として「Perplexity で調べた店を Gemini が予約する」が報じられた。Bixby は「やりたいこと」を言えば設定を変えられる | https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet / https://www.neowin.net/news/every-ai-feature-samsung-announced-at-galaxy-unpacked-2026/ |
| S2 | **One UI 8.5 の AI 機能** | 2026年3月〜（旧機種には5月から） | 着信スクリーニング（知らない番号にAIが出て用件を要約する）。Now Nudge（キーボードで、入力中の内容に合う行動を提案する）。Notification Highlights（長い通知を要約し、優先順位をつける）。AI Select。Photo Assist。Creative Studio | https://www.sammobile.com/news/every-new-and-improved-ai-feature-galaxy-s26-users-will-try / https://www.bgr.com/2159769/samsung-update-one-ui-8-5-ai-features-old-phones/ |

### Apple

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| A1 | **iOS 26 の Apple Intelligence** | 2025年6月発表、9月提供 | AirPods の Live Translation（対面会話の翻訳。日本語には年内に対応予定）。画面全体に Visual Intelligence を使い、チラシの予定を1タップでカレンダーに入れる。**Foundation Models framework で、どのアプリも端末内のモデルを使える** | https://www.apple.com/newsroom/2025/09/new-apple-intelligence-features-are-available-today/ / https://developer.apple.com/ios/whats-new |
| A2 | **WWDC 2026（6月8日）: Siri AI と iOS 27** | 2026年6月 | 作り直された Siri AI（メール・メッセージ・写真の文脈を使い、アプリをまたいで操作する）。Apple Foundation Models と Gemini を使うと報じられている。言葉で説明するとショートカットを作る。Safari のタブを自動で整理。Visual Intelligence をカメラに統合 | https://www.apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/ / https://www.engadget.com/2189698/everything-announced-at-apples-wwdc-2026-keynote/ |
| A3 | **開発者向け: Foundation Models の拡張と App Intents** | WWDC 2026 | 1つの Swift API で複数のモデルから選べる（Apple の公式セッション）。第三者のモデル（Claude や Gemini）を差し込める LanguageModel プロトコル、画像入力の対応は二次情報で【未確認】。Siri とつながる入口は App Intents。SiriKit が非推奨になったという話は【未確認】 | https://developer.apple.com/videos/play/wwdc2026/382/ / https://dev.to/malik_chohra/wwdc-2026-app-intents-foundation-models-and-what-rn-devs-should-ship-3o8a |
| A4 | **Siri AI の提供状況** | 2026年9月14日に iOS 27 と同時にベータ提供 | 英語のみのベータ。日本語は「来月」または「10月」に対応と案内されたが、実際に来たかは【未確認】。ウェイトリスト制とする報道がある。EU では DMA のため提供されない。**サードパーティのアプリとの広い統合は2027年春の見込み**（Macworld） | https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/ / https://www.macworld.com/article/2986799/ios-27-features-compatiblity-siri-ai-updates.html |
| A5 | **日本のスマホ新法（MSCA）への対応** | 2025年12月 | 日本で代替アプリストアを使えるようにした。ブラウザと検索エンジンの選択画面、ナビアプリの既定を変える設定を追加。App Store 外で配る場合の手数料は5%。音声アシスタントの既定を選べるようになったかは【未確認】 | https://www.apple.com/newsroom/2025/12/apple-announces-changes-to-ios-in-japan/ |

### OpenAI

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| O1 | **アプリ（Apps SDK）から Plugin Directory へ** | 2025年12月にアプリの申請受付を開始。2026年7月9日に Plugin Directory へ置き換え（二次情報） | ChatGPT の中で動く第三者アプリ（MCP ベース）。Plugin はアプリ・スキル・テンプレートをまとめたもの | https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/ / https://kompozy.io/news/chatgpt-apps-and-automations |
| O2 | **Pulse の終了と Scheduled Tasks への移行** | 2026年6月17日に告知 | 「AIが毎朝自動で選んで届ける」形から「ユーザーが決めた予定タスク」へ戻した | https://www.cloudspress.com/chatgpt-pulse-was-openais-proactive-ai-assistant-what-replaced-it/ （二次情報） |
| O3 | **グループチャットの新規作成を停止** | 2026年7月9日から | Web・iOS・Android でグループチャットを新しく作れなくなった（既存のものは使える） | https://help.openai.com/en/articles/6825453-chatgpt-release-notes |
| O4 | **Instant Checkout の縮小** | 2025年9月に開始、2026年3月に後退（二次情報） | 購入は加盟店のサイトやアプリで完了させる方針に変わった | https://www.digitalapplied.com/blog/ai-agentic-commerce-discover-in-ai-buy-on-site-2026 / https://www.prnewswire.com/news-releases/instacart-app-launches-in-openai-chatgpt--first-company-to-offer-new-instant-checkout-app-experience-302635106.html |
| O5 | **ChatGPT Work（「スーパーアプリ」）と GPT-6** | 2026年7月9日（Reuters）。GPT-6 の時期は出典で食い違い | ChatGPT と Codex を合わせ、文書・スライド・サイトを作るエージェント。Claude Cowork の対抗と位置づけられている。GPT-6 Sol と Luna を提供（OpenAI 公式ページ） | https://www.investing.com/news/stock-market-news/openai-launches-chatgpt-work-4784651 / https://openai.com/index/introducing-gpt-6-sol-and-luna/ |
| O6 | **Jony Ive と組んだハードウェア** | 未発売 | 画面のないデバイス（ドーナツ形やスピーカーといった説がある）。裁判所への提出書類では「2027年2月末より前には出荷しない」。2026年11月に「年内に出荷開始」とする中国報道もあるが【未確認】。**電話（iPhone）では取れないデータを取りたい**という動機が語られている（Tony Fadell の発言を二次情報で確認） | https://macdailynews.com/2026/01/21/openais-jony-ive-designed-always-listening-ai-device-on-track-for-late-2026/ / https://wisevoter.com/world/us/2026/11/26/openai-hardware-device-iphone-data-limits / https://www.kucoin.com/news/flash/openai-s-first-ai-hardware-may-begin-shipping-by-year-end |

### Anthropic（Claude）

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| C1 | **健康データとの連携（ベータ）** | 2026年1月20日（公式Xの投稿） | Apple Health（iOS）、Health Connect（Android）、HealthEx、Function Health。米国・有料プランに限るという話は二次情報 | https://x.com/claudeai/status/2013754136265621952 |
| C2 | **MCP Apps（OpenAI と共同の公式拡張）** | 2026年1月26日 | ツールがUI（ui://）を返し、ホストがサンドボックスの iframe に表示する。会話の中で動く小さなアプリの標準。Claude の Web とデスクトップで対応 | https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/ |
| C3 | **モバイルの CarPlay 音声、複数アカウント、横並び表示** | 2026年10月 | iPhone の CarPlay で音声モードが使える。複数のアカウントを切り替えられる。生成物を会話の横に表示。33言語に対応 | https://www.techcityauthority.com/2026/10/anthropic-claude-mobile-apps-carplay-voice-side-by-side-languages.html |
| C4 | **モバイルアプリの刷新（4つのタブ）** | 2026年11月20〜21日 | 下部タブにチャット・プロジェクト・コード・アーティファクト。スマホから自分の端末を選んでコードのセッションを始められる | https://news.sulat.com/2026/11/21/claude-mobile-app-redesign/ |
| C5 | **Android でメッセージ・カレンダー・アラーム・地図と連携** | 2026年5月とされる（二次情報、【未確認】） | 端末の機能を呼び出す連携 | https://claudemaster.net/features/mobile-specific-features |

### Meta（参考: 大手のメガネ）

| # | 発表・動き | 時期 | 中身 | 出典 |
|---|---|---|---|---|
| M1 | **Ray-Ban Display を開発者に公開（プレビュー）** | 2026年5月14日 | Device Access Toolkit で iOS・Android アプリから表示・カメラ・マイク・スピーカーを使える。HTML/JS で作る Web アプリでも動く。Neural Band のジェスチャー入力。シミュレータあり。一般公開の時期は未定 | https://wearables.developer.meta.com/docs/develop/dat/display-overview/ / https://www.ghacks.net/2026/05/18/meta-opens-ray-ban-display-glasses-to-third-party-developers-through-wearables-toolkit/ |

具体例の数: Google 10、Samsung 2、Apple 5、OpenAI 6、Anthropic 5、Meta 1。合計29件。

---

## 3. 見えたパターン

### 3-1. 大手の動き方の共通点
- **アプリは「AIが呼ぶ道具」になる。** AppFunctions、App Intents、ChatGPT の Plugin、MCP Apps がそろった。アプリの画面を開いてもらうより、**AIから呼ばれる関数と、会話の中に出る小さなUI**が新しい入口になる。
- **ただし、組み合わせて操作する役（オーケストレータ）は大手が自分で持つ。** Android では他のアプリの関数を呼べるのは特権を持つシステムアシスタントだけ（G2）。Apple でも、サードパーティのアプリと Siri AI の広い統合は2027年春の見込み（A4）。**サードパーティは呼ばれる側として作るのが現実的**。
- **大手は「1つのAIで全部やる」形をやめつつある。** Samsung は3つのAIを並べ（S1）、Apple は Gemini と組み、Foundation Models で複数のモデルを選べるようにした（A3）。ユーザーはこれから**いくつものAIを使い分けることになる**。
- **「先回りするAI」は大手でもまだうまくいっていない。** Pulse の終了（O2）、Magic Cue の改名（G6）、グループチャットの停止（O3）、Instant Checkout の後退（O4）。**勝手に届く要約は使われ続けない**。ユーザーが自分で決めた予定タスクに戻っている。
- **画面以外の表示面が増えた。** Live Updates の Semantic color（G1）、Halo（G4）、メガネ（G10・M1）、CarPlay（C3・G8）、オーディオグラス。

### 3-2. 大手の隙間（まだやっていないこと）
1. **複数のAIやエージェントをまたいだ管理。** Halo は「どのエージェントが何をしているか」を見せるが Android 内に限られる。Gemini・ChatGPT・Claude・Perplexity が別々に動いている全体を見渡す場所がない。
2. **人と人をつなぐAI。** ChatGPT はグループチャットから撤退した。大手のAIは1人のユーザーとAIのやり取りに偏っていて、家族・友達・サークルで共有する場は空いている（【推測】大手は扱いにくい領域）。
3. **国をまたいだ体験。** auto browse は米国と英語のみ、Siri AI はまず英語のみ、Claude の健康連携も米国中心。**日本語や日本の生活（交通・行政・支払い）に合わせた、すぐ動く体験**は手薄。
4. **iOS と Android の両方で使える連携。** Handoff は Android どうし、Apple の連続性は Apple 製品どうしで閉じている。両方を持つ家庭や職場で、端末をまたいで作業を続ける仕組みがない。
5. **AIの記憶をユーザーが持ち歩くこと。** Gemini の Memory summary（G8）など、記憶は各社の中に閉じ込められている。ユーザーが自分で持ち、AIを乗り換えても使える記憶はない。
6. **端末内AIを「毎日少しずつ」使う体験。** 大手は Nano や Foundation Models を作業の効率化に使っている。遊び・習慣化・ゲームに使う例は少ない（【推測】）。

### 3-3. 乗れる新API（使える度合い）
| API | 対象 | 使える度合い | 使い道 |
|---|---|---|---|
| AppFunctions | Android 16 以上 | 自分のアプリの中では今すぐ。Gemini から呼ばれるには申請が必要 | Gemini から「〜して」と頼まれたとき、自分のアプリが実行される |
| ML Kit Prompt API / Gemini Nano 4 | Android（高機能版は一部の機種） | ベータ | オフラインで動く、非公開の要約・分類・構造化 |
| Apple Foundation Models | iOS 26/27 | 正式版 | 端末内LLMで生成・ツール呼び出し。サーバ代が0円 |
| App Intents（Siri・ショートカット・Spotlight） | iOS | 正式版 | Siri AI から呼ばれる入口 |
| Live Updates と Semantic color | Android 16/17 | 正式版 | ロック画面・ステータスバーで進み具合と「安全/注意/危険」を見せる |
| Handoff API | Android 17 | 正式版 | スマホからタブレット・PCへ作業を引き継ぐ |
| EyeDropper API | Android 17 | 正式版 | 画面上のどこからでも色を取れる（現実世界の色集め、デザインなど） |
| 連絡先ピッカー | Android 17 | 正式版 | 連絡先の全件を読む権限なしで「この人を招待」できる |
| UWB DL-TDoA | Android 17 | 正式版（UWB を積んだ機種） | 屋内で位置を測る（展示会、宝探しなど） |
| MCP Apps / ChatGPT Plugin | Web（Claude・ChatGPT） | 正式版 | 自分のサービスを、他社AIの会話の中に小さなUIとして出す |
| Android XR SDK DP4 / Meta Device Access Toolkit | メガネ | プレビュー | スマホアプリをメガネに広げる。視界に出すHUDや音声の案内 |
| Health Connect / HealthKit | 両方 | 正式版 | 健康データの入口。Claude も読める |

---

## 4. 良いとこ取りアイデアの種（8個）

1. **AIたちの管制塔（どのAIでも使える Halo）**: Gemini・ChatGPT・Claude・Perplexity に頼んだことと、その結果を1か所の Live Update やウィジェットで追う。「誰に何を頼んで、いまどうなっているか」を見える化する。Halo の考え方と、Samsung がAIを複数並べた方針の上に乗る。iOS は Live Activities、Android は Live Updates で作れる。
2. **持ち運べる自分の記憶**: 好み・制約・家族構成などを端末内に保存し、ユーザーが選んだ分だけ各AIに渡す（MCP サーバとしても AppFunctions としても公開する）。どのAIに乗り換えても自分の文脈がついてくる。Gemini の Memory summary を、ユーザーが持てる形にした発想。
3. **「呼ばれる専門」の小さいアプリ**: 画面はほとんど作らず、AppFunctions・App Intents・MCP Apps として「家計簿に記録」「ゴミの日を調べる」などの関数だけを公開する。Gemini・Siri・Claude のどこから頼まれても動く。大手がオーケストレータを握る流れを逆に使う。
4. **人と人のための共有AI（家族・友達）**: ChatGPT がやめたグループの場を、端末内AIで非公開のまま作る。共有の買い物リストや予定のすり合わせを、連絡先ピッカー（全件の権限なし）で招待して始める。ロック画面の Live Update に「みんなの返事待ち」を出す。
5. **日本の生活向けの「先回り」を、ユーザーが自分でON/OFFする**: Pulse が失敗した点（勝手に届く）を避け、「終電・ゴミの日・振込期限」のようにルールをユーザーが1タップで選ぶ予定タスクにする。危険・注意・安全を Semantic color で通知に色分けする。
6. **iOS と Android をまたぐ Handoff**: Android 17 の Handoff と、iOS のユニバーサルリンクや Web への引き継ぎを組み合わせる。家族の iPhone と自分の Android の間で、読みかけ・書きかけ・地図をそのまま渡す。大手がそれぞれ自社製品の中だけで閉じている隙間。
7. **端末内AIで遊ぶ毎日のゲーム**: Nano 4 や Foundation Models を使い、通信もサーバ代もかけずに毎日新しいお題・物語・クイズを作る。EyeDropper で「今日の色を集める」、UWB で屋内の宝探しのように、Android 17 の新しいAPIと合わせて遊ぶ。
8. **メガネとスマホを両方使う「見ないで済む」案内**: Meta の Device Access Toolkit と Android XR SDK の両方に対応し、乗り換え・料理・作業の手順を視界の端や音声で出す。スマホ側は Live Updates と同じ状態を保つ。CarPlay・Android Auto の音声対応も同じ骨組みで作れる（【推測】メガネの普及は2027年以降）。

---

## 5. 出典URL一覧

### Google / Android
- https://developer.android.com/about/versions/17/features （Android 17 の新機能。直接取得して確認）
- https://developer.android.com/blog/posts/android-17-is-here?hl=en
- https://android-developers.googleblog.com/2026/06/Android-17.html
- https://android-developers.googleblog.com/2026/02/the-first-beta-of-android-17.html
- https://developer.android.com/ai/appfunctions （AppFunctions。直接取得して確認）
- https://android-developers.googleblog.com/2026/02/the-intelligent-os-making-ai-agents.html
- https://9to5google.com/2026/02/25/android-appfunctions-gemini/
- https://developer.android.com/blog/posts/ml-kit-s-prompt-api-unlock-custom-on-device-gemini-nano-experiences
- https://android-developers.googleblog.com/2026/07/android-on-device-inference.html
- https://www.macrumors.com/2026/05/19/google-io-2026-roundup/
- https://www.engadget.com/2171038/everything-announced-at-android-show-google-io-2026/
- https://9to5google.com/2026/05/19/google-io-2026-news/
- https://www.androidauthority.com/google-android-halo-details-3683294/
- https://www.androidauthority.com/android-halo-status-bar-icon-settings-apk-teardown-3686316/
- https://techorijin.com/2026/08/11/android-halo-explained-how-it-tracks-your-ai-agent/
- https://techcrunch.com/2026/08/12/pixel-11-has-few-hardware-changes-and-more-gemini/
- https://www.techrepublic.com/article/news-google-pixel-11-ai-features-gemini/
- https://blog.google/products-and-platforms/products/chrome/gemini-in-chrome-android-auto-browse/
- https://9to5google.com/2026/08/18/gemini-chrome-android-us/
- https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/
- https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/
- https://www.macrumors.com/2025/05/13/android-16-live-activity-copy/
- https://9to5google.com/2025/05/20/android-16-live-updates-demo-maps-uber/
- https://9to5google.com/2025/12/08/android-xr-glasses-displays-2026/
- https://byteiota.com/android-xr-glasses-at-i-o-2026-sdk-is-ready-to-use/

### Samsung
- https://news.samsung.com/uk/galaxy-unpacked-2026-a-first-look-at-the-galaxy-s26-series-samsungs-most-intuitive-ai-phone-yet
- https://www.neowin.net/news/every-ai-feature-samsung-announced-at-galaxy-unpacked-2026/
- https://www.sammobile.com/news/every-new-and-improved-ai-feature-galaxy-s26-users-will-try
- https://www.bgr.com/2159769/samsung-update-one-ui-8-5-ai-features-old-phones/

### Apple
- https://www.apple.com/newsroom/2025/09/new-apple-intelligence-features-are-available-today/
- https://developer.apple.com/ios/whats-new
- https://www.apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/
- https://www.engadget.com/2189698/everything-announced-at-apples-wwdc-2026-keynote/
- https://developer.apple.com/videos/play/wwdc2026/382/
- https://dev.to/malik_chohra/wwdc-2026-app-intents-foundation-models-and-what-rn-devs-should-ship-3o8a
- https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/
- https://www.macworld.com/article/2986799/ios-27-features-compatiblity-siri-ai-updates.html
- https://www.techtimes.com/articles/327504/20260914/ios-27-launches-today-siri-ai-requires-waitlist-not-just-compatible-iphone.htm
- https://www.apple.com/newsroom/2025/12/apple-announces-changes-to-ios-in-japan/

### OpenAI
- https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/
- https://kompozy.io/news/chatgpt-apps-and-automations
- https://www.cloudspress.com/chatgpt-pulse-was-openais-proactive-ai-assistant-what-replaced-it/
- https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- https://www.digitalapplied.com/blog/ai-agentic-commerce-discover-in-ai-buy-on-site-2026
- https://www.prnewswire.com/news-releases/instacart-app-launches-in-openai-chatgpt--first-company-to-offer-new-instant-checkout-app-experience-302635106.html
- https://www.investing.com/news/stock-market-news/openai-launches-chatgpt-work-4784651
- https://www.engadget.com/2211869/openai-releases-chatgpt-work-tool-macos-windows-web-plans/
- https://openai.com/index/introducing-gpt-6-sol-and-luna/
- https://macdailynews.com/2026/01/21/openais-jony-ive-designed-always-listening-ai-device-on-track-for-late-2026/
- https://wisevoter.com/world/us/2026/11/26/openai-hardware-device-iphone-data-limits
- https://www.kucoin.com/news/flash/openai-s-first-ai-hardware-may-begin-shipping-by-year-end

### Anthropic / MCP
- https://x.com/claudeai/status/2013754136265621952
- https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/
- https://www.techcityauthority.com/2026/10/anthropic-claude-mobile-apps-carplay-voice-side-by-side-languages.html
- https://news.sulat.com/2026/11/21/claude-mobile-app-redesign/
- https://claudemaster.net/features/mobile-specific-features

### Meta
- https://wearables.developer.meta.com/docs/develop/dat/display-overview/
- https://developers.meta.com/wearables/faq/
- https://www.ghacks.net/2026/05/18/meta-opens-ray-ban-display-glasses-to-third-party-developers-through-wearables-toolkit/
