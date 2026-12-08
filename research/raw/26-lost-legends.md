# 26. 消えた伝説アプリ・失敗した名作と、その復活のヒント

調査日: 2026-12-08 / 担当: 情報収集役26（消えた伝説・失敗した名作）
対象: 全プラットフォーム（iOS / Android / Web）。Androidは利用者の端末という位置づけで、アイデアは機種を問わない。
凡例: 【確認】出典あり / 【推測】筆者の推測 / 【未確認】裏が取れなかったもの

---

## 1. 要点5行

1. **愛されたのに消えた名作の多くは、ユーザー不足ではなく親会社・収益化・安全性の問題で死んだ。** Zenlyは日次利用者1,500万人の時点でSnapに閉鎖され、Vineは月間約2億人の時点でTwitterの業績不振により閉鎖された。
2. **愛された理由は「狭く・親密で・不完全」なところ。** 6秒動画、翌朝9時に現像されるカメラ、友だちが撮った写真しか載せられないアプリ、150人の友だち上限、地図上の友だちのアバター、デコメ・プロフ・Top 8。いずれも制約が表現と関係を生んでいた。
3. **死因は主に5つ。** (a) 大手にコピーされる（Clubhouse→Spaces、Zenly→Snap Map）、(b) 一発ネタで終わり継続しない（BeReal、Poparazzi、Dispo）、(c) 匿名性による荒らし（Yik Yak）、(d) 指標の水増しやガバナンス崩壊（IRL、Dispo）、(e) 親会社の戦略都合（Sunrise、Inbox、Google Reader、Club Penguin）。
4. **2026年は懐古が本格的な需要になっている。** 「2026 is the new 2016」の流行、Vineの再始動「diVine」（AI生成コンテンツを排除）、mixi2（5日で登録120万）、SpaceHey、Z世代のオールドコンデジ人気、iモード終了（2026年3月）。背景には「AIで汚れる前のネット」への郷愁がある。
5. **復活させるなら「形式」ではなく「本質＋今の技術」。** AIで荒らし対策や要約・現像演出・本人の声を、端末内処理（オンデバイス）で位置情報のプライバシーを、オープン規格（Nostr、RSS、書き出し機能）で「消えない保証」を足す。これが勝ち筋になりうる【推測】。

---

## 2. 事例（名前 / 愛された理由 / 消えた理由 / 今なら？）

### 2-1. Zenly（2011〜2023年2月、位置共有SNS）
- **愛された理由**: 地図の上に友だちのアバターが生きているように表示される。電池残量、移動速度、「一緒にいる」表示、Ghost Mode（位置をぼかす・凍結する）など。便利な道具とSNSが一体になっていた。日次利用者は2017年の15万人未満から、2022年には1,500万人に増えた【確認】(TechCrunch 2022/09/01)。
- **消えた理由**: Snapが従業員の約20%削減と同時に閉鎖を決定（2022/08/31発表）。Snap Mapと競合するため、売却もスピンオフもしなかった【確認】(Rest of World、Pragmatic Engineer)。収益化手段もなかった。
- **その後**: 日本ではwhooがリリース3か月で1,000万ダウンロード、利用者の約8割が中高生【確認】(Business Insider Japan)。10代の約7割が位置共有アプリを利用【確認】(財経新聞 2023)。元Zenlyチームは「Bump」「Amo」を出している。
- **今なら？**: 位置情報は端末内で処理し、「近くにいる」「同じ駅」だけを伝えるあいまいな共有にする。AIが「今日○○と偶然同じエリアにいた」というすれ違いの思い出を自動で作る。親が子どもを監視する道具（Life360型）ではなく、友だち同士の遊び場として設計する。

