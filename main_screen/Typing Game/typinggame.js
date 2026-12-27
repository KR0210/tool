// レベル別設定（制限時間と問題リスト）
const LEVEL_CONFIGS = {
    easy: {
        label: '初級',
        time: 40,
        questions: [
            { jp: '猫', kana: 'ねこ' },
            { jp: '犬', kana: 'いぬ' },
            { jp: '空', kana: 'そら' },
            { jp: '海', kana: 'うみ' },
            { jp: '星', kana: 'ほし' },
            { jp: '風', kana: 'かぜ' },
            { jp: '月', kana: 'つき' },
            { jp: '水', kana: 'みず' },
            { jp: '火', kana: 'ひ' },
            { jp: '木', kana: 'き' },
            { jp: '森', kana: 'もり' },
            { jp: '山', kana: 'やま' },
            { jp: '川', kana: 'かわ' },
            { jp: '雨', kana: 'あめ' },
            { jp: '雪', kana: 'ゆき' },
            { jp: '虹', kana: 'にじ' },
            { jp: '朝', kana: 'あさ' },
            { jp: '昼', kana: 'ひる' },
            { jp: '夜', kana: 'よる' },
            { jp: '桜', kana: 'さくら' },
            { jp: '机', kana: 'つくえ' },
            { jp: '椅子', kana: 'いす' },
            { jp: '本', kana: 'ほん' },
            { jp: '鉛筆', kana: 'えんぴつ' },
            { jp: '時計', kana: 'とけい' },
            { jp: '鞄', kana: 'かばん' },
            { jp: '靴', kana: 'くつ' },
            { jp: '傘', kana: 'かさ' },
            { jp: '鏡', kana: 'かがみ' },
            { jp: '窓', kana: 'まど' },
            { jp: 'りんご', kana: 'りんご' },
            { jp: 'みかん', kana: 'みかん' },
            { jp: 'ぶどう', kana: 'ぶどう' },
            { jp: 'いちご', kana: 'いちご' },
            { jp: 'すいか', kana: 'すいか' },
            { jp: 'もも', kana: 'もも' },
            { jp: 'なし', kana: 'なし' },
            { jp: 'ぱん', kana: 'ぱん' },
            { jp: 'おやつ', kana: 'おやつ' },
            { jp: 'お茶', kana: 'おちゃ' },
            { jp: '電車', kana: 'でんしゃ' },
            { jp: '自転車', kana: 'じてんしゃ' },
            { jp: 'ひまわり', kana: 'ひまわり' },
            { jp: '朝顔', kana: 'あさがお' },
            { jp: '太陽', kana: 'たいよう' },
            { jp: '理科', kana: 'りか' },
            { jp: '数学', kana: 'すうがく' },
            { jp: 'みんな', kana: 'みんな' },
            { jp: '楽しい', kana: 'たのしい' },
            { jp: 'おはよう', kana: 'おはよう' }
        ],
        size: '1~5'
    },
    normal: {
        label: '中級',
        time: 50,
        questions: [
            { jp: 'おはようございます', kana: 'おはようございます' },
            { jp: '今日はいい天気ですね', kana: 'きょうはいいてんきですね' },
            { jp: '放課後の時間', kana: 'ほうかごのじかん' },
            { jp: 'みんなでおやつ', kana: 'みんなでおやつ' },
            { jp: '夕焼けがきれい', kana: 'ゆうやけがきれい' },
            { jp: '朝の通学路', kana: 'あさのつうがくろ' },
            { jp: '図書館で勉強', kana: 'としょかんでべんきょう' },
            { jp: '休み時間の遊び', kana: 'やすみじかんのあそび' },
            { jp: '友だちと話す', kana: 'ともだちとはなす' },
            { jp: '宿題を終わらせる', kana: 'しゅくだいをおわらせる' },
            { jp: '音楽を聴く時間', kana: 'おんがくをきくじかん' },
            { jp: 'キーボードを打つ', kana: 'きーぼーどをうつ' },
            { jp: '新しいアイデア', kana: 'あたらしいあいであ' },
            { jp: '楽しくゲームを作る', kana: 'たのしくげーむをつくる' },
            { jp: 'パソコンの画面を見る', kana: 'ぱそこんのがめんをみる' },
            { jp: '少しずつ毎日続ける', kana: 'すこしずつまいにちつづける' },
            { jp: 'おいしいお茶を飲む', kana: 'おいしいおちゃをのむ' },
            { jp: '夏休みの思い出', kana: 'なつやすみのおもいで' },
            { jp: '冬の朝は寒い', kana: 'ふゆのあさはさむい' },
            { jp: '春の風が気持ちいい', kana: 'はるのかぜがきもちいい' },
            { jp: '秋の夜長に読書', kana: 'あきのよながにどくしょ' },
            { jp: '大きな声で笑う', kana: 'おおきなこえでわらう' },
            { jp: '深呼吸して落ち着く', kana: 'しんこきゅうしておちつく' },
            { jp: '早起きは気持ちいい', kana: 'はやおきはきもちいい' },
            { jp: '夜空の星を見る', kana: 'よぞらのほしをみる' },
            { jp: 'ノートをきれいに書く', kana: 'のーとをきれいにかく' },
            { jp: '給食が楽しみ', kana: 'きゅうしょくがたのしみ' },
            { jp: 'テスト勉強を頑張る', kana: 'てすとべんきょうをがんばる' },
            { jp: '自転車で出かける', kana: 'じてんしゃででかける' },
            { jp: '電車で通学する', kana: 'でんしゃでつうがくする' },
            { jp: '写真をたくさん撮る', kana: 'しゃしんをたくさんとる' },
            { jp: '好きな本を読む', kana: 'すきなほんをよむ' },
            { jp: '映画を見に行く', kana: 'えいがをみにいく' },
            { jp: '散歩して気分転換', kana: 'さんぽしてきぶんてんかん' },
            { jp: '水をしっかり飲む', kana: 'みずをしっかりのむ' },
            { jp: '机の上を片付ける', kana: 'つくえのうえをかたづける' },
            { jp: '時計を見て行動', kana: 'とけいをみてこうどう' },
            { jp: '新しい靴を履く', kana: 'あたらしいくつをはく' },
            { jp: '雨の日は傘をさす', kana: 'あめのひはかさをさす' },
            { jp: '虹を見つけて嬉しい', kana: 'にじをみつけてうれしい' },
            { jp: 'お気に入りの曲', kana: 'おきにいりのきょく' },
            { jp: '元気よくあいさつ', kana: 'げんきよくあいさつ' },
            { jp: 'ありがとうを伝える', kana: 'ありがとうをつたえる' },
            { jp: '明日の準備をする', kana: 'あしたのじゅんびをする' },
            { jp: 'ゆっくりお風呂に入る', kana: 'ゆっくりおふろにはいる' },
            { jp: 'ぐっすり眠る夜', kana: 'ぐっすりねむるよる' },
            { jp: '夢に向かって走る', kana: 'ゆめにむかってはしる' },
            { jp: '笑顔がいちばん', kana: 'えがおがいちばん' },
            { jp: '自分らしく進む', kana: 'じぶんらしくすすむ' },
            { jp: '今日もいい一日に', kana: 'きょうもいいいちにちに' }
        ],
        size: '6~10'
    },
    hard: {
        label: '上級',
        time: 100,
        questions: [
            { jp: '効率的なアルゴリズムを考える', kana: 'こうりつてきなあるごりずむをかんがえる' },
            { jp: '集中力を切らさずにやり抜く', kana: 'しゅうちゅうりょくをきらさずにやりぬく' },
            { jp: '季節の変わり目は体調管理に気をつける', kana: 'きせつのかわりめはたいちょうかんりにきをつける' },
            { jp: '複雑な仕様をわかりやすく整理する', kana: 'ふくざつなしようをわかりやすくせいりする' },
            { jp: '週末は図書館で静かに読書をする', kana: 'しゅうまつはとしょかんでしずかにどくしょをする' },
            { jp: '正確なタッチタイピングで入力する', kana: 'せいかくなたっちたいぴんぐでにゅうりょくする' },
            { jp: '小さな改善を積み重ねて品質を高める', kana: 'ちいさなかいぜんをつみかさねてひんしつをたかめる' },
            { jp: '未知の課題にも挑戦して成長する', kana: 'みちのかだいにもちょうせんしてせいちょうする' },
            { jp: 'みんなで協力して目標を達成する', kana: 'みんなできょうりょくしてもくひょうをたっせいする' },
            { jp: '新しい知識を楽しく吸収していく', kana: 'あたらしいちしきをたのしくきゅうしゅうしていく' },
            { jp: '計画を立てて順番に取り組む', kana: 'けいかくをたててじゅんばんにとりくむ' },
            { jp: '自分のアイデアを形にして公開する', kana: 'じぶんのあいであをかたちにしてこうかいする' },
            { jp: '失敗から学んで次に生かしていく', kana: 'しっぱいからまなんでつぎにいかしていく' },
            { jp: '相手の話を最後までしっかり聞く', kana: 'あいてのはなしをさいごまでしっかりきく' },
            { jp: '感謝の気持ちを言葉で伝える', kana: 'かんしゃのきもちをことばでつたえる' },
            { jp: '毎日の習慣が未来を作っていく', kana: 'まいにちのしゅうかんがみらいをつくっていく' },
            { jp: '焦らず自分のペースで進める', kana: 'あせらずじぶんのぺーすですすめる' },
            { jp: '分からないことはすぐに調べてみる', kana: 'わからないことはすぐにしらべてみる' },
            { jp: 'コードをきれいに書いて読みやすくする', kana: 'こーどをきれいにかいてよみやすくする' },
            { jp: 'デザインの工夫で使いやすくする', kana: 'でざいんのくふうでつかいやすくする' },
            { jp: '画面のレイアウトを細かく調整する', kana: 'がめんのれいあうとをごまかくちょうせいする' },
            { jp: 'バグの原因をひとつずつ探していく', kana: 'ばぐのげんいんをひとつずつさがしていく' },
            { jp: 'テストを繰り返して完成度を上げる', kana: 'てすとをくりかえしてかんせいどをあげる' },
            { jp: '短い休憩を挟んで集中を取り戻す', kana: 'みじかいきゅうけいをはさんでしゅうちゅうをとりもどす' },
            { jp: '早起きをして朝の時間を活用する', kana: 'はやおきをしてあさのじかんをかつようする' },
            { jp: 'バランスの良い食事を心がける', kana: 'ばらんすのよいしょくじをこころがける' },
            { jp: '適度な運動で体をリフレッシュする', kana: 'てきどなうんどうでからだをりふれっしゅする' },
            { jp: '夜のスマホを控えてしっかり眠る', kana: 'よるのすまほをひかえてしっかりねむる' },
            { jp: '季節の花を眺めて心癒される', kana: 'きせつのはなをながめてこころいやされる' },
            { jp: '青空の下で大きく深呼吸をする', kana: 'あおぞらのしたでおおきくしんこきゅうをする' },
            { jp: '雨の音を聞きながら静かに過ごす', kana: 'あめのおとをききながらしずかにすごす' },
            { jp: '電車の窓から街の景色を眺める', kana: 'でんしゃのまどからまちのけしきをながめる' },
            { jp: 'お気に入りの音楽を聴いて気分を上げる', kana: 'おきにいりのおんがくをきいてきぶんをあげる' },
            { jp: 'ノートに考えを書き出して整理する', kana: 'のーとにかんがえをかきだしてせいりする' },
            { jp: '小さな成功を素直に喜んでみる', kana: 'ちいさなせいこうをすなおによろこんでみる' },
            { jp: '好奇心を持って新しい世界を知る', kana: 'こうきしんをもってあたらしいせかいをしる' },
            { jp: '時間の使い方を見直してみる', kana: 'じかんのつかいかたをみなおしてみる' },
            { jp: '目標を紙に書いて見える場所に置く', kana: 'もくひょうをかみにかいてみえるばしょにおく' },
            { jp: '丁寧な言葉遣いを意識してみる', kana: 'ていねいなことばづかいをいしきしてみる' },
            { jp: '周囲の人に優しく接していきたい', kana: 'しゅういのひとにやさしくせっしていきたい' },
            { jp: '昨日よりも少しだけ前に進む', kana: 'きのうよりもすこしだけまえにすすむ' },
            { jp: 'ピンチの時ほど冷静に行動する', kana: 'ぴんちのときほどれいせいにこうどうする' },
            { jp: '多様な視点から物事を考えてみる', kana: 'たようなしてんからものごとをかんがえてみる' },
            { jp: 'シンプルに考えて本質をつかむ', kana: 'しんぷるにかんがえてほんしつをつかむ' },
            { jp: 'やりがいを感じながら勉強を続ける', kana: 'やりがいをかんじながらべんきょうをつづける' },
            { jp: '自分の強みを見つけて伸ばしていく', kana: 'じぶんのつよみをみつけてのばしていく' },
            { jp: '仲間とアイデアを出し合って作る', kana: 'なかまとあいであをだしあってつくる' },
            { jp: '最後まで諦めずに粘り強く挑む', kana: 'さいごまであきらめずにねばりづよくいどむ' },
            { jp: '楽しいことを仕事にしていけたら', kana: 'たのしいことをしごとにしていけたら' },
            { jp: '今日という日を大切にして過ごす', kana: 'きょうというひをたいせつにしてすごす' }
        ].map((item) => ({
            ...item,
            kana: item.kana.replace('か改善', 'かいぜん')
        })),
        size: '11~20'
    },
    expert: {
        label: '名言達人',
        time: 120,
        questions: [
            { jp: '成功とは、失敗から失敗へと情熱を失わずに進むことである。', kana: 'せいこうとは,しっぱいからしっぱいへとじょうねつをうしなわずにすすむことである.' },
            { jp: '私は失敗したことがない。ただ、一万通りのうまくいかない方法を見つけただけだ。', kana: 'わたしはしっぱいしたことがない.ただ,いちまんどおりのうまくいかないほうほうをみつけただけだ.' },
            { jp: '夢見ることができれば、それは実現できる。', kana: 'ゆめみることができれば,それはじつげんできる.' },
            { jp: '最も重要なのは、決して質問をやめないことである。', kana: 'もっともじゅうようなのは,けっしてしつもんをやめないことである.' },
            { jp: '自分自身を信じてみるだけでいい。きっと、生きる道が見えてくる。', kana: 'じぶんじしんをしんじてみるだけでいい.きっと,いきるみちがみえてくる.' },
            { jp: '天才とは、一パーセントのひらめきと九十九パーセントの努力である。', kana: 'てんさいとは,いちぱーせんとのひらめきときゅうじゅうきゅうぱーせんとのどりょくである.' },
            { jp: '人生とは、自分を見つけることではない。人生とは、自分を創ることである。', kana: 'じんせいとは,じぶんをみつけることではない.じんせいとは,じぶんをつくることである.' },
            { jp: '不可能とは、自らの力で世界を切り開くことを放棄した臆病者の言葉だ。', kana: 'ふかのうとは,みずからのちからでせかいをきりひらくことをほうきしたおくびょうもののことばだ.' },
            { jp: '千里の道も一歩から始まる。', kana: 'せんりのみちもいっぽからはじまる.' },
            { jp: '明日死ぬかのように生きよ。永遠に生きるかのように学べ。', kana: 'あしたしぬかのようにいきよ.えいえんにいきるようにまなべ.' },
            { jp: 'どんなに長い夜でも、必ず朝はやってくる。', kana: 'どんなにながいよるでも,かならずあさはやってくる.' },
            { jp: '希望は、目覚めている人間が見る夢である。', kana: 'きぼうは,めざめているにんげんがみるゆめである.' },
            { jp: '行動を伴わない想像力は何の意味も持たない。', kana: 'こうどうをともなわないそうぞうりょくはなんのいみももたない.' },
            { jp: '小さなことを重ねることが、とんでもないところに行くただ一つの道。', kana: 'ちいさなことをかさねることが,とんでもないところにいくただひとつのみち.' },
            { jp: '下を向いていたら、虹を見つけることはできない。', kana: 'したをむいていたら,にじをみつけることはできない.' },
            { jp: '人生で最も素晴らしいことは、失敗するたびに起き上がることだ。', kana: 'じんせいでもっともすばらしいことは,しっぱいするたびにおきあがることだ.' },
            { jp: '学ぶことは、心の喜びである。', kana: 'まなぶことは,こころのよろこびである.' },
            { jp: 'シンプルであることは、複雑であることよりも難しい。', kana: 'しんぷるであることは,ふくざつであることよりもむずかしい.' },
            { jp: 'あなたの時間は限られている。だから他人の人生を生きてはいけない。', kana: 'あなたのじかんはかぎられている.だからたにんのじんせいをいきてはいけない.' },
            { jp: '未来を予測する最善の方法は、それを創り出すことだ。', kana: 'みらいをよそくするさいぜんのほうほうは,それをつくりだすことだ.' },
            { jp: '幸せは、すでにあなたの中にある。', kana: 'しあわせは,すでにあなたのなかにある.' },
            { jp: '失敗を恐れるな。挑戦しないことを恐れよ。', kana: 'しっぱいをおそれるな.ちょうせんしないことをおそれよ.' },
            { jp: 'どんなに小さな一歩でも、踏み出さなければ始まらない。', kana: 'どんなにちいさないっぽでも,ふみださなければはじまらない.' },
            { jp: '努力は必ず報われる。もし報われないなら、それはまだ努力と呼べない。', kana: 'どりょくはかならずむくわれる.もしむくわれないなら,それはまだどりょくとはよべない.' },
            { jp: '笑う門には福来る、毎日笑顔で過ごそう。', kana: 'わらうかどにはふくきたる,まいにちえがおですごそう.' },
            { jp: 'できない理由を探すより、できる方法を考えよう。', kana: 'できないりゆうをさがすより,できるほうほうをかんがえよう.' },
            { jp: '一番の敵は、自分の心の中にいる。', kana: 'いちばんのてきは,じぶんのこころのなかにいる.' },
            { jp: '始めるのに遅すぎるということは決してない。', kana: 'はじめるのにおそすぎるということはけっしてない.' },
            { jp: '変化を恐れるな。変化こそが成長の証である。', kana: 'へんかをおそれるな.へんかこそがせいちょうのあかしである.' },
            { jp: '自分の限界を決めているのは、いつも自分自身だ。', kana: 'じぶんのげんかいをきめているのは,いつもじぶんじしんだ.' },
            { jp: '情熱がなければ、偉大なことは何一つ成し遂げられない。', kana: 'じょうねつがなければ,いだいなことはなにひとつなしとげられない.' },
            { jp: '知恵は経験の娘である。', kana: 'ちえはけいけんのむすめである.' },
            { jp: '過去を悔やむより、今この瞬間に全力を尽くせ。', kana: 'かこをくやむより,いまこのしゅんかんにぜんりょくをつくせ.' },
            { jp: '壁というのは、できる人にしかやってこない。', kana: 'かべというのは,できるひとにしかやってこない.' },
            { jp: '人の価値は、その人が得たものではなく与えたもので決まる。', kana: 'ひとのかちはそのひとがえたものではなくあたえたものできまる.' },
            { jp: '困難の中にこそ、機会がある。', kana: 'こんなんのなかにこそ,きかいがある.' },
            { jp: '読書は、心の栄養である。', kana: 'どくしょは,こころのえいようである.' },
            { jp: '急がば回れ、地道な努力がいちばんの近道だ。', kana: 'いそがばまわれ,じみちなどりょくがいちばんのちかみちだ.' },
            { jp: '自分を愛することが、すべての愛の始まりである。', kana: 'じぶんをあいすることが,すべてのあいのはじまりである.' },
            { jp: '成功の秘訣は、目的を一定に保つことにある。', kana: 'せいこうのひけつは,もくてきをいっていにたもつことにある.' },
            { jp: '失敗したところでやめてしまうから失敗になる。', kana: 'しっぱいしたところでやめてしまうからしっぱいになる.' },
            { jp: '人生は自転車に乗るようなものだ。倒れないためには走り続けなければならない。', kana: 'じんせいはじてんしゃにのるようなものだ.たおれないためにははしりつづけなければならない.' },
            { jp: '世界を変えたいなら、まず自分自身が変わらなければならない。', kana: 'せかいをかえたいなら,まずじぶんじしんがかわらなければならない.' },
            { jp: '幸福とは、健康な体と悪い記憶力のことである。', kana: 'こうふくとは,けんこうなからだとわるいきおくりょくのことである.' },
            { jp: '想像力は知識よりも重要である。', kana: 'そうぞうりょくはちしきよりもじゅうようである.' },
            { jp: '何も咲かない寒い日は、下へ下へと根を伸ばせ。', kana: 'なにもさかないさむいひは,したへしたへとねをのばせ.' },
            { jp: '継続は力なり、毎日少しずつでも前へ進もう。', kana: 'けいぞくはちからなり,まいにちすこしずつでもまえへすすもう.' },
            { jp: '愛することは、お互いに見つめ合うことではなく、一緒に同じ方向を見つめることだ。', kana: 'あいすることはおたがいにみつめあうことではなく,いっしょにおなじほうこうをみつめることだ.' },
            { jp: '早起きは三文の徳というけれど、寒い朝はなかなか布団から出られない。', kana: 'はやおきはさんもんのとくというけれど,さむいあさはなかなかふとんからでられない.' },
            { jp: '今できることを全力でやれば、道は必ず開ける。', kana: 'いまできることをぜんりょくでやれば,みちはかならずひらける.' }
        ],
        size: '21~50'
    }
};

