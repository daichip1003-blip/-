# 22. パーティー・協力・対面で遊ぶゲーム 調査メモ

調査日: 2026-12-08 / 担当視点: パーティー・協力・対面・通話・AIゲームマスター
対象範囲: 全機種（iOS / Android / Web / PC / 家庭用ゲーム機）。メカニクスを抜き出すための調査で、作品をそのまま再現する意図はない。
注意: 数字は出典URLつきで記載した。多くは開発元の発表または第三者による推計で、推計にはその旨を書いた。確認できなかった数字は「未確認」とした。

---

## 1. 要点5行

1. 2024〜2026年の大ヒット作の多くは、10ドル前後の安い協力ゲームに「近距離ボイスチャット」と「失敗が笑いになる物理挙動」を組み合わせたもの。配信や切り抜き動画で広がった（R.E.P.O. 推計1,440万本、PEAK 公式500万本超、Chained Together 1,000万本超、Meccha Chameleon 2か月で2,000万本）。
2. 「スマホをコントローラーにして、1台の画面を囲む」型（Jackbox）は今も強い。参加のハードルはURLを開いてコードを入れるだけで、Jackbox自身の発表では2022年12月以降の累計プレイ数が8.26億回を超える。
3. 会話を主役にする協力型（ito は累計100万部）や人狼系（人狼ジャッジメントは700万DL）は日本で根強い。どれも「数字・役職・お題を言葉に置き換えて、ズレを楽しむ」作り。
4. AIがゲームの司会や審判を務める作品はまだ始まったばかり。Death by AI は3か月で2,000万人（開発側の協業企業の発表）に届いたが、それ以外で大きく伸びた商用作品は確認できなかった。空きがある領域。
5. 日本のマーダーミステリー（ウズ）やワードウルフ系アプリは、「アプリが進行役を務め、通話はLINEやDiscordに任せる」形が定着している。進行役の不在、少人数では遊べないこと、人集めの3つが今も解けていない課題。

---

## 2. 事例（17件）

### 2-1. Among Us（Innersloth, 2018〜）
- **内容**: 船員の中に紛れ込んだインポスターを、議論と投票で見つけ出すゲーム。作業をこなすパートと会議のパートが交互に来る。
- **伸びた理由**: 2020年に配信者の間で一気に広まった。無料のモバイル版で誰でも入れたことと、会議パートが配信映えしたことが大きい。
- **数字**: 2020年11月に月間プレイヤー5億人（Business of Apps）。2025年のモバイル版は7,020万DL・売上約180万ドル（AppMagicのデータ、Udonis経由の推計）。ピーク時からは大きく落ちている。
  - https://www.businessofapps.com/?p=63178 / https://blog.udonis.co/mobile-marketing/mobile-games/among-us-player-count
- **盗めるポイント**: 「作業パート（1人で黙々）」と「会議パート（全員で話す）」を往復させるリズム。議論の時間を短く区切って強制的に始めることで、話すきっかけを仕組みとして用意できる。

### 2-2. Jackbox Party Pack シリーズ（Jackbox Games, 2014〜）
- **内容**: テレビやPCの画面を1台用意し、各自のスマホのブラウザから jackbox.tv にアクセスしてコントローラーにする。大喜利、お絵かき、クイズなどのミニゲーム集。
- **伸びた理由**: 遊ぶ人はアプリのインストールも購入も不要で、買うのはホスト1人だけ。配信者が視聴者を「観客」として投票に巻き込めた。
- **数字**: 自社発表で「毎年数千万人のプレイヤー」、2022年12月以降の累計プレイ数は8.26億回超。2026年はPP12（10月15日発売）に加え、単体作品の販売、パブリッシング事業、Netflixのテレビ向け配信へと広げている。
  - https://gamesbeat.com/publishing-streaming-and-standalone-games-inside-jackbox-games-strategic-shift-in-2026/
  - https://www.jackboxgames.com/how-to-play
  - 全シリーズの販売本数は未確認。SteamSpyでの同社全作品の所有数は約370万（推計・無料配布を含む）: https://www.steamspy.com/dev/Jackbox+Games%2C+Inc.
- **盗めるポイント**: 1人が持っていれば全員が参加できる仕組み（ルームコードとブラウザ参加）。人数の上限を超えた人は観客として投票に回れる。お題を書くのは各自のスマホ、それをネタにするのは共有の大画面、という役割分担。

