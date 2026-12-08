# 32 Buildカテゴリー徹底調査: Cursor / GitHub / Vercel / Netlify

調査日: 2026-12-08 / 担当: Buildカテゴリー（開発・デプロイツール）
注記:
- 数字には出典URLをつけた。【推測】は筆者の解釈、【未確認】は一次情報で確かめられなかったもの。
- **ARR（年換算の継続収益）や評価額は、報道か推定（Sacra など）が多い**。どちらなのかを書き分けた。
- 調査の制約: WebSearch は38回使用（上限40回）。WebFetch は cursor.com / github.blog / netlify.com がネットワーク許可外で取得できなかった。Firecrawl は Netlify のプレスリリース1件を取得した時点で無料枠の上限に達した。そのため一次情報の本文は、**Netlify のプレスリリース以外は検索結果の要約経由**になっている。
- 「既知」と書いた項目は、広く知られた公開情報（例: Microsoft による GitHub 買収）だが、今回の検索では出典を取得していない。

---

## 0. 要点（5行）

1. 4社とも「人がコードを書く道具」から「**エージェントが作って人がレビューする場所**」へ一斉に作り替えた。Cursor 3 の Agents Window、GitHub Copilot app と Agent HQ、Vercel の Agent Stack、Netlify の Agent Runners がそれにあたる。
2. 成長の数字は異常に大きい。Cursor は ARR 20億ドル（2026年2月）から40億ドル（6月、報道）に伸び、**SpaceX が600億ドルで買収（2026/8/14 完了）**した。Vercel は年換算収益7億ドル・前年比+180%（CEOの発言として報道）、Netlify は ARR 1.3億ドル見込み・前年比+約130%（自社発表）。
3. 4社に共通する最大の不満は「**料金が読めない**」こと。Cursor の2025年の料金改定、Copilot の2026年6月のトークン課金化（「1日で1か月分が消えた」）、Vercel の高額請求と v0 のクレジット制、Netlify の上限とクレジット制が、どれも炎上した。
4. デザインで勝っているのは「**黒白ミニマル＋自社書体＋速さ**」（Vercel の Geist、Cursor の書体中心ブランド）と、「**非エンジニアでも最初の1分で成功できる導線**」（Netlify の新体験、v0）。
5. 盗むべき核心は4つ。(a) 1つの作業に複数エージェントを並列で走らせ、結果を比べて選ばせるUI。(b) すべての変更にプレビューURLをつける。(c) 「AX＝エージェントにとっての使いやすさ」を最初から設計する。(d) 料金の見える化（残量メーター、予算上限）を最初から用意する。

---

## 1. Cursor（運営: Anysphere → 2026年8月から SpaceX の完全子会社）

### 1-1. 機能
**主要機能（基本）**
- VS Code をフォークした AI エディタ。**Tab**（複数行の次の編集を予測する補完）、インライン編集、チャット、Agent（自律的に編集・実行する）。
- 2.0（2025年10月末）で**自社モデル Composer** を投入した。MoE（混合エキスパート）構成を強化学習で訓練したもので、「同等モデルの約4倍速、ほとんどのタスクが30秒以内に終わる」と自社は主張している。**最大8つのエージェントを並列実行**でき、各エージェントは git worktree かリモートマシンで隔離される。サンドボックス端末とブラウザ内テストも入った [cursor-2.0][infoq-composer]。
- 計画を立てるモデルと実装するモデルを分けられる。チーム向けにはフック（監視・コンプライアンス連携）がある [cursor-2.0]。

**最近1年の新機能（2025年12月〜2026年12月）。出典は公式 changelog と集約サイトが混在**
| 時期 | 内容 | 出典 |
|---|---|---|
| 2026/2/17 | 2.5: IDE とは別にクラウドで長時間動く自律エージェント | [learncursor][codersera] |
| 2026/2/26 | CEO Truell のエッセイ「AIソフトウェア開発の第3の時代」。Tab補完 → 同期エージェント → **クラウドエージェント** という3段階で整理 | [latent-space] |
| 2026/4/2 | **Cursor 3**: Agents Window。ローカル、worktree、クラウド、SSH のエージェントを1画面で並列管理する。ファイル中心から「エージェント中心」の作業空間へ | [latent-space][learncursor] |
| 2026/5 | 3.3 で並列サブエージェント。3.5（5/20）でクラウドエージェントを隔離VMで非同期実行。**Composer 2.5**（「85%超が自社の仕事」と報道。ベースは Moonshot のオープンモデル） | [codersera][westfield-truell] |
| 2026/6/29 | 3.9: **iOS アプリを公開ベータ**（スマホからエージェントを操作） | [learncursor] |
| 2026/8/13 | Builds: 環境を事前に準備し、クラウドエージェントの起動を3倍速くする | [cursor-cl-0813] |
| 2026/8/19 | クラウドエージェントがイベントに反応して動く。ゴールを保持して達成まで続ける。サブエージェントを専用VMで動かす | [cursor-cl-0819] |
| 2026/10〜11 | Cloud Agent Canvases（10/16）、Agent SDK（10/20）、**エージェントとの音声チャット**（11/6）【集約サイトのみ・未確認】 | [releases-sh][havoptic-cursor] |

**AI機能のまとめ**: 自社モデル（Composer）と他社モデル（Claude/GPT/Gemini）の併用、Auto モード（自動でモデルを選ぶ）、並列・クラウド・イベント駆動のエージェント、モバイルからの操作、音声。

### 1-2. デザイン
- **ブランド**: 2025年11月、エージェンシー Chimera と組んで「書体中心」のブランドに刷新した。ロゴは大きく変えず、画面での見やすさを最適化した。ロゴは「キューブ」で、2D と 2.5D の版がある。社名は「Cursor」とだけ呼ぶよう指定している [designcompass][cursor-brand]。
- **デザインの責任者**: Ryo Lu（元 Notion のデザイナー）が2024年11月にデザインリードとして参加した。最初の大仕事は、ばらばらだった Tab、インライン編集、Chat、Composer、Agent を「**エージェント1つ**」の概念に統合すること。Figma の詳細なモックより、高速なプロトタイプを優先するスタイル [sspai]。Fast Company は、彼が Lee Robinson と2人、約1週間で新方針の試作「Baby Cursor」を作ったと報じた [fastco-design]。
- **操作感**: VS Code のフォークなので、拡張機能やキーバインドを含めて乗り換えの摩擦がほぼない（既知）。Tab は「心を読まれているよう」「Tab だけで20ドルの価値がある」と評される [cursor-forum-tab]。一方で「エージェントと組み合わせると補完がうるさい」という声もある [ph-cursor]。
- **評価されている点**: 「AI の機能を足す」のではなく、**エディタの主役をエージェントに置き換えた情報設計**。Cursor 3 の Agents Window がその典型。

### 1-3. 中身（なぜ熱狂されるか、開発体験）
- 「**速さ**」が中毒性を生む。Composer は精度ではトップモデルにやや劣るが、ずっと速い。待ち時間が減ると試行回数が増える [codecademy]。
- 慣れたエディタのまま AI に全面移行できる。チャット欄だけでなく、エディタのあらゆる操作に AI が入っている。
- 開発者が開発者のために作っている。Truell は「自分たちはまずプログラマー」と語り、目標を「**コーディングを、もっと良いものに置き換えること**」としている [lenny-truell]。

