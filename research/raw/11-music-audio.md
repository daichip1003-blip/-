# 11. 音楽・音声・ポッドキャスト系アプリ調査（2026-12-08）

担当: 音楽・音声・ポッドキャスト系（対象はiOS・Android・Web全機種。Androidは利用者の端末という位置づけ）
調査方法: WebSearch（standard）中心＋Firecrawl検索。techcrunch.com / bgr.com はこの環境では直接取得できなかったため、検索結果の要約・二次報道で数字を確認した。
表記ルール: 数字にはすべて出典URLを付けた。会社の自己申告は「自己申告」、第三者推計は「推計」、筆者の推測は「推測」、裏付けが取れないものは「未確認」と書いた。

---

## 1. 要点5行

1. **「聴く」から「作る・いじる」へ移っている。** Suno は約1億登録・ARR約3億ドル・評価額54億ドル（自己申告と報道）。Spotify と YouTube Music も「プロンプトでプレイリストを作る」「カバー/リミックスを作る」「自分専用ポッドキャストを生成する」を次々と出している。
2. **AIが量産し、人は企画と編集をする形が儲かっている。** Pocket FM はカタログの90%以上をAIで作り、ARR約5億ドル・1日平均155分の利用（自己申告）。NotebookLM の「AI 2人の対談で要約する」形式は Spotify Studio にも真似された。
3. **ソーシャル化の勝ち筋は「小さな友達の輪＋ホーム画面ウィジェット」。** Airbuds は MAU 500万人、そのうち2/3が22歳未満、フォロワー数の中央値は12〜15人。Spotify も2026年に「友達が今聴いている曲」とJam招待をDMに追加した。
4. **年1回の振り返り（Wrapped）は最強のシェア装置。** 1日で2億人が閲覧し、5億回シェアされた。「Listening Age」「Clubs（6タイプ分け）」「Wrapped Party（友達と対戦）」のような診断・ゲーム要素で毎年記録を更新しており、Wrapped が出るまで待てない人向けに stats.fm のような通年版も成り立っている。
5. **声のハードウェアとAIの声が新しい入口になっている。** Plaud（録音ガジェット＋サブスク）は ARR 1億〜2.5億ドル、Sesame（人間らしいAI音声）は数週間で100万人が利用し2.5億ドルを調達。カラオケは採点・デュエット・翻訳歌詞・発音ガイドへ進化中。

---

## 2. 事例（各事例を「内容／伸びた理由／数字／盗めるポイント」の順で整理）

### 2-1. Spotify Wrapped（Spotify Technology／スウェーデン）
- **内容:** 1年間の再生履歴を、ストーリー形式のスライドで振り返る年末企画。2025年版では、音楽の好みが何年代に近いかを推定する「Listening Age」、6つのクラブへのタイプ分け「Clubs」、友達と競う「Wrapped Party」が加わった。
- **伸びた理由:** 「自分のデータでできた診断」はシェアしたくなる。期間限定で一斉公開するのでお祭りになる。友達と比べたくなる仕掛けもある。Listening Age は「実年齢より老けて見える」と炎上気味に話題になったが、それも拡散に効いた。
- **数字:** 公開後約24時間で閲覧ユーザー2億人（前年比+19%）。2024年版は同じ数に達するまで62時間かかった。シェア数は5億回超（+41%）。伸びを牽引したのは米・インド・インドネシア・日本など。（Spotify発表の自己申告） https://www.musicweek.com/digital/read/spotify-wrapped-2025-was-biggest-ever-with-200-million-engaged-users/093178 / https://www.ibtimes.com/record-breaking-spotify-wrapped-2025-sees-200m-engage-500m-shares-day-3792059
- **盗めるポイント:** 行動ログを「年齢」や「タイプ」のような一言ラベルに変換する。縦型スライドを最初からシェア前提で作る。友達との対戦モードを付ける。

### 2-2. Spotify のソーシャル・AI機能群（2025〜2026）
- **内容:**
  - Messages（アプリ内DM）に「Listening Activity（今聴いている曲を共有、オプトイン）」と「Request to Jam（一緒に聴くセッションへの招待）」を追加（2026年1月）。グループDMへの対応は2026年6月と報じられているが、詳細は未確認。
  - AI DJ が音声リクエストに対応。
  - Prompted Playlist（文章からプレイリストを作る機能。米・加などに展開）。
  - Mixing（曲間のトランジションを自分で編集）、Videos for You（個人向けのMV再生リスト）。