### 2-3. ito（アークライト, 2019〜）
- **内容**: 各自が1〜100の数字カードを持ち、数字そのものは口にせず、お題（例:「怖いもの」）に沿った言葉で数字の大きさを伝える。全員で協力して小さい順に並べる。
- **伸びた理由**: 説明が1分で終わる。勝ち負けではなく協力なので、気まずくならない。「この人にとってのゴキブリは80なのか」という価値観のズレそのものが会話のネタになる。
- **数字**: 国内外シリーズ累計100万部（発売から約7年。アークライト発表）。2027年に第4弾を予定。
  - https://koubo.jp/press-release/prtimes/c41113_r67
- **盗めるポイント**: 数値を比喩に置き換えさせる仕組み。正解した瞬間より、答え合わせでズレが明らかになる瞬間が一番盛り上がる。

### 2-4. 人狼ジャッジメント（そらいろ, 2018〜）
- **内容**: オンラインの人狼アプリ。役職が100種類以上あり、ソロモードもある。
- **伸びた理由**: 人数を集めにくい人狼を、マッチングで常に遊べる状態にした。役職を追加し続けることで、遊ぶたびに展開が変わる。
- **数字**: 累計700万DL突破（App Storeの掲載文）。
  - https://apps.apple.com/JP/app/id1271253719
- **盗めるポイント**: 役職の数でリプレイ性を支える作り。初心者向けの部屋と上級者向けの部屋を分けて、文化を育てている。

### 2-5. Blood on the Clocktower（The Pandemonium Institute）
- **内容**: 5〜20人で遊ぶ人狼系ゲーム。脱落したプレイヤーも投票や会話を続けられる。進行役（ストーリーテラー）が情報の出し方を調整して、試合の盛り上がりを作る。
- **伸びた理由**: 人狼の弱点だった「早く脱落した人は退屈」をなくした。配信者向けの大会や、対面で遊ぶシリーズ企画がKickstarterで次々に立ち上がるほど、文化として定着した。
- **数字**: 2018年のKickstarterで目標6.5万ドルに対し57万ドル超（Wikipedia系の記述）。CrowdOxでは支援者1万3,093人・110万ドルという値もあり、資料によって食い違う（どちらが正しいか未確認）。
  - https://wikiwand.com/en/articles/Blood_on_the_Clocktower / https://app.crowdox.com/get/blood-on-the-clocktower/127453
- **盗めるポイント**: 「脱落しても遊び続けられる」設計。進行役が場の流れを調整する役割は、AIゲームマスターに置き換えられる可能性がある。

### 2-6. Lethal Company（Zeekerss, 2023）
- **内容**: 4人で廃墟の惑星を探索し、スクラップを回収してノルマを達成する協力ホラー。
- **伸びた理由**: 近くにいる人にしか声が届かない近距離ボイスチャット。死ぬと声が仲間に届かなくなり、壁越しだとこもって聞こえる。この仕組みで、恐怖と笑いが同時に生まれる配信映えする場面が次々に起きた。
- **数字**: 約1,000万本（Push to Talkによる推計。2024年1月）。価格10ドル。
  - https://www.gamedeveloper.com/business/lethal-company-sold-an-estimated-10-million-copies
  - https://www.pushtotalk.gg/p/how-lethal-company-sold-10-million-copies
- **盗めるポイント**: 声の届き方そのものをゲームのルールにする（距離、遮蔽物、死亡）。

### 2-7. R.E.P.O.（semiwork, 2025）
- **内容**: Lethal Company の流れをくむ協力ホラー。物理演算で壊れやすい物を運ぶ。
- **伸びた理由**: 物理挙動で起きるドタバタと近距離ボイスチャットの組み合わせ。10ドルという安さで、友達を誘いやすい。
- **数字**: 2025年5月時点で累計1,440万本・売上1.136億ドル（Rhys Elliott氏、Alinea Analyticsの推計）。Sensor Tower VGIでは1,930万本（推計）。
  - https://x.com/superhys/status/1929928996034101489?lang=en / https://app.sensortower.com/vgi/game/r-e-p-o
- **盗めるポイント**: 失敗するとかえって面白くなる物理挙動。「みんなで1つの物を運ぶ」という協力の分かりやすさ。