### 1-4. 料金（2026年時点、公式ヘルプページの要約）
| プラン | 月額 | 備考 |
|---|---|---|
| Hobby | 無料 | 制限つき |
| Pro | $20（年払い $16） | 使用量の枠つき |
| Pro+ | $60（年払い $48） | Pro の約3倍の使用量 |
| Ultra | $200 | Pro の約20倍 |
| Teams Standard | $40/人 | 2026年6月から、自社モデルと他社モデルで別々の使用量枠。他社モデルには上乗せ料金（$0.25/100万トークン）という報道あり |
| Enterprise | 個別 | |
出典: [cursor-pricing][devto-cursor-pricing]。Auto モードが2026年8月から従量になったかどうかは、資料によって食い違う【未確認】。

### 1-5. 評価
- **G2**: 4.6〜4.7（311件など。時期によって変動）。Gartner は 4.5（140件） [g2-compare][gartner-cursor]。
- **褒め言葉の典型**: 「Tab が心を読む」「複数行の編集を当ててくる」「IDE の中で見えて制御できる。コストも Claude Code より良い」（Product Hunt のスレッドでの大まかな合意） [cursor-forum-tab][ph-cursor-vs-cc]。
- **不満の典型**:
  - 2025年6〜7月の料金改定（リクエスト制から使用量制へ）で大炎上し、公式に謝罪した [tc-cursor-apology]。
  - 2026年も「上限が不透明」「Auto の"無制限"が無制限に感じない」という声が続く [cursor-forum-auto]。
  - 「品質より**予測可能性**の問題」という分析がある [devto-ratelimits]。
  - Claude Code への乗り換え・併用が増えた。「初回の品質は Claude Code、IDE での制御とコストは Cursor」[ph-cursor-vs-cc][miessler]。
  - 「不安定で VS Code に戻る」という記事もある [aim-vscode]。
- **Hacker News / X**: 今回は個別スレッドを確認できなかった【未確認】。

### 1-6. 会社と人物
- **創業**: MIT 出身の4人（Michael Truell〈CEO〉、Sualeh Asif、Arvid Lunnemark、Aman Sanger）。Forbes は買収完了時点で各人の純資産を約27億ドルと推定した [bgov-close][americanbazaar]。
- **Truell の考え方**:
  - 長く残るコードでの「バイブコーディング」は推奨しない。
  - プログラミングは自然言語や疑似コードに近づき、非エンジニアにも開かれる。ただしプロには精密さを残す。
  - エージェントは「何時間・何日も人と並んで働く」ものになる [lenny-truell][claude-cursor-qa]。
  - 2026年1月の全社集会で「自社モデルが必要だ」と宣言した。フロンティアラボへの依存を減らし、価格の主導権を握るため [westfield-truell]。
- **資金調達と評価額の推移**:
  | 時期 | 内容 | 出典 |
  |---|---|---|
  | 2024/12 | $100M、評価額 $2.5B | [tc-2024] |
  | 2025年中頃 | $900M、評価額 $9.9B | [bloomberglaw] |
  | 2025/11 | $2.3B、評価額 $29.3B | [outlook] |
  | 2026/4 | 約$50B で20億ドル超の調達を交渉と報道。同時に **SpaceX が既定の評価額で買収できる権利**を得る契約 | [tnw-50b][9to5mac] |
  | 2026/6/16 | SpaceX（xAI と合併済み）が全株式による**$60B 買収**を発表 | [siliconangle-spacex] |
  | 2026/8/14 | 買収完了。法人名 Anysphere とブランド Cursor は当面維持。ただし「いずれブランドを段階的に廃止する可能性」と社員に伝えたとの報道あり | [bgov-close][tnw-close] |
- **収益**:
  - ARR 20億ドル（2026年2月）→ 30億ドル（4月下旬）→ 40億ドル（6月上旬、Forbes）。B2B に限ると約26億ドル（6月、Reuters）。
  - 年10万ドル以上払う顧客が3,000社超。企業顧客が年換算収益の75%（2026年5月）。
  - 2026年末に60億ドル超を見込む [devto-4b][eweek-fastest][dealroom-cursor]。
  - 買収後（2026年11月時点）の数字は【未確認】。
- **買収の意味（報道の解釈）**: xAI の Grok はコード生成で他社に遅れていた。その穴を埋める買収、という見方 [fastco-spacex][thenewstack-spacex]。

### 1-7. 盗めるポイント
- **機能**:
  - 同じ依頼を複数のエージェント（モデル）に並列で投げ、**結果を並べて選ぶ**UI。
  - 自社の「速いモデル」と他社の「賢いモデル」を使い分け、どちらを使うかは Auto に任せる。
  - クラウドでゴールを保持し続け、イベントで起動するエージェント。
  - スマホと音声で「指示だけ出す」体験。
- **デザイン**: 機能を増やさず「**主役の概念を1つにまとめる**」（Ryo Lu の統合）。乗り換えコストゼロの土台（VS Code フォーク）に乗る。
- **成長**:
  - 開発者が開発者に勧める口コミ（Tab の「魔法」体験）から入り、ボトムアップで企業に広がる。最終的に企業が収益の75%を占める。
  - 他社モデル依存を自社モデルで下げて、粗利と価格の主導権を取り戻す。
- **反面教師**: 料金改定を説明せずに出すと、熱狂がそのまま怒りに変わる。

---

## 2. GitHub（運営: Microsoft。2025年8月から CoreAI 部門の傘下）

### 2-1. 機能
**主要機能**: Git リポジトリのホスティング、Pull Request とコードレビュー、Issues/Projects、Actions（CI/CD）、Codespaces、Packages、セキュリティ（Dependabot など）、GitHub Mobile、そして **GitHub Copilot**（補完、チャット、コーディングエージェント、CLI）。

**最近1年の新機能**
| 時期 | 内容 | 出典 |
|---|---|---|
| 2025/10（Universe 2025） | **Agent HQ**: Anthropic、OpenAI、Google、Cognition、xAI などのエージェントを GitHub 上に集約する。最初の部品は Mission Control（ブランチ管理、エージェントのID、アクセス方針） | [gh-agenthq][sdtimes] |
| 2026/2 | Agent HQ で Copilot、Claude、Codex を GitHub と VS Code 上で並べて動かせるように | [gh-feb26] |
| 2026/4/27 発表 → 6/1 実施 | Copilot を**使用量課金（GitHub AI Credits）**へ移行。トークン単位で消費する | [gh-billing] |
| 2026/5〜7 | **GitHub Copilot app**（デスクトップ。macOS/Windows/Linux）。Build 2026 で発表し、5月にテクニカルプレビュー、6月に一般提供、7月に全プランへ。セッションごとに git worktree で隔離する。**Canvases**（人とエージェントが双方向に使う作業面）。ローカル/クラウドのサンドボックス | [gh-app][helpnet][thurrott] |
| 2026 | Copilot セッションの**リモート操作**が github.com と GitHub Mobile で一般提供（PCで始めてスマホで仕上げる） | [helpnet] |
| 2026/10/28（Universe 2026） | **Copilot Fusion**: タスクを1つのモデルに送るか複数に送るかを自動で判断するルーティングとオーケストレーション。全プランで一般提供、追加料金なし（使ったモデル分だけ課金）。Nadella は「40%速く、最大77%安い」と主張【自社の主張】。**Copilot Projects**: 複数リポジトリにまたがるエージェント作業を、管理された並列セッションで実行（公開プレビューか全員提供かは報道が割れている） | [tnw-fusion][itwire][unite-fusion] |

