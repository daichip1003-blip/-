# 10. 技術・コスト・Google Play規約の現実（調査日: 2026-12-08）

担当視点: 技術・コスト・規約。数字と規約にはできるだけ一次情報（Google / Anthropic / GitHub / Cloudflare / Expo 公式）の出典をつけた。**【推測】** と書いた箇所は筆者の判断で、出典はない。

> 調査環境の制約: このセッションからは `support.google.com` と `developers.google.com` を直接取得できなかった（DNS解決不可）。Play Console Help と ML Kit の記述は、検索結果に出た公式ページの抜粋で確認した。原文を読み直す価値があるものには ★再確認 をつけた。途中で Web検索の上限に達したため、Flutter / React Native の公式ドキュメントは個別に確認していない。

---

## 1. 要点（5行）

1. **作り方**: 個人がクラウドのLinuxで作り、GitHub Actions で APK を自動ビルドしてスマホに入れるなら、**Kotlin + Jetpack Compose（Gradle）が一番素直**。公開リポジトリなら標準ランナーは無料・無制限、非公開でも月$12分の無料枠がある。
2. **AIの費用**: Claude API の単価は Haiku 5.5 が $0.10/$0.50、Sonnet 5.5 が $2/$10、Opus 5.5 が $4/$20（いずれも入力/出力、100万トークンあたり）。会話1往復のめやすは Haiku で約0.05円、Sonnet で約1.4円【推測: 2k入力+0.5k出力、1ドル=150円で試算】。**基本は Haiku、必要な場面だけ上位モデル**にし、プロンプトキャッシュを使うのが前提。無料枠はない（最低$5のチャージ）。
3. **APIキー**: アプリに埋め込むのは厳禁。**Cloudflare Workers の無料枠（10万リクエスト/日）を中継サーバーにし、Play Integrity で正規アプリかを確かめる**のが個人向けの最小構成。端末内AI（Gemini Nano / ML Kit Prompt API）はタダでオフラインでも動くが、対応機種が限られ、フォアグラウンド限定なので「おまけ」扱いにする。
4. **Google Play**: 登録料は$25（1回だけ）。2023-11-13以降に作った個人アカウントは、**12人以上が14日間続けて参加するクローズドテスト**をしないと本番公開を申請できない。**新規アプリは Android 16（API 36）を対象にする必要がある（2026-08-31〜）**。生成AIアプリには**アプリ内の通報機能が必須**。
5. **最大の地雷**: **Accessibility API を使って「AIが自分で判断して端末を操作する」機能は Play で明確に禁止**されている（2025-10の明確化）。配布面では**開発者認証**が始まった（2026-09-30からブラジル・インドネシア・シンガポール・タイの4か国、2027年から全世界）。ただし自分の端末に ADB で入れるのは対象外で、個人・身内向けには「限定配布アカウント（無料、50台まで）」もある。

---

## 2-A. 開発手段の比較

| 観点 | Kotlin + Jetpack Compose | Flutter | React Native (Expo) | PWA / TWA (Bubblewrap) |
|---|---|---|---|---|
| Linux（CLIだけ）で APK を作れるか | ◎ `./gradlew assembleDebug` で `app/build/outputs/apk/` に出る（公式）。Android Studio は不要 | ○ Flutter SDK と Android SDK を入れれば `flutter build apk`【推測: 公式ドキュメントは未確認】 | ○ ローカルなら `npx expo prebuild` と Gradle。クラウドの EAS Build は無料プランで月15回（Android）まで | ○ Bubblewrap CLI が AAB/APK を出力（公式） |
| GitHub Actions での自動ビルド | ◎ ubuntu ランナー + setup-java + Android SDK で定番 | ○ 定番の Action がある | ○ EAS かローカル Gradle | ○ |
| 端末の深い機能（通知リスナー、オーバーレイ、IME、AccessibilityService、ウィジェット、AICore/Gemini Nano） | ◎ すべて直接使える | △ ネイティブ部分はプラグインか Kotlin を自分で書く | △ ネイティブモジュールが必要 | ×（Web API の範囲だけ） |
| AIのコード生成との相性（Claude 等） | ◎ 学習データが多く、公式サンプルも多い | ○ | ○ | ◎ Web技術なので試作が速い |
| iOS への展開 | ×（KMP / Compose Multiplatform という手はある） | ◎ | ◎ | ◎（Web） |
| 向いている使い方 | Android 独自の機能を前面に出すアプリ | 見た目重視、iOS も視野 | Web/JS の経験を活かしたい | 中身はWebサービスで、Play に「置くだけ」 |