### 2-8. PEAK（Aggro Crab × Landfall, 2025）
- **内容**: 最大4人で協力して島の山頂を目指す登山ゲーム。スタミナの管理や、仲間を引っ張り上げる操作がある。
- **伸びた理由**: 1か月のゲームジャムから生まれた作品で、価格が安い。手をつないで助け合う動きが、そのまま切り抜き動画になる。
- **数字**: 6日で100万本、9日で200万本、1か月弱で500万本超（いずれも公式）。8月中旬に1,000万本超（Alinea Analyticsの推計）。
  - https://www.pcgamer.com/games/adventure/peak-has-now-sold-2-million-copies-in-just-9-days-as-the-devs-reveal-whats-next-for-this-co-op-climbing-game-lets-talk-about-what-were-cooking
  - https://www.notebookcheck.net/Peak-climbs-past-5-million-sales-in-under-a-month-earning-devs-millions-off-a-month-long-jam.1056949.0.html
  - https://respawn.outlookindia.com/gaming/gaming-news/from-game-jam-to-10-million-units-indie-hit-peak-success
- **盗めるポイント**: 小さく作ってすぐ出す。協力行為そのもの（引っ張り上げる、支える）を体で表現する操作にしている。

### 2-9. Chained Together（Anegar Games, 2024）
- **内容**: プレイヤー同士が鎖でつながったまま、協力して地獄から上へ登っていくアクション。
- **伸びた理由**: 1人がミスすると全員が落ちる。責任をなすりつけ合う様子がそのままコンテンツになる。価格は5ドル程度。
- **数字**: Steamで1,000万本超（2026年6月、Secret Modeによる買収時の発表）。SteamData.AIの推計は約805万本、Raijinの推計は約120万本と、推計値に大きな幅がある。
  - https://www.gamespress.com/Chained-Together-links-up-with-Secret-Mode-for-future-development
  - https://gamesradar.com/games/co-op/10000-reviews-90-positive-on-steam-and-only-dollar5-viral-hit-chained-together-uses-the-power-of-co-op-to-ruin-up-to-four-friendships-at-once
- **盗めるポイント**: 運命共同体にする制約（鎖）。仲を壊すくらいの協力をうたう宣伝文句。

### 2-10. Meccha Chameleon（lemorion_1224, 2026）
- **内容**: 隠れる側は白い自分のキャラに色を塗って背景に溶け込む。探す側は怪しいものを撃つ、という隠れんぼゲーム。
- **伸びた理由**: ルールが一目で分かる。「塗って隠れる」という創作要素を、そのまま配信映えする場面に変えた。
- **数字**: 6月9日発売。12日で700万本、16日で1,000万本、1か月以内に1,500万本、約2か月で2,000万本（開発者の発表を各メディアが報道）。
  - https://automaton-media.com/en/news/meccha-chameleon-to-get-japan-themed-map-as-sales-top-7-million/
  - https://www.gamedeveloper.com/business/meccha-chameleon-tops-20m-sales-in-two-months
- **盗めるポイント**: 隠れる側に「自分で塗って作る」創作をさせる仕組み。スマホのカメラで現実の背景色を取り込めば、対面版に応用できそう（推測）。

### 2-11. Liar's Bar（Curve Animation, 2024）
- **内容**: 嘘つきカードゲームとロシアンルーレットを組み合わせた、4人用のブラフゲーム。
- **伸びた理由**: 「ダウト」のような誰でも知っている遊びに、命がけの演出を足した。価格は7ドル。
- **数字**: Steamでの最大同時接続11.3万人（2024年10月21日）。Raijinの推計では約220万本・売上1,330万ドル。
  - https://gameworldobserver.com/2024/10/21/liars-bar-100k-ccu-steam-curve-animation-turkey-success / https://raijin.gg/app/3097560/Liars_Bar
- **盗めるポイント**: 有名な遊びを借りて、演出だけ新しくする。表情や間で見抜き合う「顔の読み合い」が主役になる。

### 2-12. Goose Goose Duck（Gaggle Studios）
- **内容**: Among Us に似た人狼系ゲーム。近距離ボイスチャットが標準で、役職が多い。
- **伸びた理由**: 2023年に韓国の配信文化（K-pop界隈）で大ブレイクし、Steamでの最大同時接続が約70万人に達した。
- **数字**: Steamでの最大同時接続は約70.2万人（Tracker.ggとstmstat）。モバイルのMAUが904万という報道もあるが、時期は未確認。
  - https://tracker.gg/population/steam/1568590 / https://pcgamer.com/powered-by-k-pop-an-among-us-like-has-smashed-among-us-concurrent-players-record / https://eu.36kr.com/en/p/3906928012727424