**利用の数字（Octoverse 2026。対象期間は2025/10〜2026/9）**
- 開発者は2億2,500万人超（iTWire 経由）。2025年版は1億8,000万人超 [itwire][octoverse25]。
- Pull Request のうちエージェントが始めたものは、2026年3月の17%から**9月には40%超**へ [vsm-octoverse][itwire]。
- Copilot の月間アクティブユーザーの55%がエージェント機能を使っている（前年は35%） [octoverse26]。
- Copilot の有料契約は470万（2026年1月、前年比+75%。Microsoft の決算説明会、二次情報） [getpanto]。累計ユーザーは2,000万超（2025年7月） [tc-copilot-20m]。

### 2-2. デザイン
- **Primer デザインシステム**: Web、ネイティブモバイル、デスクトップの各ガイドラインがある。ライトとダークの2モードがあり、それぞれに標準、dimmed、ハイコントラスト、**色覚多様性向け**のテーマを用意している。Figma ライブラリは変数でモードを切り替えられる [primer][gh-inclusive]。
- **考え方**: 「ダークモードはもう"あると嬉しい"ではなく、当然の期待」 [gh-theme]。
- **書体**: Mona Sans / Hubot Sans（GitHub 独自）。ライセンスについては「SIL OFL のオープンソース」とする情報と「専有の可能性」とする情報が混在しており【未確認】。筆者の記憶では2022年に OFL で公開されている。
- **評価されている点**: アクセシビリティとテーマの網羅性。Octocat、Mona（マスコット）、Contribution グラフ（草）という**遊びの資産**も強い（既知）。モバイルアプリのデザインを第三者が評価した資料は見つからなかった【未確認】。

### 2-3. 中身（なぜ熱狂されるか）
- **ネットワーク効果の王者**: 2億人超の開発者。プロフィールとスター、草（Contribution グラフ）が「**開発者の履歴書・SNS**」になっている（既知）。
- エージェント時代も「最後にコードが集まる場所」はここ。Agent HQ は「どのエージェントを使っても、PR と権限管理は GitHub で」という**中立ハブ戦略**【推測】。

### 2-4. 料金（2026年）
| プラン | 価格 | 備考 |
|---|---|---|
| GitHub Free / Team / Enterprise（リポジトリ本体） | Free / Team $4/人 / Enterprise $21/人 | 【既知・2026年の最新価格は未確認】 |
| Copilot Free | 無料 | 制限つき |
| Copilot Pro | $10/月 | |
| Copilot Pro+ | $39/月 | 基本 $39 ＋ 変動する「flex」枠 $31 ＝ 合計 $70 相当の使用量 |
| **Copilot Max（新設）** | $100/月 | |
| Copilot Business / Enterprise | $19 / $39 （1人あたり） | |
出典: [gh-billing][gh-flex]。年払いの人は、契約が切れるまで旧方式（premium request）のまま。

### 2-5. 評価
- **G2（Copilot）**: 4.5（270〜294件）。Gartner は 4.4（292件） [g2-compare][for-you-g2]。
- **褒め言葉の典型**: どこでも使える（VS Code、JetBrains、CLI、デスクトップ、モバイル）。企業の調達とセキュリティに通りやすい。価格が安い（Pro $10）【推測を含む】。
- **不満の典型**:
  1. **2026年6月の課金ショック**:
     - 「1か月分の枠が初日で消えた」（VS Code のエージェントで） [techspot-billing][tc-whatajoke]。
     - 「最大100倍の値上げ」の報告 [toms-billing]。
     - GitHub の Discussion に400件超のコメントと約900の反対票（二次情報） [devto-furious]。
     - The Register の「怒った開発者が Copilot から逃げると宣言」が HN でも批判的に議論された [register-exit]。
  2. **障害の多発**:
     - 2025年5月〜2026年4月に257件のインシデント、うち重大障害48件（集計記事）。
     - 2026年4月は1か月で10件。10/7 には世界規模で2時間超の障害 [devx-outage]。
     - 原因として「AI エージェントが生む負荷」説がある。容量計画は2025年10月の「10倍」から2026年2月には「30倍必要」へ（報道、公式の原因説明ではない）。
     - Mitchell Hashimoto（HashiCorp 共同創業者）は「1日に何時間も締め出されるなら、もう真剣な仕事の場ではない」と書いた [devx-outage][register-outage]。
  3. AI 生成の低品質な PR や Issue が増えているという声（根拠は弱い） [devx-outage]。

### 2-6. 会社と人物
- **歴史（既知）**: 2008年に Chris Wanstrath、PJ Hyett、Tom Preston-Werner、Scott Chacon が創業した。2018年に Microsoft が75億ドルで買収（発表）。
- **2025年8月**: CEO の Thomas Dohmke が退任を発表した（年末まで在任、自身のスタートアップを創業するため）。**後任の CEO は置かず**、GitHub は Microsoft の CoreAI 部門（EVP Jay Parikh）の傘下に入った。Asha Sharma（AI プラットフォーム VP）と Julia Liuson（開発者部門のトップ）が指揮を分担する [axios-dohmke][geekwire-coreai]。
- **見られ方**: アナリストは「独立性は確実に下がる」と見ている [geekwire-coreai]。2026年の課金変更と障害で「Microsoft 化」への懸念が強まった【推測】。

### 2-7. 盗めるポイント
- **機能**:
  - **中立ハブ**（他社のエージェントも自分の上で動かす）。
  - モデルの自動ルーティング（Fusion）で「どのモデルを使うか」をユーザーに考えさせない。
  - PC で始めた作業をスマホで仕上げるリモート操作。
  - Canvases（人と AI が同じ面を編集する）。
- **デザイン**: 色覚多様性テーマまで含めたテーマ体系。草グラフのような「**継続が見える化された自己表現**」。
- **成長**: プロフィールを「履歴書」にしてネットワーク効果を作る。無料で圧倒的に広げ、企業から稼ぐ。
- **反面教師**: 定額から従量への移行は「同じ値段で減る」と受け取られる。インフラが成長に追いつかないと信頼を失う。

---

## 3. Vercel（運営: Vercel Inc.、本社サンフランシスコ）

### 3-1. 機能
**主要機能**: Git を push するだけのデプロイ。**PR ごとのプレビューURL**。グローバルCDN、Fluid compute（サーバーレス）。Next.js の開発元。AI SDK、**v0**（AI でアプリを生成。旧 v0.dev、現在は v0.app）、Analytics/Observability、WAF。

**最近1年の新機能**
| 時期 | 内容 | 出典 |
|---|---|---|
| 2025/12 | React2Shell（CVE-2025-55182、CVSS 10.0）。公表前に React チームと WAF ルールを作り、全ユーザーに適用した。HackerOne で WAF 回避1件につき5万ドルのバウンティ（「100万ドルのハッカーチャレンジ」） | [vercel-r2s][cyberscoop] |
| 2026/2 | Geist Pixel（書体ファミリーの拡張） | [geist-pixel] |
| 2026/2 | **v0 を作り直し**: Vercel Sandbox（軽量VM）上で実行する。任意の GitHub リポジトリを取り込み、環境変数を自動で取得する。チャットごとにブランチを作り、PR を出し、マージでデプロイ | [v0-new][devto-v0] |
| 2026/5〜10 | v0: 許可制でターミナルコマンドを実行（5月）、Cmd+K（6月）、Design Systems 2.0（6/30。自社のコンポーネント、色、フォントで生成）、Code タブ（9〜10月） 【一部は集約サイト】 | [havoptic-v0][ph-v0] |
| 2026/6〜10（Ship 2026: ロンドン、ベルリン、NY、シドニー、SF） | **Agent Stack**（AI SDK + AI Gateway + Sandbox + Workflow SDK + Chat SDK）、**eve**（本番エージェントを作るOSSフレームワーク）、**Vercel Connect**（長期の資格情報を短期のスコープ付きトークンに置き換える）、Vercel Agent（アプリやエージェント基盤を AI が能動的に保守する）。AI Gateway は200超のモデル、統合認証、支出追跡、データ保持ゼロ、キー/プロジェクト/個人/チーム単位の予算 | [vercel-ship26][itbrief-vercel][siliconangle-vercel] |

