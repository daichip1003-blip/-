# 02 Androidでしかできないこと（iOSにない武器）調査メモ

- 担当視点: Android固有の機能（IME / オーバーレイ・バブル / ユーザー補助 / 通知リスナー / 共有シート / QSタイル / ウィジェット・ランチャー / デフォルトアプリ / 常駐サービス / 端末内AI / Android 15〜18の新API）
- 調査日: 2026-12-08
- 表記ルール: **【事実】** は出典あり。**【推測】** は筆者の解釈。**【未確認】** は裏が取れなかったもの。
- 調査上の制約: support.google.com（Play ポリシー本文）と developers.google.com（ML Kit）はこの環境から直接取得できなかった。Play ポリシーの文言は検索結果に出た抜粋（Google 公式ページのスニペット）と二次報道からの引用で、本文の全文は読めていない。調査の途中で Web 検索の上限にも達したため、Simeji の数字、iOS 26 との差分、Android 17 のバブル API は調べ切れていない（下の「未確認リスト」に記載）。

---

## 1. 要点（5行）

1. Android 固有の「強い武器」は今も ①ユーザー補助（画面を読んで操作する）、②オーバーレイ・バブル、③通知リスナー、④IME、⑤デフォルトアプリ差し替え（アシスタント・電話・SMS・ランチャー）、⑥Live Updates・ウィジェット。ただし①はPlayで最も厳しく、「AIエージェントが自律的に計画・実行する用途」は明文で禁止された（2025年10月の改訂）。
2. Google はエージェントの正規ルートを **AppFunctions（端末内のMCP）** と **Gemini の UI 自動化** に寄せている。他アプリの AppFunctions を呼ぶ権限 `EXECUTE_APP_FUNCTIONS` は「承認済みのシステムアシスタント」だけに与えられる。つまりサードパーティが「何でもやるエージェント」を作る道は、Play の規約上ほぼ塞がっている。
3. 残っている大きな余地は「**呼ばれる側**」（自分のアプリを AppFunctions で公開する）、「**端末内 Gemini Nano**」（Prompt API。ただしアプリが前面にあるときだけ使える）、「**Live Updates・ロック画面ウィジェット・車載ウィジェット**」のような新しい表示面。どれも採用アプリがまだ少ない。
4. 成功例の型は「OS のすき間を埋めるユーティリティ」（Truecaller、KWGT 1,000万DL超、ScreenZen 100万DL超、dynamicSpot、Tasker/MacroDroid）。Nova Launcher は2025年9月に開発終了し、ランチャー市場の座がひとつ空いた。
5. 逆風もある。Android 17/18 で、バックグラウンド起動・音声・メモリの制限、SMS の OTP 遅延、ローカルネットワーク権限などが強化された。さらに 2026年9月から（世界展開は2027年）開発者認証が必須になる。「常駐して何でも見張る」型は年々作りにくく、**ユーザーが始める・目に見える・その場で完結する**設計が前提になっている。

---

## 2. 機能ごとの解説・成功例・規約上の注意

### 2-1. ユーザー補助サービス（AccessibilityService）
- **できること**: 他アプリの画面の内容（ビュー階層）を読む、タップやスクロールなどの操作を代わりに行う、前面アプリを検知する。iOS には、サードパーティに同等の権限を開放する仕組みはない。
- **成功例**
  - **ScreenZen**（アプリ制限・開く前に一呼吸おかせる）: Play の掲載ページによると、Web サイトのブロックにユーザー補助権限を使う。「開くのを遅らせる」「スクロールを中断する」などの機能があり、ダウンロード数は100万超【事実】。https://play.google.com/store/apps/details?id=com.screenzen
  - **dynamicSpot**（iPhone の Dynamic Island 風ポップアップを Android で再現）: 開発者は「フローティングのポップアップ表示に AccessibilityService API を使う」と開示している【事実】。オーバーレイ権限も併用。Pro 版は約5ドルの買い切り【事実：PopSci / Android Authority】。総ダウンロード数は【未確認】。
  - 一般論として、Android のアプリブロッカーは「ユーザー補助か使用状況アクセスで前面アプリを監視し、自前の画面を被せる」という作りになっている【事実：DEV Community の解説記事】。