- **盗めるポイント**: 人狼系に近距離ボイスチャットを組み合わせ、内緒話や密会をできるようにした。地域ごとの配信者文化に乗って広がった。

### 2-13. Death by AI（Playroom / Little Umbrella, 2024, Discord）
- **内容**: AIが「サメに囲まれた」といった危機のシナリオを出し、プレイヤーが文章で対処法を書く。AIが生き残れたかどうかを判定し、その結末を物語として語る。最大10人。
- **伸びた理由**: Discordのアクティビティとして、通話中にその場で始められる。AIの判定が理不尽で面白い。
- **数字**: 1か月で1,000万人、3か月で2,000万人・プレイ時間300万時間（Inworldの顧客事例。協業企業の発表である点に注意）。DiscordのPlayroom事例では「数週間で約700万人」。Little Umbrellaは200万ドルを調達。
  - https://inworld.ai/customers/death-by-ai / https://discord.com/build-case-studies/playroom / https://gamesbeat.com/little-umbrella-makes-the-funding-rain-after-success-of-death-by-ai-social-game
- **盗めるポイント**: AIを審判兼語り手にした大喜利。採点の基準が「面白さ」なので、AIの判定が多少ぶれても成立する。通話の中にそのまま埋め込んで動く。

### 2-14. Discord Activities（基盤）
- **内容**: 通話中のDiscordの中で動くWebゲームの仕組み（Embedded App SDK）。2024年3月に公開。
- **数字**: Discordの月間アクティブユーザーは2億人超（2025年8月）。2024年時点でMAUの25%超がアクティビティを利用していた（Sacra経由、日付が古い点に注意）。
  - https://discord.com/press-releases/social-sdk-ingame-communications / https://sacra.com/c/discord/ / https://a16z.com/discord-activities-social-gaming/
- **盗めるポイント**: 「通話している場所に、ゲームのほうから来る」配布の仕方。単体アプリを作る場合でも、LINE通話やDiscordと一緒に使う前提で設計するのが現実的。

### 2-15. ウズ（UZU）マーダーミステリーアプリ（Sally, inc.）
- **内容**: アプリがゲームマスターとして進行するマーダーミステリー（マダミス）。通話機能、人集め、120本以上のシナリオを備える。2025年6月には、渋谷に照明や音響と連動する店舗「UZU TOKYO」を開いた。
- **伸びた理由**: マダミスの課題だった「GMが必要」「人を集めにくい」をアプリで解決した。オンラインと店舗の両方で展開している。
- **数字**: 累計DLは未確認。
  - https://apps.apple.com/jp/app/id1529068001 / https://www.4gamer.net/games/583/G058367/
- **盗めるポイント**: GMの代わりをアプリが務める。一度遊ぶと終わりのシナリオを、販売可能な商品として扱う。オンラインと実店舗を連動させる。

### 2-16. Hitster（Jumbo, 2022〜）
- **内容**: カードのQRコードをスマホで読み込むと曲が流れる。その曲の発売年を推理し、自分の年表に並べていく音楽パーティーゲーム。
- **伸びた理由**: 現物のカードとスマホを組み合わせた。世代を問わず「懐かしい！」で盛り上がる。ドイツでは大みそかにサーバーが落ちるほど遊ばれた。
- **数字**: アプリが世界で250万DL超、50か国以上で100版以上（業界寄りブログの記述で、宣伝目的の可能性あり）。販売部数は未確認。
  - https://www.peopleofplay.com/blog/jumbo-groups-hitster-a-fast-paced-music-driven-party-game / https://www.gamepro.de/artikel/hitster-party-spiel-deutschland-musik-quiz,3463972.html
- **盗めるポイント**: 時系列に並べるという ito に似た仕組みを、個人の思い出の曲と結びつけた。現物とスマホを組み合わせている。

