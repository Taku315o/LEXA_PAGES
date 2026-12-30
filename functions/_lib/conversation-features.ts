import { socialEnglish } from "./social-english.ts";
import type { LabArticle } from "./articles-types.ts";
import type { UsageProfile } from "./corpus-types.ts";

export type Feature = Pick<LabArticle,
  "slug" | "title" | "primaryIntentQuery" | "category" | "articleType" |
  "description" | "eyebrow" | "leadAnswer" | "closing" | "expressionGuide" | "readingMinutes" |
  "deckId" | "relatedPhraseSlugs" | "relatedArticleSlugs" | "sources"
> & {
  sections: {
    heading: string;
    intro: string;
    items: { title: string; lines: [string, string][]; save?: string; note: string }[];
  }[];
};

export function conversationArticles(DECKS: Record<"everyday" | "connectors" | "drama", string>): LabArticle[] {
  return [...features(DECKS), ...socialEnglish(DECKS)].map(({ sections, ...meta }) => {
    const internet = meta.category === "internet_culture" || meta.slug === "not-me-doing";
    const usage: UsageProfile = {
      register: internet ? ["slang_internet"] : ["casual"],
      medium: internet ? ["social", "chat"] : ["spoken", "chat"],
      tone: meta.category === "humor" ? "humorous" : "neutral",
      goal: internet ? "receptive_only" : "active_use",
      evidence: ["crafted_dialogue"],
    };
    return {
      ...meta,
      languagePair: "en-ja",
      portfolioTier: internet ? "cultural_trend" : "evergreen_practical",
      publishedAt: "2026-12-29",
      updatedAt: "2026-12-29",
      author: { name: "LEXA リアル英語" },
      sourceCredit: "掲載した会話・例文は学習用の作例です。",
      featuredTerms: [meta.eyebrow],
      blocks: sections.map(({ heading, intro, items }, i) => ({
        kind: "pattern_showcase",
        id: `section-${i + 1}`,
        heading,
        intro,
        items: items.map(({ title, lines, save, note }, k) => ({
          id: `example-${i + 1}-${k + 1}`,
          patternTitle: title,
          mechanism: heading,
          term: save ?? lines[lines.length - 1][0],
          story: { turns: lines.map(([en, ja]) => ({ en, ja })) },
          usage,
          note,
        })),
      })),
    };
  });
}

