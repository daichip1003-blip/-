# 15. 生産性・メモ・タスク・情報整理（2025〜2026動向）

調査日: 2026-12-08 ／ 担当: 生産性・メモ・タスク・情報整理
対象: 全プラットフォーム（iOS・Android・Web・専用ハード）。ユーザーの手元の端末がAndroidという前提で、Androidで何が足りないかも見る。
注意: 数字の多くは**企業の自己申告**か**第三者による推定（Sacra等）**。区別して書いた。推測には【推測】、確認できなかったものには【未確認】とつけた。Firecrawlは使っていない（WebSearchのみ。ページ本文を直接読めていない数字は検索結果の要約に基づく）。

---

## 1. 要点（5行）

1. **「入力の手間ゼロ」が勝ち筋。** 音声（Plaud、Todoist Ramble、Otter）、スクショ（Pixel Screenshots、Nothing Essential Space、iOS 26）、保存するだけ（mymind、Recall）の3方向から、「とりあえず放り込めばAIが仕分ける」形に収束している。
2. **お金が動いているのは「会話・会議の記録→要約→行動」。** Otter（ARR 1億ドル超、自己申告）、Plaud（年換算売上2.5億ドル、Sacra推定）、Granola（評価額15億ドル）、Notta（全世界1000万人）。BeeはAmazonに、LimitlessはMetaに買収された。
3. **大手は「整理アプリ」から「AIが代わりに動くエージェント」へ。** Notionはカスタムエージェントを公開してから2か月で100万個作られ、従量課金も始めた。ブラウザもDia、Comet、AtlasとAI化が進んでいる。
4. **伸びた個人向けアプリは「認知負荷を減らす」設計。** Tiimo（ADHD向けのビジュアル計画アプリ、2025年のiPhone App of the Year）、TickTick（ToDo、ポモドーロ、習慣、アイゼンハワーマトリクスを1つに）、Obsidian（ファイルは自分のもの、投資家ゼロ）。
5. **Androidの穴ははっきりしている。** Drafts、Things、Shortcuts相当のアプリがなく、Notionは素早い入力とオフラインが弱く、TiimoにはAndroid版がない。Pocketも2025年7月に終了した。「Android＋全機種で動く、入力から行動までつながる箱」は空いている【推測】。

---

## 2. 事例（18件）