### 3-2. デザイン
- **Geist デザインシステム**: 色、タイポ、マテリアル、レイアウト、React コンポーネントまで公開している。書体 **Geist**（Sans と Mono）は Basement Studio と共同で作り、OSS として公開した。その後 Geist Serif と Geist Pixel が加わった [geist][basement-geist][geist-serif]。
- **ブランド**: 黒と白、三角形（▲）のロゴ。抑制的で、情報密度が高く速いダッシュボード、という評価（第三者の分析） [crosley-vercel]。
- **評価されている点**:
  - 「**開発者体験そのものがデザイン**」。push するとプレビューURLがコメントで届く、という一連の流れが作品になっている。
  - 書体とデザインシステムを OSS にして「Vercel っぽさ」を業界標準にした。shadcn/ui と Geist の見た目が、AI が生成するUIの既定の見た目になっている【推測】。

### 3-3. 中身（なぜ熱狂されるか）
- 「git push だけで世界に出る」「PR ごとに URL があり、デザイナーや PM がそのまま確認できる」（既知）。
- **AI 時代の「出口」を押さえた**: AI エージェントが作ったアプリの行き先になっている。Rauch によれば、Vercel 上のアプリの約30%は AI エージェント由来（2026年4月） [tc-vercel-ipo]。2026年10月のポッドキャストでは「デプロイの60%がエージェント由来、年初は3%」と報じられた【二次情報】 [sourcery]。Claude Code がよく使う公開先になったことで収益が伸びた、という分析もある [dealroom-vercel]。

### 3-4. 料金
| プラン | 価格 | 備考 |
|---|---|---|
| Hobby | 無料 | 個人・非商用。Active CPU 4時間、Sandbox 5時間を含む |
| Pro | $20/人/月 | 毎月 $20 分の使用量クレジット込み。Active CPU は $0.128/時〜 の従量（I/O 待ちの時間は課金しないので、AI 呼び出しが多い処理で最大90%節約と自社は主張） |
| Enterprise | 個別 | |
| v0 | Free $5、Premium $20、Team $30/人 の月額クレジット（クレジット制へ移行時の公式発表）。モデル単価は v0 Mini $1/$5、v0 Pro $3/$15（入力/出力、100万トークンあたり、集約サイト）【未確認】 |
出典: [vercel-pricing][vercel-activecpu][v0-pricing][orb-vercel]

### 3-5. 評価
- **褒め言葉の典型**:
  - 「Next.js なら他のホストは比較にならない」 [cadence-review]。
  - プレビューデプロイ、速さ、ダッシュボードの美しさ。
  - v0 は「デモではなく本物を出荷できる」と評され、利用者は400万人 [saastr-v0]。
- **不満の典型**:
  1. **予想外の高額請求**: Cara アプリの9.6万ドル、$20プランで$602 など（逸話の集積） [claudeissues-vercel][vercel-forum-bill]。帯域の超過料金 $0.15/GB [findstack]。
  2. **Next.js のロックイン**: 「自社プラットフォーム向けにフレームワークを最適化している」という批判。インフラではなく「**ワークフローのロックイン**」だという分析もある [sacra-lockin][massivegrid]。
  3. **v0 のクレジット制**: 「無制限から制限付きクレジットへの変更で大量離脱」（フォーラムでの表現）。「同じエラーの修正に60回」「1日$10〜30溶ける」 [v0-crisis][superdesign-v0]。
  4. **CEO の政治的炎上（2025年9月）**: Rauch が Netanyahu との写真を投稿し、一部の開発者がボイコットと移行（Netlify や Cloudflare へ）を表明した。規模は報道によって「数百人」から「一部」まで幅がある [mee-vercel][protos]。
  5. React2Shell（2025年12月）は Next.js 利用者全体に影響した。ただし Vercel の対応の速さを評価する声もある [cyberscoop]。
- **G2**: 今回は確認できなかった【未確認】。

### 3-6. 会社と人物
- **Guillermo Rauch（創業者・CEO）**:
  - アルゼンチンの Lanús 生まれ。子どもの頃からプログラミングを始め、高校卒業前に最初の仕事に就いた。MooTools などの OSS に貢献した [eleconomista][podbay]。
  - 最初のスタートアップ（Cloudup）を WordPress（Automattic）に売却し、2015年末に Vercel（当時の社名は ZEIT。2020年に改名、既知）を創業した [ceointerviews]。Next.js の生みの親 [sequoia]。Socket.io の作者として知られるが、今回の検索では確認できなかった【未確認】。
  - **考え方**: 「機械を作る機械（the machine that builds the machine）」。人の価値は、実行から「方向づけ、選択、基準を上げること」へ一段上がる [eleconomista]。
- **資金調達**: Series F 3億ドル、ポストマネー評価額**93億ドル**（2025/9/30、Accel と GIC が共同リード）。加えて社員・初期投資家向けの約3億ドルのセカンダリー [vercel-seriesf][gic]。
- **収益**:
  - ARR 約3.4億ドル（2026年2月、Sacra の推定）。
  - 年換算収益**7億ドル・前年比+180%**（TomorrowX Summit での発言として報道）。
  - 「5億ドル超（2026年7月上旬）」「約6億ドル（2026年10月、未確認）」という情報もある [sacra-vercel][dealroom-700m][fourweek][valueadd]。
- **IPO**: 2026年4月の HumanX で「準備はできていて、日々さらに整っている。時期は言えない」と発言した。Bloomberg Línea は「2027年の IPO を見込む」と報じた【見出しのみ確認】 [tc-vercel-ipo][bloomberglinea]。

### 3-7. 盗めるポイント
- **機能**:
  - **すべての変更にURL**（プレビューを共有の単位にする）。
  - AI Gateway 型の「多モデル＋予算上限」。
  - Sandbox（AI が生成したコードを隔離VMで安全に実行）。
  - 短期トークンによるエージェントの権限管理（Connect）。
- **デザイン**:
  - 独自の書体とデザインシステムを OSS 化し、**業界の見た目を自社色に染める**。
  - 黒白ミニマル＋高い情報密度＋速さ。
- **成長**:
  - OSS のフレームワーク（Next.js）で入口を作り、ホスティングで稼ぐ。
  - **AI エージェントの既定の公開先になる**（AX 戦略）。
  - v0 で非エンジニアを取り込む。
- **反面教師**: 従量課金の青天井請求。経営者個人の政治的発信がブランドに直撃する。

---

## 4. Netlify（運営: Netlify Inc.、本社サンフランシスコ、デンマーク系の創業者）

### 4-1. 機能
**主要機能**: Git 連携の自動デプロイ、デプロイプレビュー、Functions/Edge Functions、Forms、Identity/Auth、DB、Image CDN、Netlify Drop（ドラッグ&ドロップで公開、既知）。**Jamstack** を提唱した会社。