### 2-2. Vine（2013〜2017年1月、6秒ループ動画）
- **愛された理由**: 6秒という強い制約が、ネットのお笑いと編集芸を生んだ。月間アクティブ約2億人（ピーク）【確認】(TechCrunch 2016/10、Fortune 2017/01)。
- **消えた理由**: Twitterの売上成長の鈍化と9%の人員削減のさなか、2016/10/27に閉鎖を発表【確認】(Fortune)。クリエイターへの収益還元がなく、トップ投稿者がYouTubeやInstagramへ流出した。Instagram・Snapchatとの競争もあった【確認・二次情報】(TechCrunch、各種ブログ)。
- **復活**: Jack Dorsey系の非営利団体が出資した「diVine」が2026年4月に一般公開。Nostrプロトコル上で動き、旧Vineの動画約50万本のアーカイブを持つ。生成AI動画にはフラグを立て、投稿させない方針【確認】(TechCrunch 2026/04/29、Rolling Stone)。
- **今なら？**: 「人間が撮った証明」をブランド価値にする（C2PA署名、撮影時の端末証明）。短い制約の中での遊び（リミックス、デュエット）に、創作者への収益還元を最初から組み込む。

### 2-3. Musical.ly（2014〜2018年8月、口パク動画）
- **愛された理由**: 音楽に合わせて口パクするだけで、誰でも「作品」が作れる。10代のクリエイター文化の原点になった。
- **消えた理由**: 失敗ではなく吸収。ByteDanceが最大10億ドル（Recodeの推計では約8億ドル）で買収し、2018/08/02にTikTokへ統合。統合時点で月間アクティブ1億人【確認】(Wikipedia、TechCrunch 2018/08/02)。
- **今なら？**: 「型（テンプレ）＋自分」で誰でも作品になる仕組みは今でも最強の型。AIで型を無限に生成し（音、振付、構図）、本人が演じる部分だけは人間に残す。

### 2-4. Path（2010〜2018年、150人限定の親密SNS）
- **愛された理由**: 友だち上限を50人から始め、2012年に150人（ダンバー数）へ。美しいUIで、本当に親しい人だけと過ごせた。
- **消えた理由**: 上限がネットワーク効果を止めた。創業者自身が「友だちに入ってもらうのが難しい」と発言。差別化が弱く、最後は上限を撤廃した。Kakaoに売却され2018年に閉鎖。東南アジアでは人気が残っていた【確認】(Wikipedia、Yahoo Finance、Gizmodo)。
- **今なら？**: 上限は「ネットワーク全体」ではなく「一つの輪」に設ける（例: 5人の輪を複数持つ）。既存の連絡先やグループチャットに寄生して始められるようにし、新しいSNSへの移住コストをなくす。

### 2-5. Google+（2011〜2019年）
- **愛された理由**: 「サークル」で見せる相手を分けられる発想は先進的だった（Instagramの「親しい友達」やmixi2にも通じる）。
- **消えた理由**: Google自ら「セッションの90%が5秒未満」と認めた。2018年にAPIのバグで約50万人のプロフィールが露出し、閉鎖を発表【確認】(TechCrunch 2018/10/08、CSO Online)。
- **今なら？**: 誰に見せるかを手作業で振り分けるのはユーザーが面倒がる。投稿内容から「この写真は家族の輪向け？」とAIが提案する方式なら成立するかも【推測】。

### 2-6. Clubhouse（2020〜、ライブ音声SNS。現在は大幅に縮小・方針転換）
- **愛された理由**: コロナ禍での偶然の出会い、有名人との距離の近さ、招待制による希少性。
- **消えた理由**: アクティブ数は約1,000万人（2021年3月）から約350万人（同年9月）に減ったとの推計【確認・推計値】(Business of Apps)。2022年6月にはダウンロード数が前年比約95%減【確認】(Appfigures)。Twitter SpacesやFacebookにすぐコピーされ、コロナ後に家の外へ出る生活に戻った。
- **方針転換**: 2023年9月、友だち中心の非同期の音声「Chats」へ移行。2024年2月には、テキストを送り主のAI合成音声で読み上げる機能を追加【確認】(Engadget、TechCrunch 2024/02/16)。
- **今なら？**: 「ライブ」ではなく「後で聴ける音声」。AIによる要約・文字起こし・ハイライト抽出で、聴く手間をなくす。後発のAirchat（音声投稿を自動で文字起こし、2024年）も同じ方向【確認】(TechCrunch 2024/04/13)。Airchatの現状は【未確認】。