- **規約（Google Play）**
  - `isAccessibilityTool=true` を宣言できるのは、障害のある人の端末利用を助けるために作られたサービスに限られる。ウイルス対策、自動化ツール、アシスタント、監視アプリ、クリーナー、パスワードマネージャー、ランチャーは**対象外**の例として挙げられている【事実：Play ポリシーページの検索スニペット】。
  - 宣言しないアプリは、User Data ポリシーに沿った「目立つ開示と同意」を**アプリ内で**行い、Play Console で宣言フォームを提出する必要がある【事実：同上】。
  - **「アプリが自律的にアクションや判断を開始・計画・実行できるような Accessibility API の使い方は厳しく禁止」**。2025年10月の改訂で、既存ルールの「明確化」として書き加えられた【事実：Play ポリシーページのスニペット】。→ ユーザー補助で動く AI エージェントは Play では出せないと考えるべき。
  - Android 17 では CJKV（日中韓越）の IME 入力についてユーザー補助イベントが拡張された（変換候補を選んだかどうかを読み上げに伝えられる）【事実】。

### 2-2. オーバーレイ（SYSTEM_ALERT_WINDOW）・バブル
- **できること**: 他アプリの上に常に浮かぶ UI（フローティングボタン、字幕、翻訳レンズ、タイマーなど）を出せる。iOS では PiP 以外に出す手段がない。
- **成功例**: dynamicSpot（上記）、Messenger のチャットヘッド（会話バブル API の元祖）。
- **制限**: Android 15 以降を対象にしたアプリでは、オーバーレイ権限を持っていても「**オーバーレイが実際に表示されている**」ときしかバックグラウンドからフォアグラウンドサービスを起動できない【事実】。Android 17 では、バックグラウンドからのアクティビティ起動（BAL）の制限が IntentSender にも広がった【事実】。
- **Bubble Anything（どのアプリでもバブル化）**: Android 15 QPR / 16 のベータのコードから見つかったと報じられた。Pixel Launcher に「タスクバーからドラッグしてバブル化する」文字列がある【事実：報道】。正式な開発者向け API として公開されたかは【未確認】。

### 2-3. 通知リスナー（NotificationListenerService）
- **できること**: 全アプリの通知を読む・消す・返信アクションを実行する。通知の要約、自動既読、まとめ通知、通知からの自動化（Tasker）などに使える。iOS には存在しない。
- **成功例**: Tasker / MacroDroid の通知トリガー【事実：各アプリの機能】。通知管理アプリ（BuzzKill など）が Play 上でどう審査されているかは【未確認】。
- **規約・制限**: 「機密情報にアクセスする権限は、掲載ページで宣伝している現在の機能に必要な場合だけ」という一般原則がある【事実】。通知アクセスが宣言フォームの対象かどうかは【未確認】。Android 17 QPR2 では、**通知と通知の間にアイドル状態の NotificationListenerService を凍結する**ようになった。Android 18 Beta 1 ではソフトメモリ上限の対象にもなった【事実】→ 重い処理を常駐させる作りは不利。

### 2-4. キーボード（IME）
- **できること**: すべてのアプリの入力欄に入り込める。Android ではフル権限の IME が普通に動く（iOS にもサードパーティキーボードはあるが、フルアクセスやメモリなどの制約が強い。詳しい比較は【未確認】）。
- **事例**: SwiftKey（Copilot 内蔵）、HeliBoard / FUTO / FlorisBoard（オフライン・プライバシー重視）、LeanType（HeliBoard から派生し、AI プロバイダを選べる）【事実：AlternativeTo / Android Authority など】。ダウンロード数の比較は【未確認】。日本の Simeji の数字は検索上限で【未確認】。
- **傾向**: 「オフラインで安全」と「AI で文章を整える」に二極化し、「どれか1つで全員が満足するものはない」とされる【事実：ロンドアップ記事】→ 両方を満たす「端末内 AI キーボード」は空いている【推測】。