// ひらがな（1〜2文字）に対応するローマ字候補
const ROMAJI_MAP = {
    'あ': ['a'], 'い': ['i', 'yi'], 'う': ['u', 'wu', 'whu'], 'え': ['e'], 'お': ['o'],
    'か': ['ka', 'ca'], 'き': ['ki'], 'く': ['ku', 'cu', 'qu'], 'け': ['ke'], 'こ': ['ko', 'co'],
    'さ': ['sa'], 'し': ['shi', 'si', 'ci'], 'す': ['su'], 'せ': ['se', 'ce'], 'そ': ['so'],
    'た': ['ta'], 'ち': ['chi', 'ti'], 'つ': ['tsu', 'tu'], 'て': ['te'], 'と': ['to'],
    'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
    'は': ['ha'], 'ひ': ['hi'], 'ふ': ['fu', 'hu'], 'へ': ['he'], 'ほ': ['ho'],
    'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
    'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
    'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
    'わ': ['wa'], 'ゐ': ['wi'], 'ゑ': ['we'], 'を': ['wo'], 'ん': ['n', 'nn'],
    'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
    'ざ': ['za'], 'じ': ['ji', 'zi'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
    'だ': ['da'], 'ぢ': ['di'], 'づ': ['du'], 'で': ['de'], 'ど': ['do'],
    'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
    'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
    'ゔ': ['vu'],

    // 拗音（きゃ・しゃ・ちゃ など）
    'きゃ': ['kya'], 'きぃ': ['kyi'], 'きゅ': ['kyu'], 'きぇ': ['kye'], 'きょ': ['kyo'],
    'しゃ': ['sha', 'sya'], 'しゅ': ['shu', 'syu'], 'しぇ': ['she', 'sye'], 'しょ': ['sho', 'syo'],
    'ちゃ': ['cha', 'tya', 'cya'], 'ちゅ': ['chu', 'tyu', 'cyu'], 'ちぇ': ['che', 'tye', 'cye'], 'ちょ': ['cho', 'tyo', 'cyo'],
    'にゃ': ['nya'], 'にゅ': ['nyu'], 'にぇ': ['nye'], 'にょ': ['nyo'],
    'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひぇ': ['hye'], 'ひょ': ['hyo'],
    'みゃ': ['mya'], 'みゅ': ['myu'], 'みぇ': ['mye'], 'みょ': ['myo'],
    'りゃ': ['rya'], 'りゅ': ['ryu'], 'りぇ': ['rye'], 'りょ': ['ryo'],
    'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎぇ': ['gye'], 'ぎょ': ['gyo'],
    'じゃ': ['ja', 'jya', 'zya'], 'じぇ': ['je', 'jye', 'zye'], 'じょ': ['jo', 'jyo', 'zyo'],
    'ぢゃ': ['dya'], 'ぢゅ': ['dyu'], 'ぢぇ': ['dye'], 'ぢょ': ['dyo'],
    'びゃ': ['bya'], 'びゅ': ['byu'], 'びぇ': ['bye'], 'びょ': ['byo'],
    'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴぇ': ['pye'], 'ぴょ': ['pyo'],

    // 外来音など
    'ふぁ': ['fa', 'fwa'], 'ふぃ': ['fi', 'fwi'], 'ふぇ': ['fe', 'fwe'], 'ふぉ': ['fo', 'fwo'],
    'てぃ': ['thi'], 'でぃ': ['dhi'], 'とぅ': ['twu'], 'どぅ': ['dwu'],
    'うぃ': ['wi'], 'うぇ': ['we'], 'うぉ': ['who'],
    'ヴぁ': ['va'], 'ヴぃ': ['vi'], 'ヴぇ': ['ve'], 'ヴぉ': ['vo'], 'ヴゅ': ['vyu'],

    // 記号・伸ばし棒・スペース
    'ー': ['-'],
    '、': [','],
    '。': ['.'],
    '！': ['!'],
    '？': ['?'],
    ' ': [' ']
};

// HTML要素の取得
const levelBtns = document.querySelectorAll('.level-btn');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const missEl = document.getElementById('miss');
const japaneseEl = document.getElementById('japanese-display');
const kanaEl = document.getElementById('kana-display');
const typedEl = document.getElementById('typed');
const untypedEl = document.getElementById('untyped');
const wordDisplayEl = document.getElementById('word-display');
const messageEl = document.getElementById('message');
const startBtn = document.getElementById('start-btn');

// ゲーム状態
let currentLevel = 'normal';
let timeLeft = LEVEL_CONFIGS[currentLevel].time;
let score = 0;
let miss = 0;
let isPlaying = false;
let timerId = null;

let currentKana = '';
let kanaIndex = 0;
let currentPrefix = '';
let typedRomaji = '';

// レベルボタンの有効/無効切り替え
function setLevelButtonsDisabled(disabled) {
    levelBtns.forEach((btn) => {
        btn.disabled = disabled;
    });
}

// レベル選択時の処理
function selectLevel(level) {
    if (isPlaying || !LEVEL_CONFIGS[level]) return;

    currentLevel = level;
    const config = LEVEL_CONFIGS[currentLevel];

    levelBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.level === currentLevel);
    });

    timeLeft = config.time;
    timerEl.textContent = timeLeft;
    score = 0;
    miss = 0;
    scoreEl.textContent = score;
    missEl.textContent = miss;

    japaneseEl.textContent = 'レベルを選んでスタートを押してください';
    kanaEl.textContent = '';
    typedEl.textContent = '';
    untypedEl.textContent = '';
    messageEl.textContent = `現在のレベル: ${config.label}（制限時間 ${config.time}秒,文字数 ${config.size}文字）`;
}