**結論**: テーマが「Androidにしかできないこと」（通知、ウィジェット、共有シート、端末内AI、常駐系）なら **Kotlin + Compose 一択**。Webで完結する発想なら PWA を先に作り、TWA で Play に出すのが最安・最速。

### Linux から APK をスマホに入れるまで（現実的な手順）
1. リポジトリに Gradle wrapper つきの Android プロジェクトを置く。このクラウド環境には Java と Gradle はあるが、Android SDK は入っていない（確認済み）。SDK の取得（dl.google.com）がここから通るかは未確認【推測: 通らなければ GitHub Actions 側でビルドすればよい】。
2. GitHub Actions: `actions/checkout` → `actions/setup-java` → Android SDK のセットアップ → `./gradlew assembleDebug`（またはリリース署名つきの `assembleRelease`）→ `actions/upload-artifact` で APK を保存。タグを打ったら GitHub Release に添付する、という流れにもできる。
3. スマホへの入れ方: ①Release の URL をスマホのブラウザで開いてダウンロード（提供元不明アプリの許可が必要）、②PC から `adb install`、③Play Console の内部テスト / クローズドテスト（本番公開の前提条件にもなる）。
   - 注意: 開発者認証が全世界で適用されると（2027年〜）、**未登録アプリをブラウザ経由で入れるには「高度なフロー」（開発者モード、再起動、24時間待ち、生体認証）が必要**になる。ADB 経由は対象外（公式FAQ）。自分用なら ADB か、限定配布アカウントでパッケージ名を登録しておけば問題ない。
4. 料金: 標準の GitHub ホストランナーは **公開リポジトリなら無料・無制限**。非公開リポジトリは無料プランで **月$12分**（Linux 2コアは $0.006/分なので約2,000分）。

---

## 2-B. AIのコスト

### Claude API（Anthropic 公式の料金ページを2026-12-08に確認）
| モデル | 入力 $/100万トークン | 出力 $/100万トークン | キャッシュヒット | バッチ（50%引き） |
|---|---|---|---|---|
| Claude Haiku 5.5（プロンプト10万トークン以下） | $0.10 | $0.50 | $0.01 | $0.05 / $0.25 |
| Claude Haiku 5.5（10万トークン超） | $0.50 | $2.50 | $0.05 | — |
| Claude Sonnet 5.5 | $2 | $10 | $0.10 | $1 / $5 |
| Claude Opus 5.5 | $4 | $20 | $0.20 | $2 / $10 |
| Claude Fable 5.2（最上位） | $8 | $40 | $0.20 | $4 / $20 |

- **無料枠やトライアルはない**。最低$5のクレジット購入から（公式FAQ）。
- Web検索ツールは1,000回あたり$10 + トークン代。Web fetch は追加料金なし。
- Claude 4.7 以降は新しいトークナイザーで、同じ文章でも**トークン数が約30%増える**（公式）。日本語の文章は英語よりトークンが多くなりがち【推測】。
- プロンプトキャッシュ: 5分キャッシュの書き込みは1.25倍だが、読み出しが1回あれば元が取れる。システムプロンプトを固定し、キャッシュする前提で設計すること。

**月額の試算【推測】**（1往復 = 入力2,000 + 出力500トークン、キャッシュなし）:
| 規模 | Haiku 5.5 | Sonnet 5.5 | Opus 5.5 |
|---|---|---|---|
| 1往復 | $0.00045 | $0.009 | $0.018 |
| DAU 100人 × 10往復/日 × 30日（3万往復） | 約$14 | 約$270 | 約$540 |
| DAU 1,000人 × 20往復/日 × 30日（60万往復） | 約$270 | 約$5,400 | 約$10,800 |