### 2-7. Yik Yak（2013〜2017年、2021年に復活し2023年にSidechatへ）
- **愛された理由**: 半径数km以内の匿名掲示板。キャンパスの「今ここ」の空気を共有できた。
- **消えた理由**: ネットいじめや爆破・銃撃予告で学校の避難・閉鎖まで起き、人気も下降。2017/05/05に停止【確認】(Wikipedia、NPR)。2021年に新オーナーで復活し、2023年3月にSidechatが買収。アプリは事実上Sidechat化し、ユーザーの反発を招いた【確認】(TechCrunch 2023/04/03)。
- **今なら？**: LLMによる投稿前の有害性判定と、言い換えの提案。「匿名だが、その場所にいることは本人確認済み」という設計（位置証明＋匿名）が考えられる【推測】。

### 2-8. Dispo（2019〜、「写ルンです」風カメラ）
- **愛された理由**: 撮った写真は翌朝9時まで見られず、編集もできない。待つ楽しみが、デジタルにフィルムの儀式を取り戻した【確認】(CN Traveler、UX Collective)。
- **失速した理由**: 2021年3月、共同創業者のYouTuber、David Dobrik周辺の性的暴行疑惑で、筆頭投資家のSpark Capitalが関係を断絶。評価額2億ドルのラウンド直後だった【確認】(TechCrunch 2021/03/21、Axios、NBC)。以後の利用者数は【未確認】（アプリ自体は存続している模様）。
- **教訓**: インフルエンサーの人格に依存したブランドは脆い。
- **今なら？**: 「時間差で現像する」演出に、AIが一日の写真から一枚の「フィルムロール」を作る仕掛けを足す。友だちの写真と混ぜて現像する共同ロールも考えられる。

### 2-9. Poparazzi（2021〜2023年、友だちの写真だけを載せるSNS）
- **愛された理由**: 自撮り禁止。友だちが撮ってくれた写真だけがプロフィールに並ぶ。「他人が作る自分」という逆転の発想で、App Store 1位を獲得【確認】(TechCrunch)。
- **消えた理由**: 1年で500万ダウンロード、シリーズAで1,500万ドルを調達しても継続利用が伸びず、2023/05/01に閉鎖を発表し、投資家に資金を返還【確認】(TechCrunch 2022/06/01、2023/05/01)。同意なく他人を撮ることへのプライバシー批判もあった【確認】(Reddit r/privacy)。
- **今なら？**: 被写体の承認を必須にする。「友だちが自分を褒める・紹介する」という仕組みは、前略プロフの「他己紹介」やmixiの紹介文と同じ構造で、普遍的な需要がありそう【推測】。

### 2-10. BeReal（2020〜、1日1回の同時撮影。現在は縮小）
- **愛された理由**: 通知が来たら2分以内に前後カメラで撮る。盛れない「本当の自分」。
- **衰退**: アクティブ数は7,350万人（2022年8月）から2,300万人（2024年1月）へ。日次利用者は2022年10月から2023年3月で61%減【確認】(Wikipedia、Sensor Towerを引用したNYT)。2024年6月に約5億ユーロでVoodooへ売却【確認】(TechCrunch 2024/06/15、ReadWrite)。
- **教訓**: 「儀式」は強いが、毎日同じ儀式は飽きられる。投稿内容が平凡なら見る理由がなくなる。
- **今なら？**: ランダムな通知ではなく「友だち3人が同じ場所にいる時だけ」のように意味のある瞬間を引き金にする。BeReal的な儀式を、イベントや季節に合わせて変化させる。

### 2-11. IRL（2017〜2023年、イベント・グループSNS）
- **起きたこと**: 2億ドル超を調達したユニコーンが、利用者2,000万人のうち95%が「自動化されたアカウントかボット」だったと判明して閉鎖【確認】(TechCrunch 2023/06/26、Fortune)。
- **教訓**: 指標の水増しは最終的に死を招く。「人間であること」「実際に会えること」の証明こそが価値になる時代。
- **今なら？**: 実際に会ったことを近距離通信（NFC/UWB）で確認する「会った証明」。ボットのいないSNSを差別化要素にする【推測】。

### 2-12. Sunrise Calendar（2012〜2016年8月）
- **愛された理由**: Google・iCloud・Facebook、各種サービスを一つの美しいカレンダーに統合。
- **消えた理由**: Microsoftが買収し、Outlookへ吸収するために2016/08/31に終了【確認】(iPhone in Canada、Thurrott)。
- **今なら？**: 予定の統合に加え、AIエージェントが予定の調整や移動時間を自動で処理する「生活の司令塔」が考えられる【推測】。

