# 27. 最先端スタートアップ・新プロダクト調査（2025〜2026）

調査日: 2026-12-08 / 担当視点: Product Hunt・YC・資金調達済みコンシューマーアプリ・新カテゴリー
対象機種: 全機種（iOS / Android / Web）。Androidは利用者の端末という位置づけ。

> 注意: この環境では techcrunch.com などの記事本文を直接取得できなかった（ネットワーク制限）。数字は検索結果の要約と二次報道で確認したもの。**多くは企業の自己申告**で、独立検証はできていない。食い違いがあるものは併記した。推測は「推測」と書いた。
> Product Hunt の Golden Kitty Awards は 2025年に終了し、後継は「Orbit Awards」。2025年の公式「モバイル部門受賞」一覧は確認できなかった（未確認）。そのため Product Hunt 視点は、各社の掲載・ローンチ情報で補った。

---

## 1. 要点（5行）

1. **「アプリを入れさせない」配布が伸びている**。iMessage／SMSだけで動くAI（Series・Poke）や、ダウンロード不要の招待リンク（Partiful）が、新しいアプリを入れてもらう壁を越えている。Pokeは3か月で1億メッセージ（Cognitionの発表）。
2. **AIの使い道は「便利な道具」から「関係を持つ相手」へ**。Tolan（宇宙人の友達。ARRは2桁百万ドルと自己申告）、Pengu（2人で育てるペット。DAU 1,500万と報道）、Momo（ペットが習慣を促す）が代表例。キャラクターを育てる楽しさとAIの会話を組み合わせると、続けてもらいやすく課金にもつながる。
3. **「広告もアルゴリズムもない、親しい友達だけの場」が資金を集めている**。Retro（2,100万ドル超）、Yope（1,230万ドル、MAU 220万）、Airbuds（MAU 500万）は、少人数・ウィジェット・週ごとの振り返りで毎日開いてもらう設計。
4. **画面の外につなぐアプリが伸びている**。見知らぬ人との食事会 Timeleft（ARR 1,800万ユーロ）、女性向け友達づくり RealRoots（YC S25）、スマホ断ちのための物理キー Brick（50万人）。「スマホの使用時間を減らす・人と実際に会う」こと自体にお金を払う人が増えている。
5. **大手が同じ機能を入れると消える危険も大きい**。音声ブリーフィングの Huxe（調達460万ドル）は約8か月で終了した。勝ち筋は「人間関係のネットワーク」「独自の体験（育てる・会う・作る）」「データの積み上がり」のどれかを持つこと。単機能のAIラッパーは残りにくい。

---

## 2. 事例

### A. 「アプリ不要」のメッセージ型AI

**1. Series（イェール大学の学生起業、2026年4月にプレシード510万ドル）**
- 内容: iMessageでAIの番号にテキストを送り、「自分は誰か・誰と会いたいか」を伝える。すると、同じ目的で人とつながりたい他のユーザーの投稿が10枚のカルーセルで返ってくる。写真を長押しすると、電話番号を教えずに1対1で話せる。最初は .edu メール（大学のメール）が必要だった。
- 新しい点: 専用アプリなしで動く人脈SNS。AIが紹介役になる。
- 数字: 750以上のキャンパスで利用。アクティブ化したユーザーの30日継続率は82%（自己申告）。出典: https://techcrunch.com/2026/04/24/two-college-kids-raise-a-5-1-million-pre-seed-to-build-an-ai-social-network-in-imessage/ 、 https://natlawreview.com/press-releases/yale-founders-raise-31m-14-days-build-series-anti-facebook
- 盗めるポイント: 「要望をひと言書くと、AIがマッチ候補のカードを返す」流れ。連絡先を明かさずに話せる仕組み。

**2. Poke（The Interaction Company → 2026年7月に Cognition が買収）**
- 内容: iMessage／SMSで使うAIアシスタント。メールやカレンダーとつないで代わりに作業する。2026年6月、Apple の Messages for Business で初めて承認されたAIエージェントになった。
- 新しい点: 「キャラクター（性格）」の強さが競争力になった。テキストを送るだけでエージェントが使える。
- 数字: 2025年9月にシード1,500万ドル（評価額1億ドル）。直近3か月で1億メッセージ超（Cognitionの発表）。買収額は「低い9桁ドル」と報道。出典: https://techcrunch.com/2026/04/08/poke-makes-ai-agents-as-easy-as-sending-a-text/ 、 https://techcrunch.com/2026/07/24/why-cognition-bought-poke-ai-personality-is-becoming-a-competitive-advantage/ 、 https://techstartups.com/2025/09/08/poke-com-launches-imessage-ai-assistant-with-15m-seed-funding-at-100m-valuation-now-used-by-6000-vc-insiders/
- 盗めるポイント: 入口をアプリではなくメッセージにする（AndroidならRCSやSMS、LINEなど）。とがった性格のAIは話題になり、人に紹介されやすい。