→ **無料アプリで Sonnet 以上を使い放題にすると破産する**。無料ユーザーは Haiku と1日の回数上限、重い処理は課金ユーザーだけ、という段差設計が必須。

### 端末内AI（Gemini Nano / AICore）
- ML Kit GenAI API（AICore 経由）: 要約、校正、書き換え、画像説明、音声認識・翻訳・TTS、埋め込み、**Prompt API**（`GenerativeModel`、マルチモーダル入力、構造化出力）、`AgentRunner`（ツール呼び出しのループ）。**推論料金はかからず、オフラインで動き、データは端末の外に出ない**（Android 公式）。
- 制約: **対応機種が限られる**（Prompt API は Pixel 10 で最も性能が高い。Pixel 9、Galaxy S25/S26 などが nano-v2 系で対応。公式ページのスナップショットによってリストが食い違うので★再確認）。**推論はアプリが最前面にあるときだけ**で、フォアグラウンドサービスからでも `BACKGROUND_USE_BLOCKED` になる。Prompt API は2025-10にα版として公開された。
- 現実的な使い方: 「対応端末なら端末内、それ以外はクラウド」のハイブリッド。Google には Firebase AI Logic Hybrid API（Nano が使えなければ Gemini Flash/Pro にフォールバック）がある。Claude と組み合わせるなら、自前で「Nano → Claude Haiku」のフォールバックを書く【推測】。

### APIキーをアプリに埋め込まずに使う方法
1. **自前の中継サーバー（推奨）**: Cloudflare Workers の無料プランは **10万リクエスト/日、HTTPリクエストあたりCPU 10ms**。外部APIの応答を待つ時間はCPU時間に数えないので、Claude の中継程度なら足りる【推測: ストリーミングの中継も問題ないとみるが要検証】。KV は無料で読み取り10万回/日、書き込み1,000回/日。APIキーは Workers の Secret に置く。
2. **正規アプリからのアクセスだけを通す**: **Play Integrity API**（標準リクエスト）でトークンを取り、Worker 側で検証する。デフォルト上限は**全インストール合計で1日10,000リクエスト**（増枠を申請できる）。あわせて、ユーザーごと・端末ごとのレート制限と、日次の予算上限（Anthropic Console 側の利用上限も設定）を入れる。
3. **Google 系で揃える場合**: Firebase AI Logic（SDK自体は無料。Gemini Developer API の無料枠なら Spark プランのまま使える）。**2026-11-02 から Firebase AI Logic では App Check が全プロジェクトで自動的に強制**されている。ただし Claude は直接呼べないので、Claude を使うなら 1. の方式になる。
4. Claude の Managed Agents（エージェントを Anthropic 側で動かす）は、トークン代に加えてセッション稼働時間 $0.08/時間がかかる。アプリの裏方には大げさなので、まずは Messages API 単発で十分【推測】。

---

## 2-C. Google Play の規約・審査

### アカウント・公開までの流れ
- **登録料 $25（1回だけ）**。政府発行IDと本人名義の支払い情報で本人確認する。確認に失敗しても返金されない、というコミュニティ報告がある。
- 個人アカウントは、**Play Console アプリを使って Android 実機を持っていることの確認**も求められる。
- **新規個人アカウントのテスト要件**: 2023-11-13以降に作った個人アカウントは、**12人以上のテスターが14日間続けて参加するクローズドテスト**を終えないと本番（と事前登録）が解放されない。内部テストは数えない。途中で抜けたテスターも数えない。2024-12に20人から12人へ緩和された。その後に本番アクセスを申請し、審査で追加テストを求められることもある。★再確認
  - → **企画段階で「12人の協力者」を確保しておくこと**（家族、友人、テスター交換コミュニティ）。リリースまでに最低でも約3週間はかかると見込む。
- **ターゲットAPIレベル**: 2026-08-31以降、新規アプリとアップデートは **Android 16（API 36）以上が必須**。既存アプリは API 35 以上（延長申請をすれば 2026-11-01 まで）。
- **2026年の新しい仕組み**: Google AI Studio で作ったアプリを、開発者アカウントなしで自分の端末で動かせる「AI生成パーソナルアプリ」（2026-10-13発表、米国のみ）。**Accessibility / SMS / 通話履歴 / パッケージのインストール / 通知リスナーといった高リスク権限は使えない**（Google Play Help）。競合にも代替手段にもなりうる。