// 次のひらがなユニットのローマ字候補を取得
function getNextOptions() {
    if (kanaIndex >= currentKana.length) return [];

    if (currentKana[kanaIndex] === 'っ') {
        const nextKanaInfo = peekKanaUnit(kanaIndex + 1);
        if (nextKanaInfo) {
            const options = [];
            nextKanaInfo.romajiList.forEach((r) => {
                const firstChar = r[0];
                if (!'aiueon'.includes(firstChar)) {
                    options.push({
                        romaji: firstChar,
                        consumeKana: 1,
                        nextPrefix: ''
                    });
                }
            });
            ['ltu', 'xtu'].forEach((sokuon) => {
                options.push({
                    romaji: sokuon,
                    consumeKana: 1,
                    nextPrefix: ''
                });
            });
            return options;
        }
        return [
            { romaji: 'ltu', consumeKana: 1, nextPrefix: '' },
            { romaji: 'xtu', consumeKana: 1, nextPrefix: '' }
        ];
    };

    if (currentKana[kanaIndex] === 'ん') {
            return [
                { romaji: 'nn', consumeKana: 1, nextPrefix: '' },
                { romaji: 'n\'', consumeKana: 1, nextPrefix: '' },
                { romaji: 'xn', consumeKana: 1, nextPrefix: '' }
            ];
        }

        const unit = peekKanaUnit(kanaIndex);
        return unit.romajiList.map((r) => ({
            romaji: r,
            consumeKana: unit.length,
            nextPrefix: ''
        }));
    }