- **数字:**
  - 2026年第3四半期で MAU 7.88億人・有料会員3.06億人・売上約50億ユーロ。 https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/ / https://www.hypebot.com/spotify-q3-2026-788m-users-and-306m-subscribers/
  - DJ の利用は「1年でほぼ倍増」（自己申告。絶対数は非公開）。 https://newsroom.spotify.com//2025-05-13/dj-voice-requests/
  - DM機能の詳細： https://newsroom.spotify.com/2026-01-07/listening-activity-request-to-jam-messages-updates/
- **伸びた理由（推測）:** 友達の動きが見える「気配」はアプリを開く理由になる。Jam は無料ユーザーも招待されれば参加できるので、有料会員が無料会員を連れてくる導線になっている。
- **盗めるポイント:** 「今◯◯してる」は友達にだけ見せる（オプトイン）。誘う側は有料・参加する側は無料、という非対称な課金設計。

### 2-3. Studio by Spotify Labs（2026年5月発表）
- **内容:** 文章で指示すると、自分専用のポッドキャスト、毎日の音声ブリーフィング、プレイリストを作ってくれるデスクトップアプリ。カレンダーやメールの連携は任意で、「今日の予定」や急ぎのメールも読み上げに入る。18歳以上を対象としたリサーチプレビューとして20以上の市場で提供。 https://newsroom.spotify.com/2026-05-21/studio-by-spotify-labs-launch / https://9to5google.com/2026/05/21/spotify-studio-generates-podcasts-like-notebooklm/
- **数字:** 利用者数は未確認。
- **盗めるポイント:** 「自分の生活データ＋好きな音楽」を合わせて、毎朝届く1本の番組にする。

### 2-4. Spotify × UMG のAIカバー/リミックス（Investor Day 2026）
- **内容:** Premium会員向けの有料アドオンとして、参加アーティストの曲をファンがカバーしたりリミックスしたりできる機能。本人の同意・クレジット表記・報酬を組み込んだ設計で、アーティストにとっては既存の印税とは別の新しい収入源になる。同じ場で「Reserved by Spotify」（熱心なファン向けにチケット2枚を一般販売前に確保する仕組み。Live Nationと提携、まず米国から）も発表された。
- **出典:** https://newsroom.spotify.com/2026-05-21/investor-day-recap/ / https://www.pymnts.com/artificial-intelligence-2/2026/spotify-turns-ai-fan-covers-into-artist-paychecks/ / https://www.hypebot.com/t-28/
- **数字:** 開始日・価格は未確認。
- **盗めるポイント:** 「二次創作の権利」そのものを課金対象にする。熱心なファン（スーパーファン）の判定を、チケットのような実物の特典に結びつける。

### 2-5. YouTube Music（Google）
- **内容:**
  - Ask Music：会話しながらラジオやプレイリストを作る機能。追加の指示で微調整でき、例文プロンプトがカルーセルで並ぶ。
  - AI生成のカバーアート。
  - 2026年9月発表の新機能：アーティストの「ロア（逸話）」を深掘りする機能と、毎週ポッドキャストの音声予告を届ける「Your Podcast Lineup」。
  - 出典： https://www.androidauthority.com/youtube-music-ask-music-revamp-3528251 / https://techcrunch.com/2026/09/23/youtube-music-gets-more-conversational-with-new-ai-features/
- **数字:** YouTube Music と YouTube Premium の合計で1.25億人（試用中の人を含む。2025年3月時点）。直前の1年は月平均約200万人ずつ増えていた。 https://www.musicbusinessworldwide.com/youtube-music-hits-125m-paid-subscribers-adding-2m-subs-per-month-on-average-over-the-past-year/
- **盗めるポイント:** 白紙の入力欄は使われにくいので、例文カルーセルでプロンプトを書く負担を下げる。「次はもっと◯◯」というフォローアップのボタンを用意する。