### 審査で特に注意が必要な権限
| 機能 | 規約の現状 | 個人開発での判断 |
|---|---|---|
| **AccessibilityService** | 障害のある人を直接支援することが中心機能のアプリだけ `isAccessibilityTool=true` を宣言できる。それ以外は Play Console で申告フォームを出し、目立つ開示と同意を取る必要がある。**AIが自律的に計画・判断・操作するための利用は明確に禁止**（2025-10-30に明確化）。決まった手順をなぞるルールベースの自動化は許可されている。2026-10-29にフラグの使い方と開示要件がさらに明確化された（30日以上の猶予）。 | **「AIがスマホを代わりに操作する」は Play ではほぼ不可能**。やるならサイドロード配布にする（Play の審査は回避できるが、利用者の信頼と開発者認証の問題が残る） |
| オーバーレイ（SYSTEM_ALERT_WINDOW） | 特別な権限として扱われる。ユーザーをシステム設定に案内して許可を得る必要があり、拒否されても代わりの動作を用意すること。Android 12 以降はタッチのブロックなど OS 側の制限も強まっている。 | 吹き出しUIなどは、通知の Bubbles や Picture-in-Picture などの代替を検討する【推測】 |
| 通知アクセス（NotificationListenerService） | 機密性の高い権限で、中心機能であることの説明が求められる【推測: 今回は公式の条文本文までは取得できなかった。★再確認】 | 「通知をAIで要約する」は魅力的だが審査の負担が大きい。プライバシーポリシー、データ安全性セクション、目立つ開示は必須 |
| IME（キーボード） | 入力内容は個人情報・機密情報として扱われる【推測: 条文未取得。★再確認】。打った文字をクラウドAIに送ると、データ安全性セクションへの記載と同意が必須になる | 送信は明示的な操作があったときだけにする。パスワード欄では動かさない |
| 生成AI全般 | **AI生成コンテンツポリシー**: テキストチャットボット、画像生成などは、アプリを離れずに問題のある出力を開発者へ通報できる機能が必須。ストア掲載物（スクショなど）がAI生成ならラベル付けも必要 | 通報ボタン、NGワードのフィルタ、利用規約を最初から実装しておく |

### 配布ルールの変更（開発者認証）
- **2026年8月**: 開発者向けAPI、限定配布アカウント、上級ユーザー向けの「高度なフロー」が開始。
- **2026-09-30**: 対象ストア経由のインストールについて、ブラジル・インドネシア・シンガポール・タイの認定端末（Android 8 以上）で保護（登録されていないアプリのブロック）を開始。対象外のストアや直接のサイドロードは、この段階ではまだ適用されない。
- **2027年〜**: 全世界の認定端末、すべてのアプリに拡大。
- Play App Signing を使っている Play のアプリは自動で登録される（99%は自動）。Play の外だけで配布するなら Android Developer Console（フル配布は$25、政府ID必須）。
- **限定配布アカウント**: 学生や趣味の開発者向け。無料、政府ID不要、利用者が明示的に許可した**最大50台**まで配布できる（QRコードやリンクで端末を承認する仕組み）。
- **ADB でのインストールは認証不要で、24時間待ちもない**。高度なフローは、開発者モード → 誰かに誘導されていないかの確認 → 再起動 → 24時間待ち → 生体認証/PIN。有効期間は7日間か無期限を選べる。

---

## 3. 推奨構成案（個人・低コスト・Android）