### 2-1. Notion（オールインワンワークスペース→AIエージェント）
- **運営**: Notion Labs（米サンフランシスコ）。共同創業者でCEOはIvan Zhao（公開情報）。
- **内容**: ブロック型のドキュメント＋DB。2026年2月にCustom Agents、5月に開発者プラットフォーム（Cursorがローンチパートナー）。2026年7月に、受信箱型ではなくエージェント中心のiOSアプリ「Notion Agents」を出した。
- **伸びた理由**: テンプレートの共有文化、何でも作れる自由度、チームへの浸透、AIを既存の利用者に上乗せして売れたこと。
- **数字**:
  - ユーザー1億人、Fortune 100の62%が利用（[AI Magazine](https://aimagazine.com/news/notion-ai-agents-for-a-workspace-used-by-100-million-people)）
  - 年間売上が5億ドルを超えた（2025年9月、同記事）
  - ARR 8.65億ドル（2026年7月、**Sacra推定**、[Sacra](https://sacra.com/research/notion-at-865m-year-growing-82-yoy/)）
  - 評価額110億ドル（2026年1月の従業員株の売り出し）
  - エージェントは公開後2か月で100万個作られた（[DEV](https://dev.to/pixelaura_tech/notion-ai-agents-hit-1m-builds-with-new-powerful-platform-52a6)）
  - 1,000クレジットあたり10ドルの従量課金
  - 「AI関連が売上の半分超」という話は出典が弱く【未確認】（[CryptoBriefing](https://cryptobriefing.com/notion-30-percent-headcount-increase-ai-development/)）
- **評価・弱点**: 2025年8月にようやくオフラインモードが入った。ただしページごとに手動で指定する方式で、無料プランは自動ダウンロードなし。Androidの起動は2023年初めより2倍以上速くなった。それでも「本当の意味での素早い入力がない」のが最大の欠点と評されている（[TechCrunch](https://techcrunch.com/2025/08/20/finally-notion-now-works-without-an-internet-connection/)、[Android Authority](https://www.androidauthority.com/notion-offline-mode-vs-obsidian-3590238)、[Notion blog](https://www.notion.com/blog/notion-on-android-is-now-more-than-twice-as-fast-to-launch)）。Notion MailとCalendarのAndroid版は【未確認】。
- **盗めるポイント**: 「構造化データ＋AIエージェント」と「従量課金」の組み合わせ。ユーザーがエージェントを作って共有する仕組みが、そのまま増殖の仕組みになっている。

### 2-2. Obsidian（ローカルMarkdownの知識ベース）
- **運営**: Dynalist Inc.系。CEOはSteph Ango（kepano）。もとは熱心なファンで、のちにCEOになった（[Obsidian blog](https://obsidian.md/blog/kepano-ceo/)）。
- **内容**: ローカルのMarkdownファイル、双方向リンク、グラフ表示、数千のプラグイン。2025年8月にデータベース機能「Bases」を出した（[Product Hunt](https://www.producthunt.com/products/obsidian/launches)）。Syncには競合時の扱いの設定（マージかコンフリクトファイル作成か）が加わった（[changelog](https://obsidian.md/changelog/2025-08-05-desktop-v1.9.7/)）。
- **伸びた理由**: 「File over app」（データはアプリより長生きする）、ロックインなし、プラグインのコミュニティ、「第二の脳」ブーム。
- **数字**:
  - 「100%ユーザーの支払いで運営、投資家なし」（[About](https://obsidian.md/about)）
  - チームの人数は資料によって3〜18人とばらつく（[36Kr](https://www.36kr.com/p/3755031628005892)、[Cortex](https://pocketcasts.com/podcast/cortex/9a61baa0-ec2e-0132-1127-059c869cc4eb/the-philosophy-of-obsidian-with-ceo-steph-ango/1bd55485-6779-47a8-9a80-29b55ff5dd6d)）
  - 36Krは評価額3.5億ドルとしているが根拠は【未確認】
  - MAU 150万人・ARR約2,500万ドルは出典が不明な二次情報（[Taskade](https://www.taskade.com/blog/obsidian-history)）
- **盗めるポイント**: データは端末にあるただのファイルで、課金するのは同期と公開だけ。少人数で回す設計。プラグインに任せて本体は小さく保つ。

### 2-3. TickTick（滴答清单）
- **運営**: 中国・杭州のチーム。もとは海外向けのTickTickとして作り、あとから中国向けの「滴答清单」を出した（[少数派](https://sspai.com/post/48249)）。
- **内容**: ToDo、カレンダー、ポモドーロ（タスクに組み込み）、習慣トラッカー、アイゼンハワーマトリクスを1アプリにまとめている（[features](https://ticktick.com/features)）。
- **伸びた理由**: 全機種対応、価格の安さ、「別アプリが要らない」まとめ方。2025年12月にTodoistが25〜40%値上げし、乗り換え先になった（[Asian Efficiency](https://www.asianefficiency.com/task-management/todoist-vs-ticktick/)）。
- **数字**:
  - 2025年のユーザー数は【未確認】。中国国内は2016年に約200万人（[ifanr](https://www.ifanr.com/695714.md)）
  - 「1000万人が使う」という記事あり（[ifanr](https://www.ifanr.com/app/1248533)、日付は未確認）
  - 検索ボリューム+340%（[Exploding Topics](https://explodingtopics.com/topic/ticktick)、期間は不明）
- **盗めるポイント**: 「タスク→集中タイマー→習慣→統計」を1本の流れにまとめる。乗り換え需要（値上げや終了）を取りにいく。

### 2-4. Todoist Ramble（音声でタスクを登録）
- **運営**: Doist（完全リモート。創業者Amir Salihefendić）。
- **内容**: 話している最中に、リアルタイムでタスクに分解して登録する。「やっぱり〜」と言えば修正、「それ消して」で削除、「以上」で終了。Gemini 2.5 Flash Liveを使い、文字起こしを挟まない。音声は保存も学習利用もしない（[TechCrunch](https://techcrunch.com/2026/01/21/todoists-app-now-lets-you-add-tasks-to-your-to-do-list-by-speaking-to-its-ai/)、[Help](https://www.todoist.com/help/articles/dictate-to-add-tasks-with-ramble-P1Raq7vVF)）。
- **数字**: Beginnerプランは月10セッション。iOS、Android、デスクトップ、Webに対応。サブタスクやカスタムリマインダーには非対応（同Help）。
- **盗めるポイント**: 「頭の中を全部しゃべる」と構造化されたタスクになるUX。会話を進めながら直せる。開発の裏話は[Product Talk](https://www.producttalk.org/building-todoist-ramble-how-doist-turned-voice-braindumps-into-real-time-task-capture/)。

### 2-5. Google Keep（Gemini統合）
- **運営**: Google。
- **内容**: 付箋型のメモ。「Help me create a list」でAIがリストを作る（AI Pro/Ultra契約者かPixelのみ）。Material 3 Expressiveのデザイン刷新。2026年10月にKeep内でGemini Liveが使えるようになった（[Help](https://support.google.com/keep/answer/14626262?hl=en)、[Android Authority](https://androidauthority.com/google-keep-gemini-how-to-use-3720665)）。
- **数字**: Playで10億インストール超、推定約23億。評価4.69、約225万件（**AndroidRankによる推定**、[AndroidRank](https://www.androidrank.org/application/google_keep_notes_and_lists/com.google.android.keep)）。
- **盗めるポイント**: 起動して数秒で書ける軽さ、ウィジェット、リマインダー。それでも「整理」と「後で使う」部分は弱く、上に何か載せる余地がある【推測】。

### 2-6. Pixel Screenshots / Magic Cue / Pixel Journal（Google）
- **内容**: スクショをAIで検索できる（Pixel Screenshots）。Magic CueはGmail、カレンダー、メッセージ、スクショをまたいで「必要なときに」情報や行動を差し出す。たとえば友人に到着時刻を聞かれたら便の情報を出す。対象アプリは選べる。Pixel 10ではNotebookLMとも連携。Pixel JournalはGemini Nanoで端末内処理し、書くテーマ（過去の話題、写真や位置からの思い出、目標）を提案する（[Google blog](https://blog.google/products/pixel/google-pixel-10-ai-features-updates/)、[Magic Cue](https://blog.google/products/pixel/google-pixel-magic-cue-ai-feature/)、[9to5Google](https://9to5google.com/2025/08/28/pixel-10-journal-app/)）。
- **弱点**: Pixel限定。Magic Cueは「デジタルの痕跡があるときしか効かない」（TechCrunchのレビュー）。
- **盗めるポイント**: 「探しに行く」から「向こうから出てくる」へ。ただし機種限定なので、どのAndroidでも動くものには需要がある【推測】。

### 2-7. Nothing Essential Space（スクショ＋音声→AIで行動化）
- **運営**: Nothing（英ロンドン。CEO Carl Pei）。
- **内容**: 本体の物理ボタン「Essential Key」で、画面キャプチャや音声メモを保存する。AIが要約やToDoを作り、時間に関係する内容は通知してくれる。のちにセマンティック検索とイベント追跡を追加（[Engadget](https://www.engadget.com/apps/nothing-updates-its-ai-app-with-semantic-search-and-a-new-way-to-track-events-202500495.html)、[Android Central](https://www.androidcentral.com/apps-software/nothing-essential-space-ai-hub-what-pixel-screenshots-should-have-been)）。
- **評価**: 「Pixel Screenshotsがなるべきだった姿」と好評。一方で「他で撮った写真やメモを取り込めない」という不満がある。料金は1年無料、その後は最大120ドル/年という話があるが、出所はリークの文字列で【未確認】。
- **盗めるポイント**: **物理ボタン1回で保存**という最短の入力。Androidならクイック設定タイル、戻るボタンのタップ、電源ボタンの長押し代替、共有メニューなどで再現できる【推測】。

### 2-8. Apple iOS 26 Visual Intelligence（スクショ→カレンダー）
- **内容**: スクショ画面に「Ask」「カレンダーに追加」「画像検索」が出る。予定の情報を読み取り、編集できる下書きを作る（[9to5Mac](https://9to5mac.com/2025/07/15/iphone-screenshots-are-getting-three-powerful-new-features-in-ios-26/)、[MacRumors](https://www.macrumors.com/how-to/use-visual-intelligence-screen-content/)）。
- **弱点**: 日付を誤読する例がある（TechRadar）。iPhone 15 Pro以降のみ。メモアプリへの直接保存は【未確認】。
- **盗めるポイント**: 「スクショ＝行動の起点」。確定前に必ず編集できる確認ステップを挟む。

### 2-9. Samsung Galaxy AI（Now Brief / Note Assist / Transcript Assist）
- **内容**: Now Briefは天気、Energy Score、その日の見通しを毎日まとめて表示する。ボイスレコーダーで文字起こし→要約・翻訳→Samsung Notesへ送ると、Note Assistが自動で整形・要約（標準か詳細）する（[Samsung](https://www.samsung.com/us/support/answer/ANS10000941)、[Samsung ZA](https://www.samsung.com/za/support/mobile-devices/how-to-use-galaxy-ai-transcript-assist/)）。
- **注意**: 「2025年末まで無料」と告知されていた。その後の料金は【未確認】。ネット接続とSamsungアカウントが必要。
- **盗めるポイント**: 「録音→文字起こし→ノート→整形」のアプリ間リレーを1タップで。朝のブリーフィングという毎日の起点を作る。

### 2-10. Plaud（AIボイスレコーダー＋アプリ）
- **運営**: Plaud Inc.（米国と中国・深圳に拠点）。
- **内容**: カード型のNote、ピン型のNotePin、Note Pro（179ドル）。アプリ側の「Plaud Intelligence」はテンプレート1万種以上、Ask Plaud（録音に質問できる）、マルチモーダル入力（音声、テキスト、画像、ハイライト）。GPT/Claude/Geminiを使い分ける（[TechCrunch](https://techcrunch.com/2025/08/27/plaud-launches-a-new-ai-hardware-notetaker-the-179-note-pro)、[Plaud](https://www.plaud.ai/products/plaud-ai-annual-pro-plan-yearly)）。
- **数字**:
  - 出荷100万台超、利用者の約50%がProにアップグレード（**自己申告**、TechCrunch 2025年8月）
  - 年換算売上2.5億ドル、前年比+83%（**Sacra推定**、[Sacra](https://sacra.com/c/plaud)）
  - 2025年の販売台数でEuromonitor「世界No.1 AIノート端末ブランド」（**自社発表**）
  - 全世界のユーザー150万人突破（[ASCII](https://ascii.jp/elem/000/004/363/4363054/)、本文は未確認）
  - Starterは月300分、Proは月1,200分で年99.99ドル
- **盗めるポイント**: ハードで「録る理由」を作り、サブスクで稼ぐ。業界別のテンプレートとテンプレートコミュニティ。スマホだけで同じ体験を作れないか【推測】。

### 2-11. Otter.ai（会議の文字起こし→会議エージェント）
- **運営**: Otter.ai（米。CEO Sam Liang）。
- **数字**: ARR 1億ドル突破（2025年3月）。ユーザーは2,500万人→3,500万人、処理した会議は10億件（2025年12月）。いずれも**自社発表**（[BusinessWire](https://www.businesswire.com/news/home/20251222704206/en/)、[Otter blog](https://otter.ai/blog/otter-ai-breaks-100m-arr-barrier-and-transforms-business-meetings-launching-industry-first-ai-meeting-agent-suite)）。
- **内容**: 声で呼びかけると会議に参加して答えるMeeting Agent、営業向けのSales Agent。MCPサーバーとAPIで、会議データを他のAIに提供する。
- **盗めるポイント**: 記録をため続けると「会社の知識ベース」になる。MCPで外のAIにつなぐ。

### 2-12. Granola（ボットなしのAI会議メモ）
- **運営**: 英ロンドン。共同創業者Chris Pedregal、Sam Stephenson（公開報道より）。
- **内容**: 会議にボットを送り込まず、PCの音声と自分の手書きメモを合わせて要約を仕上げる。2026年に「企業のコンテキストハブ」へ方向転換した。
- **数字**: 2025年5月にシリーズBで4,300万ドル（評価額2.5億ドル）、2026年3月にシリーズCで1.25億ドル（評価額15億ドル）（[TechCrunch](https://techcrunch.com/2026/03/25/granola-raises-125m-hits-1-5b-valuation-as-it-expands-from-meeting-notetaker-to-enterprise-ai-app/)、[Bloomberg](https://www.bloomberg.com/news/articles/2026-03-25/ai-notetaker-granola-hits-1-5-billion-value-in-125-million-funding)）。ユーザー数は【未確認】。
- **盗めるポイント**: 「人が書いた一言を骨組みにして、AIが肉付けする」という役割分担。ボットがいないので、その場の空気を壊さない。

### 2-13. Notta（日本発のAI議事録）
- **運営**: Notta株式会社（創業者は張然。中国出身で日本で起業）。
- **数字**: 2025年4月時点で全世界1,000万人、国内230万人。日経225企業の72%が導入（[DX Magazine](https://dxmagazine.jp/news/ytoda2632-22/)）。シリーズAで9.9億円を調達（[THE BRIDGE](https://thebridge.jp/2025/05/notta-a-provider-of-ai-meeting-minutes-services-raises-990-million-yen-in-series-a-funding)）。AIボイスレコーダー「Notta Memo」とAIイヤホンも発表（[PHILE WEB](https://www.phileweb.com/news/d-av/202505/30/62775.html)、[BI](https://www.businessinsider.jp/article/2506-notta-new-product-notta-memo/)）。2026年の1,500万人という数字は一次情報が【未確認】。
- **盗めるポイント**: 日本語の会議文化（議事録の様式）への特化。ソフトから始めてハードへ広げる。

### 2-14. Bee（Amazonが買収）／ Limitless（Metaが買収）
- **内容**: Beeは49〜50ドルのリストバンドで、日常会話をずっと聞いてToDoや要約にする。CEOはMaria de Lourdes Zollo。2025年7月にAmazonが買収を発表（[TechCrunch](https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/)）。Limitless（米デンバー、ペンダント型）はMetaが買収（[etcentric](https://www.etcentric.org/tag/bee)、日付は【未確認】）。
- **盗めるポイント**: 「生活をまるごと記録→AIが思い出す」という需要は巨大IT企業も認めている。ただしプライバシーへの反発が大きい。スマホ単体で「必要なときだけ」録る形が現実的【推測】。

### 2-15. NotebookLM（Google）
- **内容**: 資料を入れると、要約、Q&A、Audio Overview（2人のAIホストによるポッドキャスト風の解説）を作る。2025年5月にiOS/Androidアプリを出し、オフライン再生やバックグラウンド再生に対応（[Google blog](https://blog.google/technology/ai/notebooklm-app/)）。
- **数字**: アプリは公開10日で100万DL超（約130万台）。iOSとAndroidでほぼ半々（[Appfigures](https://appfigures.com/resources/insights/20250606/2-google-launched-a-mobile-app-for-notebooklm-and-it-just-crossed-1m-downloads)）。「アプリ公開後にユーザーが倍増」は二次情報で【未確認】。
- **盗めるポイント**: **読む→聴く**への変換。通勤中に「あとで読む」をラジオのように消化できる。

### 2-16. 「あとで読む」：Pocket終了 → Readwise Reader / Instapaper / Matter
- **内容**: MozillaのPocketは2025年7月8日に終了した（[TechCrunch](https://techcrunch.com/2025/05/27/read-it-later-app-pocket-is-shutting-down-here-are-the-best-alternatives)）。
- **乗り換え先**:
  - Readwise Reader: RSS、PDF、ニュースレター、YouTubeを1か所に集め、AIのGhostreaderと対話できる。Daily Reviewで、ハイライトを間隔反復で毎日見返す。月9.99〜12.99ドル（[Readwise](https://readwise.io/read)）
  - Matter: 読み上げが強く、2025年3月にAIの「共読者」機能を追加
  - Instapaper: Pocketから移った人にPremium 3か月を無料提供
- **盗めるポイント**: 「保存して終わり（積読）」を**見返し（間隔反復）**と**音声化**で消化させる。大手の撤退は乗り換え需要の発生源になる。

### 2-17. mymind / Recall（保存するだけでAIが整理）
- **mymind**: 「フォルダは死んだ」「何でも覚え、何も整理しない」。画像を解析して、物、色、ブランドなどのタグを自動でつける。共有なし・データ収集なしのプライベート設計。創業者は元SpotifyデザイナーのTobias van Schneider（[mymind](https://mymind.com/what)、[Fast Company](https://www.fastcompany.com/91381964/this-tool-will-help-declutter-your-digital-mess)）。
- **Recall**: YouTube、記事、PDF、ポッドキャストを要約して保存する。新しい保存を過去の保存と自動でリンクし、フラッシュカードとクイズ（間隔反復）も作る（[Chrome Web Store](https://chromewebstore.google.com/detail/recall-summarize-save-any/ldbooahljamnocpaahaidnmlgfklbben?pli=1)、[docs](https://docs.recall.it/llms.txt)）。
- **盗めるポイント**: 整理をユーザーの仕事にしない。保存したものから知識の網が勝手に育つ。

### 2-18. Tiimo（ADHD向けビジュアルプランナー）
- **運営**: デンマーク・コペンハーゲン（共同創業者Helene Lassen Nørlem、Melissa Würtz Azari。いずれもADHD当事者として公開されている）。
- **内容**: 色分けしたビジュアルなタイムライン、AIでタスクを細かく分解、優先度でグループ分け、フォーカスタイマー。
- **数字**: 2025年のiPhone App of the Year（[Daring Fireball](https://daringfireball.net/2025/12/2025_app_store_award_winners)）。App Storeの記載で300万→400万DL超（[App Store](https://apps.apple.com/app/1480220328)）。プレミアムは月10ドル前後。
- **評価**: Gruberは「悪くないが受賞に値するとは思わない、絵文字が多すぎる」と批判。**Android版はない**（同記事）。
- **類似**: Structured（タイムブロッキング）、DayZen/Timmio（24時間の円形時計）。
- **盗めるポイント**: 時間を「見える形」にする。タスクを小分けにして「次の一歩」だけ見せる。当事者が作ったことによる信頼感。Android版がないこと自体が機会になる。

### 2-19. AIブラウザ：Dia / Arc（Atlassianが買収）、Comet（Perplexity）、ChatGPT Atlas
- **Dia / Arc**: AtlassianがThe Browser Company（CEO Josh Miller）を6.1億ドルで買収し、2025年10月に完了。Arcの開発は止まり、AIブラウザのDiaに集中している（[Atlassian](https://www.atlassian.com/blog/announcements/atlassian-acquires-the-browser-company)、[TechCrunch](https://techcrunch.com/2025/09/04/atlassian-to-buy-arc-developer-the-browser-company-for-610m)）。
- **Comet**: 2025年11月にAndroid版を無料で公開し、モバイル向けに作り直した。「毎日数百万人が使う」は自己申告（[TechCrunch](https://www.techcrunch.com/2025/11/20/perplexity-brings-its-ai-browser-comet-to-android/)）。
- **Atlas**: 2025年11月時点ではMacのみ。モバイル版は【未確認】。
- **盗めるポイント**: タブそのものを作業の単位にし、AIが要約、比較、代行する。ブラウザが「あとで読む」とメモの入り口を兼ねる。

### 2-20. その他の参考
- **Tana**: 箇条書きに型（スーパータグ）をつけるとDBになるアウトライナー。音声メモ対応。待機リスト16万人。2025年2月にシリーズAで1,400万ドル（累計2,500万ドル）（[TechCrunch](https://techcrunch.com/2025/02/03/tana-snaps-up-25m-with-its-ai-powered-knowledge-graph-for-work-racking-up-a-160k-waitlist)）。
- **Motion**: AIが自動でスケジュールを組む。2025年9月にシリーズCで3,800万ドル（トラッカー情報で【一部未確認】）。Sunsamaは逆に「手動で、丁寧に計画する」立ち位置（[Sunsama blog](https://sunsama.com/blog/when-less-is-more-building-thoughtful-products-in-the-age-of-ai)）。
- **Androidの穴**: Drafts、Things、ShortcutsにAndroidで近いものはない。代わりはMacroDroidやTaskerで、敷居が高い（[Android Authority](https://www.androidauthority.com/ios-apps-i-want-on-android-2026-3713705/)、[Automators](https://talk.automators.fm/t/ios-apps-youd-like-on-android/6122)）。

---

## 3. 見えたパターン

1. **入力の摩擦を限界まで下げる**: 物理ボタン（Nothing）、スクショ（Pixel/iOS）、しゃべるだけ（Ramble/Plaud）、共有で保存するだけ（mymind/Recall）。保存の判断も整理もAIが受け持つ。
2. **ためる→構造化→行動**: スクショからカレンダー（iOS）、音声からタスク（Ramble）、会議からToDo（Otter/Granola）。勝っているのは「行動に変わる」ところまでつないでいるもの。
3. **向こうから差し出す**: Magic Cue、Now Brief、Daily Review、時間に関係する通知（Nothing）。探させずに、タイミングで出す。
4. **消化を助ける**: 積読問題への答えは、音声化（NotebookLM、Matter）、間隔反復（Readwise、Recall）、要約。
5. **人とAIの役割分担**: 人は骨組みだけ書き、AIが肉付けする（Granola）。会話しながら直せる（Ramble）。確定前に必ず確認させる（iOSのカレンダー）。
6. **信頼の設計**: ローカルファイル（Obsidian）、端末内AI（Pixel Journal）、音声を保存しない（Ramble）、データを集めない（mymind）。「常時録音」系は反発を受けやすい。
7. **収益モデル**: 本体は無料かハードの代金で、AIの処理量でサブスクや従量課金（Plaud、Notion、Todoist）。大手の撤退や値上げ（Pocket、Todoist）が乗り換え需要を生む。
8. **認知負荷を減らすことが市場になる**: ADHD向け（Tiimo）が年間最優秀アプリを取った。全部見せずに「今これだけ」を見せる。
9. **機種限定の不公平**: 良いAI機能ほどPixel、Galaxy、Nothing、iPhone 15 Pro以降に限られている。「どのAndroidでも、Webでも動く」こと自体が差別化になる【推測】。

---

## 4. 良いとこ取りアイデアの種（8個）

1. **「ワンアクション受け皿」**: Androidの共有メニュー、クイック設定タイル、ホーム画面ウィジェット、通知からの返信で、スクショ・音声・URL・テキストを何でも1回で放り込む（Nothing＋mymind）。AIが「予定／タスク／あとで読む／アイデア／買い物」に自動で振り分け、予定は確認画面を挟んでカレンダーへ（iOS 26式）。
2. **しゃべって整理（Ramble＋Plaud をスマホだけで）**: 歩きながら30秒話すと、タスク、予定、メモ、連絡事項に分解される。「やっぱり〜」でその場で修正できる。業界別テンプレート（営業、学生、子育て）はPlaud式のコミュニティで共有する。
3. **積読ラジオ**: 「あとで読む」に入れたものを毎朝10分の音声番組にまとめる（NotebookLMのAudio Overview＋Readwise）。聴いて気になった箇所はボタンでハイライトし、間隔反復で見返す。Pocket難民を受け入れる。
4. **スクショ墓場の掘り起こし**: 端末内のスクショを解析し、「期限が近いクーポンやチケット」「行きたい店」「買いたい物」を見つけて、その場所の近くやその時刻に通知する（Magic Cueを全機種で）。
5. **「今これだけ」モード**: タスク全体から、AIが今日・今・次の一歩だけを円形時計やタイムラインで見せる（Tiimo/DayZen＋TickTickのポモドーロと習慣）。Androidで空白になっているADHD向けビジュアルプランナー。
6. **朝の自分ブリーフ**: 昨日の音声メモ、未完了タスク、今日の予定、保存した記事3本を、Now Brief風に1枚のカードで出す。夜は1行日記と振り返り（Pixel Journal式）。どのAndroidでも動かす。
7. **ローカル優先＋好きなAIを使う**: データは端末内のMarkdownやファイルで持ち（Obsidian式）、AIは端末内処理かユーザー持ち込みのAPIキーで動かす。MCPでNotionやObsidianなど外部にも出せる（Otter式）。「売られない第二の脳」として訴求する。
8. **エージェント共有マーケット**: 「家計のレシートをスクショしたら月次表に入れる」「講義の録音を試験対策カードにする」といった自動化レシピをユーザーが作って共有する（Notion Custom Agents＋Shortcuts不在の穴を埋める）。

---

## 5. 出典URL一覧

- https://aimagazine.com/news/notion-ai-agents-for-a-workspace-used-by-100-million-people
- https://sacra.com/research/notion-at-865m-year-growing-82-yoy/
- https://dev.to/pixelaura_tech/notion-ai-agents-hit-1m-builds-with-new-powerful-platform-52a6
- https://cryptobriefing.com/notion-30-percent-headcount-increase-ai-development/
- https://techcrunch.com/2025/08/20/finally-notion-now-works-without-an-internet-connection/
- https://www.androidauthority.com/notion-offline-mode-vs-obsidian-3590238
- https://www.notion.com/blog/notion-on-android-is-now-more-than-twice-as-fast-to-launch
- https://obsidian.md/about
- https://obsidian.md/blog/kepano-ceo/
- https://obsidian.md/changelog/2025-08-05-desktop-v1.9.7/
- https://www.producthunt.com/products/obsidian/launches
- https://www.36kr.com/p/3755031628005892
- https://www.taskade.com/blog/obsidian-history
- https://pocketcasts.com/podcast/cortex/9a61baa0-ec2e-0132-1127-059c869cc4eb/the-philosophy-of-obsidian-with-ceo-steph-ango/1bd55485-6779-47a8-9a80-29b55ff5dd6d
- https://ticktick.com/features
- https://www.asianefficiency.com/task-management/todoist-vs-ticktick/
- https://explodingtopics.com/topic/ticktick
- https://sspai.com/post/48249
- https://www.ifanr.com/695714.md
- https://www.ifanr.com/app/1248533
- https://techcrunch.com/2026/01/21/todoists-app-now-lets-you-add-tasks-to-your-to-do-list-by-speaking-to-its-ai/
- https://www.todoist.com/help/articles/dictate-to-add-tasks-with-ramble-P1Raq7vVF
- https://www.producttalk.org/building-todoist-ramble-how-doist-turned-voice-braindumps-into-real-time-task-capture/
- https://support.google.com/keep/answer/14626262?hl=en
- https://androidauthority.com/google-keep-gemini-how-to-use-3720665
- https://www.androidrank.org/application/google_keep_notes_and_lists/com.google.android.keep
- https://blog.google/products/pixel/google-pixel-10-ai-features-updates/
- https://blog.google/products/pixel/google-pixel-magic-cue-ai-feature/
- https://9to5google.com/2025/08/28/pixel-10-journal-app/
- https://techcrunch.com/2025/08/27/pixel-10-pro-early-impressions-of-googles-latest-ai-flagship-phone/
- https://www.engadget.com/apps/nothing-updates-its-ai-app-with-semantic-search-and-a-new-way-to-track-events-202500495.html
- https://www.androidcentral.com/apps-software/nothing-essential-space-ai-hub-what-pixel-screenshots-should-have-been
- https://9to5mac.com/2025/07/15/iphone-screenshots-are-getting-three-powerful-new-features-in-ios-26/
- https://www.macrumors.com/how-to/use-visual-intelligence-screen-content/
- https://www.samsung.com/us/support/answer/ANS10000941
- https://www.samsung.com/za/support/mobile-devices/how-to-use-galaxy-ai-transcript-assist/
- https://news.samsung.com/us/how-to-use-the-latest-galaxy-ai-features-on-one-ui-8
- https://techcrunch.com/2025/08/27/plaud-launches-a-new-ai-hardware-notetaker-the-179-note-pro
- https://sacra.com/c/plaud
- https://www.plaud.ai/blogs/news/your-go-to-ai-voice-recorder-plaud-note-just-cracks-10-million-in-sales
- https://www.plaud.ai/products/plaud-ai-annual-pro-plan-yearly
- https://apps.apple.com/us/app/plaud-ai-notetaker/id6450364080
- https://ascii.jp/elem/000/004/363/4363054/
- https://www.businesswire.com/news/home/20251222704206/en/
- https://otter.ai/blog/otter-ai-breaks-100m-arr-barrier-and-transforms-business-meetings-launching-industry-first-ai-meeting-agent-suite
- https://techcrunch.com/2025/05/14/ai-note-taking-app-granola-raises-43m-at-250m-valuation-launches-collaborative-features
- https://techcrunch.com/2026/03/25/granola-raises-125m-hits-1-5b-valuation-as-it-expands-from-meeting-notetaker-to-enterprise-ai-app/
- https://www.bloomberg.com/news/articles/2026-03-25/ai-notetaker-granola-hits-1-5-billion-value-in-125-million-funding
- https://thebridge.jp/2025/05/notta-a-provider-of-ai-meeting-minutes-services-raises-990-million-yen-in-series-a-funding
- https://dxmagazine.jp/news/ytoda2632-22/
- https://www.phileweb.com/news/d-av/202505/30/62775.html
- https://www.businessinsider.jp/article/2506-notta-new-product-notta-memo/
- https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/
- https://www.etcentric.org/tag/bee
- https://blog.google/technology/ai/notebooklm-app/
- https://appfigures.com/resources/insights/20250606/2-google-launched-a-mobile-app-for-notebooklm-and-it-just-crossed-1m-downloads
- https://techcrunch.com/2025/05/27/read-it-later-app-pocket-is-shutting-down-here-are-the-best-alternatives
- https://www.techradar.com/computing/websites-apps/pocket-shuts-down-today-heres-how-to-get-your-data-before-the-app-closes-plus-the-3-best-alternatives
- https://readwise.io/read
- https://mymind.com/what
- https://www.fastcompany.com/91381964/this-tool-will-help-declutter-your-digital-mess
- https://chromewebstore.google.com/detail/recall-summarize-save-any/ldbooahljamnocpaahaidnmlgfklbben?pli=1
- https://docs.recall.it/llms.txt
- https://daringfireball.net/2025/12/2025_app_store_award_winners
- https://apps.apple.com/app/1480220328
- https://www.techradar.com/computing/websites-apps/timo
- https://www.atlassian.com/blog/announcements/atlassian-acquires-the-browser-company
- https://techcrunch.com/2025/09/04/atlassian-to-buy-arc-developer-the-browser-company-for-610m
- https://www.techcrunch.com/2025/11/20/perplexity-brings-its-ai-browser-comet-to-android/
- https://techcrunch.com/2025/02/03/tana-snaps-up-25m-with-its-ai-powered-knowledge-graph-for-work-racking-up-a-160k-waitlist
- https://sunsama.com/blog/when-less-is-more-building-thoughtful-products-in-the-age-of-ai
- https://www.morgen.so/blog-posts/10-sunsama-alternatives-in-2025
- https://www.androidauthority.com/ios-apps-i-want-on-android-2026-3713705/
- https://talk.automators.fm/t/ios-apps-youd-like-on-android/6122