### 2-17. Super Mario Party Jamboree ＋ Jamboree TV（任天堂）
- **内容**: すごろく型のミニゲーム集。Switch 2向けの「Jamboree TV」ではカメラで参加者の顔を映し、声で操作する。
- **数字**: 2024年12月末までに617万本、2025年3月末までに748万本（任天堂の決算）。2024年の国内販売は95万本（ファミ通）。
  - https://gematsu.com/2025/02/switch-worldwide-sales-top-150-86-million-super-mario-party-jamboree-tops-6-17-million / https://www.nintendolife.com/news/2025/02/super-mario-party-jamboree-is-the-fastest-selling-entry-in-franchise-history
  - https://www.tomsguide.com/gaming/nintendo/i-played-super-mario-party-jamboree-on-the-switch-2-and-its-the-best-reason-yet-to-get-a-nintendo-switch-2-camera
- **盗めるポイント**: 顔と声をゲームの入力に使う。スマホなら最初からカメラとマイクを備えている。

### 補足事例（短く）
- **Split Fiction**（Hazelight, 2025）: 1人が買えばもう1人は無料で遊べる「フレンドパス」。2日で100万本、2か月弱で400万本（公式。フレンドパスの分は含まない）。https://www.gematsu.com/2025/05/split-fiction-sales-top-four-million
- **PICO PARK**（TECOPARK）: 最初の3年で売れたのは約1,000本だったが、2021年に北米の配信者が遊んで100万本に。続編の2は100万本突破（2025年3月）。https://automaton-media.com/en/news/20211011-3784/ / https://automaton-media.com/articles/newsjp/pico-park-2-20250324-332510/
- **Stumble Guys**（Scopely）: Fall Guys に似たモバイル向け作品。2024年8月時点で約7億DL（パブリッシャー発表、tycoonstory経由）。モバイルの無料ゲームが大人数パーティーゲームの入口になった。https://www.blog.udonis.co/mobile-marketing/mobile-games/stumble-guys
- **Gartic Phone**: お絵かき伝言ゲーム。garticphone.com の2026年10月の訪問数は約780万（Similarweb）。ブラウザだけで遊べる。https://www.similarweb.com/website/garticphone.com/
- **Kahoot!**: 2025年9月までの12か月で、のべ17億人超・3億セッション超（公式）。スマホで回答し大画面に結果を出す形の、教育版の代表例。https://kahoot.com/press/2025/09/01/kahoot-continues-its-growth-journey-with-new-additions-to-the-leadership-team/
- **Suspects: Mystery Mansion**（Wildlife）: モバイル版の Among Us 系。750万DL以上（第三者推計）。レビューには「人が集まらず始まらない」という不満が多い。https://mwm.ai/apps/suspects-mystery-mansion/1546088542
- **Dale & Dawson Stationery Supplies**（2024）: オフィスで「誰がサボっているか」を当てる人狼系ゲーム。Steamで約16〜31万本（レビュー数からの推計）。日常の場面を題材にしているのが新しい。https://www.steampageanalyzer.com/games/2920570
- **Dupery**（2026年10月）: 175以上の役職がある、1人用の推理ローグライト。発売1週間で2,100万回の捜査、初日で開発費を回収（パブリッシャー発表）。人狼系の推理を1人でも楽しめるようにした例。https://www.gamespress.com/Dupery-Celebrates-21-million-In-Game-Investigations-in-its-First-Week
- **ワードウルフ系アプリ（どこパ等）**: LINEのグループ通話やDiscordとの併用を前提にしている。DL数は未確認。https://apps.apple.com/JP/app/id1529747588
- **AI司会型の小さなアプリ（Couch Cup、Party AI等）**: AIが司会を務めるスマホとテレビのパーティーゲームは出てきているが、目立ったヒットは確認できなかった。https://rawg.io/games/couch-cup
- **LLM人狼の研究・大会**: 人狼知能コンテストや、LLM同士がマフィアゲームで対戦するサイトがある。研究は活発だが、商用で大きく伸びた例は未確認。https://gigazine.net/news/20250310-llm-mafia-game-competition / https://anlp.jp/proceedings/annual_meeting/2025/pdf_dir/D7-2.pdf

---

## 3. 見えたパターン