**3. Digipals（YC Fall 2025）**
- 内容: AIエージェントが最初から入っているグループチャット。位置情報・カレンダー・写真を手がかりに、会話の流れの中でAIのウィジェットが出てきて、日程調整などを手伝う。
- 新しい点: 「友達グループのためのOS」という位置づけ。
- 数字: 3人のチームで、ウェイトリスト段階（公開済みかは未確認）。出典: https://www.ycombinator.com/companies/digipals
- 盗めるポイント: チャットの中で必要なときだけ小さなアプリ（投票・割り勘・地図）が出てくる。

### B. AIの相棒・育成（関係を持つAI）

**4. Tolan（Portola）**
- 内容: アニメ調の宇宙人AIの友達。人生の悩みに付き添う。
- 数字: 2025年2月にシード1,000万ドル、7月にシリーズA 2,000万ドル（Khosla主導）、2026年10月に3,000万ドルを追加調達。2025年半ばの時点で300万DL超、有料ユーザー10万超、月収100万ドル超。直近のARRは「2桁百万ドル」（いずれも自己申告）。ユーザーの約70%が女性、40%が親。料金は週4.99ドル／月10ドル／年70ドル。出典: https://www.geekwire.com/2025/ai-companionship-app-tolan-raises-20m-to-help-more-people-grow-with-a-virtual-alien-friend/ 、 https://techcrunch.com/2026/10/19/tolan-snags-30m-for-its-ai-companion-that-helps-users-navigate-life 、 https://revenuecat.com/blog/growth/ajay-mehta-sub-club-podcast-2025
- 新しい点: 恋人型ではなく「人間ではない友達」にして、依存や気まずさを避けた。
- 盗めるポイント: 人間ではないキャラクターにして安心感を出す。週額課金も選べるようにする。

**5. Pengu／Friends（Born、ベルリン）**
- 内容: 2人で1匹の仮想ペットを育てる（共同育児）。
- 数字: シリーズA 1,500万ドル（累計2,500万ドル、Accel・Tencentなど）。DAU 1,500万と報道。Google Play で500万DL超。出典: https://techcrunch.com/2025/09/10/born-maker-of-virtual-pet-pengu-raises-15m-to-launch-a-new-wave-of-social-ai-companions 、 https://www.aol.com/articles/berlin-gaming-startup-born-raises-030107525.html 、 https://sacra.com/chat/h/a05397e1-c074-4a5d-bc18-b5edfe64cc0f/
- 新しい点: **始めること自体が友達を誘うことになる**。相方がいないと育てられないので、自然に広がり、やめにくい。
- 盗めるポイント: 「2人で1つを育てる」仕組み。獲得コストが下がり、継続率が上がる（Born談）。

**6. Momo Self Care（First Voyage、2025年12月にシード250万ドル）**
- 内容: デジタルペットの世話と習慣タスクを組み合わせたもの。ペットが習慣を思い出させ、会話でタスクを提案する。
- 数字: ユーザーが作ったタスクは200万件以上。出資は a16z speedrun など。出典: https://techcrunch.com/2025/12/15/first-voyage-raises-2-5m-for-its-ai-companion-helps-you-build-habits/
- 盗めるポイント: ToDoを「ペットの世話」に置き換えて、達成に意味を持たせる。

**7. Rosebud（AI日記、2025年6月にシード600万ドル）**
- 内容: 対話しながら書く日記。長期記憶があり、音声日記・通話モードも使える（20言語）。
- 数字: 月12.99ドル。累計5億語・3,000万分（自己申告）。日記の内容は学習に使わない方針。出典: https://techcrunch.com/2025/06/04/rosebud-lands-6m-to-scale-its-interactive-ai-journaling-app 、 https://www.rosebud.app/blog/rosebud-raises-6m-to-expand-the-worlds-leading-ai-journal
- 盗めるポイント: 「自分のことを覚えているAI」を有料プランの中心にする。

**8. Status AI（2026年5月にシードとシリーズA合わせて1,700万ドル、General Catalyst・YC）**
- 内容: 自分のペルソナを作り、AIのフォロワー・ライバル・仲間がいる「世界」に入るゲーム型SNS。
- 数字: 作られた世界は1,300万、キャラクタープロフィールは500万（自己申告）。出典: https://techcrunch.com/2026/05/19/gamified-social-media-network-status-announces-17m-funding-to-help-usher-in-new-era-of-social-networking/ 、 https://wersm.com/status-ai-pushes-social-media-from-feeds-to-fan-worlds/
- 新しい点: 「見るだけのフィード」から「参加する物語」へ。フォロワーはAI。
- 盗めるポイント: 人の目を気にせず「有名人ごっこ」ができる、練習用のSNS。