### 2-13. Inbox by Gmail（2014〜2019年4月）
- **愛された理由**: 「旅行」「購入」などのバンドル（自動のまとめ表示）、スヌーズ、リマインダー。
- **消えた理由**: Googleが「Gmailに集中する」として終了。スヌーズはGmailに移植されたが、バンドルは再現されず惜しまれた【確認】(Google Workspace Updates、TechCrunch 2018/09/12、MobileSyrup)。
- **今なら？**: LLMならバンドル（旅行・予約・荷物）を、どの言語・どの国のメールにも適用できる。メールに限らず、通知やチャットのバンドル化にも使える。

### 2-14. Google Reader（2005〜2013年7月）
- **愛された理由**: 高速でシンプルなRSSリーダー。無料APIが多くのアプリの基盤になっていた【確認】(Fortune 2013)。
- **消えた理由**: 利用減少。Google+への集中、RSSは収益化しにくい、一般向けではない、などの説【確認】(TechCrunch 2013/03/13、The Register)。
- **今なら？**: アルゴリズムではなく、自分が選んだ情報源を時系列で読む。この需要はmixi2の時系列タイムラインやSpaceHeyの反アルゴリズム人気に通じる。AIによる要約と重複の除去で、RSSの「読み切れない」問題を解決できる。

### 2-15. Foursquare（チェックイン、2009〜2024年12月にCity Guideアプリ終了）
- **愛された理由**: チェックインで「メイヤー（常連一位）」になるゲーム性。現実の場所に紐づく実績。
- **現状**: City Guideアプリは2024/12/15に終了（Web版は2025/04/28）。チェックイン機能はSwarmに集約された【確認】(Foursquare公式、Engadget)。共同創業者のDennis Crowleyも、旧メイヤー制度のほうが楽しかったと認めていた【確認】(Engadget 2015)。
- **今なら？**: Zenlyの「ピン留めした場所」と統合し、友だち内でのメイヤー制度にする。位置ゲーム（ポケモンGO型）の要素は軽めにする。

### 2-16. Club Penguin（2005〜2017年3月、子ども向け仮想世界）
- **愛された理由**: イグルーに友だちを招く「ハウスパーティ」、Card-Jitsu、ペット（パフル）。子ども時代そのもの【確認】(Wikipedia、PC Gamer)。
- **消えた理由**: Disney買収後に人気が低下し、2017年3月に終了。後継の「Club Penguin Island」も2018年12月に終了【確認】(Wikipedia)。
- **その後**: ファンによる非公式サーバー「Club Penguin Rewritten」が登録1,100万人を集めたが、2022年にDisneyの要請で摘発された【確認】(TechCrunch 2022/04/13、Kotaku)。
- **今なら？**: 「自分の部屋に友だちを招く」小さな仮想空間。ファンが作る世界は公式が許可（ライセンス）すれば資産になる【推測】。

### 2-17. 前略プロフィール（2002〜2016年9月）とガラケー文化（デコメ・iモード）
- **愛された理由**: 質問形式で埋める自己紹介ページ、ゲストブック（掲示板）、足あと。中高生のガラケー世代が中心【確認】(J-CAST 2016/08、マイナビ)。デコメは絵文字やアニメーションで「かわいく盛る」メール文化【確認】(ITmedia 2013)。
- **消えた理由**: スマホ移行とSNS（mixi→Twitter/LINE/Instagram）への流出。2016/07/29に閉鎖を発表し、9/30に終了【確認】(gori.me、J-CAST)。ピーク時の会員数は【未確認】。
- **iモード**: 1999/02/22開始、2010年7月に約4,900万契約を突破、2026/03/31に終了【確認】(ドコモ公式、ITmedia、DIME)。4,900万がピークかは【未確認】。
- **今なら？**: 質問に答えるだけで自己紹介が完成する「プロフ帳」は、AIの質問生成で無限に遊べる。デコメ的な「盛る」装飾をAIで生成（ステッカー、アニメーション文字）すれば、LINEやDMで使えるキーボード型の機能にもなる。