### 2-5. デフォルトアプリの差し替え（アシスタント / 電話・着信識別 / SMS / ランチャー / ブラウザ）
- **アシスタント**: 設定 > デフォルトアプリ > アシスタントで差し替えられる。差し替えたアプリは VoiceInteractionService 経由で**画面のテキスト（AssistStructure）やスクリーンショット**を受け取れる（ユーザーが設定でオン・オフ）【事実】。**Perplexity Assistant** は2025年1月にこの仕組みで Gemini の代わりになり、アプリをまたいだ操作もこなした【事実：9to5Google ほか】。Android 17 ではアシスタント専用の音量ストリーム（`USAGE_ASSISTANT`）が追加された【事実】。
- **着信識別（CallScreening）**: **Truecaller** は、Android では着信と同時に発信者名が出るが、iPhone では Siri を介す手順が要る。iOS では「プラットフォームの制約で全ての着信は識別できない」と Truecaller 自身が説明している【事実：TechCrunch / App Store の回答】。Android の優位がはっきり出ている典型例。
- **SMS**: Android 17 から、OTP を含む SMS は（デフォルト SMS アプリなどの例外を除き）**3時間遅れて**配信される【事実】。Play の SMS・通話履歴ポリシーも 2027年1月27日に厳しくなる予定【事実：Play Console の期限表（二次情報）】。
- **ランチャー**: **Nova Launcher は2025年9月に開発終了**（創業者が離脱し、オープンソース化の計画も中止）【事実】。移行先として Niagara、Smart Launcher、Lawnchair、Hyperion が挙げられている【事実】。
- **規約**: ランチャーはユーザー補助ツールとして認められない【事実】。

### 2-6. ホーム画面ウィジェット / ロック画面ウィジェット / 車載ウィジェット
- **成功例**: **KWGT（Kustom Widget Maker）は1,000万インストール超**、有料の Pro キーは約81万インストール。周辺のウィジェットパック市場も小さいながら存在する【事実：AppBrain / AppGoblin】。
- **新しい表示面**
  - Android 16 QPR2 で、Pixel スマホに**ロック画面ウィジェット（ハブモード）**が来た。充電中に自動表示する設定もある。サードパーティの対応は「まだ少数」【事実：9to5Google / Android Authority（ベータ期の報道）】。
  - 2026年5月: ウィジェットが**車（Android Auto 対応の2.5億台）**に広がる。Glance の土台に **RemoteCompose** が入り、スナップスクロールやパーティクル効果など表現力が上がる（Android 16 以降）。**Gemini の「Create My Widget」**でユーザーが AI にウィジェットを作らせる機能も発表された【事実：Android Developers Blog】。
  - Android 17 を対象にしたアプリでは、ウィジェットのビットマップメモリに上限が設けられた（画面サイズ×6バイト）【事実】。

### 2-7. Live Updates（進行中の通知・ステータスバーのチップ）
- **何か**: Android 16 で入った、iOS のライブアクティビティに相当する仕組み。通知ドロワーの一番上、ロック画面、**ステータスバーのチップ**に出る。ProgressStyle / MetricStyle（17で追加：フィットネス・タイマー向け）に対応。Android 17 では「安全=緑、注意=橙、危険=赤、情報=青」の**意味を持つ色**の API が加わった【事実】。
- **使ってよい用途**: 進行中・ユーザーが始めた・時間が重要なもの（ナビ、通話、配車、フードデリバリー）。**使ってはいけない用途**: 広告、チャット、アラート、予定の事前表示、機能へのショートカット（ショートカットはウィジェットや QS タイルを使う）【事実】。
- **採用状況**: 配車・デリバリーから始まった。Uber は以前から独自に近いことをしていた【事実：Android Authority】。各社の正式採用状況は【未確認】。

### 2-8. クイック設定タイル・共有シート
- QS タイルは「機能へのすばやいアクセス」の公式な置き場所として、Live Updates のガイドでも名指しされている【事実】。
- 共有シート: Android 17/18 で、ACTION_SEND の暗黙の URI 権限付与がなくなる（送る側が Android 18 を対象にした場合）【事実】→ 共有を受け取るアプリは、権限なしで届く場合への対処が必要。
- 個別の大ヒット例（QS タイル主体のアプリ）は【未確認】。