### C. 「親しい友達だけ」の新しいSNS

**9. Retro（Lone Palm Labs、元Instagram社員）**
- 内容: 毎週、カメラロールの本物の写真を親しい友達とだけ共有する。週ごとの振り返り（コラージュや動画）、共有アルバム、過去を見返す「巻き戻し」がある。広告はない。
- 数字: シリーズA 2,100万ドル超（Thrive）。PitchBookの推定評価額は1億ドル超。Premiumは月4.99ドル／年35.99ドル。出典: https://techcrunch.com/2026/08/28/friend-focused-photo-sharing-app-retro-snags-21m/ 、 https://www.mintz.com/insights-center/viewpoints/2911/2026-10-08-mintztech-connect-industry-news-spotlight-retro
- 盗めるポイント: 「毎日」ではなく「毎週」のリズムにして負担を減らす。思い出が積み上がっていく。

**10. Yope（2026年7月に1,230万ドル調達）**
- 内容: 非公開グループで写真を共有する。グループの壁では、機械学習が写真をつなげて常に変わるコラージュを作る。ロック画面ウィジェット、ストリーク（連続記録）、振り返り機能がある。
- 数字: 2025年時点でMAU 220万、DAU 80万。登録者数1,500万という二次情報もあるが、未確認。出典: https://techcrunch.com/2025/02/24/yope-is-sparking-genz-and-vc-interest-with-an-instagram-like-app-for-private-groups 、 https://techcrunch.com/2026/07/22/yope-raises-12-3m-to-build-a-private-social-network-without-algorithms-or-ads/ 、 https://petapixel.com/2025/02/26/fast-growing-photo-app-yope-lets-users-share-images-to-private-groups
- 弱点: 友達が入ってくれないと、ひとりきりになる（Business Insiderの体験記事）。
- 盗めるポイント: グループの写真がひとつの作品として育っていく。

**11. Airbuds（音楽の友達ウィジェット）**
- 内容: 友達が今聴いている曲をホーム画面のウィジェットに表示する（Spotify・Apple Music・SoundCloudに対応）。絵文字、ステッカー、背景を切り抜いた自撮りで反応できる。「ゴーストモード」で非公開にもできる。
- 数字: 累計1,500万DL、MAU 500万、DAU 150万。調達は累計1,000万ドル（2025年に500万ドル、Seven Seven Six）。一部の機能は友達を招待しないと使えない。出典: https://techcrunch.com/2025/09/17/airbuds-is-the-music-social-network-apple-and-spotify-wish-they-had-built/ 、 https://www.digitalmusicnews.com/2025/09/18/airbuds-raise-september-2025/
- 盗めるポイント: アプリを開かせなくてもウィジェットが毎日目に入る。気軽に反応できるので交流が生まれる。

**12. Bump（amo、元Zenlyチーム、パリ）**
- 内容: 友達と場所の個人マップ。電池を食わないリアルタイム位置共有、スマホを振り合わせると「一緒にいる」と通知する機能、行った場所を塗っていく「スクラッチマップ」。
- 数字: 2025年10月までの30日間で19万DL（二次情報）。評価4.54（1.2万件）。出典: https://apps.apple.com/us/app/-/id6471519217 、 https://en.everybodywiki.com/Amo
- 盗めるポイント: 地図を「友達との思い出の地図」にする。スマホを振り合わせる物理的な動作。

**13. Partiful（イベント招待）**
- 内容: 招待リンクを送るだけ。受け取った人はアプリなし・登録なしで出欠を返せる。カバー画像が楽しい。
- 数字: 2025年第1四半期の平均月間ユーザー約50万（前年比400%増、Sensor Tower推定）。2025年に200万人の新規ユーザー。アクティブユーザーの60%以上が毎週開く。Google Play「Best App of 2024」。出典: https://www.nbcnewyork.com/news/business/money-report/meet-partiful-the-gen-z-party-planning-staple-thats-taking-on-apple/6231135/
- 盗めるポイント: **受け取る側は何も入れなくていい**。招待そのものが広告になる。

### D. 画面の外（リアル）につなぐ

**14. Timeleft（見知らぬ6人で食事）**
- 内容: 性格診断でマッチした6人が、毎週水曜にレストランで夕食を共にする。
- 数字: 2025年8月時点でARR 1,800万ユーロ、月間参加者15万、200都市以上。ローコードツールだけで、ローンチ16か月で月収100万ユーロ。チケットは1回12.99ユーロ。出典: https://timfrin.substack.com/p/inside-timelefts-journey-to-connecting?open=false 、 https://www.brusselstimes.com/belgium/1160308/table-for-six-strangers-fighting-urban-loneliness-over-dinner/ 、 https://fortune.com/2026/11/22/222-real-roots-timeleft-friendship-apps-loneliness-startups/
- 盗めるポイント: 「毎週決まった曜日」に固定して迷わせない。お店と提携して収益を得る。