### 2-6. Suno（米・Suno Inc.／CEO Mikey Shulman）
- **内容:**
  - 文章から歌入りの曲を生成するサービス。
  - v5 と同時に「Suno Studio」を公開。生成機能付きのDAW（音楽制作ソフト）で、手持ちのトラックに合うドラムやボーカルなどのパートを生成できる。ブラウザDAWの WavTool を買収してできたもの。
  - 2025年9月にショート動画フィード「Hooks」を開始。自分の曲に自分の動画を組み合わせて投稿でき、他人の Hook をリミックスすることもできる。作成は無料。
  - 2025年11月にワーナー（WMG）と和解し、ライセンス契約を締結。あわせて Songkick を買収した。
  - 出典： https://suno.com/release-notes/introducing-hooks / https://www.musicbusinessworldwide.com/warner-music-group-settles-with-suno/ / https://www.musicbusinessworldwide.com/suno-launches-its-own-daw-after-introducing-most-powerful-model-yet
- **数字:**
  - 2026年6月にシリーズDで4億ドルを調達、評価額54億ドル。 https://thenextweb.com/news/suno-5-4-billion-valuation-raise
  - 有料会員200万人・売上3億ドルで、「今はそれをはるかに超えている」（CEO談）。 https://www.musicbusinessworldwide.com/suno-is-far-beyond-2m-subscribers-and-300m-in-revenue-says-mikey-shulman-who-argues-its-good-that-ai-music-has-no-firm-rules-of-the-road-yet/
  - 1日700万曲を生成、登録者約1億人（報道。一部は二次情報）。 https://interspacemusic.com/blog/suno-ai-hits-5-4bn-valuation-100m-users-amid-legal-fights/
- **伸びた理由:** 誰でも数十秒で「歌になった自分の言葉」が手に入る。誕生日ソングや内輪ネタなど、プレゼント・ジョーク用途がそのまま拡散につながる。
- **盗めるポイント:** 生成 → 短尺動画化 → 他人がリミックス、という連鎖のループ。クレジット（回数）制の課金。

### 2-7. Udio × UMG（「囲い込み型」のAI音楽）
- **内容:** 2025年10月に UMG と和解し、許諾済みの楽曲だけで学習したサブスク型の作曲・再生・共有プラットフォームを2026年に始めると発表。生成物はプラットフォームの外に出せず（ダウンロード制限）、フィンガープリントで管理する方針。2026年12月時点でローンチしたかどうかは未確認。 https://www.musicbusinessworldwide.com/universal-music-settles-udio-lawsuit-strikes-deal-for-licensed-ai-music-platform / https://www.digitalmusicnews.com/2025/10/29/umg-udio-deal-everything-we-know/
- **盗めるポイント:** 権利リスクは「アプリの外に持ち出せない」設計で抑えられる。一方で、外にシェアできないとバイラルは弱くなる、というトレードオフがある。

### 2-8. ElevenMusic / ElevenReader（ElevenLabs）
- **内容:**
  - ElevenMusic：2026年4月に正式公開したiOSの作曲アプリ。無料で1日7曲まで作れ、他人の曲のリミックスもこの回数に含まれる。発見フィードあり。年額7.99ドルのプランがある。
  - ElevenReader：手持ちの文章やPDFをAIの声で朗読するアプリ。iOS・Android・Webで提供し、20万冊以上の有料オーディオブックも扱う。
  - 出典： https://dataconomy.com/2026/04/03/elevenlabs-launches-elevenmusic-for-ai-song-creation-on-iphone/ / https://www.elevenlabs.io/fr/blog/the-reader-app-is-now-on-android
- **数字:** 利用者数は未確認。
- **盗めるポイント:** 「1日◯曲まで無料」という日次上限で毎日開く習慣を作る。文章ならどんなものでも音声にできる「なんでも音声化」。