function peekKanaUnit(index) {
    if (index >= currentKana.length) return null;
    const twoChars = currentKana.slice(index, index + 2);
    if (ROMAJI_MAP[twoChars]) {
        return { length: 2, romajiList: ROMAJI_MAP[twoChars] };
    }
    const oneChar = currentKana[index];
    if (ROMAJI_MAP[oneChar]) {
        return { length: 1, romajiList: ROMAJI_MAP[oneChar] };
    }
    return { length: 1, romajiList: [oneChar] };
}

function getRemainingRomajiGuide() {
    let guide = '';
    let idx = kanaIndex;
    let prefix = currentPrefix;

    while (idx < currentKana.length) {
        if (currentKana[idx] === 'っ') {
            const nextUnit = peekKanaUnit(idx + 1);
            const fallback = nextUnit && nextUnit.romajiList[0] && !'aiueon'.includes(nextUnit.romajiList[0][0])
                ? nextUnit.romajiList[0][0]
                : 'ltu';
            guide += fallback.startsWith(prefix) ? fallback.slice(prefix.length) : fallback;
            prefix = '';
            idx += 1;
            continue;
        }

        if (currentKana[idx] === 'ん') {
            const nextChar = currentKana[idx + 1] || '';
            const blockedNext = ['あ', 'い', 'う', 'え', 'お', 'な', 'に', 'ぬ', 'ね', 'の', 'や', 'ゆ', 'よ', 'ん', ''];
            const target = !blockedNext.includes(nextChar) ? 'n' : 'nn';
            guide += target.startsWith(prefix) ? target.slice(prefix.length) : target;
            prefix = '';
            idx += 1;
            continue;
        }

        const unit = peekKanaUnit(idx);
        // 入力途中の prefix に合う候補があればそれを優先して残りを出す
        const matchedOption = prefix
            ? unit.romajiList.find((r) => r.startsWith(prefix))
            : null;
        const chosen = matchedOption || unit.romajiList[0];

        if (prefix && chosen.startsWith(prefix)) {
            guide += chosen.slice(prefix.length);
        } else {
            guide += chosen;
        }
        prefix = '';
        idx += unit.length;
    }

    return guide;
}