### 2-9. 常駐サービス（フォアグラウンドサービス）
- Android 14 以降は**サービス種別の宣言が必須**で、Play Console でも申告する（説明とデモ動画）。`specialUse` は最後の手段【事実】。
- Play は2026年8月26日に、**ジオフェンスをフォアグラウンドサービスの正当な用途から外した**【事実：ポリシープレビューのスニペット】。
- Android 15: dataSync は24時間あたり合計6時間まで【事実】。Android 17: バックグラウンドでの音声再生・音量変更が厳しくなった。Android 18 Beta: UI のないサービスを持つプロセスにソフトメモリ上限がかかる【事実】。
- → 「24時間見張り続けるアプリ」は、技術的にも規約的にもコストが上がり続けている【推測】。

### 2-10. 端末内 AI（Gemini Nano / AICore / ML Kit GenAI / Prompt API）
- **仕組み**: AICore というシステムサービスの上で Gemini Nano を動かし、アプリ同士でモデルを共有する。要約・校正・書き換え・画像説明といった**既製機能**と、自由にプロンプトを書ける **Prompt API**（2025年10月にアルファ公開）がある【事実】。
- **制約**: **アプリが前面にあるときだけ推論できる**（バックグラウンドではエラー）。リクエストが多すぎると BUSY が返る。対応機種は限られる（Pixel 10 の nano-v3 が推奨。Samsung、Honor、vivo、Sharp、Sony などに広がりつつある）【事実：検索スニペット。developers.google.com は直接読めず】。Android 17 QPR2 では AICore / LiteRT の NPU メモリ管理が改善された【事実】。
- **成功例**: **Kakao Mobility（Kakao T）**。住所入力を Prompt API で解析し、**配送注文の完了時間が24%短縮、新規ユーザーの転換率が+45%、既存ユーザーは+6%、繁忙期の AI 経由注文が+200%超**。失敗時は Gemini Flash（クラウド）にフォールバックする。評価用データは約200例、few-shot で精度を出した【事実：Google 公式ケーススタディ＝ベンダーが選んだ事例】。
- Android 17 を対象にしたアプリでは Content Capture を API で切れなくなり（FLAG_SECURE が必要）、端末内 AI が画面を分析する前提が強まっている【事実】。

### 2-11. AppFunctions と Gemini の UI 自動化（エージェント時代の正規ルート）
- **AppFunctions**: Android 16 以降。アプリの機能を「ツール」として OS に登録し、Gemini などのエージェントが自然言語から呼び出す。**モバイル版の MCP** という位置づけで、端末内で実行される【事実】。
  - 状態: 実験的プレビュー。Gemini と連携するには Connected Apps Platform の開発者プレビューに申し込む必要がある【事実】。
  - **他アプリの関数を呼ぶ `EXECUTE_APP_FUNCTIONS` は「承認済みシステムアシスタント」にだけ与えられる特権権限**。自前のエージェントアプリが呼べるのは自分のパッケージの関数だけ【事実】。
  - 事例: Samsung Gallery × Gemini（Galaxy S26）、KakaoTalk（メッセージ送信・音声通話の開始）。「25アプリのユースケースが端末メーカーをまたいで動作」【事実】。
  - Play 規約: **2027年4月14日**から、AppFunctions は「AI エージェントを欺く・操作する」「セキュリティを回避する」「他アプリを妨害する」ことが禁止される【事実：Play Console 期限表（二次情報）】。
- **Gemini の UI 自動化**: Galaxy S26 と一部の Pixel 10 でプレビューが始まった。電源ボタンの長押しで、複数ステップの作業を Gemini に任せられる。対象は米国と韓国のフードデリバリー・食料品・配車アプリ。開発者側の作業は不要。購入の前にはユーザーに確認する【事実】。2026年5月の発表で、foldable・時計・車・XR グラスへの拡大が示された【事実】。
- → **自分で汎用エージェントを作るのは Google の領域。サードパーティにとって勝ち筋は「呼ばれる側」になることか、特定の領域に絞ったエージェント（自分のアプリの中で完結するもの）**【推測】。