### 2-9. Pocket FM（インド・Pocket Entertainment／CEO Rohan Nayak）
- **内容:** 1話数分の連続音声ドラマを、話ごとに課金して解錠する仕組み。ロマンスやファンタジー中心の「音声版の縦読み漫画」。クリエイターはアイデアを出し、AIが音声に仕上げる。
- **数字（自己申告）:**
  - ARR約5億ドル。うち約4.15億ドルが話単位の課金、約8,500万ドルが広告（2026年9月）。 https://yourstory.com/2026/09/pocket-entertainment-crosses-500m-in-arr-fuelled-by-ai
  - コンテンツの90%以上がAI生成で、AIを軸に転換したあと EBITDA 黒字化。 https://yourstory.com/2025/11/we-are-profitable-today-with-ai-pocket-fm-ceo-rohan-nayak
  - リスナー2.5億人、1日平均155分の利用、週次アクティブの51%が毎日利用（二次報道）。 https://www.outlookbusiness.com/corporate/pocket-entertainment-crosses-500-mn-annual-revenue-run-rate-ai-reshaping-content-creation
  - 時期によって数字が食い違う点に注意（2025年3月のARRは1.98億ドルという報道 https://inc42.com/buzz/pocket-fm-claims-ebitda-profitability-crosses-400-mn-arr/ ）。
- **伸びた理由:** 毎話「次が気になる」終わり方をする設計と、1話ごとの少額課金。運転中・家事中など「ながら」で聴ける。AIで制作費を大幅に下げられた。
- **盗めるポイント:** 「話単位の課金＋引き（クリフハンガー）」の連載構造を音声でやる。人は企画、AIは量産、という分業。

### 2-10. NotebookLM の Audio Overviews（Google Labs）
- **内容:** アップロードした資料を、AIホスト2人がラジオ対談の形で要約する機能。途中で割り込んで質問することもできる。
- **数字:**
  - 80言語に拡大してから2週間ほどで、1日の生成数が倍増（Google発表。二次報道で確認）。 https://blog.google/technology/ai/developing-notebooklm/
  - 無料枠は1日3回までで、有料プランは上限が高い。 https://support.google.com/notebooklm/answer/16213268
  - 「3か月で350年分の音声を生成」という数字は原典を確認できず、未確認。
- **盗めるポイント:** 「読むのが面倒なもの」を「聴ける掛け合い」に変える。この形式は Spotify Studio も踏襲した。

### 2-11. Airbuds（米・仏系スタートアップ／共同創業者 Gilles Poupardin・Gawen Arab）
- **内容:** 友達が今聴いている曲をホーム画面のウィジェットに表示するアプリ。絵文字でリアクションし、DMで会話できる。プロフィールやリアクション用ステッカーは自分好みにカスタマイズでき、毎週の聴取まとめも届く。
- **数字:**
  - MAU 500万人超、そのうち150万人が毎日起動。累計ダウンロード1,500万。ユーザーの約2/3が22歳未満。2025年9月に Seven Seven Six（Alexis Ohanian のファンド）主導で500万ドルを調達し、累計調達は1,000万ドル。 https://www.digitalmusicnews.com/2025/09/18/airbuds-raise-september-2025/ / https://www.techbuzz.ai/articles/airbuds-scores-5m-as-gen-z-music-app-hits-5m-users
  - フォロワー数の中央値は12〜15人で、親しい友達だけでつながる使われ方。 https://www.businessinsider.com/airbuds-widget-app-alexis-ohanian-social-music-teens-gen-z-2025-11
  - 約30%のユーザーが「友達の曲を見る」以外の機能も使っている。 https://techcrunch.com/2025/09/17/airbuds-is-the-music-social-network-apple-and-spotify-wish-they-had-built/
- **伸びた理由:** アプリを開かなくても、ウィジェットで友達の存在を常に感じられる。本人が意識しなくても「何を聴いているか」が自己表現になる。
- **盗めるポイント:** ウィジェットを入口にした「受け身でもつながれるSNS」。少人数の親しい輪に限定する設計。

### 2-12. Moises（ブラジル発・Music AI社）
- **内容:** 既存の曲をボーカル・ドラム・ベースなどのパート（ステム）に分離するアプリ。30種類以上のパートに対応し、テンポ変更・キー変更・コード検出もできる。楽器を練習する人やカバーをする人向け。2025年8月にはブラウザ版のAIスタジオも公開。
- **数字:** 2025年に7,000万ユーザー（自己申告）。ブラウザ版の公開後、1日の新規ユーザーが30%増加。2025年1月にシリーズAで4,000万ドルを調達。Ableton・Fender が分離技術を採用。 https://moises.ai/newsroom/company-milestones/2025-year-in-review / https://www.musicbusinessworldwide.com/after-rasing-10-25m-ai-music-making-app-moises-reaches-than-more-30m-registered-users1234/
- **盗めるポイント:** 「好きな曲から自分のパートだけ抜く」という練習ツール。カラオケ化や演奏ミックスへの応用もしやすい。