**15. RealRoots（YC S25、女性向けの友達づくり）**
- 内容: AIの「Lisa」と5〜10分音声で話すと相性の特徴がわかり、少人数グループの対面イベントにつながる。当日の進行は人間のファシリテーター。
- 数字: ARR 940万ドル（デモデー時の申告）と、月78.2万ドル・有料9,000人（別の報告）で数字が食い違う（どちらも未確認）。120都市。イベントは1回25ドル前後。出典: https://www.ycombinator.com/companies/realroots 、 https://relationshiptech.substack.com/p/real-roots-relationship-tech-tool
- 盗めるポイント: 申し込みフォームを「AIとの音声面談」に置き換える。AIで振り分けて、当日は人間が仕切る。

**16. Brick（スマホ断ちの物理キー）**
- 内容: 約49〜60ドルの物理デバイス。スマホをBrickにタップしないと、アプリのブロックを解除できない。
- 数字: 180か国で50万人以上が利用、売上は「8桁ドル台」（創業者の寄稿、未監査）。出典: https://www.entrepreneur.com/business-news/these-founders-built-a-device-that-solves-phone-addiction 、 https://techcrunch.com/2026/06/24/if-you-want-to-cut-your-screen-time-just-get-a-brick/
- 盗めるポイント: 「物理的な手間」で衝動を止める。Androidならソフトだけで再現できる（NFCタグ、友達のスマホ、場所を条件にする。推測）。

**17. Opal（スクリーンタイム管理アプリ）**
- 数字: 社員11人でARR 1,000万ドル（ポッドキャストでの説明）。第三者推定は月40万ドルで、食い違いあり。出典: https://www.buzzsprout.com/2432582/episodes/18334466-how-opal-reached-10m-arr-with-11-employees 、 https://adapty.io/paywall-library/opal-screen-time-for-focus/
- 盗めるポイント: 「アプリを使わない時間」を価値として売る。参考: Fortune（2026/2）も Z世代の「アナログ回帰」を報じている。https://fortune.com/2026/02/13/analog-gen-z-phone-addiction-bloom-brick-app-blockers-dumb-phones-social-media/

### E. 作る・生成する（クリエイション）

**18. Wabi（Replika創業者 Eugenia Kuyda）**
- 内容: プロンプトでミニアプリを作り、共有・リミックス（他人の作品を改造）できる「アプリ版YouTube」。その後、「みんなで使うAIアシスタント」（メッセンジャー型エージェント、場面に合わせて画面を作る）へ方針転換。
- 数字: 2025年11月にプレシード2,000万ドル。その後5,500万ドルを評価額12.5億ドルで調達と報道。出典: https://techcrunch.com/2025/11/05/replika-founder-raises-20m-pre-seed-for-wabi-the-youtube-of-apps 、 https://techcrunch.com/2026/10/29/wabi-the-ai-agent-that-builds-mini-apps-now-valued-at-1.25b-after-latest-round/
- 盗めるポイント: どんなアプリもリミックスできる。「その瞬間に必要な画面をAIが作る」。

**19. Rork／Vibecode／Anything（スマホでアプリを作る「バイブコーディング」）**
- 数字: Rork は2026年4月にシード1,500万ドル（React Native＋Expoで本物のアプリのコードを出力）。Vibecode はシード940万ドル（Seven Seven Six）。Anything は最初の2週間でARR 200万ドル、評価額1億ドル。ただしTechCrunchは「モバイル専用のバイブコーディングアプリはまだ定着していない」と指摘（2025/9）。出典: https://techcrunch.com/2025/09/29/vibe-coding-startup-anything-nabs-a-100m-valuation-after-hitting-2m-arr-in-its-first-two-weeks 、 https://techcrunch.com/2025/09/23/dedicated-mobile-apps-for-vibe-coding-have-so-far-failed-to-gain-traction/ 、 https://gritdaily.com/vibecode-boosts-app-democratization-with-seed-round/
- 盗めるポイント: 「作る」より「自分用に少し変える」ほうが一般の人には向いている（推測）。