1. **声と顔がゲームの中心にある**: 近距離ボイスチャット（Lethal Company、R.E.P.O.、Goose Goose Duck）、顔の読み合い（Liar's Bar）、カメラ（Jamboree TV）。操作の上手さより、リアクションの面白さで勝負している。
2. **失敗が一番面白い**: 物理挙動のドタバタ（R.E.P.O.）、鎖で全員が落ちる（Chained Together）、ito の答え合わせで明らかになるズレ。負けても場が冷めない。
3. **参加のハードルが極端に低い**: ブラウザとルームコード（Jackbox、Gartic）、1人が買えば全員遊べる（Jackbox、フレンドパス）、10ドル以下の価格、Discordアクティビティ。ヒット作は「誘う人の手間」を最小にしている。
4. **配信映えが流通経路になっている**: PICO PARK、Among Us、Goose Goose Duck、PEAK、Meccha Chameleon。「切り抜くと笑える数秒」が仕組みとして必ず起きるように作られている。
5. **人数と進行役の問題が残っている**: 人狼やマダミスは「人が集まらない」「GMがいない」がずっと課題（Suspects のレビュー、ウズの存在理由）。Blood on the Clocktower は進行役の腕で面白さが決まる。AIがここを埋められる余地がある。
6. **日本で強いのは会話型の協力ゲーム**: ito、ワードウルフ、マダミス。対立よりも協力、価値観のズレを楽しむ遊びが日本の友人関係に合っている（推測。根拠は ito の100万部と人狼アプリの数百万DL）。
7. **AIをゲームの主役にするより、審判・語り手・司会に置くほうがうまくいっている**: Death by AI は採点の基準を「面白さ」にして、AIの判定のぶれを楽しさに変えた。
8. **小さく作って配信で一気に広がる**: PEAKはゲームジャム発、Chained Togetherは5ドル、PICO PARKは個人開発。ジャンルの寿命は短く、次々に似た作品が出てくる。

---

## 4. 良いとこ取りアイデアの種（8個）

1. **AIストーリーテラー人狼（脱落者も遊べる）**: Blood on the Clocktower の「脱落しても参加できる」仕組みと、AIの進行役を組み合わせる。AIが情報の出し方を調整して、毎回接戦にする。3人から遊べる（人数が足りない分はAIが村人を演じる）。対面ならスマホ1台を回して使い、通話中なら各自の端末で遊ぶ。
2. **価値観のズレ測定器（ito × AI）**: ito の「数字を比喩で伝える」遊びに、AIがその場の顔ぶれに合ったお題を毎回作る機能を足す。答え合わせの後、AIが「このグループの価値観マップ」を作り、思い出として共有できるようにする。
3. **カメラで隠れんぼ（Meccha Chameleon の現実版）**: 隠れる側は、部屋の中で見つけた物の写真を自分の「擬態色」にする。探す側はAR越しに部屋の中を探す。現実の空間を盤面にする。
4. **近距離ボイスチャットを現実の場所で**: 対面のパーティーで、スマホの位置関係や部屋に応じて「聞こえる・聞こえない」秘密情報を出し分ける（例: 同じ部屋の2人にだけ届くヒント）。人狼やマダミスの密談を、自然な形で再現する。実現性は未検証で、BLEの距離推定の精度に依存する（推測）。
5. **思い出時系列ゲーム（Hitster × 写真フォルダ）**: 参加者それぞれのカメラロールから写真を出題し、「いつ撮った写真か」を時系列に並べる。共通の思い出を持つ友人グループほど盛り上がる。写真を出すかどうかは本人が選ぶ形にして、プライバシーに配慮する。
6. **通話の中で動くAI大喜利審判（Death by AI × Jackbox）**: LINE通話やDiscordと併用し、ルームコードとブラウザだけで参加できる。AIが審判として判定と物語を返し、結果は30秒の縦型動画に自動でまとめて、配信や共有に使えるようにする。
7. **鎖でつながった通学・通勤チャレンジ（Chained Together × 日常）**: 友人数人の歩数や起床時刻を「鎖」でつなぎ、1人がサボると全員が落ちる協力ゲーム。Dale & Dawson のような日常テーマの人狼要素（誰がサボっているか）を混ぜることもできる。
8. **ソロでも磨ける推理（Dupery × 人狼アプリ）**: 人が集まらないときは、AIの村人を相手に1人で推理の練習ができる。そこで覚えた役職や戦術は、対面の本番でも使える。人数が集まらない問題と、初心者が気後れする問題をまとめて解く。

---

## 5. 出典URL一覧