**最近1年の新機能**
| 時期 | 内容 | 出典 |
|---|---|---|
| 2025/10 → 2026 | **Agent Runners**: 本番アプリに対して、Claude Code、OpenAI Codex、Google Antigravity、Meta Muse、OpenCode などのエージェントを Netlify 上で実行する。AI Gateway（Claude Sonnet 5、GPT-5.6 などを追加） | [netlify-agentrunners][netlify-cl-ai] |
| 2025 → 2026 | **Agent Experience（AX）**: 「DX は人間の開発者向けに最適化する。AX は人間が送り出す AI エージェント向けに最適化する」。netlify.ai（エージェント向けのオンボーディングと文脈）。ChatGPT から直接作られるサイトが1日1,000超（2025年の主張） | [netlify-ax][netlify-ax-kb] |
| 2026/4 | Pro の**席数を無制限・無料**に、フォーム送信も無制限・無料に | [netlify-apr26] |
| 2026/7 | 追加クレジットの単価を改定（Personal は$5で200→500、Pro は$10で1,500） | [netlify-pricing-search] |
| 2026/8 | 約8年使ったティール色の宝石ロゴを廃止し、新ロゴ「**Netlify Spark**」へ（一点から外へ広がるエネルギー。光の分散、収束、速度、成長がモチーフ） | [netlify-logo] |
| **2026/11/18** | **新しい Netlify 体験**: AI エージェントでアプリを作り、プレビューで直す。非エンジニアと開発者が同じアプリを扱う（ビジネス側はエージェント、開発者は Git、IDE、AI アシスタント）。**Netlify Server**（リアルタイム処理、常時接続、長時間処理。デプロイプレビューごとに専用サーバー環境があり、1万超のサーバーが稼働中）。**Connectors 150超**（Notion、Stripe、Airtable、Linear など）。新ブランド・新サイト・新アプリを同時に公開し、新ミッションは「想像を現実に変えるために存在する」 | [netlify-pr-1118][netlify-brand] |

### 4-2. デザイン
- **ブランド**: 2026年に全面刷新した。ティールの宝石から **Spark** へ。新規ユーザーには段階的に展開し、一部は待機リスト制 [netlify-logo][netlify-brand]。新パレットの色は確認できなかった【未確認】。
- **オンボーディング**: 「初めての作り手」向けの導線を最初から設計し直した [netlify-brand]。従来から「GitHub リポジトリをつないでビルドコマンドを入れれば、すぐ動く」という導入の速さが一番褒められている [capterra-netlify]。
- 社内アプリ「Netlidesk」: CISO が6時間で最初の動く版を作り、開発者と6週間で本番化した。未処理のチケットは1か月で約300から70へ減り、45の自動化が定型サポートの約80%を処理している。自社の新体験を自社で使う**ドッグフーディングの物語**としてブランドに使っている [netlify-pr-1118]。

### 4-3. 中身（なぜ熱狂されるか）
- 「非エンジニアがアプリを始め、開発者がそれを本番品質に育てる」。**プロトタイプツールと本番インフラの谷を埋める**という明確な主張 [netlify-pr-1118]。
- 数字（自社発表、2026/11/18）:
  - **1日最大10万件の新規登録**、**週100万超の新規プロジェクト**。
  - ユーザー数は約2,500万。
  - 「AI での構築は初めて」と答えるユーザーが半年で400%超増えた [netlify-pr-1118]。
- AX という**概念に名前をつけて業界の言葉にした**（The New Stack、a16z などで議論された） [tns-ax][a16z-ax]。

### 4-4. 料金（クレジット制）
| プラン | 月額 | クレジット | 備考 |
|---|---|---|---|
| Free | $0 | 300 | オーナー1人 |
| Personal | $9 | 1,000 | オーナー1人 |
| Pro | $20 | 資料によって1,000〜5,000【未確認】 | 席数無制限（2026年4月から）。5,000以上なら余りを翌月に繰り越せる |
| Enterprise | 個別 | | |
出典: [netlify-credit-docs][netlify-apr26]

### 4-5. 評価
- **Capterra / Software Advice**: 4.6（90件）。G2 は71件（星の平均は未確認） [capterra-netlify][g2-netlify]。
- **褒め言葉の典型**: 設定が速い、Git と自動デプロイ、無料枠が太い、デプロイプレビュー。
- **不満の典型**:
  - ビルド時間と帯域の上限。上位プランは小規模チームには高い。
  - ビルドが遅いことがあり、エラーログが不親切。
  - バックエンドや長時間処理に弱い（Netlify Server はこの不満への答えと読める【推測】）。
  - 請求が不明瞭（Trustpilot の単発の声） [g2-netlify][capterra-netlify][aws-netlify]。
  - 2024年には、DDoS で無料ユーザーに約10万ドルの請求が来て話題になり、Netlify が免除した事件があった（既知、今回の検索では出典未取得）。

### 4-6. 会社と人物
- **Mathias（Matt）Biilmann（共同創業者・CEO）**: デンマーク出身。サンフランシスコで CMS のスタートアップ Webpop を運営していた頃に「Git 中心のワークフロー」の台頭に気づき、2014年に創業した。**AX という言葉の提唱者**。「最初の10年は開発者がアイデアを形にするのを簡単にすることに集中した。次は、ビジネスの問題を理解している人なら誰でも、AI エージェントやプロの開発者と一緒にソフトを作れる世界」 [wiki-netlify][netlify-pr-1118]。
- **Christian Bach（共同創業者）**: Biilmann の幼なじみ。デンマークのクリエイティブエージェンシーの幹部から2015年に参加した。肩書は Chief Strategy & Creative Officer（Wikipedia、最新かどうかは未確認） [wiki-netlify]。
- **資金調達**:
  - 2016年にエンジェルから210万ドル → a16z リードの Series A 1,200万ドル → Series C 5,300万ドル（2020年3月、EQT リード）→ **Series D 1.05億ドル、評価額20億ドル（2021年11月、Bessemer リード）**。
  - 累計約2.12億ドル [netlify-seriesd][tc-netlify-d]。
  - その後の調達は確認できなかった【未確認】。
- **収益**: **2026年末の ARR 1.3億ドル見込み、前年比+約130%**（自社発表）。2025年の ARR は5,700万ドル（Digg の要約、二次情報） [netlify-pr-1118][digg-netlify]。

### 4-7. 盗めるポイント
- **機能**:
  - 「非エンジニアがエージェントで作り、プロが同じプロジェクトをレビューして育てる」**二層コラボ**。
  - 外部のエージェントを自分の上で走らせる（Agent Runners）。
  - 150超のコネクタで「AI に業務データを渡す」。
- **デザイン**:
  - ブランド、サイト、アプリを**同日に刷新**して「生まれ変わった」物語にする。
  - 初めての作り手向けのオンボーディングを最初に置く。
- **成長**:
  - 概念（Jamstack、AX）に名前をつけて業界の議題を握る。
  - 席数を無制限・無料にしてチームで使う障壁を消す。
  - 自社のドッグフーディング（Netlidesk）を実例として語る。

---

## 5. 比較表