### 2-18. Myspace（2003〜、Top 8とページの改造）→ SpaceHey / noplace
- **愛された理由**: HTMLとCSSでプロフィールを自由に改造できた。親友を並べる「Top 8」。
- **今**: 10代が作ったMyspace風サイトのSpaceHeyは利用者20万人超（当時の報道）【確認】(Dazed)。Gen Z版Myspace風アプリ「Nospace / noplace」は順番待ち38万人【確認】(Yahoo)。2025年以降のSpaceHeyの利用者数は【未確認】。
- **今なら？**: 「プロフィールの改造」に生成AIを使う（言葉で頼めばページのテーマを作る）。Top 8は「関係性の宣言」なので、ドラマを生む強い仕組みになる（諸刃の剣）。

### 2-19. mixi → mixi2（2024年12月〜、懐古から復活した例）
- **何が起きたか**: 招待制で、時系列のタイムライン、18歳未満は利用不可。2024/12/16開始、5日で登録120万【確認】(ITmedia 2025/01/05、Impress)。「優しい、ほっこりとしたSNS」を掲げる。
- **示唆**: 懐古は集客に効くが、継続は別問題。2026年時点の利用状況は【未確認】。

### 2-20. 懐古トレンド「2026 is the new 2016」とオールドデジタル
- 2026年初め、TikTokを起点に「2026 is the new 2016」が流行。Snapchatの犬フィルター、VSCO加工、粗い動画など【確認】(NPR 2026/01/16、NBC News)。The Weekは「AI生成コンテンツが溢れる前のネット」への郷愁と分析している【確認】。
- 日本では平成レトロ、Z世代のオールドコンデジ（2000〜10年代の旧機種）人気、デジタルデトックス目的のガラケー回帰【確認】(Lifehacker Japan、Oggi 2025/06、東洋経済)。中古価格が約20倍になったとする見出しもある【確認・見出しのみ】(DIME)。

### 2-21. Paper by FiftyThree（2012〜、iPad向けの美しいスケッチアプリ）
- **補足**: 「消えた」と言われがちだが、2018年にWeTransferへ売却され、アプリ自体は存続している。ハードウェア（スタイラスペンPencil）は2016年に終了し、FiftyThreeの社名も消えた【確認】(WeTransfer、9to5Mac)。
- **教訓**: 道具の美しさ（気持ちいい手触り）だけでは独立企業として持たない。

---

## 3. 見えたパターン

1. **制約が愛を生む**: 6秒（Vine）、翌朝現像（Dispo）、150人（Path）、自撮り禁止（Poparazzi）、1日1回（BeReal）、招待制（Clubhouse、mixi2）。制約は表現の型になり、話題にもなる。
2. **しかし制約だけでは継続しない**: 新鮮さ（物珍しさ）の寿命は約6〜18か月（Clubhouse、BeReal、Poparazziの推移から）【推測】。継続には「関係の蓄積」（Zenlyの地図、前略プロフの足あと、mixiの日記）が必要。
3. **持ち主が殺す**: Zenly、Vine、Sunrise、Inbox、Reader、Club Penguinは、ユーザーがいるのに買収した親会社の都合で閉じられた。ユーザーは「また消えるかも」と警戒する。データ書き出しやオープン規格（Nostr、RSS）は信頼の材料になる。
4. **大手がすぐコピーする**: Stories（Snapchat→Instagram）、Spaces、Snap Map、BeReal風のDual Camera。機能ではなく、コミュニティと関係のグラフが守りになる。
5. **匿名と位置情報は火薬庫**: Yik Yakの脅迫、Poparazziのプライバシー批判、位置共有のリスク。今ならAIによる有害性の判定と端末内処理で緩和できる。
6. **数字の虚飾は死を招く**: IRLのボット95%。ボットのいない、人間だけの空間がむしろ売りになる時代。diVineの「AI禁止」はその延長。
7. **懐古は入り口、本質は「親密・時系列・手作り」への渇望**: mixi2、SpaceHey、2016リバイバル、オールドコンデジ。いずれもアルゴリズムとAIのスロップ（大量生成の低質コンテンツ）に疲れた反動。
8. **日本固有の強さ**: プロフ、デコメ、足あと、紹介文、位置共有（whoo）。中高生の「盛る」「見せ合う」「つながりの可視化」文化は世界的にも独特で、輸出しうる【推測】。

---

## 4. 良いとこ取りアイデアの種（8個）