function updateDisplay() {
    typedEl.textContent = typedRomaji;
    untypedEl.textContent = getRemainingRomajiGuide();
}

function setNextQuestion() {
    const questions = LEVEL_CONFIGS[currentLevel].questions;
    const randomIndex = Math.floor(Math.random() * questions.length);
    const q = questions[randomIndex];

    japaneseEl.textContent = q.jp;
    kanaEl.textContent = q.kana;
    currentKana = q.kana;
    kanaIndex = 0;
    currentPrefix = '';
    typedRomaji = '';

    updateDisplay();
}

function startGame() {
    const config = LEVEL_CONFIGS[currentLevel];
    isPlaying = true;
    timeLeft = config.time;
    score = 0;
    miss = 0;

    setLevelButtonsDisabled(true);
    timerEl.textContent = timeLeft;
    scoreEl.textContent = score;
    missEl.textContent = miss;
    messageEl.textContent = `【${config.label}】表示された日本語をローマ字で入力してください！`;
    startBtn.classList.add('hidden');

    setNextQuestion();

    timerId = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    const config = LEVEL_CONFIGS[currentLevel];
    isPlaying = false;
    clearInterval(timerId);
    setLevelButtonsDisabled(false);

    japaneseEl.textContent = 'おつかれさまでした！';
    kanaEl.textContent = '';
    typedEl.textContent = '';
    untypedEl.textContent = 'Finish!';
    messageEl.textContent = `【${config.label}】終了！ スコア: ${score}問クリア / ミス: ${miss}回`;
    startBtn.textContent = 'もう一度プレイ';
    startBtn.classList.remove('hidden');
}