### 2-13. Apple Music の iOS 26 新機能（Sing / AutoMix / 歌詞翻訳・発音）
- **内容:**
  - 歌詞のリアルタイム翻訳と、知らない言語の発音ガイド。
  - Apple TV でのカラオケ「Sing」では、参加者それぞれの iPhone がマイクになり、曲の予約や絵文字リアクションもできる。
  - AutoMix：DJのように曲と曲を自然につなぐ機能。
  - 出典： https://www.digitalmusicnews.com/2025/06/10/apple-music-lyrics-translation/ / https://9to5mac.com/2025/09/24/heres-everything-new-for-apple-music-in-ios-26/
- **盗めるポイント:** 手持ちのスマホをマイク兼コントローラーにする（専用機材がいらない）。外国語の歌を「歌えるようにする」発音サポート。

### 2-14. Shazam（Apple）
- **内容:** 耳に入った曲をその場で特定するアプリ。
- **数字:** 2024年11月に累計1,000億回の認識を突破し、MAUは3億人。 https://www.apple.com/newsroom/2024/11/shazam-hits-100-billion-song-recognitions/ 2025年は月10億回以上の認識。 https://www.hypebot.com/apple-music-and-shazam-report-record-growth/
- **盗めるポイント:** 「今鳴っている音」を起点にする体験は、1タップで成立して習慣になる。認識した履歴そのものが「自分の音楽日記」になる。

### 2-15. Sesame（米・Sesame AI／Maya・Miles の音声）
- **内容:** 間合い・笑い・言いよどみまで再現する、人間らしいAI音声コンパニオン。iOSアプリでベータ提供中で、将来はメガネ型デバイスも構想している。
- **数字:** デモ公開から数週間で100万人超が利用し、会話時間は500万分超。2025年10月に2.5億ドルを調達（Sequoia・Spark主導）。 https://siliconangle.com/2025/10/22/sesame-raises-250m-advance-lifelike-voice-companions-wearable-devices/ / https://www.pymnts.com/artificial-intelligence-2/2025/sesame-attracts-250-million-in-funding-to-advance-voice-driven-ai-wearables/
- **盗めるポイント:** 「声の自然さ」だけで話題になり、口コミが起きた。通話型のAIは、練習・相談・話し相手のどれにも転用できる。

### 2-16. Plaud（AI録音ガジェット＋サブスク）
- **内容:** カード型・ピン型の録音デバイスで録った会話を、アプリが文字起こし・要約・マインドマップ化する。
- **数字:**
  - 2025年8月時点で出荷100万台超、約50%が有料プランへ移行（自己申告）。 https://techcrunch.com/2025/08/27/plaud-launches-a-new-ai-hardware-notetaker-the-179-note-pro
  - ARR 1億ドル、ユーザー200万人以上（自己申告）。 https://kr-asia.com/plaud-reaches-usd-100-million-arr-in-two-years-as-ai-hardware-gains-traction
  - 2025年9月時点で年換算売上2.5億ドル（Sacraの推計）。 https://sacra.com/c/plaud
- **盗めるポイント:** 「録るだけで整理まで終わる」こと。ハードの販売を入口にして、サブスク課金で回収するモデル。

### 2-17. 日本の音声・歌唱系（nana／ポケカラ／Voicy／stand.fm）
- **nana（nana music）:** 他人の伴奏や歌に、自分の歌や楽器を重ねてコラボする音楽SNS。1フレーズずつ歌い継ぐ「連歌」のような企画がユーザーの間から自然に生まれた。2015年時点で1日2万曲が投稿され、2016年に200万ユーザー。最新のユーザー数は未確認。 https://www.itmedia.co.jp/news/article/1505/29/1150529056/ / https://thebridge.jp/2016/05/nana-2m-user
- **ポケカラ（M&E Time Entertainment）:** 採点付きのカラオケアプリ。点数のほかビブラートなどの技術も記録し、録音・投稿・ルーム・ライブ配信ができる。プレミアムは月額780円。ダウンロード数は未確認。 https://apps.apple.com/JP/app/id1435435090
- **Voicy:** 審査制の音声配信プラットフォーム。10周年の時点で、収益上位100人の年間売上は平均約700万円、累計流通総額は50億円超（自己申告）。 https://www.oricon.co.jp/pressrelease/3003513/
- **stand.fm:** 誰でも配信でき、ライブ配信と収録配信の両方に対応。投げ銭文化がある。ユーザー数は未確認。 https://apps.apple.com/app/id1407609776
- **盗めるポイント:** 「重ねてコラボする」という参加ハードルの低さ。採点という数値がゲーム性を生む。音声でも「投げ銭」や「有料放送」で配信者が稼げる。