1. **「翌朝現像」の共同フィルム（Dispo＋Poparazzi＋BeReal）**
   友だちの輪で一日の写真を撮り合う。写真は翌朝、AIが一本のフィルムロール（短い動画・アルバム）として現像する。自撮りより「撮ってもらった自分」が主役。被写体の承認を必須にする。

2. **ぼかし位置共有＋すれ違いの思い出（Zenly＋Foursquare＋Swarm）**
   正確な位置は出さず、「同じ街区」「同じ駅」だけを端末内で判定して共有する。偶然近くにいたら「すれ違い」として記録し、月末に「今月○○とは7回近くにいた」と振り返る。常連スポットでは友だち内メイヤー制度。

3. **AIプロフ帳（前略プロフ＋Myspace＋デコメ）**
   AIが毎日1問、質問を出す（「今ハマってる音は？」）。答えがたまるとプロフィールが育つ。友だちが紹介文を書く「他己紹介」。言葉で頼むとページの装飾（デコ）を生成する。Top 8的な「親友枠」はオプションにする（ドラマ注意）。

4. **人間証明の6秒（Vine＋diVine＋IRLの教訓）**
   端末で撮影した証明（C2PA署名等）付きの短尺動画だけが投稿できる。「AIなし」「ボットなし」を明示したブランド。リミックスの連鎖を可視化し、元ネタの作者に還元する。

5. **聴かなくていい声のSNS（Clubhouse Chats＋Airchat＋AIの要約）**
   友だちの輪の非同期の音声。長い声はAIが要約・文字起こし・ハイライト化し、通勤中には音声のまま、会議中には文字で読む。Clubhouseの「本人の声で読み上げ」も応用する。

6. **ローカル匿名掲示板2.0（Yik Yak＋LLMモデレーション）**
   その場所にいることは確認済みだが、名前は匿名。投稿前にLLMが有害性を判定し、やわらかい言い換えを提案。学校周辺では未成年保護のため利用不可などのジオフェンスを最初から設計する。

7. **AIバンドル受信箱（Inbox by Gmail＋Google Reader＋Sunrise）**
   メール、通知、RSS、予定を一つの時系列に集約し、AIが「旅行」「荷物」「推しの新着」の束に自動でまとめる。スヌーズとリマインダーも備える。データは書き出し可能で、オープン規格に準拠し「消えない」ことを約束する。

8. **小さな部屋に招く（Club Penguin＋Path＋mixi2）**
   最大5〜8人の輪ごとに、小さなピクセルの部屋（仮想空間）を持つ。家具は日々の投稿や実績で増える。招待制で時系列表示、アルゴリズムなし。「みんなの居場所」より「仲間の部屋」。

9. **懐古フィルター・タイムカプセル（2026 is the new 2016＋オールドコンデジ）**
   今日撮った写真を「2016年のスマホ」「2008年のガラケー」「2003年のコンデジ」風に変換する（オンデバイスAI）。10年後に開くタイムカプセルとして保存し、「10年前の今日」を自動で演出する。

10. **消えない約束の設計（全事例の教訓）**
    アプリが終了してもデータとつながりが残る作り（エクスポート、Nostr/ActivityPub互換、ローカル優先）。「親会社の都合で消えない」こと自体を差別化要素として打ち出す【推測】。

---

## 5. 出典URL一覧

### Zenly
- https://techcrunch.com/2022/09/01/zenly-is-still-hugely-popular-so-whys-snap-shutting-it-down/
- https://techcrunch.com/2022/12/05/zenly-was-the-best-social-app-and-it-will-sadly-shut-down-on-february-3rd/
- https://restofworld.org/2022/fearing-competition-snap-decided-to-shut-down-zenly-rather-than-sell-it/
- https://blog.pragmaticengineer.com/zenly/
- https://techcrunch.com/2023/02/06/zenly-co-founder-returns-with-new-social-app-company-amo/
- https://www.businessinsider.jp/post-269370
- https://zaikei.co.jp/releases/2125555/
- https://apps.apple.com/jp/app/bump-%E3%83%90%E3%83%B3%E3%83%97-%E5%8F%8B%E9%81%94%E3%81%A8%E3%81%A4%E3%81%AA%E3%81%8C%E3%82%8B%E3%83%9E%E3%83%83%E3%83%97/id6471519217