- https://www.businessofapps.com/?p=63178
- https://blog.udonis.co/mobile-marketing/mobile-games/among-us-player-count
- https://gamesbeat.com/publishing-streaming-and-standalone-games-inside-jackbox-games-strategic-shift-in-2026/
- https://www.jackboxgames.com/how-to-play
- https://www.steamspy.com/dev/Jackbox+Games%2C+Inc.
- https://koubo.jp/press-release/prtimes/c41113_r67
- https://apps.apple.com/JP/app/id1271253719
- https://wikiwand.com/en/articles/Blood_on_the_Clocktower
- https://app.crowdox.com/get/blood-on-the-clocktower/127453
- https://www.gamedeveloper.com/business/lethal-company-sold-an-estimated-10-million-copies
- https://www.pushtotalk.gg/p/how-lethal-company-sold-10-million-copies
- https://x.com/superhys/status/1929928996034101489?lang=en
- https://app.sensortower.com/vgi/game/r-e-p-o
- https://www.pcgamer.com/games/adventure/peak-has-now-sold-2-million-copies-in-just-9-days-as-the-devs-reveal-whats-next-for-this-co-op-climbing-game-lets-talk-about-what-were-cooking
- https://www.notebookcheck.net/Peak-climbs-past-5-million-sales-in-under-a-month-earning-devs-millions-off-a-month-long-jam.1056949.0.html
- https://respawn.outlookindia.com/gaming/gaming-news/from-game-jam-to-10-million-units-indie-hit-peak-success
- https://www.gamespress.com/Chained-Together-links-up-with-Secret-Mode-for-future-development
- https://gamesradar.com/games/co-op/10000-reviews-90-positive-on-steam-and-only-dollar5-viral-hit-chained-together-uses-the-power-of-co-op-to-ruin-up-to-four-friendships-at-once
- https://automaton-media.com/en/news/meccha-chameleon-to-get-japan-themed-map-as-sales-top-7-million/
- https://www.gamedeveloper.com/business/meccha-chameleon-tops-20m-sales-in-two-months
- https://gameworldobserver.com/2024/10/21/liars-bar-100k-ccu-steam-curve-animation-turkey-success
- https://raijin.gg/app/3097560/Liars_Bar
- https://tracker.gg/population/steam/1568590
- https://pcgamer.com/powered-by-k-pop-an-among-us-like-has-smashed-among-us-concurrent-players-record
- https://eu.36kr.com/en/p/3906928012727424
- https://inworld.ai/customers/death-by-ai
- https://discord.com/build-case-studies/playroom
- https://gamesbeat.com/little-umbrella-makes-the-funding-rain-after-success-of-death-by-ai-social-game
- https://discord.com/press-releases/social-sdk-ingame-communications
- https://sacra.com/c/discord/
- https://a16z.com/discord-activities-social-gaming/
- https://apps.apple.com/jp/app/id1529068001
- https://www.4gamer.net/games/583/G058367/
- https://www.peopleofplay.com/blog/jumbo-groups-hitster-a-fast-paced-music-driven-party-game
- https://www.gamepro.de/artikel/hitster-party-spiel-deutschland-musik-quiz,3463972.html
- https://gematsu.com/2025/02/switch-worldwide-sales-top-150-86-million-super-mario-party-jamboree-tops-6-17-million
- https://www.nintendolife.com/news/2025/02/super-mario-party-jamboree-is-the-fastest-selling-entry-in-franchise-history
- https://www.tomsguide.com/gaming/nintendo/i-played-super-mario-party-jamboree-on-the-switch-2-and-its-the-best-reason-yet-to-get-a-nintendo-switch-2-camera
- https://www.gematsu.com/2025/05/split-fiction-sales-top-four-million
- https://automaton-media.com/en/news/20211011-3784/
- https://automaton-media.com/articles/newsjp/pico-park-2-20250324-332510/
- https://www.blog.udonis.co/mobile-marketing/mobile-games/stumble-guys
- https://www.similarweb.com/website/garticphone.com/
- https://kahoot.com/press/2025/09/01/kahoot-continues-its-growth-journey-with-new-additions-to-the-leadership-team/
- https://mwm.ai/apps/suspects-mystery-mansion/1546088542
- https://www.steampageanalyzer.com/games/2920570
- https://www.gamespress.com/Dupery-Celebrates-21-million-In-Game-Investigations-in-its-First-Week
- https://apps.apple.com/JP/app/id1529747588
- https://rawg.io/games/couch-cup
- https://gigazine.net/news/20250310-llm-mafia-game-competition
- https://anlp.jp/proceedings/annual_meeting/2025/pdf_dir/D7-2.pdf