### 2-18. 新しいボイスSNS・AI音声日記・ASMR（周辺の動き）
- **ボイスSNS:**
  - Flare（2026年5月 Product Hunt 公開）：「いいね・フォロワー・知らない人のフィードなし」を掲げた、親しい友達だけの声ファーストSNS。
  - Aecho：最初の接点は20秒のボイスメッセージ。
  - Jamme：1分のボイスメモを即時翻訳する。
  - いずれもユーザー数は未確認。 https://www.producthunt.com/products/flare-9
  - 先行例のAirChat（Naval Ravikant）は2024年に米App Storeのソーシャル部門23位まで上がった。 https://techcrunch.com/2024/04/13/airchat-launch/
- **AI音声日記:** Rosebud・Untold・Voicenotes など。話して記録し、AIが振り返りや質問への回答をしてくれる。Voicenotes の記事は「OS標準の文字起こしが最大の競合」と指摘している。成長に関する数字は未確認。 https://techcrunch.com/2024/05/13/buymeacoffees-founder-has-built-an-ai-powered-voice-note-app
- **AI ASMR:** Google の動画生成AI「Veo 3」が音声付き生成に対応したことで、TikTok で「溶岩を食べる」系などの非現実的なASMR動画が流行。 https://www.fastcompany.com/91353440/ai-generated-asmr-is-taking-over-tiktok 関連アプリは乱立しているが、収益規模は小さい（推計）。
- **Endel:** 時間帯や心拍などに合わせて変化し続ける睡眠・集中用の環境音。2022年時点で MAU 100万人超（自己申告）。 https://techcrunch.com/2022/04/05/endel-raises-15m-to-further-develop-its-ai-powered-sound-wellness-technology
- **stats.fm:** 「Wrapped を年末まで待たなくていい」通年の聴取統計アプリ。生涯の再生履歴をインポートでき、曲ごとの「トップリスナー」ランキングも見られる。 https://apps.apple.com/app/1526912392

---

## 3. 見えたパターン

1. **生成 → 共有 → リミックスのループ。** Suno の Hooks、ElevenMusic のリミックス、Spotify×UMG のカバーに共通する。作品が次の誰かの素材になる構造が、ユーザー投稿を増やすエンジンになっている。
2. **プロンプト入力の手間をUIで下げる。** 例文カルーセル、フォローアップボタン、「1日◯回まで無料」が典型。白紙の入力欄は避けられている。
3. **自分のデータを「物語」や「ラベル」に変える。** Wrapped の Listening Age や Clubs、毎朝のブリーフィング、NotebookLM の対談形式。データそのものより、解釈されたキャラクター（ラベル）の方がシェアされる。
4. **親しい友達だけの小さな輪＋常に見えている存在感。** Airbuds のウィジェット、Spotify の Listening Activity、Flare の「フォロワーなし」。大きな公開SNSではなく、親友十数人の規模が向いている。
5. **「ながら」の時間を取る。** Pocket FM の1日155分、DJ、ブリーフィング、睡眠音。音声は目と手を使わないので、移動・家事・就寝前の時間を取れる。
6. **権利を設計に組み込む。** UMG・WMG との和解ライセンス、同意・クレジット・報酬の仕組み、アプリ外への持ち出し制限。2026年は「許諾されたAI」が標準になりつつある。
7. **小さい単位の課金。** 話単位の解錠、日次の無料枠、クレジット制、有料アドオン、投げ銭、ハード購入後のサブスク。
8. **既にある機器を楽器・マイクとして使う。** Apple Sing はスマホをマイクにし、Plaud は専用の録音機。手元のスマホだけで体験を完結させる工夫。

---

## 4. 良いとこ取りアイデアの種（8個）