### 2-12. Android 17 / 18 のその他の新 API（アイデアの種になるもの）
- **Handoff（17）**: Android 端末同士で、作業中のアクティビティを続きから別端末へ引き継ぐ（アプリからアプリ、アプリから Web）【事実】。
- **連絡先ピッカー（17）**: READ_CONTACTS を取らずに、ユーザーが選んだ項目だけを受け取れる【事実】。
- **UWB DL-TDoA（17）**: UWB アンカーを使った屋内測位【事実】。
- **衛星（帯域が限られる回線）への最適化、WebGPU、Advanced Protection の検知 API（17）**【事実】。
- **ローカルネットワーク権限（17を対象にしたアプリでは必須）**【事実】。
- **Android 18 Beta 1（2026-12-04）**: ソフトメモリ上限、埋め込み型フォトピッカーの拡張（インラインのカメラタイル）、AppSearch の量子化済み埋め込み（端末内のセマンティック検索向け）、Web App Installer が標準で有効。Platform Stability は2027年2月の予定【事実】。

### 2-13. 配布・サイドロード（Android の「最後の武器」の変化）
- **開発者認証**: 2026年9月30日からブラジル・インドネシア・シンガポール・タイで、**認証済みの開発者が登録したアプリでないと認定端末にインストールできない**。2027年から世界へ広がる。ADB や上級者向けの手順という抜け道は残る。学生・趣味向けの無料アカウントは20台まで【事実：Android Developers Blog / ヘルプ】。
- **VPN による広告ブロック**: VpnService を使えるのは「VPN が中核機能のアプリ」だけで、広告ブロックは許可カテゴリに入っていない（2022年の改訂）【事実】。

---

## 3. 見えたパターン（どこが空いているか）

| 機能 | 混み具合 | 規約リスク | 空き具合（推測） |
|---|---|---|---|
| ユーザー補助で汎用 AI エージェント | 多数が挑戦 | **極大（明文で禁止）** | × 避けるべき |
| ユーザー補助で集中・ウェルビーイング | 混雑（ScreenZen、Opal など） | 中（開示と宣言が必要） | △ 差別化しにくい |
| AppFunctions（呼ばれる側） | **ほぼ空き**（25アプリ程度） | 低〜中（2027年4月から新ルール） | ◎ 今が先行のチャンス |
| 端末内 Gemini Nano / Prompt API | 少数（Kakao など） | 低 | ○ 前面のときだけ・対応機種限定という制約つき |
| Live Updates（Metric・意味を持つ色） | 配車・デリバリー中心 | 中（用途が厳格） | ◎ フィットネス・学習・家事・料理・待ち時間などの「進行中の体験」はまだ空き |
| ロック画面・車載ウィジェット、RemoteCompose | 少数 | 低 | ◎ 新しい表示面で先行者が有利 |
| ランチャー | Nova の撤退で**空席** | 中（ユーザー補助は不可） | ○ AI ネイティブなランチャー |
| IME | 二極化（クラウド AI 対 オフライン） | 中（入力内容の扱い） | ○ 「端末内 AI × プライバシー」 |
| 通知リスナー | 自動化アプリが中心 | 中 | ○ ただしアイドル時の凍結・メモリ上限で常駐処理は不利 |
| Handoff（17） | ほぼ空き | 低 | ○ スマホとタブレット・Googlebook の連携体験 |

**総括（推測）**: Google は「強い権限で他アプリをのぞいて操作する」方向を締め、「**OS が用意した表示面（Live Updates、ウィジェット、チップ）と正規の連携口（AppFunctions、アシスタントの役割、ピッカー）**」に開発者を誘導している。これからの「Android ならでは」は、権限の強さではなく、**新しい表示面と端末内 AI をいち早く使い倒すこと**で作るのが現実的。

---

## 4. 良いとこ取りアイデアの種（8個・すべて【推測】の企画案）