```
[Android アプリ: Kotlin + Jetpack Compose, minSdk 26〜, targetSdk 36]
   ├─ 端末内: ML Kit GenAI (Gemini Nano)  … 対応端末だけ。要約・分類・下書き（無料・オフライン）
   ├─ ローカル保存: Room / DataStore（クラウドDBは最初は持たない）
   └─ HTTPS ─▶ [Cloudflare Worker（無料枠）]
                 ├─ Play Integrity トークンを検証（不正アプリを遮断）
                 ├─ 端末ごとのレート制限 + 日次予算 (KV / Durable Objects)
                 └─ Claude API（キーは Worker Secret）
                       既定: claude-haiku-5-5 ／ 難しい処理だけ claude-sonnet-5-5 か claude-opus-5-5
                       プロンプトキャッシュ必須、非同期でよい処理は Batch（50%引き）

[GitHub] main への push → GitHub Actions で assembleDebug → Artifact / Release に APK
         tag → bundleRelease（AAB）→ Play Console の内部テスト / クローズドテスト（後から自動化）
```
- **固定費の目安**: Play 登録$25（1回）+ Claude のチャージ$5〜。サーバーと CI は無料枠に収まる（公開リポジトリなら CI は無制限）。
- **段階的な進め方**: ①まず自分の端末に ADB / APK で入れて使う → ②限定配布アカウントで身内（最大50台）に配る → ③Play でクローズドテスト（12人×14日）→ 本番公開。
- **お金を取るなら**: Play Billing のサブスクで、無料版は Haiku と回数制限、有料版で上位モデル【推測: 一般的なやり方】。Play の手数料は今回未調査。
- **Accessibility や自律操作に頼らない設計にする**: Android の正規の入口（共有シート、通知、ウィジェット、クイック設定タイル、App Shortcuts、アシスタント連携など）を組み合わせて、「勝手に操作しないけれど先回りしてくれる」体験を作るのが Play で生き残る道【推測】。

---

## 4. 地雷リスト

### 審査落ち・アカウント停止につながるもの
1. **AccessibilityService で AI が自律的に操作する**（自動タップ、他アプリの操作、エージェント化）→ 明確に禁止。「アクセシビリティツール」と偽ってフラグを付けるのもNG。
2. **生成AIアプリにアプリ内通報機能がない** → AI生成コンテンツポリシー違反。
3. **通知リスナー / IME / オーバーレイを、中心機能でもないのにおまけで要求する** → 申告で落ちる。目立つ開示とデータ安全性セクションの記載漏れも同様。
4. **target API が 36 未満** → 新規アプリの提出自体がブロックされる（2026-08-31〜）。
5. **クローズドテストの要件を甘く見る** → 内部テストは数えない、テスターが途中で抜けると数えない。結果としてリリースが数週間遅れる。
6. **本人確認の情報がずれている**（支払いプロフィールの名前・住所と身分証が一致しない）→ アカウントが作れず、$25も返ってこない可能性がある。
7. **署名鍵をなくす** → 開発者認証でパッケージ名を登録できなくなる（公式FAQ）。Play App Signing を使い、アップロード鍵は GitHub Secrets と別の場所の両方にバックアップする。
8. **AI生成のストア画像をラベルなしで使う** → ラベル付けの要件に違反。

### コストが爆発するもの
1. **APIキーを APK に埋め込む** → 逆コンパイルで抜かれ、第三者に使い放題にされる。最悪のパターン。
2. **無料ユーザーに Sonnet / Opus を回数無制限で開放する** → 前の試算どおり、DAU 1,000人で月$5,000〜$10,000。
3. **会話の全履歴を毎回送り、キャッシュを使わない** → 入力トークンが会話の長さに比例して増え続ける。要約やキャッシュを使い、`max_tokens` も適切に設定する。
4. **Web検索ツールを常に有効にする** → 1,000回で$10にトークン代が上乗せされる。
5. **画像を高解像度のまま送る** → 画像の入力トークンが大きい。端末側で縮小してから送る【推測】。
6. **Worker の無料枠を超えたときの挙動を想定していない** → 1日10万リクエストを超えるとエラー（Error 1027）になる。有料プランへの切り替え判断、または上限到達時の表示を用意しておく。
7. **Play Integrity の上限（10,000/日）を考えずに、毎リクエストで検証する** → 早い段階で上限に当たる。セッション開始時に1回だけ検証して、短命トークンを払い出す形にする【推測】。
8. **非公開リポジトリで CI を回しすぎる** → 月$12の枠を超えて課金が始まる。公開リポジトリにするか、ビルドのトリガーを絞る。

---

## 5. 出典URL一覧

**Anthropic**
- Claude API 料金（モデル別、キャッシュ、バッチ、ツール、無料枠なし）: https://platform.claude.com/docs/en/about-claude/pricing