### 5-1. 基本プロフィール
| 項目 | Cursor | GitHub | Vercel | Netlify |
|---|---|---|---|---|
| 一言で | AI ファーストのエディタ → エージェント管理室 | コードの置き場＋開発者SNS → エージェントのハブ | フロントエンド/AI アプリの公開先＋v0 | Web の公開先 → 非エンジニアも使う AI アプリ基盤 |
| 運営 | Anysphere（SpaceX の子会社、2026/8〜） | Microsoft（CoreAI 傘下） | Vercel（独立、IPO 準備中） | Netlify（独立） |
| 創業 | 2022年頃、MIT の4人（既知） | 2008年（既知） | 2015年（ZEIT） | 2014年 |
| キーパーソン | Michael Truell、Ryo Lu（デザイン） | Jay Parikh、Julia Liuson（CEO 不在） | Guillermo Rauch | Mathias Biilmann、Christian Bach |
| 規模（主な数字） | ARR 約40億ドル（2026/6、報道） | 開発者2.25億人、Copilot 有料470万 | 年換算収益 約7億ドル（報道） | ARR 1.3億ドル見込み、ユーザー約2,500万 |
| 成長率 | 2026年2月から6月で2倍 | Copilot 有料が前年比+75% | 前年比+180%（報道） | 前年比+約130%（自社） |
| 評価額 | 600億ドル（買収額） | 75億ドル（2018年の買収額、既知） | 93億ドル（2025/9） | 20億ドル（2021/11） |

### 5-2. 機能・AI
| 項目 | Cursor | GitHub | Vercel | Netlify |
|---|---|---|---|---|
| 主役のAI | Composer（自社）＋他社モデル、Agents Window | Copilot（Fusion で自動ルーティング）、Agent HQ | v0、AI SDK、AI Gateway、Vercel Agent | Agent Runners（他社エージェントを実行）、AI Gateway |
| 並列エージェント | ◎（最大8並列、クラウドVM） | ◎（Copilot app で worktree 隔離、Projects） | ○（Sandbox、Workflow） | ○（Runners） |
| モバイル | iOS アプリ（ベータ） | GitHub Mobile でリモート操作 | 【未確認】 | 【未確認】 |
| 非エンジニア向け | △ | △（Spark は未調査） | ◎ v0 | ◎ 新体験 |
| プレビュー | エージェントの差分 | PR | PR ごとの URL | デプロイプレビュー＋プレビューごとのサーバー |
| 独自の思想 | 「コーディングを置き換える」 | 「どのエージェントも GitHub へ」 | 「機械を作る機械」 | 「AX」「想像を現実に」 |

### 5-3. デザイン・ブランド
| 項目 | Cursor | GitHub | Vercel | Netlify |
|---|---|---|---|---|
| 色 | 黒・白・グレーの書体中心（Chimera） | Primer（ライト/ダーク＋色覚多様性テーマ） | 黒と白、▲ | ティールの宝石 → Spark（2026） |
| 書体 | ブランド書体中心【詳細未確認】 | Mona Sans / Hubot Sans | Geist（Sans/Mono/Serif/Pixel、OSS） | 【未確認】 |
| 操作感の核 | Tab の予測、エージェント中心のUI | PR、草グラフ、通知 | push → URL がコメントで届く | リポジトリ接続から1分で公開 |
| 評価点 | 概念の統合（Ryo Lu） | アクセシビリティ | ミニマル、情報密度、OSS デザインシステム | 初めての人向けの導線、刷新の物語 |

### 5-4. 料金と不満
| 項目 | Cursor | GitHub | Vercel | Netlify |
|---|---|---|---|---|
| 個人の入口 | 無料 / Pro $20 | Copilot Free / Pro $10 | Hobby 無料 / Pro $20 | Free / Personal $9 |
| ヘビー向け | Ultra $200 | Max $100 / Pro+ $39 | 従量（Active CPU） | クレジットを追加購入 |
| 課金モデル | 使用量の枠＋従量 | AI Credits（トークン単位、2026/6〜） | 席＋使用量クレジット＋従量 | クレジット制 |
| 典型的な不満 | 上限が不透明、2025年の料金炎上 | 課金ショック、障害の多発 | 青天井請求、Next.js ロックイン、CEO の炎上 | ビルドと帯域の上限、バックエンドの弱さ |
| 評価サイト | G2 4.6〜4.7 | G2 4.5（Copilot） | 【未確認】 | Capterra 4.6 |

---

## 6. 「4つの良いとこ取り」をしたらどうなるか（超すごいアプリへの示唆）

**コンセプト案: 「話すだけで作れて、URL で配れて、みんなで育てられる"アプリ工房"」（iOS / Android / Web 共通）**

1. **入口は Netlify と v0**: 非エンジニアが「こういうのが欲しい」と話すか打つだけで始められる。最初の1分で成功体験を出す（新体験のオンボーディング、テンプレ、Design Systems 2.0 の「自分の色とフォント」）。
2. **作る部分は Cursor**: 1つの依頼を3〜8個のエージェントに並列で投げ、**完成版を並べて「どれがいい？」と選ばせる**。選ぶ行為そのものが楽しいUIにする（ガチャ的な比較体験）【推測：エンタメ化の余地】。速いモデルで即座に下書きし、賢いモデルで仕上げる（Composer と他社モデルの使い分け、Fusion の自動ルーティング）。
3. **配る部分は Vercel**: すべての版に**共有URL**をつける。友達や同僚に送ればすぐ触れて、コメントできる。プレビューURLをバイラルループの単位にする（「作った」→「URL を送る」→「受け取った人も作り始める」）。
4. **育てる部分は GitHub**: 作品の履歴、草グラフ（継続の可視化）、スター、フォーク（他人の作品を複製して改造）。**作り手のプロフィール＝ポートフォリオ兼SNS**にする。他社の AI も受け入れる中立ハブにする（Agent HQ）。
5. **スマホと音声が主役**: Cursor の iOS アプリと音声チャット、GitHub Mobile のリモート操作の延長として、「通勤中に話してエージェントに指示し、帰宅したら完成している」体験。クラウドエージェントがゴールを保持して、終わったら通知する。
6. **料金の不満を先回りして潰す**（4社全員が転んだ場所）:
   - 残量メーターを常に表示し、「この依頼は約◯クレジット」と事前に見積もる。
   - 上限（予算キャップ）を初期設定でオンにする（Vercel AI Gateway の予算機能を最初から）。
   - 定額の「安心プラン」を残す。改定するときは事前に告知し、移行期間を置く。
7. **AX を最初から設計する**: 作られたアプリ自体が、他の AI エージェントから使いやすい構造（API、コネクタ）を持つ。Netlify の Connectors のように、Notion や Stripe などとつながった状態で生まれる。
8. **ブランド**: Vercel 的な黒白ミニマル＋独自書体の OSS 化で「見た目の標準」を取りに行く。刷新するときは Netlify 的に「ブランド、サイト、アプリを同日に」出して物語にする。
9. **信頼の基盤**: Sandbox で隔離実行し、短期トークンで権限を管理する（Vercel Connect）。障害対策は GitHub の失敗（エージェントの負荷で容量が10倍→30倍必要に）から学び、**エージェントの利用量はユーザー数の何十倍にもなる前提**で設計する。
10. **反面教師リスト**: 料金を説明しない改定（Cursor、Copilot）、青天井請求（Vercel）、障害の常態化（GitHub）、経営者個人の政治的発信の炎上（Vercel）、親会社都合のブランド消滅リスク（Cursor と SpaceX）。

---

## 7. 出典

