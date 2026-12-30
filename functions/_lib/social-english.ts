import type { Feature } from "./conversation-features.ts";

export const socialEnglish = (DECKS: Record<"everyday" | "connectors", string>): Feature[] => [
  {
    slug: "side-quest",
    title: "Side questの意味は？日常生活をゲームのように語る英語",
    primaryIntentQuery: "side quest 意味",
    category: "internet_culture",
    articleType: "culture",
    description: "ゲーム用語のside questを日常会話で使うコツを解説。ただの寄り道や用事を遊び心ある物語に変える英語フレーズ集。",
    eyebrow: "Before we go, I have a quick side quest.",
    leadAnswer: "帰り道にパン屋へ寄りたいときや、洗剤だけ買いに出たのに別の店で夢中になってしまったとき。そんな場面で光るのがside questです。本来はゲームの「本編以外のサブ依頼」を指す言葉で、日常に持ち込むと、ただの寄り道や用事を小さな冒険のように語れます。",
    closing: "いつもの買い物や回り道も、side questと呼ぶだけでちょっとした物語になります。次に予定外の寄り道をしたら、友達にクエスト報告をする気分で使ってみてください。",
    readingMinutes: 5,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["end-up", "go-back"],
    relatedArticleSlugs: ["aura-points", "bro-meaning"],
    sources: [{ label: "Cambridge Dictionary — side quest", url: "https://dictionary.cambridge.org/dictionary/english/side-quest" }],
    expressionGuide: {
      scenes: ["帰る前にお目当ての店へ寄りたいとき", "本来の買い物からうっかり脱線したとき", "地味な用事に友達を気軽に誘うとき", "本題を後回しにして別の作業をしているとき", "友達が急に新しい趣味を始めたと聞いたとき"],
      alternatives: [
        ["寄り道を終えて本題に戻るとき", "Okay, back to the main quest.", "よし、メインクエストに戻ろう。"],
        ["気が重い予定を大ボスに例えるとき", "Calling the bank feels like a final boss.", "銀行に電話するのってラスボス戦みたいだよね。"],
        ["時間がない朝の支度を語るとき", "I had to speedrun my morning routine today.", "今朝は朝の支度をスピードランする羽目になった。"],
        ["新しい特技やコツをつかんだとき", "New life skill unlocked.", "新しい生活スキルを解放した。"],
        ["疲れて一瞬で家に帰りたいとき", "I wish I could just fast travel home.", "このまま家にファストトラベルできたらいいのに。"],
      ],
    },
    sections: [
      {
        heading: "寄り道を小さな任務に変える",
        intro: "RPGで本筋から外れて受けるサブ任務がside questです。現実のちょっとした用事や寄り道に当てはめると、単なる移動が「目的のある小さなイベント」に見えてきます。",
        items: [
          {
            title: "帰る前にお目当ての店へ寄りたいとき",
            lines: [["Are we heading straight home?", "このまま真っすぐ帰る？"], ["Before we go, I have a quick side quest.", "帰る前に、ちょっとだけサイドクエストがあって。"], ["Let me guess—the bakery on the corner?", "当てようか。角のパン屋さん？"], ["Their cinnamon rolls only come out at three.", "あそこのシナモンロール、3時にしか焼き上がらないんだよね。"]],
            save: "Before we go, I have a quick side quest.",
            note: "a quick side questと言うと「すぐ済む寄り道」という軽さが出ます。ただ店に寄りたいと伝えるより、ちょっとしたミッション感が漂うのが面白いところです。",
          },
          {
            title: "本来の買い物からうっかり脱線したとき",
            lines: [["Wait, didn't you just go out for dish soap?", "あれ、食器用洗剤だけ買いに行ったんじゃなかった？"], ["I ended up on a side quest at that thrift shop.", "あの古着屋でサイドクエストに突入しちゃってさ。"], ["Tell me you at least remembered the soap.", "せめて洗剤は覚えてたと言ってくれ。"], ["Zero soap, one very cool ceramic frog.", "洗剤はゼロ、めちゃくちゃいい陶器のカエルが1匹。"]],
            save: "I ended up on a side quest at that thrift shop.",
            note: "",
          },
        ],
      },
      {
        heading: "退屈な用事や現実逃避を笑いに変える",
        intro: "面倒な用事へ友達を誘うときや、やるべきことを後回しにしているときにも、ゲームの見立てが効きます。言い訳っぽくならず、ユーモアのある一言に収まります。",
        items: [
          {
            title: "地味な用事に友達を気軽に誘うとき",
            lines: [["What are you up to this afternoon?", "今日の午後って何か予定ある？"], ["Wanna join me on a side quest to the post office?", "郵便局に行くサイドクエスト、一緒についてこない？"], ["Only if there's iced coffee at the end of it.", "最後にアイスコーヒーがあるならね。"], ["Deal. That counts as the quest reward.", "よし決まり。それがクエスト報酬ってことで。"]],
            save: "Wanna join me on a side quest to the post office?",
            note: "join me on a side questで、単なる付き添いを「一緒に回るミニイベント」に言い換えられます。前置詞はonを使うと、クエストの道中に同行する感覚に合います。",
          },
          {
            title: "本題を後回しにして別の作業をしているとき",
            lines: [["How's the slide deck coming along?", "スライド作り、進み具合どう？"], ["I'm doing every side quest except the main quest right now.", "今、メインクエスト以外のサイドクエストを全部こなしてるところ。"], ["So you cleaned your entire desk instead?", "つまり代わりに机の上を全部片付けたわけだ？"], ["And labeled every single cable.", "ついでにケーブル全部にラベルも貼った。"]],
            save: "I'm doing every side quest except the main quest right now.",
            note: "本題をthe main questと並べて対比させると、肝心な作業だけ避けている状況が一瞬で伝わります。",
          },
        ],
      },
      {
        heading: "友達の唐突なマイブームにツッコむ",
        intro: "自分の行動だけでなく、相手の急な挑戦や意外な寄り道に向けて使うと、驚きと面白さをやさしく伝えられます。",
        items: [
          {
            title: "友達が急に新しい趣味を始めたと聞いたとき",
            lines: [["Wait, you're taking a pottery class now?", "え、今は陶芸教室に通ってるの？"], ["Yeah, I decided I need to make my own ramen bowl.", "うん、自分のラーメン丼は自分で作るべきだと思って。"], ["That's such a random side quest.", "ずいぶん唐突なサイドクエストだね。"], ["Hey, every hero needs good gear.", "いいでしょ、勇者には良い装備が必要なんだよ。"]],
            save: "That's such a random side quest.",
            note: "",
          },
        ],
      },
    ],
  },
  {
    slug: "aura-points",
    title: "Auraの意味は？Aura pointsなどネットで見かける英語スラング",
    primaryIntentQuery: "aura スラング",
    category: "internet_culture",
    articleType: "culture",
    description: "SNSで見かけるAuraやAura pointsの意味を解説。失敗を減点で実況し、決まった瞬間を加点で楽しむ英語会話。",
    eyebrow: "Minus 1,000 aura.",
    leadAnswer: "何もない床でつまずいた動画に「-1000 aura」とコメントがついていた。ネットスラングのAuraは、その人のかっこよさや余裕を架空の点数で表す言葉だ。さりげなく決まれば加点、気まずいミスをすれば大きく減点して、自分の失敗さえ実況して笑い合う。",
    closing: "気まずい失敗も、架空の点数を付け合えばその場で笑えるネタになる。まずは自分の小さなドジを減点実況するところから楽しんでみよう。",
    readingMinutes: 5,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["look-like", "be-like"],
    relatedArticleSlugs: ["side-quest", "cook-slang"],
    sources: [{ label: "The Daily Dot — Aura points explained", url: "https://dailydot.com/scrolling-in-the-deep-aura-points" }],
    expressionGuide: {
      scenes: ["「押す」ドアを思いきり引いてしまった直後", "自分宛てじゃない手を振り返してしまったとき", "落ちかけたマグカップを片手でキャッチした瞬間", "誰にも気づかれずスマートに席を譲ったとき", "会議のミュートを切り忘れて歌声が筒抜けになったとき"],
      alternatives: [
        ["平らな床でつまずいた瞬間を茶化すとき", "Tripping on flat ground is instant negative aura.", "何もない床でつまずくのは即マイナスオーラだね。"],
        ["とっさのミスを涼しい顔でごまかせたとき", "Nice save—you earned those aura points back.", "ナイスカバー、今のオーラポイント取り戻したね。"],
        ["圧倒的な余裕や貫禄を感じる人を見たとき", "She walked in with unmatched aura.", "彼女、圧倒的なオーラまとって入ってきたな。"],
        ["友達のドジをスコア風に減点するとき", "That typo in the group chat is minus 500 aura.", "グループチャットでの今の誤字、マイナス500オーラね。"],
        ["かっこつけすぎて空回りしたのをいじるとき", "Trying too hard kills the aura immediately.", "気合い入れすぎるとオーラが一瞬で消えるんだよな。"],
      ],
    },
    sections: [
      {
        heading: "自分の失敗を減点で実況する",
        intro: "気まずいミスをした直後に、自分で架空の点数を差し引いて実況する使い方。数字をあえて大げさにするほど、恥ずかしさが軽口に変わる。",
        items: [
          {
            title: "「押す」ドアを思いきり引いてしまった直後",
            lines: [["I just pulled a push door with full confidence.", "「押す」ドアを堂々と引いちゃった。"], ["Wait, in front of the whole line?", "え、並んでるみんなの前で？"], ["I just lost 1,000 aura points.", "今のでオーラポイント1000点消えたわ。"], ["Time to move to a different neighborhood.", "もう別の街に引っ越すしかないね。"]],
            save: "I just lost 1,000 aura points.",
            note: "1,000や10,000のように桁を大きくするほど、ちょっとしたドジを大げさに笑うネット特有のノリが出る。pointsを省いてminus 1,000 auraと短く言う形もある。",
          },
          {
            title: "自分宛てじゃない手を振り返してしまったとき",
            lines: [["Someone waved across the street, so I waved back with both hands.", "道の向こうから手振られたから、両手で振り返したんだよね。"], ["Don't tell me they were waving at the person behind you.", "まさか後ろの人に振ってたとか言わないよね。"], ["My aura is never recovering from this.", "俺のオーラ、これで一生回復しないわ。"], ["Just pretend you were stretching your arms.", "腕のストレッチしてたフリしとけ。"]],
            save: "My aura is never recovering from this.",
            note: "",
          },
        ],
      },
      {
        heading: "さりげないかっこよさを加点で褒める",
        intro: "狙っていないのにきれいに決まった瞬間は、架空の加点で盛り上げる。真面目に褒めるより照れくささが抜けて、友達同士で軽やかに称え合える。",
        items: [
          {
            title: "落ちかけたマグカップを片手でキャッチした瞬間",
            lines: [["Whoa, did you just catch that mug without spilling a drop?", "うわ、今のマグカップ一滴もこぼさずキャッチしたの？"], ["Pure reflex. Didn't even think about it.", "完全に反射神経。何も考えてなかった。"], ["Okay, plus 500 aura for doing it with one hand.", "はい、片手で決めたからプラス500オーラね。"]],
            save: "Okay, plus 500 aura for doing it with one hand.",
            note: "plus 〜 aura for ... で「〜したことでオーラ加点」と理由まで添えられる。forの後ろに-ing形を置くと、具体的な行動をそのまま採点できる。",
          },
          {
            title: "誰にも気づかれずスマートに席を譲ったとき",
            lines: [["You gave up your seat without making it awkward at all.", "全然わざとらしくなく席譲ったね。"], ["I was getting off in two stops anyway.", "どうせあと2駅で降りるし。"], ["Quietly doing the right thing is infinite aura.", "黙っていいことするの、オーラ無限大じゃん。"], ["Stop keeping score on the train.", "電車の中で採点しないでよ。"]],
            save: "Quietly doing the right thing is infinite aura.",
            note: "infinite auraは「数えきれないほどのオーラ」という意味。わざとアピールせず自然に振る舞うほど高評価になるのが、このスラングの暗黙のルール。",
          },
        ],
      },
      {
        heading: "減点が底をついたときのネット表現",
        intro: "取り返しのつかない気まずさに陥ったときは、「赤字」「借金」といった比喩まで持ち出す。ゲーム感覚でダメージの大きさを演出するのがコツ。",
        items: [
          {
            title: "会議のミュートを切り忘れて歌声が筒抜けになったとき",
            lines: [["I forgot to mute myself and sang along to my playlist on the team call.", "チーム会議でミュート忘れて、プレイリストに合わせて歌っちゃった。"], ["Tell me you stopped before the chorus.", "サビの前で気づいたって言ってくれ。"], ["I'm officially in aura debt.", "正式にオーラの借金生活だわ。"], ["Well, at least the team got a free concert.", "まあ、チームのみんなは無料ライブ聴けたってことで。"]],
            save: "I'm officially in aura debt.",
            note: "in aura debtは「オーラが借金状態」。マイナスになりすぎてゼロに戻る見込みがない、という大げさな自虐にぴったり。",
          },
        ],
      },
    ],
  },
  {
    slug: "what-do-you-do",
    title: "What do you do? にどう返す？初対面の会話を面白くする答え方",
    primaryIntentQuery: "what do you do 返し",
    category: "pragmatics",
    articleType: "pragmatics",
    description: "「What do you do?」に職種名より日常の一場面で返す英語。学生や転職活動中も人柄が伝わる会話例を紹介します。",
    eyebrow: "What do you do?",
    leadAnswer: "友達の紹介で集まった席で「What do you do?」と聞かれたとき、職種名だけを答えるとそこで会話が止まってしまいます。肩書きより普段の一場面を切り取って返すと、相手が反応しやすくなり人柄も伝わります。学生や転職活動中も含め、初対面が楽しくなる返し方を見ていきます。",
    closing: "仕事や立場を正確に説明しきる必要はありません。自分の毎日からちょっと面白い一場面をひとつ持っておくだけで、初対面の会話はぐっと軽くなります。",
    readingMinutes: 6,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["tell-me-about-yourself", "work-on"],
    relatedArticleSlugs: ["keep-conversation-going", "interview-small-talk"],
    sources: [{ label: "British Council — Talking about your job", url: "https://learnenglish.britishcouncil.org/sites/podcasts/files/LearnEnglish-Speaking-A2-Talking-about-your-job.pdf" }],
    expressionGuide: {
      scenes: ["デスクワークや調整役を日常の一場面で伝えるとき", "ITや制作など専門職をわかりやすく噛み砕くとき", "カフェや接客の仕事をその場ならではの場面で返すとき", "学生として専攻名より今の没頭ぶりを返すとき", "転職活動中や求職中を重くせずに話すとき"],
      alternatives: [
        ["デザインや企画の仕事を噛み砕くとき", "I help brands look like they actually know what they're doing.", "ブランドがちゃんとプロっぽく見えるように整える仕事をしてるよ。"],
        ["先生や講師の仕事を一言で表すとき", "I spend my days convincing teenagers that history isn't totally boring.", "歴史も意外と悪くないぞって、毎日10代の子たちを口説いてるよ。"],
        ["フリーランスとして気楽に返すとき", "I'm freelance, which means my boss is great but also terrible at taking breaks.", "フリーランスなんだ。上司はいい人なんだけど、休憩を取るのが下手でね。"],
        ["大学生が専攻と普段の様子を混ぜて返すとき", "I'm studying psychology, mostly so I can overanalyze my friends.", "心理学を専攻してるよ。主に友達を深読みするためにね。"],
        ["キャリアチェンジを模索しているとき", "I'm taking a little breather while I figure out what chapter two looks like.", "次の章をどうするか考えながら、ちょっとひと息ついてるところ。"],
      ],
    },
    sections: [
      {
        heading: "肩書きのかわりに「普段の一場面」で返す",
        intro: "仕事名をそのまま伝えるだけでは、相手の頭の中に景色が浮かびにくいもの。毎日やっている具体的な動きをひとコマだけ切り取ると、笑いが生まれて次の質問につながります。",
        items: [
          {
            title: "デスクワークや調整役を日常の一場面で伝えるとき",
            lines: [["So, what do you do?", "普段はどんな仕事をしてるの？"], ["I mostly turn chaotic emails into neat little spreadsheets.", "カオスなメールを、きれいな表に整える仕事をしてるよ。"], ["Honestly, every company needs that person.", "それ、どの会社にも絶対ひとりは必要な人だ。"], ["Right? Without me, half our meetings would just be guessing games.", "でしょ？私がいないと、会議の半分が当てずっぽうになっちゃうから。"]],
            save: "I mostly turn chaotic emails into neat little spreadsheets.",
            note: "",
          },
          {
            title: "ITや制作など専門職をわかりやすく噛み砕くとき",
            lines: [["What kind of work are you in?", "お仕事って何系なんですか？"], ["I build apps, which really means arguing with a screen until a button behaves.", "アプリを作ってます。実態は、ボタンが言うことを聞くまで画面とにらめっこする仕事ですけど。"], ["Haha, what kind of apps?", "あはは、どんなアプリですか？"], ["Mostly travel stuff, so at least the bugs happen somewhere sunny.", "旅行系が多いですね。おかげでバグが出ても画面だけは南国っぽいです。"]],
            save: "I build apps, which really means arguing with a screen until a button behaves.",
            note: "最初に「I build apps」と事実を置いてから「which really means ...」で裏側を足すと、わかりやすさと遊び心が両立します。behaveは機械や画面が素直に動く様子にも使えます。",
          },
          {
            title: "カフェや接客の仕事をその場ならではの場面で返すとき",
            lines: [["So what keeps you busy during the week?", "平日は何をしてるの？"], ["I'm a barista, so my morning job is waking up half the neighborhood.", "バリスタだよ。朝のうちに近所の半分を起こすのが役目。"], ["Okay, you're doing public service. What's the wildest order you get?", "もはや社会貢献じゃん。今までで一番クセ強な注文ってなに？"]],
            save: "I'm a barista, so my morning job is waking up half the neighborhood.",
            note: "",
          },
        ],
      },
      {
        heading: "学生や転職活動中を気負わずに伝える",
        intro: "会社勤めをしていない時期は、この質問に少し構えてしまうこともあります。今の暮らしぶりを軽くひと言添えるだけで、気まずさのない会話に変わります。",
        items: [
          {
            title: "学生として専攻名より今の没頭ぶりを返すとき",
            lines: [["So, are you working around here, or studying?", "このあたりで働いてるの？それとも学生？"], ["I'm a grad student, basically reading old newspapers for a living right now.", "大学院生。今は古い新聞を読みあさるのが本業みたいなものかな。"], ["Wait, old newspapers? What are you researching?", "え、古い新聞？どんな研究してるの？"], ["How cities advertised themselves in the 1960s. The slogans were unhinged.", "1960年代に街がどう自分を売り込んでたか調べてて。当時のキャッチコピーが攻めすぎてて面白いんだよ。"]],
            save: "I'm a grad student, basically reading old newspapers for a living right now.",
            note: "for a livingは本来「生計を立てるために」という表現ですが、学生や夢中なことがある人があえて使うと「今の本業はこれです」という軽いユーモアが出ます。",
          },
          {
            title: "転職活動中や求職中を重くせずに話すとき",
            lines: [["What do you do, by the way?", "ところで、お仕事は何をされてるんですか？"], ["I'm in between jobs at the moment, so I'm mostly perfecting my cover letters and afternoon naps.", "今はちょうど転職活動中で、志望動機を磨くのと昼寝を極める毎日です。"], ["That actually sounds like a solid routine. What kind of role are you looking for?", "すごくいいリズムですね。次はどんな職種を探してるんですか？"], ["Something in marketing—ideally somewhere that doesn't mind a lot of questions.", "マーケティング系ですね。できれば質問が多くても歓迎してくれる職場がいいなと。"]],
            save: "I'm in between jobs at the moment, so I'm mostly perfecting my cover letters and afternoon naps.",
            note: "in between jobsはunemployedほど重くならず、「前の仕事と次の仕事のあいだにいる」と自然に伝えられます。at the momentを添えると一時的な状況だと伝わりやすくなります。",
          },
        ],
      },
    ],
  },
  {
    slug: "sorena",
    title: "英語で「それな」はどう言う？会話が自然になる共感フレーズ",
    primaryIntentQuery: "それな 英語",
    category: "pragmatics",
    articleType: "pragmatics",
    description: "英語の「それな」は意見への同意と同じ経験の共感で言い方が変わります。友達との会話で自然に返せる実践フレーズを紹介します。",
    eyebrow: "I know, right?",
    leadAnswer: "友達の「週末が一瞬で終わった」に「それな」と返したいとき、I agree. だと会議の賛成のように堅く響きます。相手の意見に乗るなら I know, right?、同じ経験にうなずくなら Tell me about it. と使い分けると、会話が一気に自然になります。",
    closing: "「それな」を英語にするときは、相手の意見にうなずいているのか、自分の経験を重ねているのかを少し意識するだけで返し方が選びやすくなります。まずは会話のノリに合う一言から試してみてください。",
    readingMinutes: 5,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["me-too", "get-it"],
    relatedArticleSlugs: ["non-agreeing-agreement", "keep-conversation-going"],
    sources: [{ label: "Cambridge Dictionary — tell me about it", url: "https://dictionary.cambridge.org/dictionary/english/tell-me-about-it" }],
    expressionGuide: {
      scenes: ["日常のちょっとしたボヤきに即答するとき", "相手の持論に「前から思ってた」と乗るとき", "同じ苦労やあるあるを味わった同士で返すとき", "理屈ではなく気持ちや感覚に共感するとき", "相手のうっかり話に「完全に自分」と重ねるとき"],
      alternatives: [
        ["認めたくないけど一理ある意見に返すとき", "You're not wrong.", "たしかに否定できないね。"],
        ["相手の指摘がズバリ核心をついていたとき", "Spot on.", "まさにそれ。"],
        ["会話の途中で「いやほんとそう」と相づちを打つとき", "For real, though.", "いや、ほんとそれね。"],
        ["相手の癖や行動に「自分もまったく同じ」と返すとき", "I do the exact same thing.", "私もまったく同じことやるよ。"],
        ["「あるある」すぎて思わず笑ってしまうとき", "Okay, that's way too relatable.", "いや、共感しすぎるって。"],
      ],
    },
    sections: [
      {
        heading: "相手の意見にうなずく「それな」",
        intro: "「たしかにそう思う」「まさにそれ」と相手の考えに乗るときの表現です。頭で賛成するというより、その場の勢いに合わせて気持ちをそろえる感覚で使います。",
        items: [
          {
            title: "日常のちょっとしたボヤきに即答するとき",
            lines: [["Is it just me, or did the weekend last about twelve minutes?", "私だけ？ 週末って12分くらいしかなかった気がしない？"], ["I know, right?", "ほんとそれな。"], ["I blinked on Friday night and suddenly I'm ironing a shirt.", "金曜の夜にまばたきしたら、もうシャツにアイロンかけてたんだけど。"], ["Monday should at least come with a five-minute warning.", "月曜はせめて5分前の予告くらいほしいよね。"]],
            save: "I know, right?",
            note: "疑問文の形ですが質問ではなく、「だよね、本当にそう！」と相手の意見に強くうなずく返しです。I know. だけだと「知ってるよ」とそっけなく響きやすいところを、right? を添えて共感の温度にしています。",
          },
          {
            title: "相手の持論に「前から思ってた」と乗るとき",
            lines: [["Honestly, doesn't cereal taste way better at night than in the morning?", "正直さ、シリアルって朝より夜に食べる方が断然おいしくない？"], ["That's what I've been saying.", "それな、ずっと言ってるんだけど。"], ["Everyone looks at me like I broke a law if I pour a bowl at ten.", "夜10時にボウルへ注ぐと、みんな法律を破った人みたいに見てくるんだよ。"], ["Those people just haven't unlocked the late-night menu yet.", "そういう人たちは、まだ深夜メニューの良さに気づいてないだけだね。"]],
            save: "That's what I've been saying.",
            note: "",
          },
        ],
      },
      {
        heading: "同じ経験でつながる「それな」",
        intro: "相手の意見に賛成するだけでなく、「自分も同じことをした」「その感覚、身にしみてる」と実体験を重ねる共感です。共通の苦労やあるあるが出たときに距離が縮まります。",
        items: [
          {
            title: "同じ苦労やあるあるを味わった同士で返すとき",
            lines: [["I tried to clean my desk and ended up reading a receipt from 2022.", "机を片付けようとしたのに、気づいたら2022年のレシート読んでた。"], ["Tell me about it.", "ほんとそれな。"], ["Wait, you get distracted by random paper too?", "え、そっちも謎の紙きれに気を取られるタイプ？"], ["Yesterday I spent twenty minutes sorting old movie tickets.", "昨日、昔の映画の半券を20分も並べてたからね。"]],
            save: "Tell me about it.",
            note: "文字通りには「それについて教えて」ですが、実際は「言われなくても十分わかってるよ」という経験ベースの共感です。意見の正しさを認めるのではなく、同じ面倒や失敗を知っているからこそ出る一言です。",
          },
          {
            title: "理屈ではなく気持ちや感覚に共感するとき",
            lines: [["My plans got canceled tonight, and I'm weirdly relieved.", "今夜の予定がキャンセルになったんだけど、妙にホッとしてるんだよね。"], ["I feel that.", "うわ、それわかるわ。"], ["I like seeing people, just not after I've already put on sweatpants.", "人に会うのは好きなんだけど、スウェットに着替えた後は別でさ。"], ["Once the cozy pants are on, the front door might as well not exist.", "部屋着に着替えたら、もう玄関のドアはないも同然だよね。"]],
            save: "I feel that.",
            note: "正しいかどうかを判断するのではなく、相手の気分や実感をそのまま受け止める言い方です。言葉にしづらい本音やちょっとした疲れに寄り添うときに向いています。",
          },
        ],
      },
      {
        heading: "大げさに乗って笑いに変える「それな」",
        intro: "自分の失敗談と相手の話が重なったときは、あえて大げさな共感にすると会話が明るくなります。深刻になりすぎず、お互いのドジを軽く笑い合える返しです。",
        items: [
          {
            title: "相手のうっかり話に「完全に自分」と重ねるとき",
            lines: [["I went to the store for milk and came home with three snacks and no milk.", "牛乳を買いに行ったのに、お菓子を3つ抱えて牛乳なしで帰ってきた。"], ["Story of my life.", "それな、まさに私の人生。"], ["How does a one-item shopping list fail that badly?", "1個だけの買い物リストで、どうやったらそこまで失敗するんだろ。"], ["The snack aisle has an unfair advantage over both of us.", "お菓子コーナーは私たちに対して反則級に強すぎるんだよ。"]],
            save: "Story of my life.",
            note: "「私の人生の物語」と大げさに言うことで、「それ私も毎回やるよ」と自虐まじりに共感する表現です。少しとぼけた調子で返すと遊び心が出ます。",
          },
        ],
      },
    ],
  },
  {
    slug: "reply-to-invitations",
    title: "海外の友達に誘われたとき、教科書英語では何と返せばいい？",
    primaryIntentQuery: "英語 誘い 返事",
    category: "pragmatics",
    articleType: "pragmatics",
    description: "海外の友達の誘いに、行く・保留・断る・別日提案の温度差で返す会話例5選。教科書英語の硬さを抜く言い回しをまとめています。",
    eyebrow: "Count me in.",
    leadAnswer: "海外の友達に「週末ごはん行かない？」と誘われたとき、I'd love to. や I'm sorry, I can't. だけだと少しよそよそしく響きます。即答の Count me in. から保留・軽い断り・別日提案まで、仲のよさが伝わる温度差の返し方を5つの会話で見ていきます。",
    closing: "誘いへの返事は、正解の1文を覚えるより「どれくらい行きたいか」の温度を乗せるほうが会話が弾みます。次の一言を自分のテンションに合わせて選んでみてください。",
    readingMinutes: 5,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["hang-out", "go-out"],
    relatedArticleSlugs: ["split-the-bill", "what-do-you-do"],
    sources: [{ label: "British Council — Messaging to make plans", url: "https://learnenglish.britishcouncil.org/free-resources/writing/a2/messaging-make-plans" }],
    expressionGuide: {
      scenes: ["誘いに迷わず「行く！」と乗るとき", "予定や体力が読めず、いったん保留にしたいとき", "体力切れで今回は軽くパスしたいとき", "今回は断りつつ、また誘ってほしいとき", "断った直後に具体的な別日を投げ返すとき"],
      alternatives: [
        ["誘いに二つ返事で乗るとき", "You don't have to ask me twice.", "もちろんだよ、すぐ行く。"],
        ["予定を確認してから返事したいとき", "Let me check my calendar and get back to you.", "予定を確認してから返事するね。"],
        ["遅れて合流できそうなとき", "I might swing by later if I finish early.", "早く終わったらあとで顔出すかも。"],
        ["今回は見送りつつ相手を送り出すとき", "I'll have to pass this time, but have fun!", "今回は見送るね、楽しんできて！"],
        ["相手の空きを聞いて別日を探るとき", "How's your schedule looking next week?", "来週の予定ってどんな感じ？"],
      ],
    },
    sections: [
      {
        heading: "乗るか、保留にするかのちょうどいい温度",
        intro: "行く気があるなら短くノリよく、迷うなら期待させすぎない温度で返すのが友達同士のコツです。",
        items: [
          {
            title: "誘いに迷わず「行く！」と乗るとき",
            lines: [["We're grabbing late-night ramen after the movie. Want to tag along?", "映画のあと夜中にラーメン食べに行くんだけど、一緒に来る？"], ["Count me in.", "もちろん行く。"], ["Even though you swore you were sleeping by eleven tonight?", "今夜は11時までに寝るって断言してたのに？"], ["Ramen doesn't count as breaking a promise.", "ラーメンは約束破りにカウントされないから。"]],
            save: "Count me in.",
            note: "教科書の Yes, I'd love to. は丁寧で少し改まった響きになります。Count me in. は「人数に入れておいて」という感覚で、友達の誘いに気楽に乗れる言い方です。",
          },
          {
            title: "予定や体力が読めず、いったん保留にしたいとき",
            lines: [["Are you coming to the 7 a.m. flea market on Saturday?", "土曜の朝7時のフリマ、来る？"], ["Put me down as a maybe.", "とりあえず保留枠に入れといて。"], ["That sounds suspiciously like you're going to sleep right through it.", "それ、普通に寝過ごす気まんまんの返事じゃない？"], ["Hey, if my alarm wins the fight, I'll be there.", "いや、目覚ましに勝てたらちゃんと行くから。"]],
            save: "Put me down as a maybe.",
            note: "I'm not sure yet. だけでも通じますが、Put me down as a maybe. にすると「参加リストの『未定』欄に書いておいて」という軽いノリが出て、はっきり決められない気まずさが和らぎます。",
          },
        ],
      },
      {
        heading: "角を立てずに今回だけ断る言い方",
        intro: "断るときに謝りすぎたり言い訳を長くしたりすると、かえって重く響きます。今回はパスする気持ちと、相手への好意を分けて伝えると軽やかです。",
        items: [
          {
            title: "体力切れで今回は軽くパスしたいとき",
            lines: [["We're heading to karaoke after dinner. You coming?", "ごはんのあとカラオケ行くんだけど、来る？"], ["I'm gonna sit this one out.", "今回はパスしておくよ。"], ["All good—go recharge. We'll belt out a ballad in your honor.", "全然いいよ、充電してきな。君の代わりにバラード熱唱しとくから。"], ["Please don't send me the video until morning.", "動画は朝になるまで送らないでね。"]],
            save: "I'm gonna sit this one out.",
            note: "sit ... out は試合やゲームを1回休んで見守るイメージの表現です。I'm sorry, I can't. のように重く謝らず、「この回だけお休みするね」とさらっと伝えられます。",
          },
          {
            title: "今回は断りつつ、また誘ってほしいとき",
            lines: [["Want to try that new taco place near the station tonight?", "今夜、駅近の新しいタコス屋行ってみない？"], ["Can I take a rain check?", "それ、次回に繰り越しにしていい？"], ["Only if you let me pick the extra spicy salsa next time.", "次回、激辛サルサを選ぶ権利をくれるならね。"], ["Deal. Just bring milk for both of us.", "交渉成立。2人分の牛乳も持ってきて。"]],
            save: "Can I take a rain check?",
            note: "rain check は雨天中止の試合でもらう振替券がもとになった表現です。「今回は無理だけれど、行く気はある」という温度がそのまま残るので、断っても距離が遠くなりません。",
          },
        ],
      },
      {
        heading: "「また今度」で終わらせない別日提案",
        intro: "断ったあと、別の曜日や時間帯をひとつ返すだけで「本当に会いたい」がはっきり伝わります。",
        items: [
          {
            title: "断った直後に具体的な別日を投げ返すとき",
            lines: [["Drinks this Friday? I finally have a story to tell you.", "今週の金曜、飲みに行かない？やっと話せるネタがあるんだ。"], ["Friday's tough for me—what about Sunday?", "金曜はちょっと厳しくて、日曜はどう？"], ["Sunday works. I'll try not to spoil the plot before then.", "日曜いけるよ。それまでネタバレしないよう我慢しとく。"], ["If you tease it like that, I'm bringing snacks for the whole story.", "そんな煽り方されたら、じっくり聞く用のお菓子持参するよ。"]],
            save: "Friday's tough for me—what about Sunday?",
            note: "",
          },
        ],
      },
    ],
  },
  {
    slug: "whatever-tone",
    title: "Whatever. は失礼？言い方によって意味が変わる英語",
    primaryIntentQuery: "whatever 失礼",
    category: "pragmatics",
    articleType: "expression",
    description: "Whatever.は一言だけだと冷たく響くことも。投げやりな返しと、相手に選択を委ねる言い方の違いを会話例で整理します。",
    eyebrow: "Whatever. / Whatever is easiest for you.",
    leadAnswer: "友達と夕飯の店を決めるとき、「なんでもいいよ」のつもりで「Whatever.」と一言だけ返すと、突き放したように聞こえることがあります。失礼になるかどうかを分けるのは、単独で言い切るか、相手の気分に委ねる文にするか。トーンと後ろに続く言葉の違いを見ていきます。",
    closing: "Whateverは単語そのものが失礼なのではなく、単独で言い切ると冷たく響きやすいだけ。相手の気分や都合に委ねる言葉を添えれば、気さくな「そっちに合わせるよ」として気持ちよく使えます。",
    readingMinutes: 5,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["come-on", "i-guess"],
    relatedArticleSlugs: ["you-do-you", "good-for-you-tone"],
    sources: [{ label: "Cambridge Dictionary — whatever", url: "https://dictionary.cambridge.org/dictionary/english/whatever" }],
    expressionGuide: {
      scenes: ["言い合いの途中で話を切り上げるとき", "友達のドヤ顔を笑いながら流すとき", "夕飯の候補を相手に決めてほしいとき", "待ち合わせ場所を相手の都合に合わせるとき", "観る映画を友達のセンスに任せるとき"],
      alternatives: [
        ["相手の提案にそのまま乗るとき", "Whatever you decide is fine by me.", "そっちが決めた方で全然いいよ。"],
        ["遊ぶ内容や店を相手に任せるとき", "I'm up for whatever you feel like doing.", "そっちがやりたいことなら何でも乗るよ。"],
        ["急かさず相手のペースに任せるとき", "Take whatever time you need.", "必要なだけ時間かけていいからね。"],
        ["細かい条件は気にしないと言いたいとき", "I don't mind either way.", "どっちでも気にならないよ。"],
        ["友達の言い訳を軽く受け流すとき", "Yeah, whatever you say.", "はいはい、そういうことにしとくよ。"],
      ],
    },
    sections: [
      {
        heading: "単独のWhatever.が冷たく聞こえるとき",
        intro: "一言だけで会話を止めると、「もうどうでもいい」と話を打ち切る空気が出ます。一方で、軽い声色で冗談を続ければ、友達同士のじゃれ合いにも変わります。",
        items: [
          {
            title: "言い合いの途中で話を切り上げるとき",
            lines: [["I told you, that shortcut adds ten minutes every time.", "だから言ったじゃん、その近道いつも10分よけいにかかるって。"], ["We only got stuck because of the parade.", "パレードのせいで詰まっただけだって。"], ["Whatever.", "もういいよ、好きにすれば。"], ["Whoa, alright, I'll let you navigate next time.", "おっと、わかったよ。次は道案内任せるから。"]],
            save: "Whatever.",
            note: "語尾を下げて短く言い切ると、相手の話にシャッターを下ろす響きになります。悪気がなくても不機嫌に聞こえやすいので、ただ任せたいだけの場面では単独で使わない方が無難です。",
          },
          {
            title: "友達のドヤ顔を笑いながら流すとき",
            lines: [["Be honest—that's the cleanest parallel park you've ever seen.", "正直に言って、今まで見た中で一番きれいな縦列駐車じゃない？"], ["You're two feet from the curb.", "縁石から60センチは空いてるけど。"], ["That's called leaving room for the door to swing.", "ドアが開く余裕を残してるって言うんだよ。"], ["Whatever, I'm still not letting you drive my car.", "はいはい、それでも俺の車は運転させないからね。"]],
            save: "Whatever, I'm still not letting you drive my car.",
            note: "声に少し笑いを混ぜて軽口を続けると、「はいはい、もう」とツッコみながら受け流す感じになります。言い切らずに一言足すだけで、トゲが抜けて距離の近さが出ます。",
          },
        ],
      },
      {
        heading: "相手に選択を委ねるwhateverなら感じがいい",
        intro: "whateverの後ろに相手を主語にした文を続けると、意味は「投げやり」から「あなたに合わせるよ」に切り替わります。気遣いとして伝わる形です。",
        items: [
          {
            title: "夕飯の候補を相手に決めてほしいとき",
            lines: [["Tacos or ramen tonight? I can't make up my mind.", "今夜タコスとラーメンどっちがいい？決められなくて。"], ["Honestly, whatever you're craving.", "ほんとに、そっちが今食べたい方でいいよ。"], ["Okay, ramen it is. You just saved me twenty minutes of scrolling.", "よし、ラーメン決定。20分スマホを眺める手間が省けた。"]],
            save: "Honestly, whatever you're craving.",
            note: "you're craving（今あなたが食べたいもの）と相手側に焦点を当てることで、関心がないのではなく優先していることが伝わります。頭にHonestlyを添えると、本心から任せている柔らかさが出ます。",
          },
          {
            title: "待ち合わせ場所を相手の都合に合わせるとき",
            lines: [["Should we meet by your office or near the station?", "そっちのオフィスの近くにする？駅の近くにする？"], ["Whatever is easiest for you.", "そっちが動きやすい方でいいよ。"], ["Station, then. I'm carrying half my apartment in this backpack.", "じゃあ駅で。このリュック、部屋の半分くらい詰め込んでるんだ。"], ["Now I'm curious what's in there.", "それはちょっと中身が気になるな。"]],
            save: "Whatever is easiest for you.",
            note: "",
          },
        ],
      },
      {
        heading: "丸投げに見せないための前向きなひと言",
        intro: "相手が選びやすい空気を作りたいときは、whateverの前に「喜んで合わせる」という気持ちを一言添えると、さらにやわらかくなります。",
        items: [
          {
            title: "観る映画を友達のセンスに任せるとき",
            lines: [["I can't tell if we're in a thriller mood or a dumb comedy mood.", "スリラー気分なのか、おバカなコメディ気分なのかわかんなくなってきた。"], ["I'm happy with whatever you put on.", "何流してくれても楽しめるよ。"], ["You're brave for trusting my taste. I'll grab the popcorn then.", "俺のセンスを信頼するとは度胸あるね。じゃあポップコーン持ってくるよ。"], ["Wait, now I'm slightly worried.", "待って、急にちょっと不安になってきた。"]],
            save: "I'm happy with whatever you put on.",
            note: "I'm happy with を頭に置くと、消極的な「なんでもいい」ではなく、相手が選ぶこと自体を楽しみにしているニュアンスがはっきり伝わります。",
          },
        ],
      },
    ],
  },
  {
    slug: "you-do-you",
    title: "You do you. は応援？突き放している？距離感で変わる英語",
    primaryIntentQuery: "you do you 意味",
    category: "pragmatics",
    articleType: "expression",
    description: "You do you.は応援にも突き放しにも聞こえます。同じ場面の会話比較で、距離感や前後のひと言による違いを整理します。",
    eyebrow: "You do you.",
    leadAnswer: "宿も取らずに週末旅行へ行く話をしたとき、友達からYou do you.と返されたら「応援？それとも呆れた？」と迷います。元の意味は「自分らしくやって」ですが、相手との距離感や前後に添えるひと言次第で、心からの肯定にも「好きにどうぞ」と一歩引く合図にも変わります。",
    closing: "You do you. の温度は、3語そのものよりも前後のひと言と相手との距離感で決まります。応援したいときは肯定を、一歩引きたいときは境界線をそっと添えるだけで、狙い通りの人柄が伝わります。",
    readingMinutes: 6,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["go-ahead", "i-guess"],
    relatedArticleSlugs: ["whatever-tone", "good-for-you-tone"],
    sources: [{ label: "Cambridge Dictionary — you do you", url: "https://dictionary.cambridge.org/dictionary/english/you-do-you" }],
    expressionGuide: {
      scenes: ["宿なし週末旅を心から応援する", "同じ宿なし旅に一歩引いて線引きする", "真冬にアイスコーヒーを頼む友達を笑って認める", "忠告を聞かない友達の恋バナから距離を取る", "進路で迷う友達の背中を温かく押す"],
      alternatives: [
        ["相手の選択を明るく肯定するとき", "Go for it—if it makes you happy, that's all that matters.", "いいじゃん、自分が楽しいならそれが一番だよ。"],
        ["人それぞれの好みだとさらっと受け止めるとき", "To each their own, I guess.", "まあ、人それぞれだよね。"],
        ["引き止めずに「好きにしていいよ」と伝えるとき", "Suit yourself, no judgment here.", "好きにしていいよ、全然とがめないから。"],
        ["止めても聞かない相手に「自己責任でね」と引くとき", "It's your call, just don't say I didn't warn you.", "決めるのはそっちだけど、忠告しなかったとは言わないでね。"],
        ["自分ならやらないと笑いながら距離を置くとき", "Couldn't be me, but respect.", "自分には無理だけど、その思い切りはすごいよ。"],
      ],
    },
    sections: [
      {
        heading: "同じ場面で比べる応援と距離感",
        intro: "同じ「宿を取らずに海へ行く」という話でも、出だしのひと言と続け方で空気はがらっと変わります。まずは心から背中を押す言い方と、そっと距離を置く言い方を並べて見てみましょう。",
        items: [
          {
            title: "宿なし週末旅を心から応援する",
            lines: [["I'm heading to the coast this weekend without booking a hotel.", "今度の週末、宿を予約せずに海辺へ行くつもりなんだ。"], ["No hotel at all? Aren't you worried about where you'll sleep?", "宿なしで？寝る場所、心配じゃないの？"], ["Not really. I kind of miss just figuring things out as I go.", "そんなに。現地でなんとかする感じが久しぶりでさ。"], ["Honestly, you do you—I love that you still travel like that.", "ほんと、そのまま突き進んでよ。そういう旅の仕方、今でも好きだな。"]],
            save: "Honestly, you do you—I love that you still travel like that.",
            note: "Honestly, を添えてから相手の良さを具体的にほめると、「あなたらしいね」という温かい応援になります。",
          },
          {
            title: "同じ宿なし旅に一歩引いて線引きする",
            lines: [["I'm heading to the coast this weekend without booking a hotel.", "今度の週末、宿を予約せずに海辺へ行くつもりなんだ。"], ["On a holiday weekend? Everything's probably sold out.", "連休の週末に？たぶん全部満室だよ。"], ["I'll just wing it when I get off the train.", "駅を降りてから成り行きで探すよ。"], ["Well, you do you. Just don't call me at midnight looking for a couch.", "まあ、好きにどうぞ。ただ、夜中に泊めてって電話してこないでね。"]],
            save: "Well, you do you. Just don't call me at midnight looking for a couch.",
            note: "Well, でひと呼吸置いて文を切ると、「自分は勧めないけど止めはしない」という距離感が出ます。後ろに軽い冗談を足すと、きつくなりすぎずに線を引けます。",
          },
        ],
      },
      {
        heading: "笑いながら受け流すときと、静かに引くとき",
        intro: "You do you. は、真っ向から賛成するわけでも突き放すわけでもない中間にも収まります。ちょっと不思議だけど微笑ましいこだわりと、巻き込まれたくない話題での違いを比べてみます。",
        items: [
          {
            title: "真冬にアイスコーヒーを頼む友達を笑って認める",
            lines: [["I'm getting a large iced coffee with extra ice.", "Lサイズのアイスコーヒー、氷多めにするよ。"], ["It's snowing outside. Are you trying to freeze from the inside out?", "外、雪降ってるよ。体の中から凍るつもり？"], ["Hot coffee just never tastes right to me.", "ホットだとどうしてもピンとこなくてさ。"], ["You do you, my friend—I'll be over here with hot chocolate.", "君の流儀でいってくれ。こっちはホットココアにしておくよ。"]],
            save: "You do you, my friend—I'll be over here with hot chocolate.",
            note: "",
          },
          {
            title: "忠告を聞かない友達の恋バナから距離を取る",
            lines: [["I'm thinking about texting him just to see if he's awake.", "起きてるかなって、ちょっとだけ彼に連絡してみようかな。"], ["Didn't you block him two days ago?", "2日前にブロックしたんじゃなかったっけ？"], ["Yeah, but maybe he's finally ready to apologize.", "うん、でもそろそろ謝る気になってるかもと思って。"], ["Look, you do you—I'm just staying out of this one.", "あのさ、決めるのは自分だけど、今回ばかりは首を突っ込まないでおくね。"]],
            save: "Look, you do you—I'm just staying out of this one.",
            note: "Look, は「はっきり言うけど」とトーンを落ち着かせる前置きです。相手を責めずに「ここから先は自分の判断で」と一歩引くときの言い方です。",
          },
        ],
      },
      {
        heading: "冷たく聞こえるのが心配なときの言い方",
        intro: "相手が本気で迷っているときに You do you. だけ返すと、「どっちでもいいよ」と突き放したように聞こえることがあります。味方でいる気持ちまで伝えたいときは、言葉そのものを柔らかく変えるのが安心です。",
        items: [
          {
            title: "進路で迷う友達の背中を温かく押す",
            lines: [["Everyone keeps telling me to stay at my current job, but I want to try freelancing.", "みんな今の会社に残れって言うんだけど、フリーランスに挑戦してみたくて。"], ["Do what feels right for you—I'm in your corner either way.", "自分がしっくりくる方を選びなよ。どっちを選んでも味方だから。"], ["Thanks, I really needed to hear that today.", "ありがとう、今日はその一言が聞きたかったんだ。"]],
            save: "Do what feels right for you—I'm in your corner either way.",
            note: "",
          },
        ],
      },
    ],
  },
  {
    slug: "split-the-bill",
    title: "「割り勘しよう」を英語で。海外の友達と食事するときのリアルな英語",
    primaryIntentQuery: "割り勘 英語",
    category: "everyday_life",
    articleType: "situational",
    description: "海外の友達との食事で使える割り勘の英語を5つの会話で紹介。均等割り、各自払い、立替精算まで気まずくならず自然に言えます。",
    eyebrow: "Split it down the middle?",
    leadAnswer: "海外の友達と食事を終えて伝票が届いたとき、意外と迷うのが会計の切り出し方です。折半するなら Should we just split it down the middle? が自然。均等割りから各自払い、立て替え精算まで、気まずくならない英語を場面別に紹介します。",
    closing: "会計の切り出し方をいくつか押さえておくと、楽しい食事の締めくくりまで気まずくなりません。その場の分け方にしっくりくる一言から試してみてください。",
    readingMinutes: 6,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["pay-for", "how-much"],
    relatedArticleSlugs: ["reply-to-invitations", "everyday-english-50"],
    sources: [{ label: "Cambridge Dictionary — share", url: "https://dictionary.cambridge.org/dictionary/english/share" }],
    expressionGuide: {
      scenes: ["2人で料理をシェアしたあと折半する", "料理だけ均等割りにして飲み物は各自にする", "注文の金額に差が出たので各自払いにする", "自分のカードで一括払いしてあとで送金してもらう", "税とチップ込みでいくら返せばいいか聞く"],
      alternatives: [
        ["カジュアルに半分こを提案するとき", "Want to go halfsies on this?", "これ、半分こにしない？"],
        ["最初から別会計にするか相談するとき", "Do you mind if we ask for separate checks?", "別会計にしてもらっていい？"],
        ["複数人でざっくり均等割りにするとき", "Let's just divide the total evenly.", "合計をそのまま均等割りにしよう。"],
        ["送金を終えて精算完了を伝えるとき", "Just sent over my share, so we're all even.", "自分の分送ったよ、これで貸し借りなしね。"],
        ["次のお茶代などを出して相殺するとき", "Let me grab the coffees next and we'll call it even.", "次のコーヒー代は私が出すから、それでチャラにしよう。"],
      ],
    },
    sections: [
      {
        heading: "均等割りにするときの言い方",
        intro: "料理をシェアした食後は、細かく計算せずに均等割りにすると会話も途切れません。人数や飲み物の差に合わせて、やわらかく提案する表現です。",
        items: [
          {
            title: "2人で料理をシェアしたあと折半する",
            lines: [["I can't believe we cleared the whole cheese board and both pastas.", "チーズの盛り合わせもパスタ2皿も完食するとはね。"], ["Should we just split it down the middle?", "お会計、このまま半分こでいい？"], ["Works for me, though you definitely won the bread basket battle.", "いいよ、パンのかご争奪戦はそっちの勝ちだった気もするけど。"], ["Consider it my booking fee for finding this spot.", "この店を見つけた手配料ってことで。"]],
            save: "Should we just split it down the middle?",
            note: "split it down the middle は「ちょうど真ん中で分ける」、つまり2人で半額ずつにする言い方です。just を添えると「細かく考えずそれでいいよね」という気楽な響きになります。",
          },
          {
            title: "料理だけ均等割りにして飲み物は各自にする",
            lines: [["I think I went a little wild on the cocktails while you stuck to sparkling water.", "そっちは炭酸水だけだったのに、私カクテル頼みすぎた気がする。"], ["Good thing you noticed—I'm not funding your mango margarita habit.", "気づいてくれてよかった。マンゴーマルガリータ代まで出資する気はないからね。"], ["Let's split the food evenly and cover our own drinks.", "料理だけ均等割りにして、飲み物は各自にしよう。"], ["Deal. Now you can call it a very educational tasting.", "決まり。それならちゃんとした飲み比べってことで許すよ。"]],
            save: "Let's split the food evenly and cover our own drinks.",
            note: "cover は「費用を負担する」という意味で、pay for より少しやわらかく響きます。お酒を飲む人と飲まない人が同じテーブルにいるとき、どちらから切り出しても角が立ちにくい言い方です。",
          },
        ],
      },
      {
        heading: "頼んだ分だけ各自で払うとき",
        intro: "メインの値段に大きな差があるときや、各自のペースで注文したときは、最初から自分の分だけ払う形にするとお互い気を使わずに済みます。",
        items: [
          {
            title: "注文の金額に差が出たので各自払いにする",
            lines: [["Wait, you only got a side salad and I went all in on the ribs.", "待って、そっちはサイドサラダだけなのに、私はリブをがっつり頼んじゃったよ。"], ["Let's just pay for what we each ordered.", "それぞれ頼んだ分だけ払うことにしよう。"], ["Good call. I'm not making you subsidize my barbecue era.", "それが正解だね。私のバーベキュー欲に付き合わせるわけにはいかないし。"]],
            save: "Let's just pay for what we each ordered.",
            note: "",
          },
        ],
      },
      {
        heading: "まとめて立て替えて精算するとき",
        intro: "伝票を分けられないお店や急いで出たいときは、1人がまとめて払ってあとから精算する流れがスムーズです。立て替える側と返す側の両方を押さえておきます。",
        items: [
          {
            title: "自分のカードで一括払いしてあとで送金してもらう",
            lines: [["Oh, the menu says one card per table.", "あ、メニューに「1テーブルにつきカード1枚まで」って書いてある。"], ["I'll put it on my card—just send me your share later.", "私のカードで払っとくから、あとで自分の分だけ送ってくれればいいよ。"], ["You're a lifesaver. Text me the number before I forget.", "神すぎる。忘れないうちに金額メッセージしといて。"], ["Don't worry, I'll send a very polite invoice.", "任せて、すごく丁寧な請求書を送るから。"]],
            save: "I'll put it on my card—just send me your share later.",
            note: "put it on my card は「自分のカードでまとめて払う」という意味です。your share（自分の取り分）を添えると送金の話が自然につながります。アメリカなら send me の代わりに Venmo me と言うのも自然です。",
          },
          {
            title: "税とチップ込みでいくら返せばいいか聞く",
            lines: [["How much do I owe you with tax and tip?", "税金とチップ込みで、いくら返せばいい？"], ["Call it twenty-eight bucks—I'm not chasing you for forty cents.", "28ドルでいいよ、40セントまで追いかけたりしないから。"], ["Sending it right now before you change your mind and add interest.", "気が変わって利子がつく前に今すぐ送るね。"]],
            save: "How much do I owe you with tax and tip?",
            note: "owe は「借りがある」という動詞で、立て替えてもらった額を聞くときの基本の形です。海外では表示価格に税やチップが上乗せされることもあるため、with tax and tip まで添えると相手も金額を言いやすくなります。",
          },
        ],
      },
    ],
  },
  {
    slug: "fell-asleep",
    title: "「寝落ちした」は英語で？海外の友達とのチャットで使える表現",
    primaryIntentQuery: "寝落ち 英語",
    category: "everyday_life",
    articleType: "situational",
    description: "海外の友達とのチャット翌朝や通話中、映画を見ながら寝落ちしたときの自然な言い方を、人柄が伝わる会話例とともに紹介します。",
    eyebrow: "I totally passed out mid-text.",
    leadAnswer: "夜中のチャットに返事しないまま朝になったとき、「寝落ちした」を英語でさらっと言えると気が楽になります。バタンと落ちたなら pass out や knock out、通話や映画でうとうとしたなら drift off や doze off と場面で言い分けられます。",
    closing: "気まずい翌朝の返信でも、落ち方をひとこと具体的に言えるだけで、かえって笑い話に変えられます。",
    readingMinutes: 5,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["wake-up", "get-up"],
    relatedArticleSlugs: ["everyday-english-50", "reply-to-invitations"],
    sources: [{ label: "Cambridge Dictionary — fall asleep", url: "https://dictionary.cambridge.org/dictionary/english/fall-asleep" }],
    expressionGuide: {
      scenes: ["返信の途中でそのまま寝落ちした", "スマホを握ったまま朝になっていた", "相手の話の途中で意識が飛んだ", "通話をつないだまま朝まで寝た", "映画の序盤でうたた寝してしまった"],
      alternatives: [
        ["返信したつもりが夢だったとき", "I replied to you in my head and then fell asleep.", "頭の中では返信してそのまま寝ちゃってた。"],
        ["翌朝に未読メッセージへ謝るとき", "Sorry I disappeared—sleep got the best of me.", "いきなり消えてごめん、眠気に負けた。"],
        ["通話中に今にも寝落ちしそうなとき", "I'm fading fast, so I might pass out any minute.", "もう限界が近いから、いつ落ちてもおかしくない。"],
        ["映画の途中から記憶がないとき", "I missed the whole second half because I zonked out.", "爆睡して後半まるごと見逃した。"],
        ["動画を流したまま寝てしまったとき", "I fell asleep with YouTube still playing.", "YouTubeを流しっぱなしで寝落ちしてた。"],
      ],
    },
    sections: [
      {
        heading: "チャットの翌朝に言い訳するとき",
        intro: "夜中のやり取りが途中で途切れた翌朝は、電池が切れたようにバタンと眠ってしまった感じの動詞を使うと状況が伝わります。",
        items: [
          {
            title: "返信の途中でそのまま寝落ちした",
            lines: [["Wait, did you just vanish into thin air at 11 p.m.?", "ちょっと、夜11時にいきなり消えなかった？"], ["Sorry, I totally passed out mid-text last night.", "ごめん、昨日チャット打ってる途中で完全に寝落ちした。"], ["Your last message was literally just the word 'yeah' followed by silence.", "最後のメッセージ、マジで「うん」の一言だけで終わってたよ。"], ["In my defense, my pillow won the argument.", "言い訳させてもらうと、枕の誘惑に負けた。"]],
            save: "Sorry, I totally passed out mid-text last night.",
            note: "pass out は本来「気を失う」という意味ですが、友達同士では「電池が切れたようにバタンと寝落ちする」ニュアンスで使えます。mid-text（メッセージの途中で）を添えると状況が一瞬で伝わります。",
          },
          {
            title: "スマホを握ったまま朝になっていた",
            lines: [["Morning. You left me hanging on the weekend plan.", "おはよう。週末の予定、返事ないまま放置されたんだけど。"], ["I fell asleep with my phone still in my hand.", "スマホ握ったまま寝落ちしてた。"], ["At least you didn't send me a paragraph of random letters this time.", "今回は謎の文字列を長文で送ってこなかっただけマシだね。"]],
            save: "I fell asleep with my phone still in my hand.",
            note: "",
          },
        ],
      },
      {
        heading: "通話中にうとうと落ちたとき",
        intro: "声でやり取りしているうちに意識が遠のいた場面では、じわじわ眠りに落ちる表現や、通話中という状況をそのまま足す言い方が合います。",
        items: [
          {
            title: "相手の話の途中で意識が飛んだ",
            lines: [["Are you still there, or am I just talking to your ceiling now?", "まだ起きてる？ それとも今、そっちの天井に向かってしゃべってる？"], ["I think I drifted off halfway through your story.", "話の途中でうとうと寝落ちしてたかも。"], ["I knew it. Your 'uh-huh' sounded way too peaceful.", "やっぱり。さっきの「うん」がやけに穏やかだったもん。"], ["Okay, rewind two minutes and I swear I'm awake now.", "2分巻き戻して、今度こそちゃんと起きてるから。"]],
            save: "I think I drifted off halfway through your story.",
            note: "drift off は、バタンと倒れる pass out と違って、だんだん意識が遠のいて気づいたら寝ていたニュアンスです。通話中に静かに落ちた場面に合います。",
          },
          {
            title: "通話をつないだまま朝まで寝た",
            lines: [["Good morning, sleeping beauty. Our call hit six hours.", "おはよう、眠り姫。通話時間6時間いったよ。"], ["I can't believe I fell asleep on our call again.", "うそ、また通話しながら寝落ちしたの。"], ["Don't worry, I hung up right after you started snoring.", "安心して、いびきが始まった瞬間に切ったから。"]],
            save: "I can't believe I fell asleep on our call again.",
            note: "",
          },
        ],
      },
      {
        heading: "映画を見ながら寝落ちしたとき",
        intro: "ソファや椅子でくつろいでいるうちにうたた寝してしまったときは、軽い居眠りを表す動詞に時間表現を添えると会話が広がります。",
        items: [
          {
            title: "映画の序盤でうたた寝してしまった",
            lines: [["Wait, how did you not see that plot twist coming?", "ちょっと、あのどんでん返し予想できなかったの？"], ["I dozed off twenty minutes into the movie.", "映画始まって20分で寝落ちしちゃったんだよね。"], ["You literally told me this was your favorite director.", "一番好きな監督だって自分で言ってたじゃん。"], ["Hey, a cozy blanket and dim lights are a dangerous combo.", "だって暖かい毛布と暗い部屋の組み合わせは反則だって。"]],
            save: "I dozed off twenty minutes into the movie.",
            note: "doze off はソファや椅子でついウトウト寝てしまう場面にしっくりきます。twenty minutes into the movie で「映画が始まって20分のところで」と具体的に言えます。",
          },
        ],
      },
    ],
  },
  {
    slug: "just-because",
    title: "「なんとなく」を英語で言える？理由がないときの自然な返し方",
    primaryIntentQuery: "なんとなく 英語",
    category: "everyday_life",
    articleType: "situational",
    description: "英語で「なんとなく」を自然に言い分けるコツ。理由がないとき、気分のとき、漠然とした予感があるときのリアルな返し方を紹介。",
    eyebrow: "Just because.",
    leadAnswer: "「なんでそれ選んだの？」と友達に聞かれても、実は深い理由がないことってありますよね。英語は「なんとなく」を1語で言わず、理由なしは Just because.、気分なら felt like it、予感なら have a feeling と中身で言い分けると自然に伝わります。",
    closing: "「なんとなく」を英語にするときは、理由がないのか、気分なのか、予感なのかを少しだけ分けてみてください。短い一言でも、その場の温度感や自分らしさがぐっと伝わりやすくなります。",
    readingMinutes: 5,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["feel-like", "kind-of"],
    relatedArticleSlugs: ["because-noun", "whatever-tone"],
    sources: [{ label: "Cambridge Dictionary — feel like", url: "https://dictionary.cambridge.org/dictionary/english/feel-like" }],
    expressionGuide: {
      scenes: ["謎の買い物の理由を聞かれたとき", "カフェで席を移動した理由を聞かれたとき", "夜中に急にお菓子を焼いていたとき", "いつもと違う飲み物を頼んだとき", "路地裏の小さな店を選んだとき"],
      alternatives: [
        ["理由なく手に取ったとき", "Nothing specific—it just caught my eye.", "特に理由はなくて、なんとなく目に入ったんだよね。"],
        ["なんとなくうまくいく気がするとき", "Call it a hunch, but I think we'll get in.", "なんとなくの勘だけど、入れる気がする。"],
        ["理由は言えないけど違和感があるとき", "Something about that feels a little off.", "あれ、なんとなく引っかかるんだよね。"],
        ["うまく説明できないけど気に入ったとき", "I can't quite put my finger on why, though.", "なんでかはうまく言えないんだけど、なんとなくね。"],
        ["用事はないけど連絡したくなったとき", "Nothing urgent—I just wanted to check in.", "急用じゃないんだけど、なんとなく連絡してみた。"],
      ],
    },
    sections: [
      {
        heading: "本当に理由がないときの「なんとなく」",
        intro: "別に深い意味はない、と軽く受け流したいときの返し方です。言い訳っぽくせず、さらっと切り上げるのがコツです。",
        items: [
          {
            title: "謎の買い物の理由を聞かれたとき",
            lines: [["Wait, why did you buy a tiny disco ball for the kitchen?", "ちょっと待って、なんでキッチン用に小さいミラーボール買ったの？"], ["Just because.", "なんとなく。"], ["No party, no themed dinner—nothing?", "パーティーもテーマディナーもなし？"], ["Nope. Sometimes toast just deserves better lighting.", "ないよ。トーストだってたまにはいい照明を浴びる権利があるでしょ。"]],
            save: "Just because.",
            note: "Just because. は理由を聞かれたときに「別に、なんとなく」と一言でかわす返し方です。少し茶目っ気を出して煙に巻く響きがあるので、仕事の説明より友達との気軽なやり取りに向いています。",
          },
          {
            title: "カフェで席を移動した理由を聞かれたとき",
            lines: [["You moved tables twice in ten minutes. Is the AC hitting you?", "10分で2回も席替えたよね。エアコン直撃してた？"], ["No real reason, honestly.", "いや、本当に特に理由はないんだよね。"], ["So you're just doing a full tour of the cafe.", "じゃあ単にカフェ内を巡回してるだけじゃん。"], ["Pretty much. Gotta test every angle.", "まあね。全アングルを試しておかないと。"]],
            save: "No real reason, honestly.",
            note: "",
          },
        ],
      },
      {
        heading: "そのときの気分だった「なんとなく」",
        intro: "理由というより「ふとやりたくなった」「今日はそっちの気分だった」と伝えたいときは、気分の言葉に置き換えると人柄まで伝わります。",
        items: [
          {
            title: "夜中に急にお菓子を焼いていたとき",
            lines: [["Did you seriously bake cinnamon rolls at eleven at night?", "待って、夜11時に本気でシナモンロール焼いたの？"], ["I just felt like it.", "なんとなくそんな気分で。"], ["Without even warning the neighbors?", "ご近所さんに予告もなしで？"], ["If anyone shows up with a mug, they get one.", "マグカップ持って現れた人には1個あげる予定。"]],
            save: "I just felt like it.",
            note: "feel like it は「そういう気分」というニュアンスです。過去形にして I just felt like it. と返すと、理屈よりもその場の衝動を素直に認める感じが出ます。",
          },
          {
            title: "いつもと違う飲み物を頼んだとき",
            lines: [["Whoa, matcha instead of your usual iced americano?", "おっ、いつものアイスアメリカーノじゃなくて抹茶？"], ["I was just in the mood for a change.", "なんとなく気分を変えたくて。"], ["Should I be worried, or is this your calm era?", "心配すべき？それとも穏やか期に入った？"], ["Give me an hour. I might still cave and order espresso.", "1時間待って。結局負けてエスプレッソ頼むかも。"]],
            save: "I was just in the mood for a change.",
            note: "be in the mood for ... を使うと「今はこれの気分」と具体的に言えます。普段と違う選択をしたときの「なんとなく変えてみた」にそのまま使えます。",
          },
        ],
      },
      {
        heading: "根拠のない予感や直感の「なんとなく」",
        intro: "理由はうまく説明できないけれど、なんとなく良さそう・起きそう、という感覚には feeling を使います。",
        items: [
          {
            title: "路地裏の小さな店を選んだとき",
            lines: [["Why are we walking ten extra minutes to this tiny corner diner?", "なんでわざわざ10分も余計に歩いて、この小さい角のダイナー行くの？"], ["I just have a feeling about it.", "なんかここ、いい予感がして。"], ["Based on the flickering neon sign?", "チカチカしてるネオンサインだけを見て？"], ["Exactly. Great pancakes always hide behind questionable signs.", "そう。おいしいパンケーキは怪しい看板の奥にあるんだよ。"]],
            save: "I just have a feeling about it.",
            note: "have a feeling about ... は、根拠はないけれどピンとくる予感を表します。文脈次第で「なんとなく良さそう」にも「なんとなく嫌な予感がする」にも振れるのが面白いところです。",
          },
        ],
      },
    ],
  },
];