**20. Sora アプリ（OpenAI、AI動画SNS）**
- 内容: 短い自撮りの動画と音声を一度登録すると「カメオ」になり、友達の動画に自分を出演させられる。誰が使えるかを管理でき、いつでも取り消せる。後からペットやオリジナルキャラクターのカメオも追加された。
- 数字: 5日で100万DL（ChatGPTより速い）。10月末で約200万DL（推定）。Android版の初動はiOS版の4倍と報道。出典: https://www.axios.com/2025/09/30/openai-sora-app-social-ai 、 https://www.macrumors.com/2025/10/09/openai-sora-app-1-million-downloads/ 、 https://www.engadget.com/ai/openais-character-cameos-will-let-you-put-pets-and-original-personas-in-sora-videos-123043189.html?src=rss
- 盗めるポイント: 自分の分身を友達に貸すという新しい交流。本人の許可を管理する仕組みが前提になる。

**21. Doji／Alta（AIアバターで試着）**
- 内容: 自分のAIアバターに服を着せる。Doji は「楽しい試着」を重視、Alta はAIスタイリスト。
- 数字: Doji はシード1,400万ドル（Thrive、2025/5）、Alta は1,100万ドル。Gensmo は6,000万ドル。ユーザー数は未確認。出典: https://techcrunch.com/2025/05/15/doji-raises-14m-to-make-virtual-try-ons-fun-through-ai-avatars 、 https://fashionunited.com/news/business/alta-raises-11-million-in-seed-funding-for-ai-powered-personal-shopping-styling-app/2025061766632
- 盗めるポイント: 買い物を「着せ替え遊び」にする。

**22. Favorited（ライブ配信）**
- 内容: ギフト、ゲーム、ストリーク、ランキング、配信者どうしの「バトル」。配信者の取り分は70%。
- 数字: 月間売上400万ドル超、1週間で配信者へのギフト350万ドル（自己申告）。a16z speedrun から出資。出典: https://techcrunch.com/2025/01/22/livestream-app-favorited-a-new-tiktok-alternative-gets-backing-from-a16z
- 盗めるポイント: 配信者の取り分を目に見えて多くして、配信者を集める。

### F. 実用AI（健康・学習・情報）

**23. Cal AI（写真でカロリー計算）**
- 内容: 食べ物を撮るだけでカロリーと栄養を推定する。高校生が創業。
- 数字: 8か月で500万DL・月200万ドル超（初期の自己申告）。その後1,500万DL・年3,000万ドルとなり、MyFitnessPal が買収（2025年12月に完了と報道）。出典: https://www.cbsnews.com/newyork/news/zach-yadegari-cal-ai-founder-long-island 、 https://www.eweek.com/de/news/myfitnesspal-acquires-cal-ai-teen-founders/
- 盗めるポイント: 面倒な入力を「撮るだけ」にする。インフルエンサーを使った集客（報道ベース）。

**24. Gizmo（AIで暗記カード）**
- 内容: ノート・PDF・リンクからAIが暗記カードやクイズを作り、ストリークやゲームで続けさせる。他の学生が作った公開デッキも使える。
- 数字: 120か国以上で1,300万人、シリーズA 2,200万ドル（Shine Capital。日付は2025年4月と2026年4月で食い違い）。出典: https://techcrunch.com/2026/04/15/ai-learning-app-gizmo-levels-up-with-13m-users-and-a-22m-investment/ 、 https://businesscloud.co.uk/news/gizmo-a-cambridge-spinout-with-13m-users-raises-16m/
- 盗めるポイント: ユーザーが持ち込んだ素材を、その場でゲームにする。

**25. Superpower（血液検査と健康アプリ）**
- 内容: 100以上の血液の指標、医療記録、ウェアラブル、遺伝子のデータをAIがまとめ、検査値についてAIチャットで質問できる。
- 数字: シリーズA 3,000万ドル（評価額3億ドル超、2025/4）。ウェイトリスト15万。料金は年499ドルから199ドルへ値下げ。出典: https://techcrunch.com/2025/04/22/superpower-wants-to-help-people-detect-and-address-health-issues-before-symptoms-appear 、 https://www.fiercehealthcare.com/health-tech/new-startup-superpower-scores-30m-launch-personalized-health-testing
- 盗めるポイント: ばらばらな自分のデータを1つの画面にまとめ、AIが解説する。

**26. Particle（AIニュース）**
- 内容: 記事単位ではなく「話題」単位でまとめる。「Opposite Sides（反対の立場）」や政治的な立場ごとの報じ方チャートで、偏った情報だけを見ないようにする。「5歳にもわかる説明」「事実だけ」の要約モードもある。2025年にWeb版を公開。
- 数字: シリーズA 1,090万ドル（Lightspeed）。ユーザー数は未確認。出典: https://techcrunch.com/2024/06/11/ai-news-reader-particle-adds-publishing-partners-and-10-9m-in-new-funding 、 https://techcrunch.com/2025/05/06/particle-brings-its-ai-powered-news-reader-to-the-web
- 盗めるポイント: 同じ情報を「見る立場」や「難しさ」で切り替えられるようにする。