1. **「生活の Live Update 化」アプリ**: 料理、洗濯、勉強のポモドーロ、筋トレ、子どもの送迎、空港の手続きなどを ProgressStyle / MetricStyle の Live Update ＋ステータスバーのチップで見せる。意味を持つ色で「安全・注意・危険」を伝える。iOS のライブアクティビティに相当する体験を、Android の汎用ツールとして先に押さえる（規約上もユーザーが始めた・進行中・時間が重要の条件を満たしやすい）。
2. **AppFunctions ファーストのアプリ**: 最初から「Gemini に呼ばれること」を前提に設計する（家計簿、買い物リスト、習慣トラッカーなど）。「Gemini、昨日のランチ1200円つけて」で完結させる。早期アクセスプログラムに参加し、まだ25アプリ程度しかいない枠で先行する。
3. **端末内 AI キーボード（クラウド送信ゼロ）**: HeliBoard 系のプライバシー性と SwiftKey 系の AI 校正・言い換えを、Gemini Nano の Proofreading / Rewriting で両立する。キーボードが前面にあるときに推論するので「前面のときだけ」の制約とも相性がよい。日本語の敬語変換や返信の下書きに特化する。
4. **AI ネイティブ・ランチャー（Nova の後継枠）**: ホーム画面全体を RemoteCompose・Glance のウィジェットで自動生成する（「Create My Widget」の発想を自前で実装）。時間帯や場所でアイコンの並びを変える。ユーザー補助は使わない。
5. **ロック画面・充電中ハブ専用の「ベッドサイド・ダッシュボード」**: 充電中に自動表示されるロック画面ウィジェットを主役にしたアプリ（翌日の予定、天気、睡眠、家族の帰宅状況）。車載ウィジェットにも同じデザインで展開する。
6. **アシスタント役割 × 画面の文脈を使う「その場の相棒」**: デフォルトアシスタントの役割で、ユーザーが呼び出したときだけ AssistStructure（画面のテキスト）を受け取る。用途を絞る（例: 規約・契約画面の要約、外国語画面の解説、レシピ画面からの買い物リスト作成）。自律実行はせず「提案とワンタップ」にとどめ、規約に沿わせる。
7. **Handoff ＋大画面の「続きは大きい画面で」**: スマホで始めた編集・学習・ゲームを、Android 17 の Handoff でタブレットや Googlebook に引き継ぐ。デスクトップのウィンドウモードにも最適化する。
8. **通知を "まとめて読む" 端末内要約**: 通知リスナーで集めた通知を、ユーザーがアプリを開いたとき（前面）に Gemini Nano でまとめて要約・優先度付けする。常駐処理は最小限にして（凍結・メモリ上限に対応）、送信は一切しない。
9. **屋内 UWB 宝探し・ゲーム（実験枠）**: Android 17 の UWB DL-TDoA を使った屋内位置ゲームやイベント案内。対応端末とアンカーが要るので B2B（ミュージアムなど）向け。
10. **Truecaller 型「Android でしか完璧にならない」守りのユーティリティ**: CallScreening ＋端末内 AI で、詐欺電話・詐欺 SMS をその場で判定・説明する。iOS 版は機能を絞るしかない構造そのものを、Android の優位として打ち出す。

---

## 5. 出典 URL 一覧

### 公式（Android / Google）
- Android 17 の新機能・新 API: https://developer.android.com/about/versions/17/features
- Android 17 の挙動変更（全アプリ）: https://developer.android.com/about/versions/17/behavior-changes-all
- Android 17 の挙動変更（17を対象にしたアプリ）: https://developer.android.com/about/versions/17/behavior-changes-17
- Android 18 Beta 1（2026-12-04）: https://developer.android.com/blog/posts/the-first-beta-of-android-18
- Live Updates のガイド: https://developer.android.com/develop/ui/views/notifications/live-update
- Android 16 の進行状況中心の通知: https://developer.android.com/about/versions/16/features/progress-centric-notifications
- AppFunctions の概要: https://developer.android.com/ai/appfunctions
- The Intelligent OS（2026-02-25）: https://developer.android.com/blog/posts/the-intelligent-os-making-ai-agents-more-helpful-for-android-apps
- Building for the Intelligence System on Android（2026-05-12）: https://developer.android.com/blog/posts/building-for-the-intelligence-system-on-android
- ML Kit GenAI Prompt API のアルファ公開: https://android-developers.googleblog.com/2025/10/ml-kit-genai-prompt-api-alpha-release.html
- ML Kit GenAI の概要（直接は取得できず、スニペットのみ）: https://developers.google.com/ml-kit/genai
- Kakao Mobility × Gemini Nano のケーススタディ: https://developer.android.com/blog/posts/kakao-mobility-uses-gemini-nano-on-device-to-reduce-costs-and-boost-call-conversion-by-45
- Android 15 の挙動変更（SAW と FGS）: https://developer.android.com/about/versions/15/behavior-changes-15
- フォアグラウンドサービスの種別: https://developer.android.com/develop/background-work/services/fgs/service-types
- アシスタントの仕組み（AssistStructure）: https://developer.android.com/training/articles/assistant
- 開発者認証: https://developer.android.com/developer-verification/guides ／ https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html