const features = (DECKS: Record<"everyday" | "connectors" | "drama", string>): Feature[] => [
  {
    slug: "english-comebacks",
    title: "英語でツッコミを入れるには？友達との会話で使える気の利いた返し30選",
    primaryIntentQuery: "英語 ツッコミ",
    category: "humor",
    articleType: "pragmatics",
    description: "英語で友達に軽くツッコミを入れたい場面で使える自然な返しを30個紹介。言い訳や自慢、うっかりミスなど6つの場面別に短い会話例で解説します。",
    eyebrow: "No way. / Nice try. / Classic you.",
    leadAnswer: "友達のちょっとした自慢や苦しい言い訳、うっかりミスに英語で軽くツッコミを入れたいとき、長い文を作る必要はありません。No way.やNice try.のように短い一言をトーンで使い分けるだけで、会話のテンポがぐっと良くなります。この記事では6つの場面別に30表現を紹介します。",
    closing: "英語のツッコミは、長い言い回しよりも短い一言と声のトーンがカギになります。まずは返しやすそうな表現を2〜3個選び、親しい相手との雑談で試してみてください。",
    readingMinutes: 11,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["are-you-kidding-me", "come-on"],
    relatedArticleSlugs: ["friendly-banter", "deadpan"],
    sources: [
      { label: "Cambridge Dictionary — comeback", url: "https://dictionary.cambridge.org/dictionary/english/comeback" },
      { label: "Cambridge Dictionary — banter", url: "https://dictionary.cambridge.org/dictionary/english/banter" },
    ],
    sections: [
      {
        heading: "うそや大げさな話にツッコむ",
        intro: "友達が話を盛っていたり、信じられない出来事を打ち明けたりしたときは、まず短い驚きや疑いの言葉で返すのが自然です。声のトーンを明るくすればきつく聞こえず、冗談交じりのツッコミとしてそのまま会話をつなげられます。",
        items: [
          {
            title: "信じられない話に返す",
            lines: [["I ran a marathon this morning.", "今朝マラソンを走ってきたんだ。"], ["No way.", "うそでしょ。"]],
            note: "ありえないという驚きをストレートに出す一言です。語尾を上げると「本当に？」と確認する響き、下げると「絶対うそだ」と呆れる響きになります。",
          },
          {
            title: "話を盛っている相手に返す",
            lines: [["I only ate one cookie.", "クッキーは1枚しか食べてないよ。"], ["Come on.", "またまた。"]],
            note: "「いい加減にしてよ」「冗談でしょ」と軽くたしなめる表現です。笑いながら言うと、相手を責めずに話を盛っているとツッコめます。",
          },
          {
            title: "本気かどうか聞き返す",
            lines: [["I left my passport at home.", "パスポートを家に忘れてきた。"], ["Seriously?", "本気で言ってるの？"]],
            note: "相手の言葉をそのまま受け止めきれないときの返しです。疑問のイントネーションで短く言うと、驚きとツッコミを同時に伝えられます。",
          },
          {
            title: "冗談でしょと笑い飛ばす",
            lines: [["We just missed the last train.", "ちょうど終電を逃しちゃった。"], ["You're kidding me.", "冗談でしょ。"]],
            note: "kidは「からかう」という意味の動詞です。「うそだと言ってよ」と現実を受け入れがたい場面や、信じがたい報告への返しに合います。",
          },
          {
            title: "あからさまな強がりを流す",
            lines: [["I'll go to bed early tonight.", "今夜は早く寝るつもりだよ。"], ["Yeah, right.", "はいはい、そうだね。"]],
            note: "字面は同意ですが、棒読みや少し呆れた口調で言うと「どうせうそでしょ」という皮肉になります。心から賛成するときとはトーンを変えます。",
          },
        ],
      },
      {
        heading: "言い訳やごまかしを見抜いてツッコむ",
        intro: "見え透いた言い訳や、とぼけて逃げようとする相手には、真正面から責めずに軽く茶化す一言が役立ちます。お見通しだよというニュアンスを短く伝えることで、場の空気を悪くせずに笑いながらツッコミを入れられます。",
        items: [
          {
            title: "苦しい言い訳をかわす",
            lines: [["I left my wallet in my other bag.", "別のバッグに財布を忘れちゃって。"], ["Nice try.", "そうはいかないよ。"]],
            note: "直訳は「いい試みだ」ですが、相手のごまかしや企みを見抜いたときに「うまく逃げようとしたね」と返す表現です。",
          },
          {
            title: "怪しい主張を軽く疑う",
            lines: [["I cleaned my room before leaving.", "出かける前に部屋を片づけたよ。"], ["Sure you did.", "どうだか怪しいね。"]],
            note: "相手の発言をいったん肯定する形を取りつつ、「本当かな」と疑う皮肉な返しです。前の文に合わせてdidをwillなどに変えて使えます。",
          },
          {
            title: "とぼける相手に釘を刺す",
            lines: [["Who ate the last slice of cake?", "ケーキの最後の1切れ、誰が食べたんだろう？"], ["Don't play dumb.", "とぼけないでよ。"]],
            note: "play dumbは「知らないふりをする」という意味です。明らかに本人が原因なのにしらばっくれている相手にそのまま使えます。",
          },
          {
            title: "見え透いた言い訳を茶化す",
            lines: [["My cat turned off my alarm.", "猫が目覚ましを止めちゃったんだ。"], ["Good one.", "うまいこと言うね。"]],
            note: "本来は「面白い冗談だね」と褒める表現ですが、苦しい言い訳に対して「面白い作り話だね」と軽くツッコむ使い方もできます。",
          },
          {
            title: "言い訳をきっぱり否定する",
            lines: [["I was just resting my eyes.", "ちょっと目を休めていただけだよ。"], ["Not buying it.", "それは信じないよ。"]],
            note: "buyは「買う」だけでなく、話や言い訳を「鵜呑みにする」という意味でも使います。I'mを省いて短く言うと口語らしいテンポになります。",
          },
        ],
      },
      {
        heading: "当たり前や今さらな一言にツッコむ",
        intro: "わざわざ言うまでもない感想や、手遅れになってからのアドバイスには、少し皮肉を効かせた返しがぴったりです。真顔より軽く笑いながら言うと角が立ちにくく、友達同士ならではのテンポよいやり取りになります。",
        items: [
          {
            title: "当たり前の感想にツッコむ",
            lines: [["It's really hot outside today.", "今日、外めちゃくちゃ暑いね。"], ["You think?", "そりゃそうでしょ。"]],
            note: "直訳は「そう思う？」ですが、見ればわかることを言われたときに「言われなくてもわかるよ」と軽く皮肉る返しです。",
          },
          {
            title: "大げさに驚いてみせる",
            lines: [["This fresh soup is super hot.", "作りたてのスープ、すごく熱いね。"], ["You don't say.", "へえ、それは初耳だね。"]],
            note: "わざと驚いたふりをして「当たり前でしょ」と返す表現です。語尾を上げずに淡々と言うと、冗談交じりの皮肉として伝わります。",
          },
          {
            title: "遅すぎる行動をいじる",
            lines: [["I finally replied to your message.", "やっとメッセージに返信したよ。"], ["Better late than never.", "遅いけど、来ないよりましだね。"]],
            note: "「遅れてもやらないよりよい」ということわざ由来の表現です。返信や到着が遅れた相手に、軽くチクリと言いつつ受け入れるときに使えます。",
          },
          {
            title: "今さらの助言にツッコむ",
            lines: [["Oh, that door doesn't open.", "あ、そのドア開かないんだよ。"], ["Now you tell me.", "それを今言うの？"]],
            note: "Nowを文頭に出して強調することで、「もっと早く教えてよ」という気持ちを表します。すでに失敗した直後のやり取りにぴったりです。",
          },
          {
            title: "棚に上げた発言に返す",
            lines: [["You're always running late.", "いつも時間に遅れるよね。"], ["Look who's talking.", "どの口が言うの。"]],
            note: "「誰が言っているのか見てみろ」が直訳で、同じ欠点を持つ相手から注意されたときに「人のこと言えないでしょ」と返す表現です。",
          },
        ],
      },
      {
        heading: "ズレた発言や空気の読めなさにツッコむ",
        intro: "話の論点がズレていたり、急に脈絡のない一言が飛び出したりしたときは、会話を軌道修正する短いツッコミが便利です。どこがおかしいのかを長々と説明せず、一言で止めるだけで相手にもすぐ意図が伝わります。",
        items: [
          {
            title: "論点のズレを指摘する",
            lines: [["At least the movie was free.", "せめて映画は無料だったじゃん。"], ["That's not the point.", "そこが問題じゃないでしょ。"]],
            note: "pointは「話の要点」を指します。本題から外れたフォローや言い返しをされたときに、「そういう話じゃない」と話を戻せます。",
          },
          {
            title: "唐突な話題にツッコむ",
            lines: [["Do penguins have knees?", "ペンギンってひざあるのかな？"], ["Where did that come from?", "なんで急にその話？"]],
            note: "「それはどこから出てきたの？」という直訳から、脈絡のない質問や発言に対して「急すぎるよ」とツッコむときに使います。",
          },
          {
            title: "予想外の一言を聞き止める",
            lines: [["I put salt in my coffee.", "コーヒーに塩を入れちゃった。"], ["Wait, what?", "ちょっと待って、どういうこと？"]],
            note: "聞き間違いかと思うような意外な発言をされた瞬間の反応です。Waitで話を止め、whatで驚きを示すシンプルな組み合わせです。",
          },
          {
            title: "空気の読めなさをたしなめる",
            lines: [["So, did you fail the driving test?", "それで、運転免許の試験落ちたの？"], ["Read the room.", "空気読んでよ。"]],
            note: "その場の雰囲気を「読む」という表現は英語でも同じ発想です。今は触れないほうがいい話題を出されたときに短く制止できます。",
          },
          {
            title: "傷口に触れる冗談を止める",
            lines: [["Your team really blew that lead.", "君の推しチーム、大逆転されたね。"], ["Too soon.", "今それを言うのは早いよ。"]],
            note: "まだ気持ちの整理がついていない失敗や負けをいじられたときに、「まだ笑い話にできないよ」と軽く止める一言です。",
          },
        ],
      },
      {
        heading: "自慢や調子に乗った発言をいじる",
        intro: "少し得意げな発言や、根拠のない自信満々の宣言には、軽くブレーキをかける一言があると会話が弾みます。相手を強く否定するのではなく、はいはいと言わんばかりにいじるトーンを意識すると親しみやすく響きます。",
        items: [
          {
            title: "勝手な一般化を止める",
            lines: [["Everyone loves waking up at five.", "みんな朝5時起きが好きだよね。"], ["Speak for yourself.", "それは君だけでしょ。"]],
            note: "「自分のことだけ話して」が直訳です。みんなそうだと言われたときに、「私は違うよ」と線を引くツッコミとして使えます。",
          },
          {
            title: "調子に乗る相手を落ち着かせる",
            lines: [["I'm basically a pro chef now.", "もうプロ並みの料理人になったよ。"], ["Easy there.", "ちょっと落ち着きなよ。"]],
            note: "相手が勢いづきすぎているときにブレーキをかける表現です。言いすぎや自慢を笑いながらいなす場面にもそのまま使えます。",
          },
          {
            title: "うぬぼれを軽くいじる",
            lines: [["She totally smiled at me.", "彼女、完全に僕を見て笑ったよ。"], ["Don't flatter yourself.", "うぬぼれないでよ。"]],
            note: "flatterは「おだてる」という動詞で、flatter yourselfは「自分で自分を買いかぶる」意味になります。勘違い気味の自慢に効く一言です。",
          },
          {
            title: "高すぎる目標を茶化す",
            lines: [["I'll finish this whole book tonight.", "今夜中にこの本を全部読み切るよ。"], ["Keep dreaming.", "夢でも見てなよ。"]],
            note: "直訳は「夢を見続けて」で、実現しそうにない宣言に対して「そうなるといいね」と冗談っぽく返す表現です。",
          },
          {
            title: "あからさまな自慢に一言返す",
            lines: [["I got a hundred without studying.", "勉強しないで100点取っちゃった。"], ["Show-off.", "また自慢して。"]],
            note: "show offは「見せびらかす」という句動詞、名詞のShow-offは「自慢屋・目立ちたがり」を指します。笑顔で言えば親しみのあるいじりになります。",
          },
        ],
      },
      {
        heading: "うっかりミスや天然な行動にツッコむ",
        intro: "忘れ物やちょっとしたドジなど、思わず笑ってしまう失敗には、呆れつつも親しみを込めたツッコミが合います。相手の人柄を知っているからこそ言える短い表現を覚えておくと、失敗談も楽しい雑談に変えられます。",
        items: [
          {
            title: "いつものドジにツッコむ",
            lines: [["I locked my keys inside again.", "また鍵を中に閉じ込めちゃった。"], ["Classic you.", "いかにも君らしいね。"]],
            note: "classicは「いかにも典型的な」という意味で使います。名前を入れてClassic Ken.のようにすると、親しみがより伝わります。",
          },
          {
            title: "うっかりミスを皮肉る",
            lines: [["I spilled coffee on my shirt.", "シャツにコーヒーこぼしちゃった。"], ["Way to go.", "やっちゃったね。"]],
            note: "本来は「よくやった」と褒める表現ですが、失敗した相手に少し呆れた口調で言うと「やってくれたね」という皮肉なツッコミになります。",
          },
          {
            title: "謎の行動に呆れて聞く",
            lines: [["I wore white shoes in the rain.", "雨の日に白い靴を履いてきちゃった。"], ["What were you thinking?", "何考えてたの？"]],
            note: "相手の判断が理解できないときに理由を聞く形です。真剣に怒るときだけでなく、親しい相手のうっかり行動に笑ってツッコむ場面にも合います。",
          },
          {
            title: "その人だけの珍行動をいじる",
            lines: [["I got lost inside our own office.", "自分の会社の中で迷子になった。"], ["Only you.", "そんなの君だけだよ。"]],
            note: "Only you could do that.（それができるのは君だけだ）を短くした形です。ありえないうっかりミスを笑って受け止める一言になります。",
          },
          {
            title: "おかしな行動にお手上げと返す",
            lines: [["I looked for my glasses while wearing them.", "かけたままメガネを探してた。"], ["I can't with you.", "もう君にはお手上げだよ。"]],
            note: "I can't deal with you.（もう相手しきれない）のdealを省いた口語表現です。呆れながらも面白がっているニュアンスが出ます。",
          },
        ],
      },
    ],
  },
  {
    slug: "keep-conversation-going",
    title: "英語で会話が盛り上がらない人へ｜質問ばかりを卒業する7つの方法",
    primaryIntentQuery: "英語 会話 盛り上げる",
    category: "pragmatics",
    articleType: "situational",
    description: "話は続くのにお互い少し退屈な英会話から抜け出す7つの方法。相手が思わず身を乗り出す一言の拾い方や、話しやすい聞き手の返し方を会話例で紹介します。",
    eyebrow: "Wait, back up. You can't just skip past that.",
    leadAnswer: "「How was it?（どうだった？）」「Pretty good.（よかったよ）」で止まる会話は、続いていてもお互い少し退屈です。大事なのは質問を減らすことより、相手がつい身を乗り出す瞬間を見つけること。友達同士の雑談が自然に盛り上がる7つの聞き方と返し方を紹介します。",
    closing: "会話が盛り上がらないのは、面白いネタが足りないからとは限りません。相手の声が一瞬明るくなった言葉に立ち止まったり、自分の小さなこだわりをひとつ出してみたりするだけで、同じ相手との雑談でも手触りが変わります。次に話すときは、無難な質問を1つだけ「そこ詳しく」に置き換えてみてください。",
    readingMinutes: 8,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["by-the-way", "what-kind-of"],
    relatedArticleSlugs: ["interview-small-talk", "what-do-you-do"],
    sources: [
      { label: "British Council — Keeping a conversation going", url: "https://learnenglish.britishcouncil.org/free-resources/speaking/b1/keeping-conversation-going" },
    ],
    expressionGuide: {
      scenes: ["さりげない面白い一言を拾うとき", "無難な感想から一番の場面を聞くとき", "相手の好きなことや技を見せてもらうとき", "建前なしの正直な感想を聞くとき", "奪いかけた話を相手に戻すとき", "ツッコミ歓迎の小さなこだわりを出すとき", "反応が薄い話題を気持ちよく変えるとき"],
      alternatives: [
        ["話の途中で気になった言葉を拾うとき", "Hold on, say more about that.", "ちょっと待って、そこもう少し詳しく。"],
        ["一番忘れられない場面を聞くとき", "What's one moment you won't forget?", "これだけは忘れられないって場面ある？"],
        ["おすすめの曲や動画をその場でかけてもらうとき", "Put it on—I want to hear it.", "今流してよ、聴いてみたい。"],
        ["お世辞抜きの感想を引き出すとき", "Give me the unfiltered version.", "オブラートに包まない本音を聞かせて。"],
        ["脱線した話を相手に戻すとき", "Go on, I didn't mean to cut you off.", "続けて、話遮るつもりじゃなかったんだ。"],
        ["ちょっとしたこだわりの話題を振るとき", "Tell me if this is weird, but...", "変だったら言ってほしいんだけどさ…"],
        ["空気を変えて別の話に移るとき", "Total subject change, but...", "まったく別の話になるんだけどさ…"],
      ],
    },
    sections: [
      {
        heading: "相手が身を乗り出す瞬間を逃さない",
        intro: "会話が平坦なときでも、相手の言葉の端には面白そうな種が混ざっています。全体の要約で終わらせず、熱が動きそうな一点を捕まえるだけでやり取りの勢いが変わります。",
        items: [
          {
            title: "さらっと出た一言で話を止める",
            lines: [["So, how was your Sunday?", "それで、日曜はどうだった？"], ["Pretty dull. Laundry, groceries, and I almost fought a guy over the last garlic bagel.", "かなり地味。洗濯して買い物して、最後のガーリックベーグルをめぐって知らない男の人と揉めかけた。"], ["Wait, back up. You can't just skip past that.", "ちょっと待って、今の戻して。そこスルーできないでしょ。"], ["We both reached for the tongs at the exact same second, and neither of us blinked.", "まったく同じ瞬間にトングに手が伸びて、お互い一歩も引かなかったんだよね。"], ["Please tell me you walked out with it.", "お願いだから勝ち取ったって言って。"], ["Of course I did. Tasted even better knowing I earned it.", "もちろん。勝ち取ったって思うと余計おいしかったわ。"]],
            save: "Wait, back up. You can't just skip past that.",
            note: "back upは「今のところまで話を戻して」の意味。相手が本題のつもりでなくこぼした一言ほど、止めると楽しそうに話してくれます。",
          },
          {
            title: "全体の感想ではなく一番の場面を聞く",
            lines: [["You're back from your cousin's wedding! How did it go?", "いとこの結婚式から帰ってきたんだね！どうだった？"], ["Really nice. Great venue, good food, pretty standard.", "すごくよかったよ。会場もきれいでご飯もおいしくて、まあ定番な感じ。"], ["Okay, but what was the highlight?", "なるほど。で、一番のハイライトは？"], ["My uncle tried to do a surprise dance and ripped his pants on the first move.", "おじさんがサプライズダンスを始めようとして、一発目の動きでズボンが裂けたこと。"], ["No! Did he stop?", "うそでしょ！そこでやめたの？"], ["Not even for a second. He just tied a jacket around his waist and kept going.", "一秒も止まらなかったよ。腰にジャケット巻いてそのまま踊り切ってた。"]],
            save: "Okay, but what was the highlight?",
            note: "",
          },
        ],
      },
      {
        heading: "相手が気持ちよく話せる聞き手になる",
        intro: "質問そのものが悪いのではなく、相手が話しにくい聞き方になっているだけのことも多いものです。実演を頼んだり、本音を出していい合図を送ったりすると、相手の人柄が自然に見えてきます。",
        items: [
          {
            title: "好きなことや得意技をその場で見せてもらう",
            lines: [["You've been spinning that coin for ten minutes. What's the trick?", "さっきから10分くらいそのコインいじってるよね。何の技なの？"], ["A knuckle roll. I watched one magician video and now I can't stop.", "指の関節の上で転がすやつ。マジシャンの動画を1本見たら止まらなくなって。"], ["Show me how you do it.", "どうやってやるのか見せてよ。"], ["Okay, don't blink. You flip it across each finger like this, and—yep, straight under the chair.", "いいよ、まばたきするなよ。指をこう順番に渡らせて……はい、イスの下に直行。"], ["Try again. I want to see one clean run.", "もう一回やって。きれいに決まるところが見たい。"], ["Fair warning, we might be here until closing time.", "先に言っとくけど、閉店までかかるかもしれないよ。"]],
            save: "Show me how you do it.",
            note: "",
          },
          {
            title: "建前を外して本音を言いやすくする",
            lines: [["Didn't you go see that new sci-fi movie everyone's talking about?", "みんなが話題にしてるあの新作SF映画、観に行ったんじゃなかった？"], ["Yeah, I went on Friday. The visuals were definitely cool.", "うん、金曜に行ったよ。映像はたしかにすごかった。"], ["Be honest—was it actually worth the hype?", "正直なところ、そこまで騒ぐほどだった？"], ["Since you asked, I had no idea what was happening for the last forty minutes.", "聞かれたから言うけど、最後の40分なにが起きてるのかさっぱりわからなかった。"], ["Thank you. I thought it was just me.", "ありがとう。自分だけかと思ってたよ。"], ["Everyone walked out looking super serious, like we were all pretending to get it.", "みんなわかったふりをして、妙に真剣な顔で劇場を出てきてたよ。"]],
            save: "Be honest—was it actually worth the hype?",
            note: "worth the hypeは「評判どおりの価値がある」という意味。先にBe honestを添えると、社交辞令を抜きにして本音を話していい合図になります。",
          },
          {
            title: "自分の話に逸れたらすぐ相手に戻す",
            lines: [["I stepped out in my slippers to grab a delivery, and the door clicked shut behind me.", "宅配を取ろうとスリッパで外に出たら、後ろでドアがカチャッと閉まっちゃって。"], ["Oh, I did that in the rain once and waited two hours.", "うわ、私も雨の日にやって2時間待ったことあるよ。"], ["In the rain? Okay, that's way worse.", "雨の日に？そっちのほうがよっぽど悲惨じゃん。"], ["Sorry, I hijacked your story. Keep going.", "ごめん、話奪っちゃったね。続けて。"], ["I had no phone, so I knocked on my neighbor's door in dinosaur socks. We're weirdly close now.", "スマホもなかったから、恐竜柄の靴下のまま隣の部屋をノックしてさ。おかげで今妙に仲いいんだよね。"]],
            save: "Sorry, I hijacked your story. Keep going.",
            note: "hijackには「話を横取りする」という意味もあります。つい自分の体験を挟んでしまったとき、短く謝って戻すだけで聞き手の印象がぐっと良くなります。",
          },
        ],
      },
      {
        heading: "空気が止まりかけたら自分から流れを変える",
        intro: "どんなに聞き上手でも、お互いの熱が乗らない話題はあります。無理に引っ張り続けるより、ちょっとした本音を差し出したり、気持ちよく話題を切り替えたりするほうが場は軽くなります。",
        items: [
          {
            title: "意見が割れそうな小さなこだわりを打ち明ける",
            lines: [["Unpopular opinion, I actually kind of love airplane food.", "共感されないと思うけど、私、機内食けっこう好きなんだよね。"], ["Wait, seriously? Even the mystery pasta?", "え、本気で言ってる？あの謎のパスタも？"], ["Especially the little plastic tray with the tiny butter packet. It feels like a set.", "特にあの小さいトレイとミニサイズのバター。なんかセット感があってワクワクする。"], ["Okay, I'll give you the tiny butter. The rest is still questionable.", "まあミニバターだけは認めるわ。あとはまだ怪しいけど。"], ["Next time we fly together, you know where to pass your tray.", "今度一緒に飛行機に乗ったら、トレイの渡し先はわかってるね。"]],
            save: "Unpopular opinion, I actually kind of love airplane food.",
            note: "頭にUnpopular opinion,（少数派かもだけど）を置くと、相手に「反論しても大丈夫」と伝わり、軽い議論に広がりやすくなります。",
          },
          {
            title: "反応が薄いと感じたら気持ちよく話題を切り替える",
            lines: [["My whole week has just been back-to-back budget meetings.", "今週ずっと予算会議の連続でさ。"], ["Oof, yeah. Sounds draining.", "うわ、それは疲れそうだね。"], ["Anyway, enough about work. What's the best random thing you bought lately?", "まあ仕事の話はこのへんにして、最近つい買っちゃって一番よかったものある？"], ["A tiny mug warmer for my desk. I thought it was silly, and now I guard it with my life.", "デスク用の小さいマグウォーマー。最初はばかばかしいと思ったのに、今や命がけで守ってるよ。"], ["Does it actually keep things hot?", "それ本当にずっと熱いの？"], ["Too hot. I burned my tongue twice yesterday and I still have zero regrets.", "熱すぎるくらい。昨日2回も舌やけどしたけど、後悔はゼロだね。"]],
            save: "Anyway, enough about work. What's the best random thing you bought lately?",
            note: "enough about 〜（〜の話はもう十分）のあとに軽めの質問を1つ続けると、気まずさを残さず次の話題へ移れます。",
          },
        ],
      },
    ],
  },
  {
    slug: "cook-slang",
    title: "Cooked、Let him cook、Who let him cook? の意味と使い分け",
    primaryIntentQuery: "cooked スラング・let him cook 意味",
    category: "internet_culture",
    articleType: "culture",
    description: "Cooked、Let him cook、Who let him cook? の違いを解説。料理の原義とスラングの区別、皮肉の文脈が学べます。",
    eyebrow: "Let him cook",
    leadAnswer: "料理と関係ない会話で I'm cooked や Let him cook と耳にしたら、スラングの合図です。be cooked は「もう終わりだ」、Let him cook は「口を出さず任せよう」、Who let him cook? は失敗への皮肉なツッコミを表します。原義との違いと使い分けを整理します。",
    closing: "cook を使った表現は、主語・be動詞の有無・場面の3つを押さえると一気に整理できます。まずは料理の原義かスラングかを見分け、友人とのカジュアルな会話から少しずつ取り入れてみてください。",
    readingMinutes: 6,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["be-done", "lock-in"],
    relatedArticleSlugs: ["bro-meaning", "not-me-doing"],
    sources: [
      { label: "Dictionary.com — Let him cook", url: "https://www.dictionary.com/culture/slang/let-him-cook" },
      { label: "The Daily Dot — Cooked", url: "https://dailydot.com/scrolling-in-the-deep-youre-cooked" },
    ],
    sections: [
      {
        heading: "料理の原義とスラングの cooked を見分ける",
        intro: "cooked は本来、食材に火が通って調理が終わった状態を表します。ところが主語が人や状況になると、一気に「もうダメだ」「詰んだ」というスラングへ変わります。料理の話かピンチの話かを主語と文脈から見分けるのが最初のポイントです。",
        items: [
          {
            title: "食材に火が通ったか確認する料理の原義",
            lines: [["Can I turn off the stove now?", "もうコンロの火を止めていい？"], ["Cut into the thickest part of the chicken first.", "先に鶏肉の一番厚いところを切って確認してみて。"], ["Yeah, it's completely cooked through.", "うん、中までしっかり火が通ってるよ。"]],
            note: "主語が食材や料理のとき、cooked は「加熱されている・火が通っている」という本来の意味になります。cooked through と through を添えると「中までしっかり火が通った」と具体的に伝えられ、生焼けの undercooked や生の raw と対比して使えます。食事や調理の場面では、スラングではなく文字通りの状態として受け取るのが自然です。",
          },
          {
            title: "締め切りや失敗で「もう終わった」と言う",
            lines: [["Wait, isn't the report due at five today?", "待って、あのレポートって今日の5時締め切りじゃなかった？"], ["No way, I thought it was tomorrow morning.", "うそでしょ、明日の朝までだと思ってた。"], ["I haven't even opened the file—I'm cooked.", "ファイルすら開いてないのに、もう終わったよ。"]],
            note: "主語が I や we などの人になり、be動詞と結びついた be cooked は「万事休すだ」「完全に詰んだ」というネガティブなスラングに変わります。締め切りに間に合わないときや大きなミスをしたときなど、挽回が難しい状況を軽く嘆く場面に合います。くだけた口語表現なので、上司への報告など改まった場ではなく友人や同僚との会話で使いましょう。",
          },
        ],
      },
      {
        heading: "任せて見守る Let him cook と肯定の cook",
        intro: "be cooked がネガティブな状態を表すのに対し、動詞の cook 単体は「見事な腕前を発揮する」「いいアイデアを形にする」という前向きな意味を持ちます。誰かの勢いを邪魔せず見守る表現と、結果を出した相手を称える言い方を見ていきましょう。",
        items: [
          {
            title: "いい流れの相手に口を出さず見守る",
            lines: [["Should we stop Leo? That slide layout looks pretty bold.", "レオを止めたほうがいいかな。あのスライドの配置、だいぶ攻めてるよ。"], ["Hold on, look how clean the final chart is turning out.", "ちょっと待って、最後のグラフがすごく見やすく仕上がってきてるよ。"], ["Okay, fair enough—let him cook.", "たしかに。ここは口を出さず任せてみよう。"]],
            note: "Let him cook は直訳すると「彼に料理をさせろ」ですが、会話では「いいものを作りそうだから邪魔せずやらせておこう」「このまま見守ろう」という意味になります。料理人が腕を振るう姿に重ねた比喩で、相手への期待や信頼がこもっています。相手に合わせて Let her cook や Let them cook に変えられ、自分で引き受けて自信を見せたいときは Let me cook とも言えます。",
          },
          {
            title: "見事な仕上がりを能動の cooked でほめる",
            lines: [["Did you see the poster Maya made for the music night?", "音楽イベントのためにマヤが作ったポスター見た？"], ["Yeah, the colors and fonts fit the mood right away.", "うん、色使いもフォントも雰囲気にぴったりだったね。"], ["She really cooked with that design.", "あのデザイン、本当にいい仕事したよね。"]],
            note: "be動詞をつけない主語 + cooked は過去形の動詞として働き、「見事にやり遂げた」「最高のものを作り上げた」という称賛になります。たとえば You're cooked は「もう終わりだ」というピンチの表現ですが、be動詞を抜いた You cooked は「最高だったね」と真逆のほめ言葉になります。with 〜 を続けると「〜で素晴らしい成果を出した」と対象をはっきり示せます。",
          },
        ],
      },
      {
        heading: "皮肉やツッコミに変わる Who let him cook?",
        intro: "前向きな Let him cook を疑問文にした Who let him cook? は、結果がひどい場面で使うと一気に皮肉へ転じます。「誰がこんなことを許したんだ」とツッコむ文脈と、さらに踏み込んで冗談めかして止める言い回しを確認しましょう。",
        items: [
          {
            title: "ひどい案や迷走にツッコむ皮肉の疑問文",
            lines: [["Our manager just moved the weekly meeting to six in the morning.", "マネージャー、週次ミーティングを朝6時に変更したらしいよ。"], ["Are you kidding? Nobody is going to be awake for that.", "冗談でしょ？そんな時間に起きてる人いないよ。"], ["Who let him cook?", "いったい誰があの人に任せたんだよ。"]],
            note: "Let him cook が「うまくやりそうだから任せよう」という期待を前提にしているため、明らかに失敗した案や理解しがたい判断に対して Who let him cook? と尋ねると、「誰がこいつにやらせたんだ」「なぜ誰も止めなかったんだ」という皮肉になります。直前にうまくいっていない事実が共有されていることが皮肉として伝わる条件です。相手をからかうニュアンスがあるため、親しい間柄で使い、本人に直接ぶつけて傷つけないよう注意しましょう。",
          },
          {
            title: "やりすぎた結果を笑って止める言い回し",
            lines: [["Look at the road trip plan Ken sent—ten cities in two days.", "ケンが送ってきたドライブ旅行の計画見てよ。2日で10都市だって。"], ["That's basically eighteen hours of driving without stopping.", "それ、ほぼ休憩なしで18時間運転する計算じゃん。"], ["Please, never let him cook again.", "お願いだから、もう二度と彼に計画を任せないで。"]],
            note: "Who let him cook? と同じ皮肉の流れで、無謀な計画や突飛なアイデアを見たあとに「もう二度とこの人にやらせるな」と冗談めかしてツッコむのが Never let him cook again です。なお、Who let him cook? 自体は結果が予想以上に素晴らしい場面で驚きの称賛として響くこともあり、皮肉か称賛かは直前の出来事と声のトーンで決まります。本気の叱責ではなく場を和ませる言い回しなので、気心の知れた相手に軽く使うのが自然です。",
          },
        ],
      },
    ],
  },
  {
    slug: "friendly-banter",
    title: "英語で友達をいじるには？仲良くなるためのBanter入門",
    primaryIntentQuery: "英語 いじる・banter 意味",
    category: "humor",
    articleType: "pragmatics",
    description: "英語で友達を軽くいじる「banter」の表現6選を会話例つきで紹介。返し方や言いすぎた時の謝り方、境界線の伝え方までわかりやすく解説します。",
    eyebrow: "Friendly banter",
    leadAnswer: "待ち合わせに遅れた友達を軽くからかったり、小さな失敗を笑い合ったりする悪意のない軽口は英語で「banter（バンター）」と呼ばれます。親しくなるコツは、その場の小さな出来事を笑顔でツッコみ、相手が嫌がる話題は避けること。この記事では、使いやすい軽口と返し方、言いすぎたときの謝り方や境界線の伝え方を紹介します。",
    closing: "バンターは相手を笑わせるためのコミュニケーションなので、相手の表情を見ながら軽やかに楽しむのが一番です。まずは身近なツッコミや返し方から一つ試して、もし行き過ぎたらすぐ謝る姿勢を大切にしながら、友達との会話をもっと楽しんでみてください。",
    readingMinutes: 7,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["im-sorry", "come-on"],
    relatedArticleSlugs: ["english-comebacks", "english-humor-patterns"],
    sources: [
      { label: "Cambridge Dictionary — banter", url: "https://dictionary.cambridge.org/dictionary/english/banter" },
    ],
    sections: [
      {
        heading: "まずはここから！軽くいじるときの基本フレーズ",
        intro: "バンターを始めるときは、容姿や性格ではなく、遅刻やその場のちょっとした出来事など誰でも笑えるネタを選ぶのが基本です。言い方がきつくならないよう、笑顔や明るいトーンを添えることで「親しみを込めたツッコミ」として自然に伝わります。",
        items: [
          {
            title: "遅刻や久しぶりの登場を軽くいじる",
            lines: [["Sorry I'm late! I couldn't find my keys anywhere.", "遅れてごめん！鍵がどこにも見当たらなくて。"], ["Well, look who finally decided to show up!", "おっ、ようやくお出ましだね！"]],
            note: "「Look who finally decided to show up!」は直訳すると「ついに現れることに決めたのが誰か見てごらん」となり、遅れてきた友達や久しぶりに行事へ参加した人を迎えるときの軽いいじり表現です。show up は「姿を見せる・現れる」という意味で、finally decided to を挟むことで「やっと来てくれたね」という愛嬌のある大げささが出ます。文頭の Well, は「おや・さて」と一拍置く役割があり、笑顔で明るく言えば歓迎の気持ちが伝わります。本気で怒っている場面で真顔のまま言うと皮肉に聞こえるため、遅刻が許される親しい間柄で、声のトーンを弾ませて使うのがポイントです。",
          },
          {
            title: "ちょっとした自慢や出来栄えにツッコむ",
            lines: [["Ta-da! I drew a quick portrait of you on this napkin.", "じゃーん！このナプキンに君の似顔絵をさっと描いたよ。"], ["Wait, why is my head shaped like a potato?", "ちょっと待って、なんで僕の頭じゃがいもみたいな形なの？"], ["Hey, I'm a budding artist. Give me some credit.", "おい、駆け出しのアーティストなんだから少しは認めてよ。"], ["Yeah, don't quit your day job.", "うん、とりあえず本業は辞めないでおきなよ。"]],
            note: "「Don't quit your day job.」は「本業は辞めない方がいいよ」という意味で、相手のちょっとした絵や歌、料理、ジョークなどに対して「それだけで食べていくのは無理そうだね」と笑いながらツッコむ代表的な軽口です。day job は生活を支える本業を指し、趣味や余興の腕前をからかう形で使われます。ただし、相手が本気で努力している夢や仕事に対して言うと単なる否定になってしまうため、本人も半分冗談で披露している軽い場面に限定するのが安全です。文頭に Yeah, や Haha, を添えると、からかいの柔らかいニュアンスがより伝わりやすくなります。",
          },
        ],
      },
      {
        heading: "いじられたときの返し方と冗談のフォロー",
        intro: "バンターは一方的にからかうのではなく、やり取りのテンポを楽しむコミュニケーションです。相手が少し本気にしそうなら冗談だとすぐ伝え、逆に自分がからかわれたらユーモアを交えて言い返すと、場が和んで会話が弾みます。",
        items: [
          {
            title: "冗談だと伝えて場をなごませる",
            lines: [["Wait, you didn't tell everyone about my karaoke video, did you?", "ちょっと、僕のカラオケ動画のこと、みんなに話してないよね？"], ["Oh, I already sent it to the group chat.", "ああ、もうグループチャットに送っておいたよ。"], ["No way! Delete it right now!", "うそでしょ！今すぐ消してよ！"], ["Relax, I'm just messing with you.", "落ち着いて、ちょっとからかっただけだよ。"]],
            note: "「I'm just messing with you.」は「ちょっとからかっただけだよ」とネタばらしをするときの表現です。mess with は「ちょっかいを出す・ふざけて困らせる」というニュアンスがあり、相手を少し焦らせるような軽いドッキリや冗談のあとにぴったり合います。似た表現に I'm just kidding.（ただの冗談だよ）や I'm just pulling your leg.（からかってるだけだよ）がありますが、前者は言葉の冗談全般に幅広く使え、後者は嘘や作り話で相手を引っ掛けたときに向きます。相手が本当に困り始める前に、Relax, を添えて早めに種明かしをするのがバンターを楽しむコツです。",
          },
          {
            title: "からかわれたときにノリよく言い返す",
            lines: [["You still haven't packed for tomorrow's trip?", "明日の旅行の荷造り、まだ終わってないの？"], ["Didn't you pack at midnight before our last trip?", "前回の旅行のとき、真夜中に荷造りしてたの誰だっけ？"], ["That was a one-time thing. You're always unorganized.", "あれは一回だけだよ。君はいつも計画性がないんだから。"], ["You're one to talk!", "どの口が言うの！"]],
            note: "「You're one to talk!」は「あなたに言われたくないよ」「どの口が言うの！」とユーモアを交えて言い返すときの表現です。直訳すると「話す立場にいる人だね」となりますが、実際には「人のことは言えないでしょ」という逆説的なツッコミとして機能します。自分が欠点を指摘されたときに、相手にも同じような一面があるとわかっている場面で使うと会話が盛り上がります。もう少しあっさり切り返したいときは Speak for yourself.（自分のことだけ言いなよ）も便利ですが、You're one to talk! の方が笑顔でツッコむ軽口らしい響きになります。",
          },
        ],
      },
      {
        heading: "いじりすぎたときの謝り方と境界線の伝え方",
        intro: "冗談のつもりでも、相手の体調や状況によっては予想以上に傷つけてしまうことがあります。気まずい空気を残さないためには、やりすぎたと気づいた瞬間に素直に謝ること、そして自分が笑えない話題についてははっきり境界線を伝えることが大切です。",
        items: [
          {
            title: "度を越してしまったときに素直に謝る",
            lines: [["Hey, you got really quiet after my joke about your presentation.", "ねえ、プレゼンの冗談を言ったあと、急に静かになっちゃったね。"], ["Yeah, I actually stayed up all night working on it, so it kind of stung.", "うん、実はあれ徹夜で作ったから、ちょっとグサッときたんだよね。"], ["Sorry, I took that too far.", "ごめん、ちょっと言いすぎたよ。"]],
            note: "「Sorry, I took that too far.」は「ごめん、ちょっとやりすぎたよ」と自分の軽口が行き過ぎたことを素直に認める謝罪表現です。take something too far は「度を越す・やりすぎる」という意味で、悪気はなかったけれど結果として相手を傷つけてしまった場面にそのまま使えます。ここで「冗談だったのに」「気にしすぎだよ」と言い訳を重ねると関係が悪化しやすいため、まずはシンプルに謝るのが大切です。さらに深いラインを越えてしまったと感じたときは Sorry, I crossed the line.（ごめん、一線を越えたよ）と言い換えると、反省の気持ちがよりはっきり伝わります。",
          },
          {
            title: "笑えない話題の境界線をはっきり伝える",
            lines: [["Still no luck with the job hunt? Maybe you should start selling lemonade.", "まだ就活うまくいってないの？レモネードでも売ってみたら？"], ["I'm really stressed about it right now.", "今、そのことで本当に参ってるんだ。"], ["Oh come on, I'm only trying to lighten the mood.", "まあまあ、場を明るくしようとしただけだって。"], ["Hey, let's not joke about that.", "ねえ、そのことは冗談にしないで。"]],
            note: "「Hey, let's not joke about that.」は「ねえ、そのことは冗談にしないで」と、笑えない話題に対して落ち着いて境界線を引く表現です。let's not を使うことで、相手を強く責め立てずに「その話はなしにしよう」と明確なストップをかけられます。仕事や学業の悩み、家族、外見、お金などは本人にとって敏感なテーマになりやすく、親しい間柄でもバンターの境界線になりがちです。もう少し控えめに伝えたいなら I'd rather not joke about that.（そのことは冗談にされたくないな）、さらに明確に線を引くなら That's off-limits for me.（それは自分の中でNGなんだ）と使い分けられます。",
          },
        ],
      },
    ],
  },
  {
    slug: "everyday-english-50",
    title: "日本人が意外と言えない日常英語50選｜充電・チャージ・割り勘・寝落ち",
    primaryIntentQuery: "日常英語 フレーズ",
    category: "everyday_life",
    articleType: "situational",
    description: "スマホの充電やICカードのチャージ、割り勘、寝落ちなど、日本語では毎日使うのに英語でとっさに出てこない日常表現50選を場面別に紹介します。",
    eyebrow: "My phone is dying",
    leadAnswer: "「充電が切れそう」「ICカードをチャージしたい」「割り勘にしよう」「寝落ちした」は、My phone is dying、top up my card、split the bill、fell asleepと身近な語で言えます。とっさに出てこない日常英語50個を5場面で紹介します。",
    closing: "日常でよく使う一言ほど、直訳ではなく英語なりの定番パターンがあります。まずは今日使いそうな2〜3個から口に出して、少しずつ自分の言い回しを増やしてみてください。",
    readingMinutes: 11,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["get-up", "clean-up"],
    relatedArticleSlugs: ["split-the-bill", "fell-asleep"],
    sources: [
      { label: "Cambridge Dictionary — top up card", url: "https://dictionary.cambridge.org/dictionary/english/top-up-card" },
      { label: "Cambridge Dictionary — fall asleep", url: "https://dictionary.cambridge.org/dictionary/english/fall-asleep" },
    ],
    sections: [
      {
        heading: "スマホ・家電・ネットまわりの英語",
        intro: "スマホや充電まわりの言葉はカタカナ語が多いため、そのまま英語にすると通じないことがあります。電池切れやWi-Fi、スクショなど、画面を見ながら毎日口にする10個の言い方をまとめました。",
        items: [
          {
            title: "充電が切れそう",
            lines: [["My phone is dying.", "スマホの充電が切れそう。"]],
            note: "My battery is low.でも通じますが、残りわずかで焦っている感じはdyingが自然です。",
          },
          {
            title: "充電が切れた",
            lines: [["My battery is completely dead.", "電池が完全に切れた。"]],
            note: "電源が落ちたスマホや家電にはdeadやdiedを使います。",
          },
          {
            title: "スマホを充電する",
            lines: [["I need to charge my phone.", "スマホを充電しないと。"]],
            note: "chargeは電気を蓄える意味で、充電器はchargerと言います。",
          },
          {
            title: "モバイルバッテリーを借りる",
            lines: [["Can I borrow your power bank?", "モバイルバッテリー借りてもいい？"]],
            note: "mobile batteryは和製英語です。power bankかportable chargerを使います。",
          },
          {
            title: "コンセントを探す",
            lines: [["Is there an outlet nearby?", "近くにコンセントはありますか？"]],
            note: "consentは「同意」の意味になります。アメリカではoutlet、イギリスではsocketと言います。",
          },
          {
            title: "電波が悪い",
            lines: [["I have bad reception here.", "ここは電波が悪い。"]],
            note: "携帯の電波にはsignalも使えます。",
          },
          {
            title: "Wi-Fiがつながらない",
            lines: [["The Wi-Fi isn't working.", "Wi-Fiがつながらない。"]],
            note: "機械やネットが不調なときはnot workingで幅広く伝えられます。",
          },
          {
            title: "画面をスクショする",
            lines: [["Let me take a screenshot.", "画面をスクショするね。"]],
            note: "写真を「撮る」と同じく動詞はtakeを使います。",
          },
          {
            title: "既読スルーされた",
            lines: [["He left me on read.", "彼に既読スルーされた。"]],
            note: "ここでのreadは過去分詞で「レッド」と発音し、既読のまま放置された状態を表します。",
          },
          {
            title: "画面がフリーズした",
            lines: [["My screen froze.", "画面が固まった。"]],
            note: "",
          },
        ],
      },
      {
        heading: "移動・交通・ICカードまわりの英語",
        intro: "電車やバスの移動中、特にICカードのチャージは英語のchargeと意味がずれるため注意が必要です。改札や乗り換え、渋滞など、外出先でそのまま使える10個の表現を整理しました。",
        items: [
          {
            title: "ICカードにチャージする",
            lines: [["I need to top up my transit card.", "ICカードにチャージしないと。"]],
            note: "chargeは「料金を請求する」意味になるため、残高の追加はtop upやreload、add money toを使います。",
          },
          {
            title: "残高が足りない",
            lines: [["I don't have enough balance on my card.", "カードの残高が足りない。"]],
            note: "balanceは口座や電子マネーに残っている金額を指します。",
          },
          {
            title: "改札で引っかかった",
            lines: [["My card didn't go through at the gate.", "改札でカードが通らなかった。"]],
            note: "go throughは決済や改札を無事に通過する意味で使います。",
          },
          {
            title: "降りる駅を乗り過ごした",
            lines: [["I went past my stop.", "降りる駅を乗り過ごした。"]],
            note: "I missed my stop.も同じく電車やバスの乗り過ごしに使えます。",
          },
          {
            title: "次の駅で乗り換える",
            lines: [["We have to transfer at the next station.", "次の駅で乗り換えないといけない。"]],
            note: "イギリスではchange trainsと言うことも多いです。",
          },
          {
            title: "終電を逃した",
            lines: [["I missed the last train.", "終電を逃した。"]],
            note: "",
          },
          {
            title: "電車が遅延している",
            lines: [["The train is delayed by ten minutes.", "電車が10分遅れている。"]],
            note: "",
          },
          {
            title: "渋滞にはまった",
            lines: [["I'm stuck in traffic.", "渋滞にはまっている。"]],
            note: "be stuck inで「抜け出せずに止まっている」状態を表します。",
          },
          {
            title: "曲がる道を間違えた",
            lines: [["I took a wrong turn.", "曲がる道を間違えた。"]],
            note: "運転中でも徒歩でも使える表現です。",
          },
          {
            title: "遠回りする",
            lines: [["Let's take a detour.", "遠回りしよう。"]],
            note: "工事や渋滞を避けて迂回するときに使います。",
          },
        ],
      },
      {
        heading: "会計・食事・買い物まわりの英語",
        intro: "レストランでの割り勘やおごり、カフェでの持ち帰りなど、お金や注文にまつわる一言は相手との距離感にも関わります。店先や友人との食事で迷わず使える10個の表現をまとめました。",
        items: [
          {
            title: "割り勘にする",
            lines: [["Let's split the bill.", "割り勘にしよう。"]],
            note: "アメリカではbillの代わりにcheckも使います。",
          },
          {
            title: "今日は私のおごり",
            lines: [["It's on me today.", "今日は私のおごりだよ。"]],
            note: "My treat.も同じ意味でカジュアルに使えます。",
          },
          {
            title: "ひとまず立て替えておく",
            lines: [["I'll cover you for now.", "ひとまず立て替えておくね。"]],
            note: "後で返してもらう前提で、その場の支払いを代わりにするニュアンスです。",
          },
          {
            title: "別々で会計する",
            lines: [["Can we pay separately?", "別々で会計できますか？"]],
            note: "伝票を分けてほしいときはSeparate checks, please.とも言えます。",
          },
          {
            title: "レジ袋をもらう",
            lines: [["Could I get a bag, please?", "袋をいただけますか？"]],
            note: "",
          },
          {
            title: "持ち帰りにする",
            lines: [["I'll take this to go.", "これを持ち帰りでお願いします。"]],
            note: "イギリスやオーストラリアではtakeawayを使います。",
          },
          {
            title: "食べ残しを持ち帰る",
            lines: [["Can I get a box for the leftovers?", "残った料理を入れる箱をもらえますか？"]],
            note: "leftoversは食べ残しの料理を指す複数形の名詞です。",
          },
          {
            title: "ちょうど払う",
            lines: [["I have exact change.", "ちょうどあります。"]],
            note: "お釣りが出ないぴったりのお金を出すときの決まり文句です。",
          },
          {
            title: "お腹がいっぱい",
            lines: [["I'm stuffed.", "もうお腹いっぱい。"]],
            note: "I'm full.よりもさらに満腹でこれ以上入らない感じが出ます。",
          },
          {
            title: "賞味期限が切れている",
            lines: [["This milk is expired.", "この牛乳、賞味期限が切れてる。"]],
            note: "食品だけでなくクーポンやカードの期限切れにも使えます。",
          },
        ],
      },
      {
        heading: "睡眠・体調・家事まわりの英語",
        intro: "寝落ちや二度寝、洗濯物を干すといった家の中の動作は、教科書で習う機会が少ない分野です。暮らしの雑談でそのまま口に出せる10個のフレーズを押さえておきましょう。",
        items: [
          {
            title: "ソファで寝落ちした",
            lines: [["I accidentally fell asleep on the couch.", "うっかりソファで寝落ちしちゃった。"]],
            note: "疲れ切って倒れるように眠るならpass out、うとうと眠るならdoze offも合います。",
          },
          {
            title: "寝坊した",
            lines: [["I overslept this morning.", "今朝は寝坊した。"]],
            note: "",
          },
          {
            title: "二度寝した",
            lines: [["I went back to sleep after my alarm went off.", "目覚ましが鳴ったあと二度寝した。"]],
            note: "英語には二度寝の一語がないため、go back to sleepで動作をそのまま言います。",
          },
          {
            title: "徹夜した",
            lines: [["I pulled an all-nighter.", "徹夜した。"]],
            note: "勉強や仕事で一晩中起きていたときの定番表現です。",
          },
          {
            title: "寝違えた",
            lines: [["I slept wrong and hurt my neck.", "寝違えて首が痛い。"]],
            note: "I woke up with a stiff neck.もよく使います。",
          },
          {
            title: "鼻が詰まっている",
            lines: [["My nose is stuffy.", "鼻が詰まっている。"]],
            note: "鼻水が出るときはrunny noseと言います。",
          },
          {
            title: "筋肉痛になった",
            lines: [["My legs are sore.", "脚が筋肉痛だ。"]],
            note: "痛い部位とbe soreを組み合わせるだけで筋肉痛を表せます。",
          },
          {
            title: "洗濯物を干す",
            lines: [["I need to hang out the laundry.", "洗濯物を干さないと。"]],
            note: "室内干しならhang up the laundryも自然です。",
          },
          {
            title: "洗い物をする",
            lines: [["I'll do the dishes.", "私が洗い物をしておくね。"]],
            note: "wash the dishesでも通じますが、家事全般にはdoがよく使われます。",
          },
          {
            title: "ゴミを出す",
            lines: [["Don't forget to take out the trash.", "ゴミを出すのを忘れないでね。"]],
            note: "イギリスではtrashの代わりにrubbishを使います。",
          },
        ],
      },
      {
        heading: "予定・人間関係・会話まわりの英語",
        intro: "ドタキャンやネタバレ、気が合うといった友達同士の言葉ほど、直訳ではうまく伝わりません。日々のやり取りや予定調整をスムーズにしてくれる10個の表現を最後にまとめました。",
        items: [
          {
            title: "ドタキャンされた",
            lines: [["She bailed on me at the last minute.", "彼女に直前でドタキャンされた。"]],
            note: "cancel at the last minuteより口語的で、約束をすっぽかされた響きがあります。",
          },
          {
            title: "ネタバレしないで",
            lines: [["No spoilers, please.", "ネタバレはやめてね。"]],
            note: "",
          },
          {
            title: "気が合う",
            lines: [["We really click.", "私たちすごく気が合うんだ。"]],
            note: "カチッと噛み合うイメージから、波長が合って意気投合する様子を表します。",
          },
          {
            title: "ど忘れした",
            lines: [["It slipped my mind.", "うっかりど忘れした。"]],
            note: "頭からすっと抜け落ちたニュアンスで、約束や名前を忘れたときに使えます。",
          },
          {
            title: "話が脱線した",
            lines: [["We got sidetracked.", "話が脱線しちゃった。"]],
            note: "雑談で本題からそれたときにも、仕事中に別の作業へ気が散ったときにも使えます。",
          },
          {
            title: "予定を合わせる",
            lines: [["Let's figure out a time that works for both of us.", "お互いの都合がいい時間を決めよう。"]],
            note: "work for＋人で「〜にとって都合がよい」という意味になります。",
          },
          {
            title: "間に合いそうにない",
            lines: [["I don't think I'll make it in time.", "時間通りに間に合いそうにない。"]],
            note: "make itは予定の場所や時刻にたどり着くときの定番表現です。",
          },
          {
            title: "気を遣わなくてよかったのに",
            lines: [["You didn't have to.", "気を遣わなくてよかったのに。"]],
            note: "お土産をもらったり親切にされたりしたとき、感謝を込めつつ遠慮を示す一言です。",
          },
          {
            title: "ちょっと待ってて",
            lines: [["Hang on a second.", "ちょっと待ってて。"]],
            note: "Wait a minute.より柔らかく、電話でも対面でも使いやすい表現です。",
          },
          {
            title: "また連絡するね",
            lines: [["I'll keep you posted.", "また状況を連絡するね。"]],
            note: "進捗や続報を知らせるときの言い回しです。単なる別れの挨拶ならTalk to you later.を使います。",
          },
        ],
      },
    ],
  },
  {
    slug: "interview-small-talk",
    title: "英会話が面接みたいになる理由｜質問しなくても会話が続く7つの技術",
    primaryIntentQuery: "英会話 会話 続かない",
    category: "pragmatics",
    articleType: "pragmatics",
    description: "英会話が面接みたいになる原因は情報収集になりすぎること。解釈を乗せる、誇張するなど、質問なしでも英語の雑談が弾む7つの技術を会話例で紹介します。",
    eyebrow: "Conversation isn't an interview.",
    leadAnswer: "「I slept all weekend.（週末ずっと寝てた）」に「Were you tired?（疲れてたの？）」と返してばかりでは、会話が面接のようになります。原因は、雑談を情報収集だと思っていること。視点や遊び心を少し足せば、質問なしでもやり取りは弾みます。その7つの技術を見ていきましょう。",
    closing: "英会話は、正しい情報を過不足なくやり取りする場だけではありません。目の前の出来事をどう見るか、どう面白がるかを少し共有するだけで、同じ英語でもやり取りの景色は大きく変わります。まずは次の雑談で、質問を1つ減らして自分のひとことを乗せてみてください。",
    readingMinutes: 6,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["lock-in", "talk-about"],
    relatedArticleSlugs: ["english-comebacks", "english-humor-patterns"],
    sources: [
      { label: "British Council — Keeping a conversation going", url: "https://learnenglish.britishcouncil.org/free-resources/speaking/b1/keeping-conversation-going" },
      { label: "The Second City — Improv 1 (Yes, And)", url: "https://www.secondcity.com/classes/toronto/core-intros/improv-1-tor" },
    ],
    expressionGuide: {
      scenes: ["勝手な解釈を冗談っぽく返すとき", "日常の小さな気づきを語るとき", "相手の癖を大げさにいじるとき", "真剣すぎる仕草を実況するとき", "相手の妄想に条件を足して乗るとき", "前の宣言と違う行動を茶化すとき", "急な贅沢に軽くツッコむとき"],
      alternatives: [
        ["話が急に大きくなったとき", "That escalated quickly.", "急に話が大きくなったな"],
        ["開始早々に失敗したとき", "Strong start.", "幸先いいスタートだね"],
        ["相手が無謀な作戦を始めたとき", "Bold strategy.", "ずいぶん大胆な作戦だね"],
        ["理解不能な行動を見たとき", "I have questions.", "いろいろ聞きたいことがあるんだが"],
        ["悪い誘惑をしてくる友達に", "You're a terrible influence.", "ほんと悪い影響を与えるね"],
        ["相手の意外な過去が出たとき", "The lore deepens.", "設定がさらに深まってきたね"],
        ["状況が一気に好転したとき", "We're so back.", "完全に流れが戻ってきたね"],
      ],
      note: "The lore deepens. や We're so back. のようにネット文化寄りの砕けた表現も含まれるため、まずは気心の知れた友人同士の会話から試すのがおすすめです。",
    },
    sections: [
      {
        heading: "質問する代わりに、勝手な解釈を乗せる",
        intro: "相手の発言に質問で返すと、聞く側と答える側の役割が固定されがちです。代わりに自分なりの解釈や言い換えを軽く乗せてみると、相手もそのイメージに乗って返しやすくなります。",
        items: [
          {
            title: "週末ずっと寝ていた友達への返し",
            lines: [["I slept all weekend.", "週末ずっと寝てたよ。"], ["So you were basically hibernating.", "つまり冬眠してたわけね。"], ["Pretty much. I only left my bed for snacks.", "まあそんな感じ。おやつを取りに行くときだけ起きた。"], ["Respect. That's honestly impressive.", "尊敬するわ。それ逆にすごいよ。"], ["I'm already planning a sequel for next weekend.", "来週末の続編ももう計画中だから。"]],
            save: "So you were basically hibernating.",
            note: "「So you ...（つまり〜ってことね）」や「basically（要するに）」を頭につけると、ちょっとした決めつけも冗談めいた響きになります。相手の答えを無理に聞き出さなくても、自分なりの言い換えをポンと投げるだけで、相手から自然と続きが出てきます。",
          },
        ],
      },
      {
        heading: "無難な感想ではなく、自分の観察を話す",
        intro: "「おいしい」「優しい」といった無難な感想だけでは、そこから話が広がりにくくなります。自分が日ごろ感じている小さな違和感や、妙に好きな瞬間をそのまま言葉にすると、相手も「わかる」「そこ？」と反応しやすくなります。",
        items: [
          {
            title: "日本の好きなところを聞かれたとき",
            lines: [["What do you like most about living in Japan?", "日本に住んでいて一番好きなところはどこ？"], ["There's something comforting about being able to get a decent meal at 2 a.m. from a convenience store.", "深夜2時でもコンビニでまともな食事が手に入るのって、なんか安心するんだよね。"], ["Oh, completely. The egg sandwiches alone have saved me so many times.", "あー、めちゃくちゃわかる。たまごサンドだけで何回救われたことか。"], ["Right? And you can pay your bills right next to the fried chicken.", "だよね。しかも唐揚げのすぐ横で公共料金まで払えるし。"], ["Honestly, convenience stores here run half the country.", "正直、日本のコンビニってこの国の半分くらい支えてるよ。"]],
            save: "There's something comforting about being able to get a decent meal at 2 a.m. from a convenience store.",
            note: "「There's something + 形容詞 + about ...（〜って、なんだか〇〇なんだよね）」は、ちょっとした自分の感覚を切り出すのに便利な型です。comforting（安心する）のほか、funny（おかしい）やsatisfying（気持ちいい）に変えるだけでも、感想が一気に自分の言葉になります。",
          },
        ],
      },
      {
        heading: "相手の発言に乗っかって、わざと誇張する",
        intro: "気の利いたジョークをゼロからひねり出す必要はありません。相手が口にした気持ちや癖をいったんそのまま受け入れて、少し大げさに膨らませるだけで、会話にテンポと笑いが生まれます。",
        items: [
          {
            title: "コーヒー好きを自覚している友達との雑談",
            lines: [["I think I'm addicted to coffee. This is already my fourth cup today.", "コーヒー依存症かも。今日もう4杯目なんだけど。"], ["At this point, coffee is your emergency contact.", "もはやコーヒーが君の緊急連絡先だね。"], ["Honestly, my barista knows more about my week than my family does.", "正直、家族よりバリスタのほうが今週の私のことを知ってるよ。"], ["I hope they at least send you a holiday card.", "せめて年末にグリーティングカードくらい届くといいね。"], ["If they don't, I'm switching cafés.", "届かなかったら別のカフェに乗り換えるわ。"]],
            save: "At this point, coffee is your emergency contact.",
            note: "「At this point, ...（ここまで来ると、もう〜だよ）」は誇張を乗せるときの合図として使いやすい言い回しです。相手を否定せず「そこまで行ってるならもう〇〇だね」と乗る形なので、からかいが強くなりすぎません。ただし、相手が本当に悩んでいる話ではなく、軽い自虐や愚痴に使うのが基本です。",
          },
        ],
      },
      {
        heading: "目の前の状況を別の世界観で実況する",
        intro: "新しい話題が思いつかなくても、目の前にいる相手のちょっとした仕草がそのままネタになります。黙り込んでいる姿やメニューを眺める様子を、ゲームやスポーツ、会議などの言葉に置き換えて軽く実況すると、場の空気が一気にほぐれます。",
        items: [
          {
            title: "カフェでメニューを真剣に悩む友達を実況する",
            lines: [["Don't bother him yet. He's locked in.", "まだ話しかけないで。完全に集中モード入ってるから。"], ["He's just reading the lunch menu.", "ランチメニュー読んでるだけじゃん。"], ["Look at that posture. He's running the numbers.", "あの姿勢を見てよ。本気で試算してる顔だよ。"], ["And now he's frozen. Bro is buffering.", "あ、固まった。完全に読み込み中だわ。"], ["Give him a second. This is clearly a major life decision.", "ちょっと待ってあげよう。明らかに人生の重大決断だから。"]],
            save: "Don't bother him yet. He's locked in.",
            note: "locked inはもともと試合や作業に極端に集中している状態を指す言葉で、メニュー選びのような些細な場面に使うと一気に実況っぽくなります。相手が急に熱く語り始めたら「Here comes the TED Talk.（さあTEDトークが始まるぞ）」、妙な行動を始めたら「New character unlocked.（新キャラ解放された）」のように、身近な文脈を借りるだけで会話のネタが増えます。",
          },
        ],
      },
      {
        heading: "相手が作った設定に乗っかって広げる",
        intro: "「こうなったら面白いのに」という他愛ない妄想が出たとき、「でも現実的には無理だよね」と正論で返すと会話はそこで止まります。相手の設定を壊さず、そこに自分のルールを1つ足して乗っかると、二人だけの小さな世界観が自然に広がっていきます。",
        items: [
          {
            title: "仕事終わりに現実逃避の計画を語る",
            lines: [["We should quit our jobs and open a beach bar.", "仕事辞めてビーチバーを開こうよ。"], ["I'm in. But we're only open when we feel like it.", "賛成。ただし気が向いたときだけ営業ね。"], ["So basically twice a month.", "じゃあ実質、月2回くらいか。"], ["Finally, a sustainable business model.", "ようやく持続可能なビジネスモデルが見つかったね。"], ["We'll put a sign on the door that just says maybe tomorrow.", "ドアには「たぶん明日やります」って張り紙だけ出しとこう。"], ["Five-star reviews guaranteed.", "星5つのレビューは確実だな。"]],
            save: "I'm in. But we're only open when we feel like it.",
            note: "最初の一言は「I'm in.（乗ったよ）」や「Deal.（決まりだね）」のように短く賛成するだけで十分です。そのあとに「But ...（ただし〜）」と少しわがままな条件を1つ足すと、相手も次のアイデアを返しやすくなります。",
          },
        ],
      },
      {
        heading: "前に話した話題をあとから拾い直す",
        intro: "その場限りの冗談よりも、前に交わした何気ない発言を別のタイミングで拾い直すほうが、ぐっと距離が縮まります。「ちゃんと覚えていてくれた」という感覚と、言行のズレへの軽いツッコミが同時に伝わるからです。",
        items: [
          {
            title: "朝に健康宣言した友達が夕方バーガーを食べているとき",
            lines: [["So, how's the wellness journey going?", "それで、健康への旅は順調ですか？"], ["Look, this burger has lettuce on it. That basically counts as a salad.", "ほら、このバーガーにはレタスが入ってるし。実質サラダみたいなもんでしょ。"], ["You swore off fast food at nine this morning.", "今朝9時にファストフード絶ちを宣言してたのに。"], ["That was morning me. Evening me is a completely different person.", "あれは朝の自分だから。夕方の自分はまったくの別人なんだよ。"], ["Got it. I'll check back in with tomorrow morning's version.", "了解。また明日の朝の自分に確認するわ。"]],
            save: "So, how's the wellness journey going?",
            note: "過去の話題を拾うときは、「You said ...（〜って言ってたよね）」と事実をそのまま突きつけるより、wellness journey（健康への旅）のように少し大げさな名前をつけると、責めている感じが出にくくなります。相手が笑って言い訳しやすい軽いネタを選ぶのがポイントです。",
          },
        ],
      },
      {
        heading: "即興に頼らず、使い回せる定番の反応を持っておく",
        intro: "英語で気の利いた返しをするたびに、一から言葉を考える必要はありません。状況に合わせて反射的に出せる定番のリアクションを手札として持っておくだけで、会話のテンポはぐっと良くなります。",
        items: [
          {
            title: "急な贅沢にツッコミを入れる",
            lines: [["Want to book a last-minute weekend trip to Okinawa?", "今週末、急に沖縄旅行でも予約しない？"], ["In this economy?", "このご時世に？"], ["Fair point. How about a really good ramen place instead?", "確かに。じゃあ代わりにすごくおいしいラーメン屋は？"], ["Much better. My bank account thanks you.", "そっちのほうがずっといい。口座も感謝してるよ。"], ["See, I can be responsible when I try.", "ほら、やれば堅実な判断もできるんだよ。"]],
            save: "In this economy?",
            note: "",
          },
        ],
      },
    ],
  },
  {
    slug: "bro-meaning",
    title: "なぜ英語圏の人は文の最初にBroをつけるのか？",
    primaryIntentQuery: "bro 意味 使い方",
    category: "internet_culture",
    articleType: "culture",
    description: "英語の文頭に置かれるBroには、相手への呼びかけと三人称主語の2つの働きがあります。コンマの有無や動詞の形のnl違いを6つの会話例で解説します。",
    eyebrow: "Bro, wait / Bro really...",
    leadAnswer: "海外の動画コメント欄や友人同士の会話で、文の最初に「Bro」とつく表現を見て疑問に思ったことはありませんか。文頭のBroには、相手に「おい」と呼びかける働きと、対象を「この人」と三人称の主語にして実況する働きの2つがあります。コンマの有無と続く動詞の形を見れば、違いがすぐつかめます。",
    closing: "文頭のBroは「相手への呼びかけ」か「三人称の主語」かで働きが大きく変わります。動画のコメントや会話で見かけたら、コンマと動詞の形に注目してニュアンスの違いを楽しんでみてください。",
    readingMinutes: 6,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["you-guys", "be-like"],
    relatedArticleSlugs: ["cook-slang", "aura-points"],
    sources: [
      { label: "Cambridge Dictionary — bro", url: "https://dictionary.cambridge.org/dictionary/english/bro" },
      { label: "モチタン英語辞典 — bro", url: "https://motitown.com/vocabulary/topics/vocabulary/brother-slang-expressions/" },
    ],
    sections: [
      {
        heading: "呼びかけの「Bro,」で会話の距離を縮める",
        intro: "会話の最初に「Bro,」とコンマつきで置く形は、目の前の相手への呼びかけです。もともとbrotherの省略形ですが、血縁に関係なく親しい相手へ「おい」「なあ」と声をかける合図として使われます。本題の前に一言添えることで、驚きや共感といった感情の温度を伝えられます。",
        items: [
          {
            title: "驚きやツッコミの最初に置く呼びかけ",
            lines: [["I just bought concert tickets without checking the date.", "日付を確認せずにコンサートのチケットを買っちゃった。"], ["Wait, isn't that the same weekend as your exam?", "待って、それテストと同じ週末じゃない？"], ["Even worse, it's the night before.", "もっとまずくて、前日の夜なんだよね。"], ["Bro, what were you thinking?", "おい、何を考えてたんだよ？"]],
            note: "文頭の「Bro,」のあとにコンマがある形は、目の前の相手への呼びかけです。日本語の「おい」「ちょっと」にあたり、本題の「what were you thinking?（何を考えてたの？）」を言う前に、驚きや呆れた気持ちを伝えるクッションの役割を果たします。発音でもBroのあとに軽く間を置くと、親しい間柄でのツッコミらしい自然なリズムになります。",
          },
          {
            title: "共感や仲間意識を強める呼びかけ",
            lines: [["I've been staring at this spreadsheet for three hours.", "この表をもう3時間も睨み続けてるよ。"], ["Same here, my eyes are completely done.", "こっちも同じ、もう目が限界だよ。"], ["Want to grab coffee and take ten?", "コーヒー買って10分休憩しない？"], ["Bro, you just read my mind.", "うわ、まさに今同じこと考えてた。"]],
            note: "呼びかけの「Bro,」はツッコミだけでなく、強い共感やうれしさを伝える場面でも活躍します。単に「You just read my mind.（今ちょうど同じことを考えてた）」と言うより、文頭に「Bro,」を添えることで「さすがわかってるね」という仲間意識がぐっと強まります。気心の知れた友人同士であれば、相手の性別を問わず使われる点も押さえておくと会話が聞き取りやすくなります。",
          },
        ],
      },
      {
        heading: "コメント欄で主語になる「Bro」は三人称の実況",
        intro: "動画のコメント欄などでコンマなしに「Bro ...」と始まるとき、Broは呼びかけではなく「この人」「こいつ」にあたる三人称の主語になります。HeやSheの代わりに置くことで、少し引いた目線から相手の行動を面白がって実況するような、軽妙なツッコミの響きが生まれます。",
        items: [
          {
            title: "意外な行動をそのまま実況する言い方",
            lines: [["Look at this clip of a cat opening a sliding door.", "引き戸を開ける猫の動画、ちょっと見てよ。"], ["Wait, did it check if anyone was watching first?", "待って、誰か見てないか先に確認しなかった？"], ["Bro really looked both ways before sneaking into the kitchen.", "こいつ、キッチンに忍び込む前にちゃんと左右確認してるんだけど。"]],
            note: "コンマなしで「Bro」の直後に動詞の「looked」が続くため、これは呼びかけではなく三人称の主語です。動画の中の猫を「こいつ」と呼んで行動を実況している形で、「really」を挟むことで「わざわざ本当に〜してるよ」という面白がるニュアンスが加わります。人物に限らず、動物やゲームのキャラクターなど行動が印象的な対象にもそのまま使えます。",
          },
          {
            title: "勘違いや思い込みをからかう三単現の形",
            lines: [["Did you see Sam bring three suitcases for a two-day trip?", "サムが1泊2日の旅行にスーツケースを3つ持ってきたの見た？"], ["Yeah, he even packed a portable espresso maker.", "うん、携帯用のエスプレッソメーカーまで詰めてたよ。"], ["Bro thinks he's moving to Paris for a year.", "あいつ、1年間パリに引っ越すつもりでいるな。"]],
            note: "主語が三人称単数の扱いになるため、現在形の動詞は「Bro think」ではなく「Bro thinks」と三単現のsがつきます。目の前の相手ではなく第三者の行動を客観的に描写する形で、「本人は〜のつもりらしい」と軽くからかうときにぴったりです。動画のコメント欄では、画面に映る人物に対して「Bro thinks he's...」と一言だけ書き込むスタイルも見られます。",
          },
        ],
      },
      {
        heading: "呼びかけと主語の見分け方と使い分けのコツ",
        intro: "2つの用法を聞き分けたり自分で使ったりするには、文頭のコンマと直後に続く動詞の形に注目するのが近道です。呼びかけならBroのあとで一度息を切って相手に向かい、主語ならそのまま三人称の動詞をつなげます。距離感の近い表現なので、相手との関係性も見極めましょう。",
        items: [
          {
            title: "目の前の相手をあえて三人称でいじる表現",
            lines: [["Are you really wearing sunglasses inside the cafe?", "カフェの中で本当にサングラスをかけてるの？"], ["The lights in here are super bright, okay?", "ここの照明がすごくまぶしいんだよ、いいだろ。"], ["Bro is acting like he's dodging paparazzi.", "パパラッチから逃げてるみたいな振る舞いしてるんだけど。"]],
            note: "目の前にいる友人に対しても、あえて「Bro is...」と三人称の主語にして実況風にいじることがあります。「Bro, you're acting like...（おい、〜みたいだぞ）」と直接呼びかけるより、少し離れたナレーターのように描写することで冗談っぽさが増します。文字でも会話でも、Broの直後に間を置かず「is」や「has」などの三人称動詞が続いていれば主語だと判断できます。",
          },
          {
            title: "命令文の前に置く呼びかけと避けたい場面",
            lines: [["I'm thinking about adding peanut butter to my ramen.", "ラーメンにピーナッツバターを入れてみようかと思ってるんだ。"], ["You're joking, right?", "冗談だよね？"], ["Bro, hear me out before you judge.", "なあ、決めつける前に最後まで聞いてくれよ。"]],
            note: "命令文の「hear me out（最後まで聞いて）」の前にコンマつきで置く「Bro,」は、呼びかけの用法です。主語ではなく相手に直接話しかけているため、動詞は三単現のsがつかない原形の「hear」になります。なお、Broはとてもくだけた言葉なので、職場の上司や初対面の相手には使わず、丁寧に話を聞いてほしいときはBroを外して「Hear me out for a second.」などに切り替えるのが安全です。",
          },
        ],
      },
    ],
  },
  {
    slug: "spoken-ellipsis",
    title: "英語の省略表現20選｜教科書通りじゃないのに、なぜ通じる？",
    primaryIntentQuery: "英語 省略表現",
    category: "spoken_grammar",
    articleType: "expression",
    description: "英語の会話で主語や助動詞を省いても意味が通じる理由を解説。相づちや短い質問など、その場で使える省略表現20選を、省略前の形つきで紹介します。",
    eyebrow: "Ready to go?",
    leadAnswer: "出発前に「Ready to go?」、提案に「Sounds good.」。主語もbe動詞もないのに英語の会話でそのまま通じるのは、目の前の状況や直前の発言から誰の何の話かがすでに共有されているからです。元の形さえ押さえれば、省略表現は聞き取りやすく自分でも使えるようになります。",
    closing: "英語の省略表現は、文法を崩しているのではなく、相手と共有できている言葉を省いて要点を残した形です。聞き慣れない短い一言に出会ったら「前に何が隠れているか」を思い浮かべてみてください。元の文と結びつけて覚えると、聞き取りやすくなり会話でも自然に口から出てくるようになります。",
    readingMinutes: 10,
    deckId: DECKS.connectors,
    relatedPhraseSlugs: ["be-back", "got-it"],
    relatedArticleSlugs: ["everyday-english-50", "because-noun"],
    sources: [
      { label: "Cambridge Grammar — Ellipsis", url: "https://dictionary.cambridge.org/grammar/british-grammar/ellipsis" },
    ],
    sections: [
      {
        heading: "主語やbe動詞を省いた短い相づち",
        intro: "相手の提案や報告にすぐ返す場面では、ItやThatといった主語やbe動詞を言わなくても指している内容がはっきり分かります。まずは会話のテンポを保ちながら、同意や気遣いを一言で返せる省略表現から見ていきましょう。",
        items: [
          {
            title: "提案に軽快に賛成する",
            lines: [["Shall we grab lunch after the meeting?", "会議のあとでお昼を食べない？"], ["Sounds good.", "いいね。"]],
            note: "省略前の形は That sounds good. または It sounds good. です。相手が直前に出した提案を指していることが明らかなため主語を省けます。食事や予定の提案に迷わず同意するときにそのまま返せます。",
          },
          {
            title: "お礼に気さくに応える",
            lines: [["Thanks for picking up my package.", "荷物を受け取ってくれてありがとう。"], ["No problem.", "気にしないで。"]],
            note: "省略前の形は It is no problem. または There is no problem. です。お礼への返答だけでなく、頼みごとを引き受ける場面や軽い謝罪に「大丈夫だよ」と返すときにも使えます。",
          },
          {
            title: "良い知らせにホッとする",
            lines: [["My sister's flight landed safely.", "妹の飛行機、無事に着いたって。"], ["Good to hear.", "それを聞いて安心したよ。"]],
            note: "省略前の形は That is good to hear. または It is good to hear. です。相手から無事の連絡や体調回復など安心できる報告を受けた直後に返すと、話を受け止めた気持ちが端的に伝わります。",
          },
          {
            title: "相手の理由に納得する",
            lines: [["I'd rather head home early since I have an early shift tomorrow.", "明日は早番だから、今日は早めに帰りたいんだ。"], ["Fair enough.", "それももっともだね。"]],
            note: "省略前の形は That is fair enough. です。相手の説明を聞いて「その事情なら仕方ない」「一理ある」と納得して引き下がる場面に向いています。強い賛成でなくても角を立てずに受け入れられます。",
          },
          {
            title: "急がなくていいと気遣う",
            lines: [["I'll send over the updated notes tonight.", "更新したメモは今夜送るね。"], ["No rush.", "急がなくて大丈夫だよ。"]],
            note: "省略前の形は There is no rush. です。相手が作業や返信を急いでいそうなときに添えると、「自分のペースで構わないよ」と負担を和らげられます。丁寧さを足したいときは Please take your time. に言い換えられます。",
          },
        ],
      },
      {
        heading: "Are youやDo youを省いた質問",
        intro: "目の前の相手に直接尋ねるときは、Are youやDo youを省いて語尾を上げるだけでも質問として成立します。主語が聞き手本人であることが分かりきっているため、聞きたい核心だけを先に言っても自然に伝わります。",
        items: [
          {
            title: "出発や開始の準備を確かめる",
            lines: [["I grabbed my keys and my bag.", "鍵とカバンを持ったよ。"], ["Ready to go?", "もう出られる？"]],
            note: "省略前の形は Are you ready to go? です。目の前の相手に向かっているため主語が自明になり、語尾を上げて尋ねるだけで確認になります。to go の部分を to order や to start に変えてもそのまま使えます。",
          },
          {
            title: "飲み物や手伝いを気軽に勧める",
            lines: [["I'm still half asleep this morning.", "今朝はまだ半分寝ぼけてるよ。"], ["Want some coffee?", "コーヒー飲む？"]],
            note: "省略前の形は Do you want some coffee? です。親しい間柄で何かを勧めるときに向いています。目上の相手や初対面の場では Would you like some coffee? に切り替えると丁寧になります。",
          },
          {
            title: "少し話せるか切り出す",
            lines: [["I just finished sending out the emails.", "メールの送信がちょうど終わったよ。"], ["Got a minute?", "今、少し時間ある？"]],
            note: "省略前の形は Have you got a minute? で、Do you have a minute? と同じ意味です。相手の作業がひと段落したタイミングで、短い相談や確認を切り出したいときにそのまま使えます。",
          },
          {
            title: "手を貸そうかと声をかける",
            lines: [["These boxes are heavier than they look.", "この箱、見た目よりずっと重いな。"], ["Need a hand?", "手伝おうか？"]],
            note: "省略前の形は Do you need a hand? です。ここでの a hand は「手助け」を意味します。荷物を持っている相手や作業に手間取っている相手を見て、すぐ声をかけたい場面で役立ちます。",
          },
          {
            title: "行ったことがあるか尋ねる",
            lines: [["A new ramen shop opened near the station.", "駅の近くに新しいラーメン屋さんができたよ。"], ["Ever been there?", "もう行ったことある？"]],
            note: "省略前の形は Have you ever been there? です。経験の有無を尋ねる現在完了の形から Have you を省いています。there を具体的な場所の名前に差し替えるだけで、会話のきっかけ作りにも使えます。",
          },
        ],
      },
      {
        heading: "自分の行動や気持ちを短く伝える省略",
        intro: "自分が今どこにいるかや、これから何をするかを伝える場面では、主語のIやbe動詞、willを省く形がそのまま通じます。話し手本人のことだと相手がすぐ判断できるため、伝えたい動きや気持ちだけを端的に届けられます。",
        items: [
          {
            title: "今向かっていると伝える",
            lines: [["We found a table near the entrance.", "入口の近くに席が取れたよ。"], ["On my way.", "今向かってるよ。"]],
            note: "省略前の形は I am on my way. です。待ち合わせ場所へ移動している途中だけでなく、別の部屋から呼ばれて「今行くね」と返事をする場面でも使えます。",
          },
          {
            title: "席を外すときに一言添える",
            lines: [["Should I pause the video for a second?", "動画、いったん止めておこうか？"], ["Be right back.", "すぐ戻るよ。"]],
            note: "省略前の形は I will be right back. です。通話や会話の途中で少し席を離れるときに使えます。right を入れることで「ほんの少しの間ですぐ戻る」というニュアンスがはっきり伝わります。",
          },
          {
            title: "お店で見ているだけと伝える",
            lines: [["Let me know if you'd like to try another size.", "ほかのサイズをお試しでしたらお声がけください。"], ["Just looking, thanks.", "見ているだけです、ありがとう。"]],
            note: "省略前の形は I am just looking, thanks. です。店員に声をかけられたとき、断りつつも柔らかな印象を保つには最後に thanks を添えるのがポイントです。",
          },
          {
            title: "役に立てた気持ちを返す",
            lines: [["Thanks for walking me through the settings.", "設定のやり方を一緒に見てくれてありがとう。"], ["Glad to help.", "お役に立ててよかったよ。"]],
            note: "省略前の形は I am glad to help. です。You're welcome. よりも「手伝えて自分もうれしい」という温かい気持ちがにじみます。職場でも友人同士でも使いやすい返答です。",
          },
          {
            title: "近況を控えめに「順調」と答える",
            lines: [["How's your new job going?", "新しい仕事はどう？"], ["Can't complain.", "まあまあ順調だよ。"]],
            note: "省略前の形は I cannot complain.（話し言葉の短縮形は I can't complain.）です。直訳は「文句は言えない」で、大げさに喜ぶほどではなくてもおおむね満足している状態を穏やかに伝えられます。",
          },
        ],
      },
      {
        heading: "前の発言に任せて要所だけ残す表現",
        intro: "会話では、相手が直前に言った内容を丸ごと繰り返さず、条件や結論といった新しい情報だけを残すことがあります。単体で見ると文が途切れているように感じても、前のやり取りとつながるからこそ意味がはっきり伝わります。",
        items: [
          {
            title: "相手の発言に「私も同じ」と共感する",
            lines: [["I always lose track of time at bookstores.", "本屋にいるといつも時間を忘れちゃうんだ。"], ["Same here.", "私も同じだよ。"]],
            note: "省略前の形は It is the same here. です。Me too. と近い意味ですが、相手が否定的な内容を話したときにもそのまま共感を返せるため、文の形を気にせず使いやすい表現です。",
          },
          {
            title: "状況次第だと条件だけ返す",
            lines: [["Are you going hiking this Sunday?", "今度の日曜日、ハイキングに行くの？"], ["Depends on the weather.", "天気次第かな。"]],
            note: "省略前の形は It depends on the weather. です。相手の質問内容がそのまま It の中身になるため、主語を繰り返さずに条件だけ答えても通じます。the weather を my schedule などに変えて応用できます。",
          },
          {
            title: "条件節だけで丁寧に申し出を受ける",
            lines: [["Would you like me to open the window?", "窓を開けましょうか？"], ["If you don't mind.", "差し支えなければお願いします。"]],
            note: "省略前の形は Yes, please open the window if you don't mind. で、承諾を表す主節を丸ごと省いています。相手の気遣いに感謝しつつ、控えめに「お願いできますか」と返したいときに適しています。",
          },
          {
            title: "理由を「念のため」と一言で答える",
            lines: [["Why did you pack a light jacket in July?", "7月なのにどうして薄手のジャケットを入れたの？"], ["Just in case.", "念のためだよ。"]],
            note: "省略前の形は I packed a light jacket just in case it gets chilly. のように、直前の質問と重なる主節と場面から分かる条件を省いています。備えの理由を長く説明せずに済ませたいときに便利です。",
          },
          {
            title: "「せっかくだしそうしよう」と乗る",
            lines: [["Since we're already downtown, should we stop by the museum?", "中心街まで来たんだし、美術館にも寄っていく？"], ["Might as well.", "せっかくだしそうしようか。"]],
            note: "省略前の形は We might as well stop by the museum. で、主語の We と直前の動詞句を両方省いています。強い希望というより「今の流れならやっておいても損はない」という軽い同意を表します。",
          },
        ],
      },
    ],
  },
  {
    slug: "deadpan",
    title: "Deadpanとは？真顔で冗談を言う英語のユーモア",
    primaryIntentQuery: "deadpan 意味",
    category: "humor",
    articleType: "pragmatics",
    description: "真顔で淡々と冗談を言う英語のユーモア「deadpan」を解説。表情や声の調子、間の活かし方から誤解の解き方まで、実用的な会話例で紹介します。",
    eyebrow: "Deadpan humor",
    leadAnswer: "英語で話していて、相手がまったく笑わずに明らかな冗談を口にし、「本気なの？」と戸惑ったことはありませんか。それが英語でいうdeadpan（デッドパン）です。真顔のまま淡々とした口調で冗談や皮肉を言うユーモアで、表情や声の抑揚、間の取り方がカギになります。会話での使い方から誤解の解き方まで見ていきましょう。",
    closing: "デッドパンは、真顔・淡々とした声・ほんの一拍の間という3つの要素がそろうことで成立するユーモアです。まずは相手の真顔の冗談に気づいて返すところから試し、自分で使うときは誤解を解く一言もセットで持っておくと、英語での会話がぐっと気楽になります。",
    readingMinutes: 6,
    deckId: DECKS.drama,
    relatedPhraseSlugs: ["are-you-kidding-me", "pretty-sure"],
    relatedArticleSlugs: ["english-humor-patterns", "good-for-you-tone"],
    sources: [
      { label: "Cambridge Dictionary — deadpan", url: "https://dictionary.cambridge.org/dictionary/english/deadpan" },
    ],
    sections: [
      {
        heading: "真顔で冗談を言うデッドパンの基本",
        intro: "deadpanは、動きのないという意味のdeadと、俗語で顔を指すpanが合わさった言葉です。笑いをこらえて表情を変えずに冗談を言うことで、内容と真顔のギャップから可笑しさが生まれます。まずは「真顔を保つ」を表す基本フレーズを会話で確認しましょう。",
        items: [
          {
            title: "真顔を崩さずに大げさな冗談を返す",
            lines: [["You're drenched. Is it pouring outside?", "ずぶ濡れだね。外は土砂降りなの？"], ["Not at all. I just took a quick shower on my way to the station.", "全然。駅に向かう途中で軽くシャワーを浴びてきただけだよ。"], ["I don't know how you keep a straight face.", "よく真顔を保てるね。"]],
            note: "keep a straight faceは「笑わずに真顔を保つ」という意味で、デッドパンに対するツッコミや感心のリアクションとしてそのまま使える便利な表現です。straight faceが「笑い気のない真剣な顔」を指し、I don't know how you ...（よく〜できるね）と組み合わせることで、呆れと可笑しさが混ざった自然な返しになります。自分がデッドパンを言う側なら、明らかな誇張や冗談を口にするときにニヤッとせず、普段通りの自然な表情を崩さないのがポイントです。なお、say that with a straight face（それを真顔で言う）と言い換えても自然に通じます。",
          },
        ],
      },
      {
        heading: "声の調子と「間」でニュアンスを出す",
        intro: "デッドパンらしさを決めるのは表情だけではありません。声のトーンを上げずに淡々と話すこと、そして返答の前にほんの一拍だけ「間」を置くことで、大げさに説明しなくても冗談や皮肉が伝わります。控えめな言い回しと間の活かし方を2つの場面で見てみましょう。",
        items: [
          {
            title: "声の抑揚を抑えて失敗を控えめに言う",
            lines: [["How did your first attempt at baking bread go?", "初めてのパン作りはどうだった？"], ["Well, the smoke alarm applauded, and the loaf could break a window.", "まあ、煙探知機が拍手してくれて、パンは窓を割れるくらいに仕上がったよ。"], ["Oh no. That bad?", "うわ、そんなにひどかったの？"], ["Let's just say it wasn't my finest moment.", "控えめに言っても、最高の瞬間ではなかったね。"]],
            note: "デッドパンでは声の調子を大きく上下させず、事実を報告するように平坦なトーン（flat tone）で話すのがコツです。Let's just say ...は「まあ〜と言っておこう」と内容を柔らかくぼかす前置きで、not my finest moment（あまり自慢できない出来事・会心の出来とは言えない瞬間）という控えめな言い回し（understatement）と相性が抜群です。大きな失敗をわざと小さく表現しながら落ち着いた声で言い切ることで、自虐のユーモアが自然に伝わります。文末のイントネーションを上げず、静かに下げるように発音すると雰囲気が出ます。",
          },
          {
            title: "返答の前にひと呼吸おいて皮肉を効かせる",
            lines: [["How was the four-hour budget meeting?", "4時間の予算会議はどうだった？"], ["...Thrilling. I barely stayed in my seat.", "……スリル満点だったよ。席に座っていられないくらい。"], ["That pause told me everything I needed to know.", "その間で知りたいことは全部わかったよ。"]],
            note: "デッドパンでは「間（pause / beat）」そのものが意味を運びます。退屈な会議についてThrilling（わくわくする・スリル満点）と正反対の言葉を返すとき、すぐ元気よく言うと単なる当てこすりに聞こえがちですが、1〜2秒の沈黙を挟んで淡々と返すことで「本音は真逆だ」と静かに伝わります。That pause told me everything I needed to knowは「その間で察しがついたよ」という返しで、tell someone everything they need to know（必要な情報はそれで十分伝わる）は、相手の表情や言葉の端から本音を読み取った場面全般に応用できます。",
          },
        ],
      },
      {
        heading: "本気か冗談か迷ったときの確認とフォロー",
        intro: "真顔と落ち着いた声で話す分、聞き手が本気だと受け取ってしまい、すれ違いが起きることもあります。特にまだ関係が浅い相手や実務に関わる話題では、確認とフォローが欠かせません。相手の本意を聞く一言と、誤解をすぐ解く表現を覚えておくと安心です。",
        items: [
          {
            title: "相手が本気か冗談か見分けがつかないときに聞く",
            lines: [["Why did you buy five giant jars of peanut butter?", "どうして特大のピーナッツバターを5瓶も買ったの？"], ["I'm planning to retire early and live strictly on toast.", "早期リタイアして、トーストだけで暮らす計画なんだ。"], ["I honestly can't tell if you're being serious right now.", "今本気で言ってるのかどうか、正直まったく見分けがつかないよ。"]],
            note: "表情も声も普段通りだからこそ、聞き手は本気か冗談か迷うことがあります。そんなときに便利なのがcan't tell if ...（〜かどうか判断できない・見分けがつかない）です。you're being seriousは進行形にすることで「普段の性格」ではなく「今この場で本気で言っている態度」を指します。冒頭にhonestlyを添えると相手を責める響きが和らぎ、「真顔すぎて本当にわからないよ」と場を楽しみながら確認できます。短く聞きたいときはAre you serious?やAre you for real?でも通じますが、きつく聞こえないよう少し笑いを含ませると角が立ちません。",
          },
          {
            title: "真に受けられたときにすぐ誤解を解く",
            lines: [["Should I dress up for Friday's team picnic?", "金曜日のチームピクニック、ちゃんとした服で行くべき？"], ["Definitely. Full suit and tie, or you don't get any sandwiches.", "もちろん。スーツにネクタイじゃないと、サンドイッチはもらえないよ。"], ["Really? I'd better iron my shirt tonight.", "本当に？じゃあ今夜シャツにアイロンかけなきゃ。"], ["Just to be clear, I'm totally joking.", "念のため言っておくと、完全に冗談だからね。"]],
            note: "デッドパンは前提を共有している相手には楽しく響きますが、予定や持ち物など実務に絡む話題では相手が真に受けて困ってしまうこともあります。相手が本気にしていると気づいたら、間を空けずにJust to be clear, I'm totally joking.と切り替えて誤解を解きましょう。Just to be clearは「誤解のないようにはっきり言うと」という落ち着いた前置きで、仕事相手や初対面の場でも丁寧に機能します。I'm totally jokingはI'm only kiddingと言い換えても自然です。ここで真顔と平坦な声をやめ、笑顔や明るいトーンに変えることで「ここから先は本音」とはっきり合図できます。",
          },
        ],
      },
    ],
  },
  {
    slug: "not-me-doing",
    title: "「Not me doing...」は否定じゃない？自分にツッコむ英語の使い方",
    primaryIntentQuery: "not me doing 意味",
    category: "spoken_grammar",
    articleType: "expression",
    description: "「Not me ...ing」は否定ではなく自分の行動へのツッコミ表現です。文字通りの否定との違いや自然な使い方を5つの会話例で解説します。",
    eyebrow: "Not me doing...",
    leadAnswer: "SNSの投稿や友達とのチャットで「Not me forgetting my keys again.」のような英語を見て、「私は忘れていない」と訳していませんか。実はこれ、「また鍵を忘れてるし」と自分の行動にツッコむ表現です。この記事では、自分ツッコミの仕組みと文字通りの否定との見分け方を解説します。",
    closing: "「Not me + 動詞のing形」は、事実を打ち消すのではなく自分の行動にツッコむ表現です。後ろにing形が続くかどうかと文脈に注目すれば、SNSの投稿でも普段の会話でも意味を取り違えにくくなります。まずは自分のちょっとしたうっかりを軽く笑いに変える場面から試してみてください。",
    readingMinutes: 5,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["keep-doing", "end-up"],
    relatedArticleSlugs: ["bro-meaning", "side-quest"],
    sources: [
      { label: "Rossi, Chesi & Greco (2026) — The syntax of Expletive Negation in English", url: "https://doi.org/10.1017/S136067432510066X" },
    ],
    sections: [
      {
        heading: "自分のうっかりにツッコむ基本の形",
        intro: "「Not me + 動詞のing形」は、実際には自分がしてしまった行動をあえて否定の形で取り上げ、「よりによって自分がこんなことをしている」と呆れたり照れたりする言い方です。自分の失敗や言行不一致を軽く笑いに変えたい場面で使われます。",
        items: [
          {
            title: "言ったそばから矛盾した行動にツッコむ",
            lines: [["Didn't you say you were saving money this month?", "今月は節約するって言ってなかった？"], ["I really meant to, until I saw these sneakers on sale.", "本気でそのつもりだったんだけど、このスニーカーのセールを見ちゃって。"], ["Not me buying another pair after swearing I was done.", "もう買わないって誓った直後にまた一足買ってるし。"]],
            note: "Not me + 動詞のing形で「よりによって私が〜してるし」という自分へのツッコミになります。最初のNotは事実の否定ではなく、「ありえない」「やってしまった」という呆れや照れを表すのがポイントです。後ろにafter swearing ...のように直前の宣言を足すと、言行不一致のおかしさがはっきり伝わります。",
          },
          {
            title: "自分のうっかりミスを軽く笑いに変える",
            lines: [["Wait, why are you already back in the lobby?", "あれ、なんでロビーに戻ってきてるの？"], ["I walked all the way to the station without my wallet.", "財布を持たずに駅までずっと歩いて行っちゃって。"], ["Not me leaving it right on the kitchen counter.", "よりによってキッチンカウンターのど真ん中に置いてくるなんて。"]],
            note: "Not me leaving ...は「置いてきていない」ではなく「見事に置いてきてしまった」という自虐ツッコミです。目的格のmeとing形を組み合わせることで、自分の行動を一歩引いて眺めるような響きが生まれます。会話だけでなく、写真や近況に添えるSNSの一言キャプションとしてもそのまま使えます。",
          },
        ],
      },
      {
        heading: "対象を変えてツッコむ応用パターン",
        intro: "このツッコミ表現は、meの部分をyouや人の名前に変えて使うこともできます。ただし相手に向けると軽いイジりやからかいの響きが出るため、冗談が通じる気心の知れた間柄に限定して使うのがポイントです。",
        items: [
          {
            title: "親しい相手の行動に軽くツッコむ",
            lines: [["I'm not even hungry, I'll just have a sip of water.", "全然おなかすいてないから、水だけちょっと飲むよ。"], ["Sure, go ahead and take a fry if you want.", "いいよ、食べたくなったらポテトも取ってね。"], ["Not you finishing half the basket already.", "って言いながらもう半分も食べてるじゃん。"]],
            note: "meをyouに変えたNot you ...ingは、「あなたったらもう〜してるし」と相手に軽くツッコむ言い方です。相手の直前の発言と行動が食い違っている場面で自然に使えます。強い非難ではなく冗談めかしたトーンなので、目上の人や初対面の相手には避け、親しい友達同士で使うのが安心です。",
          },
        ],
      },
      {
        heading: "文字通りの否定とどう見分けるか",
        intro: "同じNot meでも、質問への返答として言い切る場合や、I'm notのように主語と動詞をそろえた文では、文字通り「私ではない」「していない」という否定になります。ing形の有無と文脈の2点で見分けましょう。",
        items: [
          {
            title: "犯人や該当者を否定する文字通りの Not me",
            lines: [["Someone left the office fridge open all night.", "誰かオフィスの冷蔵庫を一晩中開けっぱなしにしてたみたい。"], ["Was it you? You were the last one in the kitchen.", "君じゃないの？キッチンに最後までいたよね。"], ["Not me. I didn't even touch the fridge yesterday.", "私じゃないよ。昨日は冷蔵庫に触ってすらいないから。"]],
            note: "ここでのNot me.は後ろに動詞のing形を伴わず言い切る形で、文字通り「私ではない」と否定しています。「誰がやったの？」という問いかけへの返答として使われ、自虐ツッコミではありません。誤解を避けるため、後ろにI didn't ...と具体的な根拠を添えるとさらに明確になります。",
          },
          {
            title: "本当にやっていないと伝える普通の否定文",
            lines: [["Are you really going to pull an all-nighter before the trip?", "旅行の前に本当に徹夜するつもりなの？"], ["I still have a few emails left, so I might stay up late.", "まだメールが数件残ってるから、遅くまで起きるかも。"], ["I'm not staying up past midnight this time.", "今回はさすがに夜中12時過ぎまでは起きないよ。"]],
            note: "本当に「〜しない」「〜していない」と事実を否定したいときは、Not me ...ingではなくI'm not + 動詞のing形（またはI didn't ...）と通常の主語・動詞の形で表します。Not me staying up ...と言ってしまうと「案の定また夜更かししてるし」という逆の意味に聞こえるため、否定のつもりでうっかり使わないよう注意が必要です。",
          },
        ],
      },
    ],
  },
  {
    slug: "self-deprecating-humor",
    title: "英語で自虐ネタを言うには？自分の失敗を笑いに変えるフレーズ",
    primaryIntentQuery: "英語 自虐",
    category: "humor",
    articleType: "pragmatics",
    description: "小さな失敗を英語で笑いに変える表現を紹介。自分を責めず行動をネタにする言い回しと、素直に謝る場面との使い分けを解説します。",
    eyebrow: "Not my finest moment.",
    leadAnswer: "店の「押す」ドアを何度も引いてしまったとき、\"Not my finest moment.\" と笑えたら場も和みます。英語の自虐は人格をけなさず、その場の行動だけを軽くいじるのがコツ。友達と笑い合える表現と、まず謝るべき場面との違いを紹介します。",
    closing: "自虐は自分を下げるためではなく、場の空気をほぐすためのスパイスです。相手への配慮が必要な場面ではまず素直に謝り、笑える小さなミスは軽やかにネタにしてみてください。",
    readingMinutes: 6,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["make-a-mistake", "im-sorry"],
    relatedArticleSlugs: ["not-me-doing", "deadpan"],
    sources: [{ label: "Cambridge Dictionary — self-deprecating", url: "https://dictionary.cambridge.org/dictionary/english/self-deprecating" }],
    expressionGuide: {
      scenes: ["「押す」ドアを全力で引いてしまったとき", "スマホを手に持ったまま探していたとき", "電子レンジにコーヒーを忘れたままだったとき", "何もない平らな道でつまずいたとき", "待ち合わせに遅刻して到着したとき", "コーヒーを自分の服にこぼしたとき"],
      alternatives: [
        ["いつものうっかりをやってしまったとき", "Classic me.", "いつもの私だわ。"],
        ["自分の判断ミスを潔く認めるとき", "Yeah, that one's on me.", "うん、それは完全に自分のミスだ。"],
        ["変な言い間違いをしてしまったとき", "Let's pretend I didn't just say that.", "今のは言わなかったことにしよう。"],
        ["料理を焦がすなど小さな失敗を大げさに笑うとき", "Well, I totally nailed that.", "いやあ、完璧に決めたね。"],
        ["地図アプリを見ながら道に迷ったとき", "I somehow got lost with GPS on.", "GPS見ながらなぜか迷子になったよ。"],
        ["物を落としたりぶつけたりしたとき", "Smooth move, right?", "今のスマートだったでしょ？"],
      ],
    },
    sections: [
      {
        heading: "「その場の行動」だけを切り取って笑う",
        intro: "英語で自分の失敗をネタにするとき、「自分はダメだ」と人格ごと下げてしまうと相手はフォローに困ってしまいます。あくまで「今の行動」や「その瞬間」だけを切り離して軽くいじると、友達も気兼ねなく一緒に笑えます。",
        items: [
          {
            title: "「押す」ドアを全力で引いてしまったとき",
            lines: [["Did you see me fight that push door for five seconds?", "今の見た？「押す」ドアと5秒も格闘してたよ。"], ["Yeah, you really gave it everything you had.", "うん、あれは本気で全力出してたね。"], ["Definitely not my finest moment.", "間違いなく一番カッコ悪い瞬間だったわ。"], ["At least the sign was tiny. I'll give you that.", "まあ表示が小さかったし、それは仕方ないよ。"]],
            save: "Definitely not my finest moment.",
            note: "\"Not my finest moment.\" は「今の自分、ちょっとダサかったな」とそのひと場面だけを軽く振り返る言い方です。大げさに落ち込まず、肩の力を抜いて使えます。",
          },
          {
            title: "スマホを手に持ったまま探していたとき",
            lines: [["Wait, I can't find my phone anywhere.", "ちょっと待って、スマホがどこにもないんだけど。"], ["Uh, check your left hand.", "えっと、自分の左手見てごらん。"], ["My brain really took the day off today.", "今日の自分の脳、完全に休んでるわ。"], ["Honestly, I've done that with my glasses on.", "わかる、自分もメガネかけたまま探したことあるよ。"]],
            save: "My brain really took the day off today.",
            note: "",
          },
        ],
      },
      {
        heading: "大げさな言い回しで小さなミスを盛る",
        intro: "どうでもいいうっかりミスほど、あえてスポーツ実況や褒め言葉のように大げさに言い換えるとユーモアが生まれます。本気でへこんでいるのではなく自分でツッコんでいることが伝わるため、相手もノリ良く返してくれます。",
        items: [
          {
            title: "電子レンジにコーヒーを忘れたままだったとき",
            lines: [["Why is there a cold mug of coffee in the microwave?", "なんでレンジの中に冷めたコーヒーが入ってるの？"], ["I reheated it an hour ago and forgot. Peak adulting.", "1時間前に温めてそのまま忘れてた。完璧な大人ムーブでしょ。"], ["Truly an inspiration to us all.", "いや、みんなの模範すぎるよ。"], ["Please, hold your applause.", "ありがとう、拍手は結構ですから。"]],
            save: "I reheated it an hour ago and forgot. Peak adulting.",
            note: "\"adulting\" は「大人としてちゃんと生活すること」を指すくだけた表現です。\"Peak 〜\" を付けて「これぞ大人の極み」と少し皮肉っぽく言うことで、ズボラな行動を笑いに変えています。",
          },
          {
            title: "何もない平らな道でつまずいたとき",
            lines: [["Whoa, are you okay? What did you trip on?", "うわ、大丈夫？何につまずいたの？"], ["Pure air. I'm basically an athlete.", "ただの空気。ほぼアスリートだからね。"], ["Ten out of ten for that recovery, though.", "でも体勢の立て直し方は10点満点だったよ。"]],
            save: "Pure air. I'm basically an athlete.",
            note: "",
          },
        ],
      },
      {
        heading: "笑いにする前に、謝る場面と見分ける",
        intro: "自虐がうまく働くのは、基本的に自分だけが少し恥ずかしい思いをしたときです。相手を待たせたり迷惑をかけたりした場面では、いきなり冗談から入らず、まず素直に謝って相手の状況を確認しましょう。大丈夫だとわかってから軽く自分をいじる順番なら、嫌味になりません。",
        items: [
          {
            title: "待ち合わせに遅刻して到着したとき",
            lines: [["I'm so sorry I'm late. Have you been waiting long?", "遅れて本当にごめん。だいぶ待った？"], ["No worries, only about ten minutes. Traffic?", "大丈夫だよ、10分くらいだし。渋滞？"], ["I wish. I got on the train going the wrong way.", "だったらよかったんだけどね。逆方向の電車に乗っちゃって。"], ["Okay, that's actually kind of funny. Come on, let's eat.", "あはは、それはちょっと面白いね。ほら、食べに行こう。"]],
            save: "I wish. I got on the train going the wrong way.",
            note: "最初にしっかり謝り、相手が受け止めたあとで理由を明かしています。\"I wish.\" は「そう（渋滞）だったらよかったのに」と自分のうっかりを認める前置きです。",
          },
          {
            title: "コーヒーを自分の服にこぼしたとき",
            lines: [["Oh no, did any get on you? I'm so sorry!", "うわ、そっちにもかかった？ごめん！"], ["No, I'm totally fine. Your shirt took all of it.", "ううん、こっちは全然平気。そっちのシャツが全部吸い取ったね。"], ["Apparently I still haven't mastered drinking from a cup.", "どうやら私、コップから飲む技術すらまだ習得できてないみたい。"], ["Here, grab a napkin before it stains.", "ほら、シミになる前にナプキン使いなよ。"]],
            save: "Apparently I still haven't mastered drinking from a cup.",
            note: "\"Apparently 〜\"（どうやら〜らしい）を頭に置くと、自分のミスを少し他人事のように実況する響きになります。相手にかかっていないと確認してから冗談にしています。",
          },
        ],
      },
    ],
  },
  {
    slug: "joke-reactions",
    title: "英語で冗談にどう返す？笑ってごまかさないためのリアクション集",
    primaryIntentQuery: "英語 冗談 返し",
    category: "humor",
    articleType: "pragmatics",
    description: "英語の冗談に笑ってごまかさず返すリアクション集。ウケたとき、だまされたとき、聞き取れない・意味がわからないときの返しを紹介。",
    eyebrow: "That went right over my head.",
    leadAnswer: "「Its days are numbered.」「Oh, that took me a second.」——英語の冗談はすぐ笑えるとは限りません。ウケた、だまされた、聞き逃した、意味がわからない。笑ってごまかさず返す表現を6つの会話で見ていきます。",
    closing: "冗談への返しに、うまい切り返しや気の利いたボケは要りません。素直に笑えたときも、引っかかったときも、わからなかったときも、そのとき頭の中で起きたことをそのまま一言にすれば会話は自然に続いていきます。",
    readingMinutes: 7,
    deckId: DECKS.everyday,
    relatedPhraseSlugs: ["get-it", "make-sense"],
    relatedArticleSlugs: ["deadpan", "friendly-banter"],
    sources: [
      {
        label: "Cambridge Dictionary — joke",
        url: "https://dictionary.cambridge.org/dictionary/english/joke"
      },
      {
        label: "British Council — Checking understanding",
        url: "https://learnenglish.britishcouncil.org/sites/podcasts/files/LearnEnglish-Speaking-A1-Checking-understanding.pdf"
      }
    ],
    expressionGuide: {
      scenes: [
        "理解できて素直に笑ったとき",
        "本気で信じてだまされたとき",
        "くだらないダジャレなのに笑ってしまったとき",
        "一拍遅れて意味が分かったとき",
        "雑音や早口で聞き取れなかったとき",
        "言葉は聞こえたのに意味がわからないとき"
      ],
      alternatives: [
        [
          "不意打ちの冗談に吹き出したとき",
          "I wasn't ready for that.",
          "今の不意打ちすぎる。"
        ],
        [
          "うっかり真に受けてしまったとき",
          "You had me for a second there.",
          "一瞬本気にしちゃったよ。"
        ],
        [
          "しょうもないダジャレに呆れ笑いで返すとき",
          "That was awful—why am I laughing?",
          "ひどいのに、なんで笑ってるんだろう。"
        ],
        [
          "数秒遅れて意味がつながったとき",
          "Wait, it just hit me.",
          "待って、今やっとピンときた。"
        ],
        [
          "早口や雑音でオチを聞き逃したとき",
          "Could you run that by me one more time?",
          "もう一回言ってもらえる？"
        ],
        [
          "元ネタや前提がわからず教えてほしいとき",
          "I'm missing the reference—what's that from?",
          "元ネタがわかってないんだけど、それ何の話？"
        ]
      ]
    },
    sections: [
      {
        heading: "笑えたとき、だまされたとき",
        intro: "冗談がきれいに刺さったときは、ただ笑うだけでなく一言添えると会話が弾みます。真に受けてしまったときも、引っかかった自分をそのまま口に出すと笑い話に変わります。",
        items: [
          {
            title: "理解できて素直に笑ったとき",
            lines: [
              ["Your apartment plants look so healthy. What's your secret?", "部屋の観葉植物、すごく元気だね。何かコツあるの？"],
              ["Mostly buying a new one whenever the old one gives up.", "だいたい、前のやつが力尽きるたびに新しいのを買うことかな。"],
              ["Okay, that actually cracked me up.", "あはは、それ普通にウケた。"],
              ["Hey, at least the shelf stays green.", "まあ、棚の緑は保てるからね。"]
            ],
            save: "Okay, that actually cracked me up.",
            note: "actually を冷めた声で言うと「意外にも面白かったね」と上から聞こえかねません。笑いながら明るく言い切ると、不意を突かれて本当にツボった感じが伝わります。"
          },
          {
            title: "本気で信じてだまされたとき",
            lines: [
              ["Did you know the town library used to be an indoor skating rink?", "町の図書館って、昔は屋内スケートリンクだったらしいよ。"],
              ["Really? That explains why the floor is so smooth.", "そうなの？床がやけにツルツルしてるのも納得だわ。"],
              ["No, not even a little. I totally made that up.", "いや、一ミリも本当じゃないよ。今のでっち上げ。"],
              ["Ugh, I completely fell for that.", "うわ、まんまとだまされた。"],
              ["You even found evidence for me.", "しかも自分で根拠まで見つけてくれてたし。"]
            ],
            save: "Ugh, I completely fell for that.",
            note: "fall for はうっかり引っかかる、真に受けるという意味。少し悔しがりつつ笑いを含ませた声にすると、本気で怒っているのではなく冗談を楽しんでいることが伝わります。"
          }
        ]
      },
      {
        heading: "ダジャレに負けたとき、後から効いたとき",
        intro: "しょうもないダジャレや、数秒遅れて意味が降ってくる言葉遊びは、素直に笑うだけでは少し物足りません。悔しさや時間差をそのまま言葉にすると、場の空気がいっそう和みます。",
        items: [
          {
            title: "くだらないダジャレなのに笑ってしまったとき",
            lines: [
              ["Should we grab the pre-shredded cheese or a block?", "最初から細かくなってるチーズにする？それともブロック？"],
              ["A block. Pre-shredded just isn't as grate.", "ブロックかな。削ってあるやつは、どうも『グレート』じゃないんだよね。"],
              ["I hate that I laughed at that.", "これ笑っちゃったの、なんか悔しい。"],
              ["See? Still got it.", "ほらね、まだまだキレてるでしょ。"]
            ],
            save: "I hate that I laughed at that.",
            note: "「おろし金で削る」の grate と「最高」の great をかけたダジャレです。I hate that... と言っても本当に嫌がっているわけではなく、笑い混じりの呆れた声で返すことで「くだらないけど面白かった」というノリになります。"
          },
          {
            title: "一拍遅れて意味が分かったとき",
            lines: [
              ["You actually bought a paper wall calendar?", "紙の壁掛けカレンダー買ったの？"],
              ["Had to grab one fast. I heard its days are numbered.", "急いで買ったんだ。もう先が短いらしいから。"],
              ["Oh, that took me a second.", "あ、わかるのにちょっとかかった。"],
              ["I literally saw the gears turning.", "今、頭の中で歯車が回ったの見えたよ。"]
            ],
            save: "Oh, that took me a second.",
            note: "「寿命・先が短い」を表す one's days are numbered と、カレンダーの日付に数字が振られていることをかけた冗談です。Oh, の前に一拍置いて少し笑うと、遅れてピンときた感じが出ます。"
          }
        ]
      },
      {
        heading: "ごまかさずに聞き返すとき",
        intro: "音が聞き取れなかったのか、言葉は聞こえたのに意味がつながらないのかで、聞き返し方は変わります。同じ冗談でもつまずいた場所をそのまま伝えると、相手も気まずくならずに言い直してくれます。",
        items: [
          {
            title: "雑音や早口で聞き取れなかったとき",
            lines: [
              ["I told my boss three companies are after me—gas, electric, and water.", "上司に『今3社から狙われてて』って言ったんだ。ガスと電気と水道なんだけどね。"],
              ["Sorry, I didn't catch that last part.", "ごめん、最後のとこ聞き取れなかった。"],
              ["Gas, electric, and water. As in, my unpaid bills.", "ガス、電気、水道。ほら、滞納してる請求書だよ。"],
              ["Oh, ha—yeah, I feel that.", "あはは、いや、それは身に染みるわ。"]
            ],
            save: "Sorry, I didn't catch that last part.",
            note: "What? や Huh? だけだと聞こえなかったのか内容に驚いているのか伝わりにくく、ぶっきらぼうに響くこともあります。didn't catch で音が抜けたと示すと、相手も気軽に言い直せます。"
          },
          {
            title: "言葉は聞こえたのに意味がわからないとき",
            lines: [
              ["I told my boss three companies are after me—gas, electric, and water.", "上司に『今3社から狙われてて』って言ったんだ。ガスと電気と水道なんだけどね。"],
              ["Yeah, that went right over my head.", "うん、今のちょっとピンとこなかった。"],
              ["Like, 'after me' sounds like job offers, right? Except it's just my utility bills.", "ほら、狙われてるって言うと引き抜きの話っぽいでしょ？でも実際は光熱費の督促っていう。"],
              ["Oh, okay, I see it now. Not the kind of attention you want.", "あ、なるほど、そういうことか。そっちの注目はありがたくないね。"]
            ],
            save: "Yeah, that went right over my head.",
            note: "be after someone に「引き抜きたがっている」と「督促で追いかけてくる」の二つの意味をかけた冗談です。go over one's head は話が頭を素通りして理解できないという意味で、聞こえてはいたけれどオチがつかめないときに気まずくならず頼めます。"
          }
        ]
      }
    ]
  },
];