**27. Huxe（失敗例：元NotebookLMチーム）**
- 内容: メールやカレンダーとつないで、朝の音声ブリーフィングと話題別のライブ番組を作る。
- 数字: 460万ドル調達。2026年5月に終了（ローンチから約8か月）。原因は大手が同じ機能を組み込んだこと（Failoryの分析）。Appleに人材ごと買収された説は未確認。出典: https://techcrunch.com/2026/05/22/audio-generation-app-huxe-founded-by-former-notebooklm-developers-shuts-down/ 、 https://newsletter.failory.com/p/turned-into-a-feature
- 教訓: 単機能のAIは「OSや大手の一機能」になって消える。

**28. Bee（AIウェアラブル → Amazonが買収）**
- 内容: 約50ドルのリストバンド／クリップ。会話を聞き取って要約やToDoにする「第二の記憶」。録音した音声は保存しない方針。
- 数字: 2025年7月にAmazonが買収を発表（条件は非公開）。CES 2026で披露。出典: https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/ 、 https://techcrunch.com/2026/01/12/why-amazon-bought-bee-an-ai-wearable/
- 盗めるポイント: スマホ単体でも「その日の会話・出来事を自動で日記にする」ことはできる（推測。Androidはバックグラウンド処理の自由度が高い）。

---

## 3. 見えたパターン

1. **入口をゼロにする**: iMessage・SMS・リンク・ウィジェットなど、利用者がもう使っている場所に入り込む（Series、Poke、Partiful、Airbuds）。アプリのインストールは後回しにする。
2. **始めることが誘うことになる**: 2人で育てる（Pengu）、招待しないと機能が開かない（Airbuds）、グループがないと意味がない（Yope、Retro）。広がる仕組みをプロダクトの中心に置いている。
3. **AIは「キャラクター」として売る**: 人間ではないキャラクター（宇宙人、ペンギン、Momo）にすると安心感があり、課金にもつながる。Pokeの買収も「AIの性格が競争力」と報じられた。
4. **時間のリズムを設計する**: 週1回の写真（Retro）、毎週水曜の夕食（Timeleft）、毎日のストリーク（Gizmo、Yope）。「いつ開くか」が決まっているアプリは続く。
5. **画面の外とつなぐ**: スマホ時間を減らす（Brick、Opal）、実際に会う（Timeleft、RealRoots、Bump）。孤独とスマホ疲れが、お金を払う理由になっている。
6. **見るだけでなく参加・リミックスする**: Status AI（AIフォロワーの世界）、Wabi（アプリのリミックス）、Sora（友達のカメオ）。消費する側から参加する側へ。
7. **AIで面談・診断し、最後は人間が担う**: RealRoots の Lisa、Timeleft の性格診断。マッチングはAI、当日の体験は人間。
8. **単機能のAIは消える**: Huxe の終了、モバイル版バイブコーディングの伸び悩み。人間関係・データの蓄積・物理体験のどれかがないと、大手に吸収される。
9. **少人数で高収益**: Opal（11人でARR 1,000万ドル）、Timeleft（ローコードで月100万ユーロ）、Cal AI（高校生）。サブスク＋SNSでの集客で、少人数でも高い売上が出る。

---

## 4. 良いとこ取りアイデアの種（7個）

1. **「ふたりで育てる習慣ペット」**（Pengu × Momo × Tolan）
   友達・恋人・親子の2人で1匹のAIペットを共有する。2人がそれぞれ習慣（運動・勉強・早寝）を達成すると、ペットが育つ。片方がさぼるとペットが相方に話しかける。始めることが誘うことになり、お互いに見られている状態で続けやすい。

2. **「会話で始まるリアル交流」**（Series × RealRoots × Timeleft）
   SMS／RCS／LINE（Webリンク）で「今週末こういう人と〇〇したい」と送ると、AIが少人数の会を組んでくれる。アプリなしでも参加できる。Androidのユーザーはアプリを入れると、地図や過去の会の記録が使えるようになる。

3. **「週1回の友達の振り返りウィジェット」**（Retro × Airbuds × Yope × Bump）
   ホーム画面のウィジェットに、友達が今週撮った写真・聴いた曲・行った場所が少しずつたまる。日曜にAIが「今週のわたしたち」のコラージュ動画を作る。広告なし、5〜15人まで。

4. **「スマホ断ちのリアル鍵、ソフトだけ版」**（Brick × Opal × 共同育成）
   NFCタグ、友達のスマホ、自宅の位置を「鍵」にして、アプリのロックを解除する。Androidのアクセシビリティ機能や使用状況の取得で、iOSより強いブロックができる可能性がある（推測。Google Playのポリシーは確認が必要）。スマホを使わずに過ごした時間で、ペットや友達グループのポイントがたまる。