1. **「友達の音ウィジェット」＋週1の対戦型まとめ（Airbuds × Wrapped Party）**
   ホーム画面のウィジェットに、親友10人の「今聴いている曲」と「今日の気分の声（5秒）」を表示する。毎週日曜には「今週の音楽タイプ診断」と「誰が一番新しい曲を先に見つけたか」ランキングが自動で届く。

2. **聴く連続ドラマ × 自分が登場人物になる（Pocket FM × AI音声）**
   1話3分の音声ドラマを、話ごとの少額課金で解錠する。ユーザーの名前や地元、友達の声（同意制）が劇中に登場する「自分専用の連載」。毎話クリフハンガーで終わらせる。

3. **毎朝の「自分ラジオ」（Spotify Studio × NotebookLM）**
   カレンダー、天気、気になるニュース、昨日の音声日記をAI DJの2人が掛け合いで5分にまとめ、好きな曲を挟んで届ける。Android ならアラームや車のBluetooth接続を合図に自動再生できる（推測：実装は可能と思われる）。

4. **声日記 → 年末に「自分のアルバム」になる（音声日記 × Suno）**
   毎日30秒話すだけで、AIが1か月ごとに日記の言葉から歌詞を作り、1曲生成する。年末には12曲入りの「人生アルバム」と、Wrapped 風のスライドができる。

5. **リレーカラオケ（nana の連歌 × ポケカラの採点 × Moises の分離）**
   好きな曲をパートごとに分離し、友達と1フレーズずつ歌い継ぐ。採点はパートごとにして合計点でチーム対戦。完成版は短尺動画として書き出し、他のチームがリミックスできる。

6. **「今鳴ってる音」ジャーナル（Shazam × 位置・写真）**
   街やカフェで曲を認識すると、場所・写真・ひとことが自動で記録され、「音の地図」と「聴いた場所マップ」になる。友達と地図を重ねて、同じ曲に出会った場所を見つけられる。

7. **AI話し相手で語学・歌の練習（Sesame × Apple Music の歌詞翻訳・発音）**
   好きな洋楽やK-POPの歌詞を教材にする。AIの声が発音を直し、最後にサビを歌って採点する。会話練習は通話のUIで行う。

8. **集中・睡眠のための環境音を自分の生活音から作る（Endel × 録音 × AI ASMR）**
   自宅の雨音、ペットの寝息、家族の声などを録音し、AIがループする環境音やASMRにリミックスする。友達と「自分の家の音」を交換できる。

---

## 5. 出典URL一覧