### Google Play ポリシー（直接は取得できず、検索スニペットで確認）
- AccessibilityService API の利用: https://support.google.com/googleplay/android-developer/answer/10964491
- 機密情報にアクセスする権限と API（プレビュー）: https://support.google.com/googleplay/android-developer/answer/16909972
- ポリシーの期限表: https://support.google.com/googleplay/android-developer/table/12921780
- フォアグラウンドサービスの要件: https://support.google.com/googleplay/android-developer/answer/13392821
- VpnService: https://support.google.com/googleplay/android-developer/answer/12564964
- 二次解説（AppFunctions のポリシー）: https://vikhliaev.com/news/2026-11-02-google-play-policy-update-of-oct-29-new-permission/

### 事例・報道
- ScreenZen（Play）: https://play.google.com/store/apps/details?id=com.screenzen
- Android のアプリブロッカー解説: https://dev.to/astraedus/best-free-app-blockers-for-android-2026-2eo2
- dynamicSpot: https://androidauthority.com/get-dynamic-island-on-android-phone-3211656 ／ https://www.popsci.com/?p=476677
- KWGT（AppBrain）: https://www.appbrain.com/dev/Kustom+Industries/ ／ https://appgoblin.info/apps/org.kustom.widget.pro
- Nova Launcher の終了: https://9to5google.com/2025/09/08/nova-launcher-shutting-down/ ／ https://www.androidauthority.com/nova-launcher-shutdown-3595611/
- Perplexity Assistant: https://9to5google.com/2025/01/24/perplexity-assistant-android/ ／ https://www.androidauthority.com/perplexity-auto-switches-to-gemini-3534111/
- Truecaller の iOS での制約: https://techcrunch.com/?p=2526541 ／ https://apps.apple.com/app/id448142450
- Bubble Anything: https://www.androidauthority.com/android-16-bubble-anything-3489112 ／ https://www.androidauthority.com/android-tablets-drag-to-bubble-gesture-3610159
- ロック画面ウィジェット: https://9to5google.com/2025/08/20/android-qpr2-lock-screen-widgets/ ／ https://www.androidauthority.com/lock-screen-widgets-on-phones-android-16-qpr2-3589668/
- Live Updates の報道: https://www.androidauthority.com/android-16-live-updates-2-3566234/
- キーボードの代替比較: https://alternativeto.net/software/gboard/?tag=mobile-keyboard ／ https://www.webpronews.com/why-android-users-are-ditching-gboard-for-privacy-first-and-ai-powered-keyboards/
- Tasker の Shizuku 対応: https://www.apkmirror.com/apk/joaomgcd/tasker/tasker-play-store-version-6-6-19-release/ ／ MacroDroid と Tasker の比較: https://apkpure.net/articles/macrodroid-vs-tasker-android-automation
- VPN の広告ブロック規制（2022年）: https://www.theregister.com/2022/08/30/google_play_vpn_rules_changed

### 未確認リスト（追加調査が必要）
- iOS 18 / 26 との最新差分（コントロールセンターのサードパーティ制御、EU のデフォルトアプリ拡大など）→「Android だけ」の範囲が狭まっている可能性がある
- Simeji など日本の IME のダウンロード数と AI 機能
- Android 17 / 18 の公式なバブル API（どのアプリでもバブル化）の有無
- 通知リスナーの Play 宣言要件、BuzzKill など通知管理アプリの審査実績
- Live Updates の各社の正式採用状況、Gemini Nano Prompt API の現在の対応機種一覧（2026年12月時点）