### Vine / diVine
- https://techcrunch.com/?p=1407856
- https://fortune.com/2016/10/27/vine-twitter-shutting-down
- https://fortune.com/2017/01/17/twitter-shut-down-vine-tuesday/
- https://www.statista.com/chart/6509/the-vine-exodus
- https://techcrunch.com/2025/11/12/jack-dorsey-funds-divine-a-vine-reboot-that-includes-vines-video-archive/
- https://techcrunch.com/2026/04/29/jack-dorsey-backed-vine-reboot-divine-launches-to-public/
- https://www.rollingstone.com/culture/culture-features/vine-reboot-divine-jack-dorsey-tech-1235488715/

### Musical.ly
- https://en.wikipedia.org/wiki/Musical.ly
- https://techcrunch.com/2018/08/02/musically-tiktok

### Path
- https://en.wikipedia.org/wiki/Path_(social_network)
- https://ca.finance.yahoo.com/news/path-facebook-social-network-disappear-000000552.html
- https://gizmodo.com.au/2018/09/path-the-doomed-social-network-with-one-great-idea-is-finally-shutting-down/

### Google+
- https://techcrunch.com/2018/10/08/looking-back-at-google
- https://www.csoonline.com/article/3312636/rip-google-plus-shutdown-announced-after-api-bug-exposes-500000-users-details.html
- https://www.engadget.com/2018-10-08-google-shutting-down-google-plus.html

### Clubhouse / Airchat
- https://businessofapps.com/?p=64491
- https://appfigures.com/resources/insights/20220701/amp?f=4
- https://www.thewrap.com/clubhouse-has-peaked-android-downloads-plummet/
- https://techcrunch.com/2022/10/27/clubhouses-paul-davison-on-twitter-the-impact-of-hype-and-what-happened
- https://engadget.com/clubhouse-is-pivoting-from-live-audio-to-group-messaging-001520371.html
- https://techcrunch.com/2024/02/16/clubhouses-new-feature-turns-your-texts-into-custom-voice-messages
- https://techcrunch.com/2024/04/13/airchat-launch/

### Yik Yak
- https://en.wikipedia.org/wiki/Yik_Yak
- https://techcrunch.com/2021/08/16/yik-yak-is-back/
- https://www.npr.org/2021/08/17/1028402237/yik-yak-anonymous-app-free-speech-returns
- https://techcrunch.com/2023/04/03/yik-yak-users-are-protesting-the-apps-makeover-after-acquisition-by-sidechat/amp/

### Dispo
- https://www.cntraveler.com/story/can-the-dispo-app-recreate-the-magic-of-traveling-with-a-disposable-camera
- https://uxdesign.cc/dispo-and-the-delight-of-delayed-gratification-8f884fb128c6
- https://techcrunch.com/2021/03/21/spark-capital-decides-to-sever-all-ties-with-david-dobriks-dispo-app-weeks-after-leading-investment
- https://www.axios.com/2021/03/23/spark-capital-startup-david-dobrik
- https://www.nbcnews.com/business/business-news/implosion-david-dobrik-s-dispo-shows-dangers-influencer-branding-n1261871

### Poparazzi
- https://techcrunch.com/2023/05/01/once-hot-photo-sharing-social-app-poparazzi-is-shutting-down
- https://techcrunch.com/2022/06/01/poparazzi-hits-5m-downloads-a-year-after-launch-confirms-its-15m-series-a
- https://medium.com/poparazzi/peace-out-poparazzi-34bd37e0e519
- https://www.reddit.com/r/privacy/comments/nxjy1t/poparazzi_app_is_parasitic_trash/

### BeReal
- https://en.wikipedia.org/wiki/BeReal
- https://techcrunch.com/2023/09/29/bereal-pushes-back-at-report-that-its-losing-steam-says-it-now-has-25m-daily-users/
- https://techcrunch.com/2024/06/15/deal-dive-bereal-got-its-best-case-scenario-exit
- https://readwrite.com/voodoo-acquires-bereal-500m/
- https://petapixel.com/2023/02/22/bereal-may-be-on-the-out-users-have-nearly-halved-since-peak