### Cursor
- [cursor-2.0] https://cursor.com/blog/2-0 ／ https://cursor.com/changelog/2-0
- [infoq-composer] https://infoq.com/news/2025/11/cursor-composer-multiagent
- [codecademy] https://www.codecademy.com/article/cursor-2-0-new-ai-model-explained
- [learncursor] https://www.learncursor.dev/research/whats-new-in-cursor-2026
- [codersera] https://codersera.com/blog/cursor-ide-complete-guide-2026/
- [latent-space] https://latent.space/wiki/michael-truell/
- [cursor-cl-0813] https://cursor.com/changelog/08-13-26
- [cursor-cl-0819] https://cursor.com/changelog/08-19-26
- [releases-sh] https://releases.sh/cursor/releases
- [havoptic-cursor] https://www.havoptic.com/tools/cursor
- [westfield-truell] https://goodfest.westfield.com/2026/06/the-quiet-galactic-ambitions-of-cursor-ceo-michael-truell/
- [designcompass] https://designcompass.org/en/2025/11/27/typographically-focused-branding-of-ai-tool-cursors/
- [cursor-brand] https://cursor.com/brand
- [sspai] https://sspai.com/post/101207
- [fastco-design] https://www.fastcompany.com/91501353/ai-changed-design-forever-now-what
- [cursor-forum-tab] https://forum.cursor.com/t/my-hot-take-on-cursor-features/15759 ／ https://www.g2.com/survey_responses/cursor-review-13195157
- [ph-cursor] https://www.producthunt.com/products/cursor/shoutouts
- [lenny-truell] https://lennysnewsletter.com/p/cursor-podcast-interview
- [claude-cursor-qa] https://claude.com/customers/cursor-qa
- [cursor-pricing] https://cursor.com/help/account-and-billing/pricing
- [devto-cursor-pricing] https://dev.to/rahulxsingh/cursor-pricing-in-2026-hobby-pro-pro-ultra-teams-and-enterprise-plans-explained-4b89
- [g2-compare] https://www.g2.com/compare/cursor-vs-github-copilot
- [gartner-cursor] https://www.gartner.com/reviews/product/cursor
- [ph-cursor-vs-cc] https://www.producthunt.com/p/general/cursor-or-claude-code
- [tc-cursor-apology] https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/
- [cursor-forum-auto] https://forum.cursor.com/t/cursor-pro-auto-mode-unlimited-usage-no-longer-feels-unlimited/148050/26
- [devto-ratelimits] https://dev.to/oneinfer/cursor-and-claude-code-rate-limits-in-2026-the-shipping-wall-hidden-in-your-ai-coding-stack-2acc
- [miessler] https://danielmiessler.com/blog/dumping-cursor-for-vscode-claude-code
- [aim-vscode] https://analyticsindiamag.com/ai-features/why-developers-are-quietly-returning-to-vs-code-and-ditching-cursor/
- [tc-2024] https://techcrunch.com/2024/12/19/in-just-4-months-ai-coding-assistant-cursor-raised-another-100m-at-a-2-5b-valuation-led-by-thrive-sources-say
- [bloomberglaw] https://news.bloomberglaw.com/private-equity/anysphere-now-valued-at-9-9-billion-breaks-ai-revenue-records
- [outlook] https://www.outlookbusiness.com/deeptech/artificial-intelligence/ai-coding-start-up-anysphere-raises-23-billion-soaring-to-293-billion-valuation
- [tnw-50b] https://thenextweb.com/news/cursor-anysphere-2-billion-funding-50-billion-valuation-ai-coding
- [9to5mac] https://9to5mac.com/2026/04/22/spacex-lands-deal-to-likely-purchase-claude-code-and-openai-codex-competitor/
- [siliconangle-spacex] https://siliconangle.com/2026/06-16/spacex-acquire-vibe-coding-startup-cursor-60b/
- [bgov-close] https://news.bgov.com/mergers-and-acquisitions/spacex-completes-its-60-billion-cursor-acquisition
- [tnw-close] https://thenextweb.com/news/spacex-cursor-acquisition-completed-gpu-fleet
- [americanbazaar] https://www.americanbazaaronline.com/2026/08/14/spacex-completes-60-billion-acquisition-of-cursor-ai/
- [devto-4b] https://dev.to/davekurian/cursor-tops-4-billion-annual-revenue-ahead-of-spacex-acquisition-6ad
- [eweek-fastest] https://www.eweek.com/news/cursor-is-one-of-the-fastest-growing-software-companies-ever/
- [dealroom-cursor] https://dealroom.co/charts/cursor-acquisition-60b
- [fastco-spacex] https://www.fastcompany.com/91560594/spacex-cursor-acquisition-vibe-coding
- [thenewstack-spacex] https://thenewstack.io/spacex-cursor-ai-coding

### GitHub
- [gh-agenthq] https://github.blog/news-insights/company-news/welcome-home-agents/
- [sdtimes] https://sdtimes.com/ai/github-unveils-agent-hq-the-next-evolution-of-its-platform-that-focuses-on-agent-based-development/
- [gh-feb26] https://github.com/resources/insights/enterprise-content-roundup-february-26
- [gh-billing] https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/
- [gh-flex] https://github.blog/news-insights/company-news/github-copilot-individual-plans-introducing-flex-allotments-in-pro-and-pro-and-a-new-max-plan/
- [gh-app] https://github.blog/news-insights/product-news/github-copilot-app-the-agent-native-desktop-experience/ ／ https://github.blog/changelog/2026-06-17-github-copilot-app-generally-available
- [helpnet] https://www.helpnetsecurity.com/2026/06/08/github-copilot-app-ai-coding-agents/
- [thurrott] https://www.thurrott.com/dev/336962/build-2026-microsoft-announces-github-copilot-app
- [tnw-fusion] https://thenextweb.com/news/github-universe-copilot-fusion-octoverse-agents
- [itwire] https://itwire.com/business-it-news/enterprise-solutions/github-announces-new-copilot-fusion-and-copilot-projects-giving-you-smart-self-managing-agentic-developers-with-token-cost-control
- [unite-fusion] https://www.unite.ai/github-makes-copilot-fusion-generally-available-at-universe-2026/
- [octoverse26] https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/
- [octoverse25] https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/
- [vsm-octoverse] https://visualstudiomagazine.com/articles/2026/10/29/github-octoverse-agents-started-more-than-40-percent-of-september-pull-requests.aspx
- [getpanto] https://www.getpanto.ai/blog/github-statistics
- [tc-copilot-20m] https://techcrunch.com/2025/07/30/github-copilot-crosses-20-million-all-time-users/
- [primer] https://primer.style/ ／ https://primer.style/mobile/foundations
- [gh-inclusive] https://github.blog/engineering/user-experience/unlocking-inclusive-design-how-primers-color-system-is-making-github-com-more-inclusive/
- [gh-theme] https://github.blog/news-insights/product-news/accelerating-github-theme-creation-with-color-tooling/
- [for-you-g2] https://for.you.com/posts/ai-coding-assistants-in-2026-what-new-g2-data-reveals-d3496d83
- [techspot-billing] https://www.techspot.com/news/112628-github-switched-copilot-metered-billing-developers-watching-months.html
- [tc-whatajoke] https://techcrunch.com/2026/05/30/what-a-joke-github-copilots-new-token-based-billing-spurs-consternation-among-devs/
- [toms-billing] https://www.tomshardware.com/tech-industry/artificial-intelligence/github-copilot-customers-suffer-from-sticker-shock-as-microsoft-switches-to-usage-based-pricing-customers-report-up-to-100-fold-price-hikes
- [devto-furious] https://dev.to/peremptory/github-copilot-ends-the-flat-rate-era-developers-are-furious-5701
- [register-exit] https://www.theregister.com/ai-and-ml/2026/06/02/github-copilot-users-threaten-exit-as-metered-billing-kicks-in/5249826
- [devx-outage] https://www.devx.com/devx-daily-news/github-outages-2026-ai-coding-agents/
- [register-outage] https://theregister.com/ai-and-ml/2026/08/17/github-has-issues-as-repo-downloads-hit-50-error-rate/5288543
- [axios-dohmke] https://www.axios.com/2025/08/11/github-ceo-dohmke-step-down
- [geekwire-coreai] https://www.geekwire.com/2025/github-will-join-microsofts-coreai-group-with-departure-of-ceo-thomas-dohmke/