**Android / Google（開発・端末内AI・セキュリティ）**
- コマンドラインからのビルド（assembleDebug、署名、adb）: https://developer.android.com/build/building-cmdline
- Gemini Nano / AICore / ML Kit GenAI 概要: https://developer.android.com/ai/gemini-nano
- ML Kit Prompt API α版の発表（2025-10）: https://android-developers.googleblog.com/2025/10/ml-kit-genai-prompt-api-alpha-release.html
- ML Kit GenAI 概要・対応機種（今回は取得できなかったので★再確認）: https://developers.google.com/ml-kit/genai
- Play Integrity API 概要（1日10,000リクエスト）: https://developer.android.com/google/play/integrity/overview
- Firebase AI Logic 料金（Spark/Blaze、App Check 強制）: https://firebase.google.com/docs/ai-logic/pricing
- Trusted Web Activity クイックスタート: https://developer.android.com/develop/ui/views/layout/webapps/guide-trusted-web-activities-version2

**Android 開発者認証（サイドロード関連）**
- 概要・タイムライン: https://developer.android.com/developer-verification
- FAQ（$25、ADB は対象外、高度なフロー、24時間待ち）: https://developer.android.com/developer-verification/guides/faq
- 限定配布アカウント（無料・50台・ID不要）: https://developer.android.com/developer-verification/guides/limited-distribution
- 2026-06 の更新ブログ: https://android-developers.googleblog.com/2026/06/android-developer-verification.html
- 2026-03 高度なフローのブログ: https://android-developers.googleblog.com/2026/03/android-developer-verification.html

**Google Play（規約・審査）** ※ support.google.com は検索結果の抜粋で確認。原文は★再確認
- 新規個人アカウントのテスト要件（12人・14日）: https://support.google.com/googleplay/android-developer/answer/14151465
- Play Console の始め方（$25）: https://support.google.com/googleplay/android-developer/answer/6112435
- アカウント作成に必要な情報: https://support.google.com/googleplay/android-developer/answer/13628312
- ターゲットAPIレベル要件: https://support.google.com/googleplay/android-developer/answer/11926878 ／ https://developer.android.com/google/play/requirements/target-sdk
- AccessibilityService API の利用: https://support.google.com/googleplay/android-developer/answer/10964491
- ポリシー告知 2025-10-30（自律エージェントでの利用禁止の明確化）: https://support.google.com/googleplay/android-developer/answer/16550159
- ポリシー告知 2026-10-29（isAccessibilityTool の明確化）: https://support.google.com/googleplay/android-developer/answer/18100766
- 機密情報にアクセスする権限とAPI: https://support.google.com/googleplay/android-developer/answer/16558241
- AI生成コンテンツポリシー: https://support.google.com/googleplay/android-developer/answer/13985936 ／ 解説: https://support.google.com/googleplay/android-developer/answer/14094294
- AI生成コンテンツの申告: https://support.google.com/googleplay/android-developer/answer/17262077
- AI生成パーソナルアプリ（高リスク権限の禁止）: https://support.google.com/googleplay/answer/18936837 ／ 報道: https://techcrunch.com/2026/10/13/google-play-now-supports-private-vibe-coded-apps-built-just-for-you/
- テスター要件を20人から12人に緩和した経緯（2024-12、検索結果の要約による）: https://android-developers.googleblog.com/2023/11/ensuring-high-quality-apps-on-google-play.html

**インフラ・CI**
- GitHub Actions の課金（公開リポジトリは無料、無料プランは月$12分）: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Cloudflare Workers の制限（10万リクエスト/日、CPU 10ms）: https://developers.cloudflare.com/workers/platform/limits/ ／ 料金: https://developers.cloudflare.com/workers/platform/pricing/
- Expo の料金（Free プランは Android 月15ビルド）: https://expo.dev/pricing ／ https://docs.expo.dev/billing/plans/

**二次情報（参考。一次情報と食い違ったら一次情報を優先）**
- https://www.testerscommunity.com/blog/google-play-closed-testing-requirements-2026
- https://myappmonitor.com/blog/google-play-accessibility-services-policy-update