### IRL
- https://techcrunch.com/2023/06/26/irl-shut-down-fake-users/
- https://fortune.com/2023/06/25/irl-shutting-down-startup-admits-95-percent-of-messaging-app-users-were-fake/

### Sunrise / Inbox / Google Reader
- https://www.iphoneincanada.ca/2016/05/11/microsoft-will-shutdown-sunrise-calendar-app-on-august-31-as-focus-shifts-to-outlook/
- https://www.thurrott.com/mobile/80031/microsoft-shuts-sunrise
- https://workspaceupdates.googleblog.com/2018/09/inbox-by-gmail-shutdown.html
- https://techcrunch.com/2018/09/12/say-goodbye-to-inbox-by-gmail/
- https://mobilesyrup.com/2019/03/19/google-inbox-shut-down-april-2/
- https://fortune.com/2013/03/14/cry-the-beloved-google-reader/
- https://techcrunch.com/2013/03/13/google-readers-death-is-proof-that-rss-always-suffered-from-lack-of-consumer-appeal
- https://www.theregister.com/2023/03/14/requiem_for_google_reader/

### Foursquare
- https://foursquare.com/city-guide-sunset/
- https://www.engadget.com/social-media/foursquare-is-killing-its-city-guide-app-to-focus-on-the-check-in-app-swarm-191054153.html
- https://www.engadget.com/2015-06-24-foursquare-swarm-split.html

### Club Penguin
- https://www.pcgamer.com/what-its-like-to-kill-a-game
- https://techcrunch.com/2022/04/13/club-penguin-rewritten-shut-down-disney/amp
- https://kotaku.com/club-penguin-rewritten-disney-arrests-shutdown-london-p-1848794609
- https://en.wikipedia.org/wiki/Club_Penguin_Island

### 日本（前略プロフ / デコメ / iモード / mixi2 / 平成レトロ）
- https://gori.me/it/88550
- https://www.j-cast.com/2016/08/11274966.html
- https://news.mynavi.jp/techplus/article/mobilecom-6/
- https://www.itmedia.co.jp/news/article/1305/10/1130510018/
- https://www.docomo.ne.jp/info/3g_closed/index.html
- https://www.itmedia.co.jp/mobile/amp/2604/12/news019.html
- https://dime.jp/genre/2047021/
- https://www.itmedia.co.jp/mobile/spv/2501/05/news046.html
- https://www.watch.impress.co.jp/docs/news/1647983.html
- https://dime.jp/genre/2047418/
- https://dxmagazine.jp/news/2607mm11/
- https://www.lifehacker.jp/article/2301-tb-retro-z-gene/
- https://oggi.jp/7490938
- https://dime.jp/genre/1862893
- https://toyokeizai.net/articles/-/833674

### Myspace / SpaceHey / noplace
- https://www.dazeddigital.com/science-tech/article/54795/1/myspace-clone-spacehey-is-reviving-the-y2k-social-media-aesthetic
- https://vice.com/en/article/a-teenager-has-remade-myspace-and-everyone-is-loving-it
- https://uk.news.yahoo.com/gen-z-recreates-myspace-nospace-143132979.html
- https://www.engadget.com/how-false-nostalgia-inspired-noplace-a-myspace-like-app-for-gen-z-163813099.html

### Paper by FiftyThree
- https://wetransfer.com/corporate/168063-wetransfer-acquires-award-winning-creative-apps-paper-and-paste
- https://9to5mac.com/2018/08/21/paper-acquired-by-we-transfer/

### 2026 is the new 2016
- https://www.npr.org/2026/01/16/nx-s1-5680084/why-reliving-2016-is-the-new-social-media-trend
- https://www.nbcnews.com/pop-culture/pop-culture-news/2016-nostalgia-internet-instagram-celebrities-influencers-rcna254493
- https://theweek.com/culture-life/nostalgia-2016-social-media-trend
- https://thenightly.com.au/society/2026-is-the-new-2016-trend-the-real-reason-gen-z-and-the-internet-are-obsessed-with-2016-c-21282618

### 注記
- 数字の多くは報道・推計値（Sensor Tower、Appfigures、Business of Apps等）であり、監査済みの数値ではない。
- 本調査は検索結果の抜粋をもとにしており、一部の記事は本文を全文取得していない。重要な数字は採用前に原典の確認を推奨。