### Vercel
- [vercel-r2s] https://vercel.com/react2shell ／ https://vercel.com/blog/our-million-dollar-hacker-challenge-for-react2shell
- [cyberscoop] https://cyberscoop.com/vercel-cto-security-react2shell-vulnerability/
- [geist-pixel] https://vercel.com/blog/introducing-geist-pixel
- [geist-serif] https://vercel.com/blog/introducing-geist-serif
- [geist] https://vercel.com/geist/font ／ https://vercel.com/design/geist
- [basement-geist] https://basement.studio/post/the-birth-of-geist-a-typeface-crafted-for-the-web
- [crosley-vercel] https://blakecrosley.com/guides/design/vercel
- [v0-new] https://vercel.com/blog/introducing-the-new-v0
- [devto-v0] https://dev.to/jovan_chan_9500711396d4e6/v0-by-vercel-review-2026-ui-generation-the-credit-math-and-who-should-actually-pay-20month-31ig
- [havoptic-v0] https://www.havoptic.com/tools/v0
- [ph-v0] https://www.producthunt.com/products/v0/launches
- [vercel-ship26] https://vercel.com/blog/vercel-ship-2026-recap
- [itbrief-vercel] https://itbrief.com.au/story/vercel-unveils-agent-tools-as-deployments-turn-ai-led
- [siliconangle-vercel] https://siliconangle.com/?p=772472
- [vercel-pricing] https://vercel.com/docs/pricing
- [vercel-activecpu] https://vercel.com/blog/introducing-active-cpu-pricing-for-fluid-compute
- [v0-pricing] https://vercel.com/blog/updated-v0-pricing
- [orb-vercel] https://www.withorb.com/pricing-atlas/vercel
- [cadence-review] https://cadence.withremote.ai/blog/vercel-pricing-review
- [saastr-v0] https://www.saastr.com/saastr-ai-app-of-the-week-v0-by-vercel-the-vibe-coding-tool-that-4-million-people-use-to-ship-real-software-not-just-demos
- [claudeissues-vercel] https://claudeissues.com/issue/39075-claude-should-not-default-recommend-vercel-for-deployments
- [vercel-forum-bill] https://community.vercel.com/t/outrageous-billing-on-a-monorepo/34129
- [findstack] https://findstack.com/resources/vercel-alternatives
- [sacra-lockin] https://sacra.com/chat/h/415b5dcd-2122-4d92-899b-57ae49762a68/
- [massivegrid] https://massivegrid.com/blog/why-developers-are-leaving-vercel
- [v0-crisis] https://community.vercel.com/t/v0-pricing-crisis-user-sentiment-analysis/12382
- [superdesign-v0] https://superdesign.dev/blog/v0-review
- [mee-vercel] https://www.middleeasteye.net/trending/developers-drop-vercel-call-boycott-after-ceo-posts-selfie-netanyahu
- [protos] https://protos.com/vercel-faces-user-exodus-after-ceo-picture-with-benjamin-netanyahu
- [eleconomista] https://eleconomista.com.ar/tech/guillermo-rauch-vercel-inteligencia-artificial-agentes-trabajo-996-n97690
- [podbay] https://podbay.fm/p/sourcery/e/1792145510
- [sourcery] https://podbay.fm/p/sourcery/e/1792145510 （2026/10/16 の回の説明文）
- [ceointerviews] https://ceointerviews.ai/interview/948225/
- [sequoia] https://sequoiacap.com/podcast/training-data-guillermo-rauch
- [vercel-seriesf] https://vercel.com/blog/series-f
- [gic] https://www.gic.com.sg/newsroom/all/vercel-closes-series-f-at-9-3b-valuation-to-scale-the-ai-cloud/
- [sacra-vercel] https://sacra.com/c/vercel/
- [dealroom-700m] https://dealroom.co/news/talk-Ed1V9Xz89Ic-vercel-hit-700m-in-annualized-revenue-growing-180-a-year-with-1-25-billi/
- [dealroom-vercel] https://dealroom.co/news/126964-vercels-revenue-grows-86-as-claude-code-makes-it-the-go-to-host-for-ai-b/
- [fourweek] https://fourweekmba.com/companies/vercel/
- [valueadd] https://valueaddvc.com/blog/vercel-nextjs-cloud-platform-company-deep-dive
- [tc-vercel-ipo] https://techcrunch.com/2026/04/13/vercel-ceo-guillermo-rauch-signals-ipo-readiness-as-ai-agents-fuel-revenue-surge/
- [bloomberglinea] https://bloomberglinea.com/latinoamerica/argentina/rauch-de-vercel-anticipa-ipo-para-2027-y-ve-potencial-para-argentina-en-inteligencia-artificial/

### Netlify
- [netlify-pr-1118] https://www.netlify.com/press/netlify-unveils-new-ai-app-building-experience-as-annual-recurring-revenue-approaches-130-million （Firecrawl で本文を取得）
- [netlify-agentrunners] https://netlify.com/press/netlify-launches-ai-agent-runners-to-clear-production-backlogs-turning-days-of-updates-into-minutes
- [netlify-cl-ai] https://www.netlify.com/changelog/new-ai-workflows-agent-runners-and-ai-gateway-beta.md
- [netlify-ax] https://www.netlify.com/agent-experience/
- [netlify-ax-kb] https://www.netlify.com/knowledge-base/what-is-agent-experience-ax-beyond-developer-experience/
- [tns-ax] https://thenewstack.io/beyond-dx-developers-must-now-learn-agent-experience-ax/
- [a16z-ax] https://a16z.com/podcast/agent-experience-building-an-open-web-for-the-ai-era/
- [netlify-apr26] https://www.netlify.com/changelog/2026-04-14-pricing-updates-april-2026/
- [netlify-pricing-search] https://www.netlify.com/changelog/updates-credit-based-personal-and-pro-plans.md
- [netlify-credit-docs] https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
- [netlify-logo] https://www.netlify.com/blog/netlify-new-logo/
- [netlify-brand] https://www.netlify.com/blog/where-apps-come-to-life/ ／ https://www.netlify.com/changelog/2026-11-18-new-netlify-experience/
- [capterra-netlify] https://www.capterra.com/p/154989/Netlify/reviews
- [g2-netlify] https://www.g2.com/products/netlify/reviews
- [aws-netlify] https://aws.amazon.com/marketplace/reviews/reviews-list/prodview-x766iihmfs7zo
- [wiki-netlify] https://en.wikipedia.org/wiki/Netlify
- [netlify-seriesd] https://www.netlify.com/press/netlify-raises-usd105-million-to-transform-development-for-the-modern-web
- [tc-netlify-d] https://techcrunch.com/2021/11/17/netlify-snags-105m-series-d-to-fuel-jamstack-focused-web-development/
- [digg-netlify] https://digg.com/ai/8aymmxv4