5. **「分身カメオ・リミックス広場」**（Sora × Wabi × Status AI）
   自分や友達の許可済みアバター（カメオ）と、AIで作ったミニゲームやミニアプリを組み合わせて遊ぶ。どの作品もリミックスできる。カメオを誰が使えるか、いつでも取り消せるかの管理を最初から組み込む。

6. **「撮るだけ、AIが自分のデータをまとめる」**（Cal AI × Superpower × Rosebud × Bee）
   食事・レシート・ノート・健康診断の紙を撮るだけで、AIが自分専用の記録に整理する。会話で振り返れる「記憶するAI日記」を有料プランにする。データは端末内が基本で、学習に使わないと明言する。

7. **「立場切り替えニュース＋友達との話題」**（Particle × Huxe × Digipals）
   1つの話題を「反対の立場」「5歳向け」「事実だけ」に切り替えて読める。グループチャットに貼ると、友達との議論の材料になる。単機能にならないように、人間関係の層（友達と一緒に読む）を持たせる。

（補足の種）
8. **「AIの相棒×リアルのイベント券」**: AIの相棒が普段の会話から好みを覚え、合いそうな Timeleft 型の会を提案する。AIと話すだけで終わらず、人と会うところまで導く。

---

## 5. 出典URL一覧

- Product Hunt Golden Kitty終了: https://www.producthunt.com/p/producthunt/rip-golden-kitty-awards-long-live-orbit-awards
- YC Consumer一覧: https://www.ycombinator.com/companies/industry/Consumer
- TechCrunch YC S25注目9社: https://techcrunch.com/2025/09/15/the-9-most-sought-after-startups-from-yc-demo-day
- Series: https://techcrunch.com/2026/04/24/two-college-kids-raise-a-5-1-million-pre-seed-to-build-an-ai-social-network-in-imessage/ ／ https://natlawreview.com/press-releases/yale-founders-raise-31m-14-days-build-series-anti-facebook
- Poke: https://techcrunch.com/2026/04/08/poke-makes-ai-agents-as-easy-as-sending-a-text/ ／ https://techcrunch.com/2026/07/24/why-cognition-bought-poke-ai-personality-is-becoming-a-competitive-advantage/ ／ https://techstartups.com/2025/09/08/poke-com-launches-imessage-ai-assistant-with-15m-seed-funding-at-100m-valuation-now-used-by-6000-vc-insiders/
- Digipals: https://www.ycombinator.com/companies/digipals
- Tolan: https://www.geekwire.com/2025/ai-companionship-app-tolan-raises-20m-to-help-more-people-grow-with-a-virtual-alien-friend/ ／ https://techcrunch.com/2026/10/19/tolan-snags-30m-for-its-ai-companion-that-helps-users-navigate-life ／ https://revenuecat.com/blog/growth/ajay-mehta-sub-club-podcast-2025
- Pengu/Born: https://techcrunch.com/2025/09/10/born-maker-of-virtual-pet-pengu-raises-15m-to-launch-a-new-wave-of-social-ai-companions ／ https://www.aol.com/articles/berlin-gaming-startup-born-raises-030107525.html ／ https://sacra.com/chat/h/a05397e1-c074-4a5d-bc18-b5edfe64cc0f/
- Momo/First Voyage: https://techcrunch.com/2025/12/15/first-voyage-raises-2-5m-for-its-ai-companion-helps-you-build-habits/
- Rosebud: https://techcrunch.com/2025/06/04/rosebud-lands-6m-to-scale-its-interactive-ai-journaling-app ／ https://www.rosebud.app/blog/rosebud-raises-6m-to-expand-the-worlds-leading-ai-journal
- Status AI: https://techcrunch.com/2026/05/19/gamified-social-media-network-status-announces-17m-funding-to-help-usher-in-new-era-of-social-networking/ ／ https://wersm.com/status-ai-pushes-social-media-from-feeds-to-fan-worlds/
- Retro: https://techcrunch.com/2026/08/28/friend-focused-photo-sharing-app-retro-snags-21m/ ／ https://www.mintz.com/insights-center/viewpoints/2911/2026-10-08-mintztech-connect-industry-news-spotlight-retro
- Yope: https://techcrunch.com/2025/02/24/yope-is-sparking-genz-and-vc-interest-with-an-instagram-like-app-for-private-groups ／ https://techcrunch.com/2026/07/22/yope-raises-12-3m-to-build-a-private-social-network-without-algorithms-or-ads/ ／ https://petapixel.com/2025/02/26/fast-growing-photo-app-yope-lets-users-share-images-to-private-groups
- Airbuds: https://techcrunch.com/2025/09/17/airbuds-is-the-music-social-network-apple-and-spotify-wish-they-had-built/ ／ https://www.digitalmusicnews.com/2025/09/18/airbuds-raise-september-2025/
- Bump: https://apps.apple.com/us/app/-/id6471519217 ／ https://en.everybodywiki.com/Amo
- Partiful: https://www.nbcnewyork.com/news/business/money-report/meet-partiful-the-gen-z-party-planning-staple-thats-taking-on-apple/6231135/
- Timeleft: https://timfrin.substack.com/p/inside-timelefts-journey-to-connecting?open=false ／ https://www.brusselstimes.com/belgium/1160308/table-for-six-strangers-fighting-urban-loneliness-over-dinner/ ／ https://fortune.com/2026/11/22/222-real-roots-timeleft-friendship-apps-loneliness-startups/
- RealRoots: https://www.ycombinator.com/companies/realroots ／ https://relationshiptech.substack.com/p/real-roots-relationship-tech-tool
- Brick: https://www.entrepreneur.com/business-news/these-founders-built-a-device-that-solves-phone-addiction ／ https://techcrunch.com/2026/06/24/if-you-want-to-cut-your-screen-time-just-get-a-brick/
- Opal: https://www.buzzsprout.com/2432582/episodes/18334466-how-opal-reached-10m-arr-with-11-employees ／ https://adapty.io/paywall-library/opal-screen-time-for-focus/
- アナログ回帰: https://fortune.com/2026/02/13/analog-gen-z-phone-addiction-bloom-brick-app-blockers-dumb-phones-social-media/
- Wabi: https://techcrunch.com/2025/11/05/replika-founder-raises-20m-pre-seed-for-wabi-the-youtube-of-apps ／ https://techcrunch.com/2026/10/29/wabi-the-ai-agent-that-builds-mini-apps-now-valued-at-1.25b-after-latest-round/
- バイブコーディング: https://techcrunch.com/2025/09/29/vibe-coding-startup-anything-nabs-a-100m-valuation-after-hitting-2m-arr-in-its-first-two-weeks ／ https://techcrunch.com/2025/09/23/dedicated-mobile-apps-for-vibe-coding-have-so-far-failed-to-gain-traction/ ／ https://gritdaily.com/vibecode-boosts-app-democratization-with-seed-round/
- Sora: https://www.axios.com/2025/09/30/openai-sora-app-social-ai ／ https://www.macrumors.com/2025/10/09/openai-sora-app-1-million-downloads/ ／ https://www.engadget.com/ai/openais-character-cameos-will-let-you-put-pets-and-original-personas-in-sora-videos-123043189.html?src=rss
- Doji/Alta: https://techcrunch.com/2025/05/15/doji-raises-14m-to-make-virtual-try-ons-fun-through-ai-avatars ／ https://fashionunited.com/news/business/alta-raises-11-million-in-seed-funding-for-ai-powered-personal-shopping-styling-app/2025061766632
- Favorited: https://techcrunch.com/2025/01/22/livestream-app-favorited-a-new-tiktok-alternative-gets-backing-from-a16z
- Cal AI: https://www.cbsnews.com/newyork/news/zach-yadegari-cal-ai-founder-long-island ／ https://www.eweek.com/de/news/myfitnesspal-acquires-cal-ai-teen-founders/
- Gizmo: https://techcrunch.com/2026/04/15/ai-learning-app-gizmo-levels-up-with-13m-users-and-a-22m-investment/ ／ https://businesscloud.co.uk/news/gizmo-a-cambridge-spinout-with-13m-users-raises-16m/
- Superpower: https://techcrunch.com/2025/04/22/superpower-wants-to-help-people-detect-and-address-health-issues-before-symptoms-appear ／ https://www.fiercehealthcare.com/health-tech/new-startup-superpower-scores-30m-launch-personalized-health-testing
- Particle: https://techcrunch.com/2024/06/11/ai-news-reader-particle-adds-publishing-partners-and-10-9m-in-new-funding ／ https://techcrunch.com/2025/05/06/particle-brings-its-ai-powered-news-reader-to-the-web
- Huxe: https://techcrunch.com/2026/05/22/audio-generation-app-huxe-founded-by-former-notebooklm-developers-shuts-down/ ／ https://newsletter.failory.com/p/turned-into-a-feature
- Bee: https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/ ／ https://techcrunch.com/2026/01/12/why-amazon-bought-bee-an-ai-wearable/
- 市場全体: https://techcrunch.com/2026/01/21/consumers-spent-more-on-mobile-apps-than-games-in-2025-driven-by-ai-app-adoption ／ https://www.emarketer.com/content/genai-social-apps-drive-non-gaming-app-revenues-past-gaming?utm_id=cotd+3.4.26 ／ https://liftoff.ai/?p=35565