window.addEventListener('keydown', (e) => {
    if (!isPlaying) return;
    if (e.key.length !== 1) return;

    const inputChar = e.key.toLowerCase();

    // 「ん」の1文字目 'n' を入力済みで、2回目の 'n' ではなく次の文字を打った場合
    if (currentPrefix === 'n' && currentKana[kanaIndex] === 'ん' && inputChar !== 'n') {
        const nextChar = currentKana[kanaIndex + 1] || '';
        const blockedNext = ['あ', 'い', 'う', 'え', 'お', 'な', 'に', 'ぬ', 'ね', 'の', 'や', 'ゆ', 'よ', 'ん', ''];

        if (!blockedNext.includes(nextChar)) {
            kanaIndex += 1;
            currentPrefix = '';

            const nextOptions = getNextOptions();
            const nextMatches = nextOptions.filter((opt) => opt.romaji.startsWith(inputChar));

            if (nextMatches.length > 0) {
                typedRomaji += inputChar;
                const exactNext = nextMatches.find((opt) => opt.romaji === inputChar);

                if (exactNext) {
                    kanaIndex += exactNext.consumeKana;
                    currentPrefix = '';
                    if (kanaIndex >= currentKana.length) {
                        score++;
                        scoreEl.textContent = score;
                        setNextQuestion();
                        return;
                    }
                } else {
                    currentPrefix = inputChar;
                }
                updateDisplay();
                return;
            } else {
                kanaIndex -= 1;
                currentPrefix = 'n';
            }
        }
    }

    const candidateInput = currentPrefix + inputChar;
    const options = getNextOptions();

    const matchingOptions = options.filter((opt) => opt.romaji.startsWith(candidateInput));

    if (matchingOptions.length > 0) {
        typedRomaji += inputChar;

        const exactMatch = matchingOptions.find((opt) => opt.romaji === candidateInput);

        if (exactMatch) {
            kanaIndex += exactMatch.consumeKana;
            currentPrefix = '';

            if (kanaIndex >= currentKana.length) {
                score++;
                scoreEl.textContent = score;
                setNextQuestion();
                return;
            }
        } else {
            currentPrefix = candidateInput;
        }

        updateDisplay();
    } else {
        miss++;
        missEl.textContent = miss;

        wordDisplayEl.classList.remove('flash-miss');
        void wordDisplayEl.offsetWidth;
        wordDisplayEl.classList.add('flash-miss');
    }
});

levelBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectLevel(btn.dataset.level));
});

startBtn.addEventListener('click', startGame);
selectLevel(currentLevel);