- https://newsroom.spotify.com/2025/12/29/year-in-features/
- https://newsroom.spotify.com/2026-01-07/listening-activity-request-to-jam-messages-updates/
- https://newsroom.spotify.com//2025-05-13/dj-voice-requests/
- https://newsroom.spotify.com/2026-01-28/music-discovery-features/
- https://techcrunch.com/2026/01/22/spotify-brings-ai-powered-prompted-playlists-to-the-u-s-and-canada/
- https://newsroom.spotify.com/2026-05-21/studio-by-spotify-labs-launch
- https://9to5google.com/2026/05/21/spotify-studio-generates-podcasts-like-notebooklm/
- https://newsroom.spotify.com/2026-05-21/investor-day-recap/
- https://www.pymnts.com/artificial-intelligence-2/2026/spotify-turns-ai-fan-covers-into-artist-paychecks/
- https://www.hypebot.com/t-28/
- https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/
- https://www.hypebot.com/spotify-q3-2026-788m-users-and-306m-subscribers/
- https://www.musicweek.com/digital/read/spotify-wrapped-2025-was-biggest-ever-with-200-million-engaged-users/093178
- https://www.ibtimes.com/record-breaking-spotify-wrapped-2025-sees-200m-engage-500m-shares-day-3792059
- https://www.androidauthority.com/youtube-music-ask-music-revamp-3528251
- https://techcrunch.com/2026/09/23/youtube-music-gets-more-conversational-with-new-ai-features/
- https://www.musicbusinessworldwide.com/youtube-music-hits-125m-paid-subscribers-adding-2m-subs-per-month-on-average-over-the-past-year/
- https://thenextweb.com/news/suno-5-4-billion-valuation-raise
- https://www.musicbusinessworldwide.com/suno-is-far-beyond-2m-subscribers-and-300m-in-revenue-says-mikey-shulman-who-argues-its-good-that-ai-music-has-no-firm-rules-of-the-road-yet/
- https://interspacemusic.com/blog/suno-ai-hits-5-4bn-valuation-100m-users-amid-legal-fights/
- https://suno.com/release-notes/introducing-hooks
- https://www.musicbusinessworldwide.com/warner-music-group-settles-with-suno/
- https://www.musicbusinessworldwide.com/suno-launches-its-own-daw-after-introducing-most-powerful-model-yet
- https://www.musicbusinessworldwide.com/universal-music-settles-udio-lawsuit-strikes-deal-for-licensed-ai-music-platform
- https://www.digitalmusicnews.com/2025/10/29/umg-udio-deal-everything-we-know/
- https://dataconomy.com/2026/04/03/elevenlabs-launches-elevenmusic-for-ai-song-creation-on-iphone/
- https://www.elevenlabs.io/fr/blog/the-reader-app-is-now-on-android
- https://yourstory.com/2026/09/pocket-entertainment-crosses-500m-in-arr-fuelled-by-ai
- https://yourstory.com/2025/11/we-are-profitable-today-with-ai-pocket-fm-ceo-rohan-nayak
- https://www.outlookbusiness.com/corporate/pocket-entertainment-crosses-500-mn-annual-revenue-run-rate-ai-reshaping-content-creation
- https://inc42.com/buzz/pocket-fm-claims-ebitda-profitability-crosses-400-mn-arr/
- https://blog.google/technology/ai/developing-notebooklm/
- https://support.google.com/notebooklm/answer/16213268
- https://www.digitalmusicnews.com/2025/09/18/airbuds-raise-september-2025/
- https://www.techbuzz.ai/articles/airbuds-scores-5m-as-gen-z-music-app-hits-5m-users
- https://www.businessinsider.com/airbuds-widget-app-alexis-ohanian-social-music-teens-gen-z-2025-11
- https://techcrunch.com/2025/09/17/airbuds-is-the-music-social-network-apple-and-spotify-wish-they-had-built/
- https://moises.ai/newsroom/company-milestones/2025-year-in-review
- https://www.musicbusinessworldwide.com/after-rasing-10-25m-ai-music-making-app-moises-reaches-than-more-30m-registered-users1234/
- https://www.digitalmusicnews.com/2025/06/10/apple-music-lyrics-translation/
- https://9to5mac.com/2025/09/24/heres-everything-new-for-apple-music-in-ios-26/
- https://www.apple.com/newsroom/2024/11/shazam-hits-100-billion-song-recognitions/
- https://www.hypebot.com/apple-music-and-shazam-report-record-growth/
- https://siliconangle.com/2025/10/22/sesame-raises-250m-advance-lifelike-voice-companions-wearable-devices/
- https://www.pymnts.com/artificial-intelligence-2/2025/sesame-attracts-250-million-in-funding-to-advance-voice-driven-ai-wearables/
- https://techcrunch.com/2025/08/27/plaud-launches-a-new-ai-hardware-notetaker-the-179-note-pro
- https://kr-asia.com/plaud-reaches-usd-100-million-arr-in-two-years-as-ai-hardware-gains-traction
- https://sacra.com/c/plaud
- https://www.itmedia.co.jp/news/article/1505/29/1150529056/
- https://thebridge.jp/2016/05/nana-2m-user
- https://apps.apple.com/JP/app/id1435435090
- https://www.oricon.co.jp/pressrelease/3003513/
- https://apps.apple.com/app/id1407609776
- https://www.producthunt.com/products/flare-9
- https://techcrunch.com/2024/04/13/airchat-launch/
- https://techcrunch.com/2024/05/13/buymeacoffees-founder-has-built-an-ai-powered-voice-note-app
- https://www.fastcompany.com/91353440/ai-generated-asmr-is-taking-over-tiktok
- https://techcrunch.com/2022/04/05/endel-raises-15m-to-further-develop-its-ai-powered-sound-wellness-technology
- https://apps.apple.com/app/1526912392
- https://appgoblin.info/apps/509993510 （Smule の推計：iOS MAU約120万人・月約10万ドル。参考値）
