// Gemini-authored usage notes and original dialogue. Keys follow the stable corpus slugs.
export interface PhraseGuide {
  focus: string;
  note: string;
  alternative: string;
  contrast: string;
  example: string;
  translation: string;
  reply: string;
  replyJa: string;
  related: string[];
}

export const PHRASE_GUIDES: Partial<Record<string, PhraseGuide>> = {
  "you-know": {
    "focus": "you know",
    "note": "相手に共感を求めたり、話の合間に間をつないだりするときに挟む口語表現です。文頭では話を切り出すクッションになり、文末に置くと「わかるよね？」と柔らかく確認する響きが生まれます。",
    "alternative": "right",
    "contrast": "right は相手の同意をはっきり確認する響きが強く、you know のように話の途中で間をつなぐクッションには使いにくいです。",
    "example": "It's hard to find a quiet cafe around here, you know?",
    "translation": "この辺で静かなカフェ見つけるの大変だよね、ほら。",
    "reply": "Tell me about it. The one by the station is always packed.",
    "replyJa": "本当そう。駅前のとこもいつも満席だしね。",
    "related": [
      "i-mean",
      "i-guess"
    ]
  },
  "i-mean": {
    "focus": "I mean",
    "note": "直前の発言を言い直したり、本音を補足したりするときの前置きです。少し驚いたときに「いや、本当に？」とツッコミを入れるニュアンスでも使われ、話の焦点を絞る働きをします。",
    "alternative": "actually",
    "contrast": "actually は事実を訂正したり意外な情報を出したりする響きが強く、I mean ほどのカジュアルな言い直し感は薄れます。",
    "example": "I mean, did we really need to buy five bags of chips?",
    "translation": "いや、ポテチ5袋も本当に買う必要あった？",
    "reply": "Wait until the movie starts. They'll be gone in ten minutes.",
    "replyJa": "映画が始まってから言ってよ。10分で消えるから。",
    "related": [
      "you-know",
      "to-be-honest"
    ]
  },
  "long-story-short": {
    "focus": "Long story short",
    "note": "長くなりそうな経緯や細かい説明を省き、結論だけを手早く伝えるときの決まり文句です。文頭に置いて話をまとめる合図にし、聞き手を飽きさせずにオチへつなげる場面で重宝します。",
    "alternative": "basically",
    "contrast": "basically に置き換えると、物事の本質や要点を整理して伝える響きになり、長い経緯を端折ってオチへ飛ぶような語り口は薄れます。",
    "example": "Long story short, I missed the last train and walked home.",
    "translation": "かいつまんで言うと、終電を逃して歩いて帰ったんだ。",
    "reply": "No way! That's like a forty-minute walk in this cold.",
    "replyJa": "マジで？この寒さの中40分くらい歩くじゃん。",
    "related": [
      "to-be-honest",
      "the-point-is"
    ]
  },
  "to-be-honest": {
    "focus": "To be honest",
    "note": "少し言いにくい本音や率直な感想を切り出すときのクッションです。文頭だけでなく文末にも置け、相手への配慮をにじませつつ「実を言うとね」と距離を縮める響きがあります。",
    "alternative": "frankly",
    "contrast": "frankly はかなり直接的でビジネス寄りの硬さがあり、日常会話で使うと少しきつく響くことがあります。",
    "example": "To be honest, I'm not really a fan of spicy food.",
    "translation": "正直に言うと、辛いものってあんまり得意じゃないんだ。",
    "reply": "Good thing you told me! Let's order the mild curry instead.",
    "replyJa": "言ってくれてよかった！じゃあ甘口のカレーにしよう。",
    "related": [
      "be-honest",
      "i-mean"
    ]
  },
  "on-top-of-that": {
    "focus": "on top of that",
    "note": "すでにある事実や出来事に、さらに追い打ちをかけるように別の情報を足す表現です。嬉しいことが重なるときも、大変なことが重なるときも使え、話に勢いをつけられます。",
    "alternative": "besides",
    "contrast": "besides は「それにね」と補足する軽い響きで、on top of that ほどの「さらにその上！」という積み重ねの強さはありません。",
    "example": "It rained all day, and on top of that, I forgot my umbrella.",
    "translation": "一日中雨だったし、そのうえ傘まで忘れちゃってさ。",
    "reply": "Ouch. Let me grab you a towel and some hot tea.",
    "replyJa": "うわ、災難だね。タオルと温かいお茶持ってくるよ。",
    "related": [
      "extra-detail",
      "as-well"
    ]
  },
  "i-guess": {
    "focus": "I guess",
    "note": "確信はないけれど「たぶんそうかな」「まあ、そうかも」と控えめに同意・推測するときに使います。言い切りを避けて角を立てないため、少し迷いがあるときや妥協するときの響きにぴったりです。",
    "alternative": "maybe",
    "contrast": "maybe は単純に可能性を示すだけで、I guess が持つ「自分なりの推測」や「渋々納得する」ような主観は薄れます。",
    "example": "I guess we could try that new ramen place tonight.",
    "translation": "今夜はあの新しいラーメン屋に行ってみるのもありかな。",
    "reply": "Sounds good to me. I've been wanting to check it out anyway.",
    "replyJa": "いいね。どうせ一度行ってみたかったんだ。",
    "related": [
      "i-would-say",
      "i-think"
    ]
  },
  "extra-detail": {
    "focus": "on top of that",
    "note": "ここでは「さらにその上」と情報を重ねる on top of that に注目します。前の出来事に別の行動を付け足す合図になるため、この塊が聞こえたら次に続く追加情報へ意識を向けましょう。",
    "alternative": "in addition to that",
    "contrast": "in addition to that は書き言葉やプレゼン向きの硬い響きになり、日常の語りでのテンポの良さが薄れます。",
    "example": "He cooked dinner, and on top of that, he baked a cake.",
    "translation": "彼、夕飯作ってくれたし、そのうえケーキまで焼いたんだよ。",
    "reply": "Seriously? You'd better not let him go!",
    "replyJa": "本当に？絶対手放しちゃダメな人だね！",
    "related": [
      "on-top-of-that",
      "and-then"
    ]
  },
  "quote-reaction": {
    "focus": "I was like",
    "note": "ここでは当時の発言や心の声を再現する I was like に注目します。like を「好き」と捉えず、直後のわずかな間と声色の変化を合図に、本人のリアクションやセリフが来ると構えるのがコツです。",
    "alternative": "I said",
    "contrast": "I said は実際に口に出した言葉だけを指しますが、I was like は心の声や表情を含めたリアクション全般を臨場感たっぷりに表せます。",
    "example": "When she showed me the bill, I was like, \"Are you serious?\"",
    "translation": "彼女に会計見せられたとき、「本気で言ってる？」って感じだったよ。",
    "reply": "Wait, how much was it? Was it that expensive?",
    "replyJa": "え、いくらだったの？そんなに高かった？",
    "related": [
      "be-like",
      "its-like"
    ]
  },
  "adapt-to": {
    "focus": "adapt to",
    "note": "新しい職場や環境、変化するルールなどに合わせて自分を変えていくニュアンスです。前置詞 to の後ろに名詞や動名詞を置き、面接で柔軟性をアピールする場面でも自然に使えます。",
    "alternative": "get used to",
    "contrast": "get used to は時間が経って自然に慣れる響きですが、adapt to は環境に合わせて能動的に順応するニュアンスが強いです。",
    "example": "It took me a couple of weeks to adapt to the new schedule.",
    "translation": "新しいスケジュールに慣れるまで2週間くらいかかったよ。",
    "reply": "That's pretty fast, honestly. Night shifts are tough at first.",
    "replyJa": "それ、正直かなり早いよ。夜勤って最初はきついからね。",
    "related": [
      "colleagues",
      "deal-with"
    ]
  },
  "work-well-with": {
    "focus": "works really well with",
    "note": "同僚やチームメンバーと息を合わせて成果を出せることを表す表現です。面接では協調性を問う定番の言い回しで、否定文にすると「人とうまくやれない」と真逆の印象になるので注意が必要です。",
    "alternative": "get along with",
    "contrast": "get along with は人間関係が良好で仲が良いニュアンスが強く、work well with のような仕事上の連携や成果への焦点は薄れます。",
    "example": "She works really well with the design team on tight deadlines.",
    "translation": "彼女、タイトな締切でもデザインチームとうまく連携するよね。",
    "reply": "Yeah, she always keeps everyone calm and on track.",
    "replyJa": "ほんと、いつもみんなを落ち着かせて軌道に乗せてくれるよね。",
    "related": [
      "teamwork",
      "work-with"
    ]
  },
  "contribute-to": {
    "focus": "contribute to",
    "note": "プロジェクトや社会、チームの成果に自分の力を役立てるという前向きな表現です。前置詞 to の後ろには名詞だけでなく動名詞（〜ing）も置け、志望動機や抱負を語る場面で映えます。",
    "alternative": "help with",
    "contrast": "help with は目の前の作業を手伝う気軽な響きで、contribute to のような長期的な価値や成果に貢献する重みは出ません。",
    "example": "I want to contribute to making the onboarding process smoother.",
    "translation": "オンボーディングをもっとスムーズにすることに貢献したいんだ。",
    "reply": "That'd be huge. New hires always get lost in the first week.",
    "replyJa": "それ助かるね。新入社員って最初の1週間いつも迷うから。",
    "related": [
      "work-well-with",
      "work-together"
    ]
  },
  "apply-for": {
    "focus": "apply for",
    "note": "求人や大学、奨学金、ビザなどに正式に申し込むときの定番表現です。前置詞 for の後に応募対象を続け、単に「申し込む」だけでなく選考を前提とした手続きのニュアンスを含みます。",
    "alternative": "sign up for",
    "contrast": "sign up for はイベントやサービスへの気軽な登録を指し、apply for のような審査や選考を伴う応募には使えません。",
    "example": "I finally decided to apply for the marketing position in Tokyo.",
    "translation": "ついに東京のマーケティング職に応募することにしたんだ。",
    "reply": "Go for it! Your portfolio is going to stand out for sure.",
    "replyJa": "やってみなよ！君のポートフォリオなら絶対目立つから。",
    "related": [
      "tell-me-about-yourself",
      "good-fit"
    ]
  },
  "deal-with": {
    "focus": "deal with",
    "note": "問題やクレーム、厄介な状況や人に正面から向き合って処理する表現です。少し負担や大変さを伴うニュアンスがあり、「どう対処するか」と解決策を語る場面で幅広く使えます。",
    "alternative": "handle",
    "contrast": "handle はうまくさばいてコントロールする響きが強く、deal with のような「避けられない問題に向き合う」というニュアンスは弱めです。",
    "example": "How do you usually deal with last-minute changes from clients?",
    "translation": "クライアントからの直前の変更って、普段どうやって対処してる？",
    "reply": "I list what's urgent first, then push the rest to next week.",
    "replyJa": "まず急ぎのものを書き出して、残りは来週に回すかな。",
    "related": [
      "handle-stress",
      "adapt-to"
    ]
  },
  "tell-me-about-yourself": {
    "focus": "tell me about yourself",
    "note": "面接の冒頭や初対面の場で、相手の人となりや経歴を自由に話してもらう定番の投げかけです。命令形ですが柔らかいトーンで言われることが多く、仕事や関心の要点を簡潔に返すのが自然です。",
    "alternative": "Introduce yourself",
    "contrast": "Introduce yourself は少し事務的で硬い指示に聞こえやすく、Tell me about yourself のような会話を開く親しみやすさが減ります。",
    "example": "Thanks for coming in today. First, tell me about yourself.",
    "translation": "本日はお越しいただきありがとうございます。まず自己紹介をお願いします。",
    "reply": "Sure! I've been building mobile apps for the past four years.",
    "replyJa": "はい！この4年間、モバイルアプリの開発に携わってきました。",
    "related": [
      "apply-for",
      "good-fit"
    ]
  },
  "colleagues": {
    "focus": "adapt to",
    "note": "ここでは環境や人への順応を表す adapt to に注目します。面接で自分の弱みや慎重さを正直に伝える際、adapt to の後ろに「新しい同僚」や「チーム」が続く流れをひと塊で捉えましょう。",
    "alternative": "adjust to",
    "contrast": "adjust to は微調整して馴染むニュアンスが強く、adapt to ほど環境に合わせて自分を大きく変えていく響きはありません。",
    "example": "I need a little time to adapt to a new team, so I ask lots of questions.",
    "translation": "新しいチームに慣れるのに少し時間がかかるので、たくさん質問するようにしています。",
    "reply": "That's smart. Asking early saves everyone time later.",
    "replyJa": "それ賢いね。早めに聞けば後からみんなの時間も節約できるし。",
    "related": [
      "adapt-to",
      "work-well-with"
    ]
  },
  "teamwork": {
    "focus": "work well with",
    "note": "ここでは協調性を表す work well with に注目します。会話や解説では直前に don't などの否定語が入って「NG例」として語られることもあるため、肯定か否定かを聞き分ける意識が大切です。",
    "alternative": "be a team player",
    "contrast": "be a team player は協調性のある人柄そのものを指し、work well with のように「誰と」うまく協力できるかを具体的に示せません。",
    "example": "Do you work well with people who have different working styles?",
    "translation": "仕事の進め方が違う人ともうまく協力できますか？",
    "reply": "Definitely. I actually learn a lot from seeing other approaches.",
    "replyJa": "もちろんです。他のやり方を見ることで学ぶことも多いので。",
    "related": [
      "work-well-with",
      "work-together"
    ]
  },
  "wake-up": {
    "focus": "woke up",
    "note": "眠りから覚めて意識が戻る瞬間を指す表現です。まだ布団の中にいても目が覚めれば wake up を使い、時刻を添えて毎朝の習慣や早起きした日の出来事を話すときに自然に出てきます。",
    "alternative": "get up",
    "contrast": "get up はベッドや布団から体を起こして出る動作を指すため、目が覚めただけの状態には wake up を使います。",
    "example": "I woke up at five today because of the thunder.",
    "translation": "今日、雷のせいで5時に目が覚めちゃったよ。",
    "reply": "Same here! I couldn't fall back asleep after that.",
    "replyJa": "私も！そのあと全然二度寝できなかったよ。",
    "related": [
      "get-up",
      "morning-time"
    ]
  },
  "get-up": {
    "focus": "get up",
    "note": "目が覚めたあと、実際にベッドや布団から起き上がる動作を表します。wake up の次のステップとして使われることが多く、朝のルーティンを順番に説明するときに欠かせない表現です。",
    "alternative": "wake up",
    "contrast": "wake up は意識が戻る瞬間だけを指すのに対し、get up は布団を出て活動を始める物理的な動きまで含みます。",
    "example": "I usually wake up at seven, but I don't get up until seven-thirty.",
    "translation": "普段7時に目は覚めるんだけど、ベッドから出るのは7時半なんだよね。",
    "reply": "Classic. Those extra thirty minutes of scrolling go by so fast.",
    "replyJa": "あるある。スマホ見てるその30分って一瞬で過ぎるよね。",
    "related": [
      "wake-up",
      "morning-order"
    ]
  },
  "take-a-nap": {
    "focus": "take a quick nap",
    "note": "日中に少しだけ仮眠をとるカジュアルな表現です。夜の本格的な睡眠ではなく、午後のちょっとした休憩や疲れをリセットする場面で使われ、冠詞 a を添えてひと塊で言います。",
    "alternative": "get some sleep",
    "contrast": "get some sleep はしっかり眠って休むニュアンスが強く、take a nap のような短時間の軽い昼寝には向きません。",
    "example": "I'm exhausted. I think I'll take a quick nap before dinner.",
    "translation": "ヘトヘトだわ。夕飯の前にちょっと昼寝しようかな。",
    "reply": "Good idea. Just set an alarm so you don't sleep till midnight.",
    "replyJa": "いいね。夜中まで寝ないようにアラームだけかけときなよ。",
    "related": [
      "take-a-break",
      "go-to-bed"
    ]
  },
  "do-laundry": {
    "focus": "do the laundry",
    "note": "洗濯機を回して干すまでの一連の家事を表す定番表現です。自分の洗濯物なら do my laundry とも言え、週末の予定や溜まった家事を話す日常会話で自然に使えます。",
    "alternative": "wash clothes",
    "contrast": "wash clothes は服を洗う行為そのものに焦点があり、家事全般としての「洗濯をする」という日常感は do the laundry の方が自然です。",
    "example": "I really need to do the laundry before I run out of socks.",
    "translation": "靴下がなくなる前に、マジで洗濯しなきゃ。",
    "reply": "You've been saying that since Tuesday. Just toss a load in now!",
    "replyJa": "火曜からずっとそれ言ってるよ。今すぐ洗濯機回しちゃいなよ！",
    "related": [
      "a-load-of-laundry",
      "clean-up"
    ]
  },
  "get-home": {
    "focus": "get home",
    "note": "仕事や外出先から自宅へたどり着く「到着」に焦点を当てた表現です。home は副詞なので前置詞 to は不要で、帰宅時間や帰ってからやることを話すときにすっと口から出ます。",
    "alternative": "go home",
    "contrast": "go home は「家に向かって帰る」移動のニュアンスが強く、get home のような「家に到着する」瞬間は表しません。",
    "example": "Text me when you get home so I know you're safe.",
    "translation": "家に着いたら、無事ってわかるように連絡してね。",
    "reply": "Will do! I should be back in about twenty minutes.",
    "replyJa": "了解！20分くらいで着くと思うよ。",
    "related": [
      "come-home",
      "at-home"
    ]
  },
  "end-up": {
    "focus": "ended up",
    "note": "最初の予定とは違ったり、紆余曲折があったりした末に「結局こうなった」と結果を表す表現です。後ろに動詞の -ing 形や名詞句を続け、予想外の展開を語る場面で活きます。",
    "alternative": "turn out",
    "contrast": "turn out は「結果的に〜だと判明する」という客観的な響きが強く、end up のような「気づけばその状態になった」という実感は薄れます。",
    "example": "We meant to grab a quick bite, but we ended up talking for hours.",
    "translation": "軽く食べるつもりが、結局何時間も話し込んじゃったよ。",
    "reply": "Those are always the best nights, honestly.",
    "replyJa": "正直、そういう夜が一番楽しかったりするよね。",
    "related": [
      "end-up-doing",
      "turn-out"
    ]
  },
  "morning-order": {
    "focus": "The first thing I do in the morning is",
    "note": "ここでは The first thing I do is ... や get up など、朝の行動を順番に並べる表現に注目します。序数（first, second）を合図にすると、次にどの動作が来るか流れを追いやすくなります。",
    "alternative": "First, I ...",
    "contrast": "First, I ... はシンプルでテンポが良い一方、The first thing I do is ... の方が「まず最初にやること」を丁寧に強調する響きになります。",
    "example": "The first thing I do in the morning is open the curtains.",
    "translation": "朝いちばん最初にやるのは、カーテンを開けることなんだ。",
    "reply": "Nice. Sunlight wakes me up way faster than coffee does.",
    "replyJa": "いいね。コーヒーより日光の方がずっと早く目が覚めるよね。",
    "related": [
      "get-up",
      "wake-up"
    ]
  },
  "morning-time": {
    "focus": "six forty-five",
    "note": "ここでは wake up at six fifty-nine のような「時＋分」の時刻表現に注目します。英語では数字をそのまま並べて読むため、前半の「時」と後半の「分」を区切って捉えるのがポイントです。",
    "alternative": "wake up at seven",
    "contrast": "ちょうど7時のようなきりのいい時刻に比べ、six fifty-nine のような細かい分単位の表現は数字の連続を素早く区切る意識が要ります。",
    "example": "I set my alarm for six forty-five, not seven.",
    "translation": "アラームは7時じゃなくて6時45分にセットしてるんだ。",
    "reply": "Smart. Giving yourself a fifteen-minute buffer is a lifesaver.",
    "replyJa": "賢いね。15分の余裕を持っておくと本当に助かるよね。",
    "related": [
      "wake-up",
      "in-the-morning"
    ]
  },
  "split-the-bill": {
    "focus": "split the bill",
    "note": "レストランやカフェで食事代を割り勘にするときに使う表現です。友人同士の食事やデート後の会計で「分けようか」と気軽に提案する場面に合います。",
    "alternative": "go Dutch",
    "contrast": "go Dutch に置き換えると、それぞれが自分の頼んだ分を各自で払うニュアンスが前に出ます。総額を人数で均等に分ける場面では split the bill のほうが意図が伝わりやすくなります。",
    "example": "Should we just split the bill evenly?",
    "translation": "会計、みんなで均等に割っちゃおうか？",
    "reply": "Sounds fair to me. We all ordered about the same anyway.",
    "replyJa": "それでいいよ。どうせみんな同じくらい頼んだしね。",
    "related": [
      "pay-for",
      "price-range"
    ]
  },
  "price-range": {
    "focus": "price range",
    "note": "買い物や住まい探し、旅行プランなどで「いくらくらいまで出せるか」という予算帯を尋ねたり伝えたりする表現です。お店の店員とのやり取りでも、友人への相談でもスマートに使えます。",
    "alternative": "budget",
    "contrast": "budget は「上限となる予算額」を指すことが多く、price range のような「〇〇円〜〇〇円」という幅のある価格帯のニュアンスとは少し異なります。",
    "example": "What's your price range for a new laptop?",
    "translation": "新しいノートPC、予算はどのくらいの範囲で考えてる？",
    "reply": "Ideally under a thousand bucks, if I can find a decent one.",
    "replyJa": "いいのが見つかれば、理想は1000ドル以下かな。",
    "related": [
      "split-the-bill",
      "how-much"
    ]
  },
  "live-up-to-the-hype": {
    "focus": "lived up to the hype",
    "note": "SNSや口コミで話題の店・映画・商品などが、前評判どおり本当に素晴らしかったと評価する表現です。否定文にすれば「期待外れだった」とも表せ、感想を語るときにこなれた印象になります。",
    "alternative": "meet expectations",
    "contrast": "meet expectations はビジネス寄りで硬い響きがあり、live up to the hype のような「世間の盛り上がり」に対するワクワク感は出ません。",
    "example": "That new bakery totally lived up to the hype.",
    "translation": "あの新しいパン屋さん、完全に前評判どおりのおいしさだったよ。",
    "reply": "Really? Then I guess it's worth waiting in that long line!",
    "replyJa": "本当に？じゃああの長い行列に並ぶ価値ありだね！",
    "related": [
      "hot-dog",
      "taste-like"
    ]
  },
  "bucket-list": {
    "focus": "bucket list",
    "note": "絶景を見ることや海外移住など、「一生のうちに一度は叶えたいこと」をまとめたリストを指します。夢や目標を楽しく語り合う場面で on my bucket list の形でよく使われます。",
    "alternative": "wish list",
    "contrast": "wish list は欲しい物や近いうちに叶えたい気軽な願いにも使いますが、bucket list は「人生で一度は」というスケールの大きさがあります。",
    "example": "Seeing the northern lights is at the top of my bucket list.",
    "translation": "オーロラを見るのが、死ぬまでにやりたいことリストの1番なんだ。",
    "reply": "Mine too! We should plan a trip to Iceland someday.",
    "replyJa": "私も！いつかアイスランド旅行を計画しようよ。",
    "related": [
      "one-day",
      "in-ones-life"
    ]
  },
  "add-in": {
    "focus": "add in",
    "note": "料理の途中でスパイスや具材を鍋やボウルに足し入れるときによく使われる表現です。単なる add に in が付くことで、「混ぜ合わせる中に加える」という動きのイメージが鮮明になります。",
    "alternative": "put in",
    "contrast": "put in は単に物を入れる広い意味ですが、add in は既存の材料に「追加して足す」というニュアンスがはっきり出ます。",
    "example": "Next, add in a splash of soy sauce and stir it well.",
    "translation": "次に、醤油をひと回し加えてよく混ぜてね。",
    "reply": "Got it. It already smells amazing in here!",
    "replyJa": "了解。もうすでにとってもいい匂いがするよ！",
    "related": [
      "squeeze-out",
      "garlic"
    ]
  },
  "squeeze-out": {
    "focus": "squeeze out",
    "note": "レモンやライムの果汁、あるいは食材の余分な水分などをぎゅっと握って絞り出す動作を表します。out が付くことで、中から外へしっかり出し切るイメージが伝わり、調理の手順説明に欠かせません。",
    "alternative": "press out",
    "contrast": "press out は上から押し付けて出すニュアンスが強く、手で握ってぎゅっと絞る動作には squeeze out の方がぴったり合います。",
    "example": "Make sure to squeeze out the extra water from the tofu first.",
    "translation": "最初に豆腐の余分な水分をしっかり絞り出してね。",
    "reply": "Right, otherwise the stir-fry gets super watery.",
    "replyJa": "だよね、そうしないと炒め物がすごく水っぽくなっちゃうもんね。",
    "related": [
      "add-in",
      "rinse-off"
    ]
  },
  "garlic": {
    "focus": "Add in lots of garlic",
    "note": "料理手順で「たっぷり加える」と伝える Add in lots of garlic の形に注目します。lots of は可算・不可算どちらにも使え、レシピの勢いよく材料を入れる軽快な響きが出ます。",
    "alternative": "a lot of",
    "contrast": "a lot of はより標準的で書き言葉にもなじみますが、lots of のほうが口語的で弾むような印象になります。",
    "example": "Add in lots of garlic before the onions soften.",
    "translation": "玉ねぎがしんなりする前に、にんにくをたっぷり入れてね。",
    "reply": "Got it, I'll chop two more cloves then.",
    "replyJa": "了解、じゃああと2かけ刻んでおくよ。",
    "related": [
      "add-in",
      "lots-of"
    ]
  },
  "hot-dog": {
    "focus": "live up to the hype",
    "note": "評判のグルメを試した感想で使う live up to the hype に注目します。hype は事前の盛り上がりや評判を指し、肯定なら「噂通り絶品」、否定なら「期待外れ」を表せます。",
    "alternative": "meet expectations",
    "contrast": "meet expectations は仕事や評価でも使える落ち着いた表現で、流行の熱気やワクワク感はやや薄れます。",
    "example": "Did that famous hot dog live up to the hype?",
    "translation": "あの有名なホットドッグ、評判通りおいしかった？",
    "reply": "Totally, the crispy bun alone was worth the wait.",
    "replyJa": "最高だったよ、カリカリのパンだけでも並んだ甲斐があった。",
    "related": [
      "live-up-to-the-hype",
      "taste-like"
    ]
  },
  "come-on": {
    "focus": "come on",
    "note": "相手の無理な主張や信じがたい言動に「勘弁してよ」「嘘でしょ」とツッコむ定番の返しです。語調を強めると苛立ちが出ますが、軽く言えば親しい間の冗談交じりのツッコミにもなります。",
    "alternative": "Give me a break",
    "contrast": "Give me a break は呆れやうんざり感がより強く出て、相手を突き放すニュアンスが少し増します。",
    "example": "Oh, come on, Jim, you can't eat the last slice.",
    "translation": "ちょっと待ってよジム、最後の1切れはダメだって。",
    "reply": "Too late, you should have called dibs earlier.",
    "replyJa": "もう遅いよ、もっと早く予約しとくべきだったね。",
    "related": [
      "are-you-kidding-me",
      "what-the-hell"
    ]
  },
  "make-it-up-to": {
    "focus": "make it up to you",
    "note": "約束を破ったり迷惑をかけたりした相手に「今度埋め合わせするよ」と誠意を伝える表現です。it は失敗や残念な出来事全体を指し、I'll make it up to you の形で約束を添えるのが自然です。",
    "alternative": "compensate someone",
    "contrast": "compensate は金銭的な賠償や正式な補償の響きが強く、友人や恋人への気遣いには硬すぎます。",
    "example": "Sorry I missed dinner, I'll make it up to you.",
    "translation": "夕飯すっぽかしてごめん、必ず埋め合わせするよ。",
    "reply": "Okay, then you're buying ramen this Friday.",
    "replyJa": "わかった、じゃあ今週の金曜はラーメンおごりね。",
    "related": [
      "im-sorry",
      "dont-worry"
    ]
  },
  "what-the-hell": {
    "focus": "what the hell",
    "note": "予想外の出来事や理不尽な状況に驚きや怒りをぶつける強い口語です。疑問詞の直後に置いて感情を強調しますが、やや乱暴な響きがあるため職場や目上の人の前では避けるのが無難です。",
    "alternative": "what on earth",
    "contrast": "what on earth は丁寧さを保ちつつ強い驚きを表せるので、フォーマルな場でも角が立ちません。",
    "example": "Wait, what the hell is this blinking icon?",
    "translation": "待って、この点滅してるアイコン一体何なの？",
    "reply": "Relax, that just means your battery is low.",
    "replyJa": "落ち着いて、ただ電池が少ないって合図だよ。",
    "related": [
      "are-you-kidding-me",
      "come-on"
    ]
  },
  "quick-question": {
    "focus": "quick question",
    "note": "本題に入る前に「ちょっと1つだけいい？」と相手の注意を引く便利な前置きです。忙しい同僚や家族に声をかけるとき、時間がかからないと暗に示すことで話しかけやすい空気を作れます。",
    "alternative": "Can I ask you something?",
    "contrast": "Can I ask you something? は少し改まった響きがあり、相手が真面目な相談かと感じる場合があります。",
    "example": "Hey, quick question, did you lock the back door?",
    "translation": "ねえ、ちょっと聞いていい？裏口のカギ閉めた？",
    "reply": "Yep, I double-checked it right before sitting down.",
    "replyJa": "うん、座る直前にちゃんと確認したよ。",
    "related": [
      "quick-opening",
      "excuse-me"
    ]
  },
  "thats-right": {
    "focus": "That's right",
    "note": "相手の言った内容に「その通り」「そうそう」と明確に同意したり、事実を確認したりするときの相づちです。Oh を付けると「あ、そうだった」と思い出した響きになり、会話が自然につながります。",
    "alternative": "Exactly",
    "contrast": "Exactly は「まさにその通り」とより強い共感やピンポイントな一致を強調したいときに向いています。",
    "example": "So we meet at the north exit at six?",
    "translation": "じゃあ6時に北口集合でいいんだよね？",
    "reply": "That's right, right next to the coffee stand.",
    "replyJa": "その通り、コーヒースタンドのすぐ横だよ。",
    "related": [
      "agreement",
      "fair-enough"
    ]
  },
  "go-ahead": {
    "focus": "go ahead",
    "note": "相手に「どうぞ」「先に進めて」と許可や後押しを出すフレーズです。質問を促す場面から順番を譲るときまで幅広く使え、Sure を添えると気さくでウェルカムな印象になります。",
    "alternative": "Be my guest",
    "contrast": "Be my guest は「どうぞご自由に」と少し大げさだったり、ときに皮肉っぽく聞こえることがあります。",
    "example": "Mind if I open the window a bit?",
    "translation": "窓を少し開けてもかまわない？",
    "reply": "Sure, go ahead, it's getting stuffy in here.",
    "replyJa": "いいよどうぞ、ここちょっとムッとしてきたしね。",
    "related": [
      "no-problem",
      "of-course"
    ]
  },
  "quick-opening": {
    "focus": "Quick question",
    "note": "会話で質問を切り出す Quick question が言い直しを挟んで出てくる場面に注目します。冒頭で一度言い淀んでも、短い定型句を言い直すことで相手の視線を自然に引きつけられます。",
    "alternative": "One quick thing",
    "contrast": "One quick thing は質問だけでなく軽い連絡や確認ごと全般を切り出すときにも使いやすい表現です。",
    "example": "Quick question, are you free after lunch?",
    "translation": "ちょっと聞いていい？昼食のあと空いてる？",
    "reply": "I have twenty minutes before my two o'clock call.",
    "replyJa": "2時の電話の前なら20分だけ空いてるよ。",
    "related": [
      "quick-question",
      "ask-a-question"
    ]
  },
  "agreement": {
    "focus": "Yeah, that's right",
    "note": "相手の発言に Yeah, that's right と短い肯定を重ねて返すリズムに注目します。Yeah でまず受け止めてから That's right で確定させると、ぶっきらぼうにならず温かみのある相づちになります。",
    "alternative": "Right, I agree",
    "contrast": "Right, I agree は意見への賛同の響きが強く、単なる事実確認の相づちとしては少し堅く聞こえます。",
    "example": "You grew up near the coast, didn't you?",
    "translation": "海の近くで育ったんだよね？",
    "reply": "Yeah, that's right, five minutes from the beach.",
    "replyJa": "そうそう、その通り、ビーチから5分のところだよ。",
    "related": [
      "thats-right",
      "i-know"
    ]
  },
  "pretty-much": {
    "focus": "pretty much",
    "note": "「だいたい」「要するに」と話をざっくりまとめたり、ほぼ完了した状態を表したりする口語表現です。That's pretty much it で「だいたいそんなところ」と話を切り上げる際にも重宝します。",
    "alternative": "basically",
    "contrast": "basically に置き換えると、細かい点を省いて本質を説明する響きになります。作業の進み具合が「ほぼ完了に近い」という度合いを表す場面では pretty much が合います。",
    "example": "So you're pretty much done with the slides?",
    "translation": "じゃあスライドはだいたい終わったってこと？",
    "reply": "Just need to fix one typo on the last page.",
    "replyJa": "最後のページの誤字を1つ直すだけだよ。",
    "related": [
      "kind-of",
      "sort-of"
    ]
  },
  "kind-of": {
    "focus": "kind of",
    "note": "断定を避けて「ちょっと」「なんというか」と表現を和らげるクッション言葉です。形容詞の前にも動詞の前にも置け、感情や説明をぼかしたいときの自然な口調を作ってくれます。",
    "alternative": "a bit",
    "contrast": "a bit は程度が小さいことを素直に表しますが、kind of のような「うまく言えないけど」という含みは薄いです。",
    "example": "It's kind of hard to explain over text.",
    "translation": "文章だとちょっと説明しづらいんだよね。",
    "reply": "No worries, let's just hop on a quick call.",
    "replyJa": "気にしないで、軽く電話で話そうよ。",
    "related": [
      "sort-of",
      "kind-of-like"
    ]
  },
  "i-would-say": {
    "focus": "I would say",
    "note": "自分の意見や見積もりを「私ならこう言うかな」「思うに」と控えめに差し出す前置きです。I think よりも一歩引いた柔らかい響きがあり、根拠が完全でない推測や個人の好みを述べる場面になじみます。",
    "alternative": "In my opinion",
    "contrast": "In my opinion は主張をはっきり立てる硬めの表現で、日常の軽い見積もりには少し大げさに響きます。",
    "example": "How long does the hike usually take?",
    "translation": "そのハイキングって普段どのくらいかかるの？",
    "reply": "I would say about two hours at an easy pace.",
    "replyJa": "ゆっくり歩いて2時間くらいかなと思うよ。",
    "related": [
      "id-say",
      "i-think"
    ]
  },
  "not-necessarily": {
    "focus": "Not necessarily",
    "note": "相手の決めつけや一般論に対し「必ずしもそうとは限らないよ」と穏やかに反論する表現です。全面否定を避けつつ例外の存在を示せるため、議論やアドバイスで角を立てずに視点を広げられます。",
    "alternative": "not always",
    "contrast": "not always に置き換えると「いつもそうとは限らない」と頻度の話になります。安さと質の悪さのような因果関係や必然性を否定したい場面では not necessarily のほうが焦点が合います。",
    "example": "Is the cheapest flight always the worst?",
    "translation": "一番安い便ってやっぱり一番微妙なのかな？",
    "reply": "Not necessarily, sometimes the timing is just unpopular.",
    "replyJa": "必ずしもそうとは限らないよ、時間帯が不人気なだけのこともあるし。",
    "related": [
      "not-exactly",
      "at-all"
    ]
  },
  "good-fit": {
    "focus": "good fit",
    "note": "職場やチーム、役割に対して「相性がいい」「ぴったりの人材だ」と評価する言い方です。面接で志望理由や適性を語るときだけでなく、服や道具が条件に合うかを話す場面でも使えます。",
    "alternative": "the right match",
    "contrast": "the right match は組み合わせの相性を強調する響きがあり、職場での役割適性には good fit のほうが自然です。",
    "example": "Why do you think you're a good fit here?",
    "translation": "なぜ自分がここに合っていると思いますか？",
    "reply": "I enjoy fast feedback and working closely with designers.",
    "replyJa": "素早いフィードバックとデザイナーとの密な連携が得意だからです。",
    "related": [
      "align-with",
      "work-well-with"
    ]
  },
  "handle-stress": {
    "focus": "handle stress",
    "note": "プレッシャーのかかる状況で「ストレスにどう対処するか」を表す実用的な組み合わせです。面接の定番質問でよく登場し、感情を抑えるだけでなく実務的にさばくニュアンスを含みます。",
    "alternative": "cope with stress",
    "contrast": "cope with stress はつらい状況に何とか耐えて乗り切る響きが強く、handle のほうが余裕を持って対処する印象です。",
    "example": "How do you handle stress before a big deadline?",
    "translation": "大きな締め切り前のストレスってどうやって対処してる？",
    "reply": "I break the work into tiny tasks and take short walks.",
    "replyJa": "作業を細かく分けて、短く散歩するようにしてるよ。",
    "related": [
      "deal-with",
      "stay-calm"
    ]
  },
  "align-with": {
    "focus": "align with",
    "note": "価値観や目標、方針などが「〜と一致する」「足並みがそろう」と表す少しスマートな動詞句です。ビジネスや面接で、自分の方向性と相手の期待が噛み合っていることを伝える際に活躍します。",
    "alternative": "match",
    "contrast": "match は見た目や条件が単純に合う場面に広く使え、align with のような理念や方向性の調和感は薄れます。",
    "example": "Does this new schedule align with your team's goals?",
    "translation": "この新しい予定、君のチームの目標と合致してる？",
    "reply": "Yes, it gives us extra time for testing before launch.",
    "replyJa": "はい、公開前のテストに余裕が持てるのでぴったりです。",
    "related": [
      "good-fit",
      "work-together"
    ]
  },
  "on-time": {
    "focus": "on time",
    "note": "電車や支払い、集合などが「予定の時刻通りに」遅れず行われることを表します。in time（間に合って）と混同しやすいですが、on time はスケジュール通りの正確さに焦点があります。",
    "alternative": "punctual",
    "contrast": "punctual は「時間を守る」という人の性格や習慣を指す形容詞で、電車や支払いなど物事の予定には使いません。",
    "example": "Did the morning express arrive on time today?",
    "translation": "今朝の特急、今日は時間通りに着いた？",
    "reply": "Right on the dot, which saved my first meeting.",
    "replyJa": "ぴったり時間通りだったよ、おかげで最初の会議に間に合った。",
    "related": [
      "right-away",
      "make-it"
    ]
  },
  "rinse-off": {
    "focus": "rinse off",
    "note": "石けんの泡や汚れを水で「さっと洗い流す」動作を指す句動詞です。off が表面から離れるイメージを添えるため、ゴシゴシ洗う wash とは違い、流水で軽くすすぎ落とす場面にぴったりです。",
    "alternative": "wash off",
    "contrast": "wash off は洗剤を使ったりこすったりして汚れをしっかり落とす響きがあり、rinse off より手間がかかります。",
    "example": "Don't forget to rinse off the berries before serving.",
    "translation": "出す前にベリーをさっと洗い流すのを忘れないでね。",
    "reply": "Already did, they're drying on a paper towel now.",
    "replyJa": "もう洗ったよ、今キッチンペーパーの上で水気を取ってるとこ。",
    "related": [
      "clean-up",
      "do-laundry"
    ]
  },
  "get-ready-for": {
    "focus": "get ready for",
    "note": "出勤や旅行、新しい一週間などに向けて「〜の準備をする」と広く使える表現です。身支度を整える物理的な準備から、気持ちを切り替えて備える場面まで日常的にこなれた響きで言えます。",
    "alternative": "prepare for",
    "contrast": "prepare for は試験や会議など計画的・本格的な準備に向いており、朝の身支度には少し硬く聞こえます。",
    "example": "Give me ten minutes to get ready for dinner.",
    "translation": "夕飯の支度をするから10分だけ待って。",
    "reply": "Take your time, I haven't even found my keys yet.",
    "replyJa": "ゆっくりでいいよ、僕もまだカギが見つかってないんだ。",
    "related": [
      "be-ready",
      "be-ready-to-do"
    ]
  },
  "a-load-of-laundry": {
    "focus": "load of laundry",
    "note": "洗濯機を1回まわす分の衣類をまとめて「洗濯1回分」と数える表現です。laundry は不可算名詞なので、a load of を付けることで「あと1回分残っている」のように具体的に量を表せます。",
    "alternative": "a batch of laundry",
    "contrast": "a batch of laundry は意味は通じますがやや不自然で、日常では洗濯機の容量を指す load を使うのが定番です。",
    "example": "I still have one more load of laundry left.",
    "translation": "まだ洗濯があと1回分残ってるんだよね。",
    "reply": "Throw my gym shirts in if there's room.",
    "replyJa": "空きがあったら僕のジム用シャツも入れといて。",
    "related": [
      "do-laundry",
      "clean-up"
    ]
  },
  "pretty-sure": {
    "focus": "pretty sure",
    "note": "100％と言い切るほどではないものの「たぶん間違いない」「ほぼ確信してる」と伝える口語表現です。記憶をたどって確認するときに、断定の責任を少し和らげつつ自信を示せます。",
    "alternative": "almost certain",
    "contrast": "almost certain は書き言葉や改まった会話向けの硬い響きで、日常のちょっとした確認には大げさです。",
    "example": "Are you sure you turned off the stove?",
    "translation": "コンロちゃんと消したか確実？",
    "reply": "I'm pretty sure I did, I remember clicking the knob.",
    "replyJa": "たぶん間違いないよ、つまみをカチッと回した記憶があるし。",
    "related": [
      "be-sure",
      "i-guess"
    ]
  },
  "in-a-row": {
    "focus": "in a row",
    "note": "同じ出来事が途切れず「連続で」「立て続けに」起きる様子を表します。数字と組み合わせて three days in a row のように使うと、雨が続いた日や習慣の継続などを端的に伝えられます。",
    "alternative": "consecutively",
    "contrast": "consecutively に置き換えると、ニュース記事や報告書のように客観的で改まった響きになります。友人との雑談で雨続きを嘆くような場面では、in a row のほうが砕けたトーンに合います。",
    "example": "We've had rain four weekends in a row.",
    "translation": "4週末連続で雨が降ってるよ。",
    "reply": "At this point I'm just buying a better raincoat.",
    "replyJa": "こうなったらもうちょっといいレインコート買うしかないね。",
    "related": [
      "all-the-time",
      "every-time"
    ]
  },
  "out-of-breath": {
    "focus": "out of breath",
    "note": "階段を駆け上がったり運動したりして「息が切れている」状態を表す表現です。be out of breath の形でそのまま体調や疲労感を伝えられ、少し大げさに笑いを誘う場面でも使えます。",
    "alternative": "breathless",
    "contrast": "breathless は息切れだけでなく「息をのむほど感動した」という意味でも使われ、やや文学的な響きがあります。",
    "example": "I'm already out of breath after those stairs.",
    "translation": "あの階段だけで、もう息が切れちゃったよ。",
    "reply": "Same here, let's pretend we're admiring the view.",
    "replyJa": "僕もだよ、景色を眺めてるフリして休もう。",
    "related": [
      "take-a-breath",
      "take-a-break"
    ]
  },
  "heat-up": {
    "focus": "heat up",
    "note": "フライパンや料理を「温める・熱する」ときに使う句動詞です。自動詞なら「温まる」、他動詞なら heat it up のように「温める」となり、料理の手順や残り物の温め直しで自然に使えます。",
    "alternative": "warm up",
    "contrast": "warm up は「心地よく温める・準備運動する」という穏やかな響きで、フライパンをしっかり熱する場面には弱いです。",
    "example": "Let the pan heat up before adding the oil.",
    "translation": "油を入れる前にフライパンをしっかり温めてね。",
    "reply": "Got it, I'll wait until I feel the warmth.",
    "replyJa": "了解、熱気を感じるまで待ってみるよ。",
    "related": [
      "add-in",
      "squeeze-out"
    ]
  },
  "taste-like": {
    "focus": "tastes like",
    "note": "食べ物の味を別のものに例えて「〜みたいな味がする」と説明する基本表現です。具体的な食材だけでなく、しょっぱすぎる料理を死海に例えるなどユーモラスな感想にも広く応用できます。",
    "alternative": "have a flavor of",
    "contrast": "have a flavor of は「〜の風味がほのかにある」という丁寧な表現で、率直な印象を言うには少し硬いです。",
    "example": "What is in this sauce? It tastes like ginger.",
    "translation": "このソース何が入ってるの？しょうがみたいな味がする。",
    "reply": "Good catch, I grated a little fresh ginger in.",
    "replyJa": "よく気づいたね、生のしょうがを少しすりおろしたんだ。",
    "related": [
      "look-like",
      "sound-like"
    ]
  },
  "are-you-kidding-me": {
    "focus": "are you kidding me",
    "note": "信じられない展開や理不尽な出来事に「冗談でしょ」「嘘だろ」と呆れや苛立ちをぶつける表現です。actually を挟むと感情がさらに強まり、親しい間柄なら驚き混じりのツッコミにもなります。",
    "alternative": "Are you serious?",
    "contrast": "Are you serious? は怒りよりも純粋な驚きや確認のニュアンスが強く、相手への苛立ちはやや抑えめです。",
    "example": "The train is delayed another forty minutes, are you kidding me?",
    "translation": "電車さらに40分遅れだって、冗談でしょ？",
    "reply": "Let's just grab a coffee, we're not going anywhere soon.",
    "replyJa": "もうコーヒーでも飲もうよ、当分動きそうにないし。",
    "related": [
      "come-on",
      "what-the-hell"
    ]
  },
  "cover-for": {
    "focus": "cover for",
    "note": "同僚が休んだときに「代わりを務める」、あるいは誰かのミスを「かばう」という意味の句動詞です。職場でのシフト交代から、ちょっとした遅刻をごまかす場面まで幅広く使われます。",
    "alternative": "fill in for",
    "contrast": "fill in for は「代理を務める」という意味に限られ、誰かをかばったり言い訳をしたりするニュアンスはありません。",
    "example": "Can you cover for me during the two o'clock check-in?",
    "translation": "2時の確認ミーティング、私の代わりに出てもらえる？",
    "reply": "Sure, send me your notes and I'll handle it.",
    "replyJa": "いいよ、メモを送ってくれればうまくやっとくよ。",
    "related": [
      "help-someone-do",
      "rely-on"
    ]
  },
  "if-i-were-you": {
    "focus": "If I were you",
    "note": "「もし私が君の立場なら」と前置きして、相手に助言や軽い忠告を伝える仮定法の定番です。命令調を避けて自分の選択として示すため、押しつけがましさを抑えつつ本音のアドバイスができます。",
    "alternative": "You should",
    "contrast": "You should は直接的に「〜すべきだ」と指示する響きがあり、相手によっては少し説教くさく聞こえます。",
    "example": "If I were you, I'd call ahead before driving over.",
    "translation": "私が君なら、車で行く前に一度電話しておくよ。",
    "reply": "Good call, I'd hate to get there and find it closed.",
    "replyJa": "ナイス判断、着いて閉まってたらショックだしね。",
    "related": [
      "why-dont-you",
      "should-have-done"
    ]
  },
  "make-sense": {
    "focus": "makes sense",
    "note": "話の筋が通っていたり、理由を聞いて「なるほど、納得した」と感じたりするときに使う表現です。That makes sense と返せば、相手の説明を理解して受け入れたサインになります。",
    "alternative": "be logical",
    "contrast": "be logical は論理的かどうかを客観的に評価する硬い言い方で、「腑に落ちた」という日常の納得感は出ません。",
    "example": "Oh, that makes sense why the file wouldn't open.",
    "translation": "あー、だからファイルが開かなかったのか、納得したよ。",
    "reply": "Yeah, once I updated the app it loaded right away.",
    "replyJa": "そうなんだよ、アプリを更新したらすぐ開いたんだ。",
    "related": [
      "fair-enough",
      "i-see"
    ]
  },
  "lock-in": {
    "focus": "lock in",
    "note": "仕事や勉強、試合の前に「よし、本気を出して集中しよう」と気持ちを切り替えるスラング寄りの表現です。周囲の雑音を遮断して目の前のタスクに没頭する強い意志がにじみ、仲間への掛け声にも使えます。",
    "alternative": "focus",
    "contrast": "focusは落ち着いた標準的な表現で仕事や学習全般に使えますが、lock inはスイッチを入れて一気にゾーンに入るような気合と熱量があります。",
    "example": "The deadline is tonight, so I really need to lock in.",
    "translation": "今夜が締め切りだから、マジで集中しなきゃ。",
    "reply": "I'll make some coffee and leave you to it.",
    "replyJa": "コーヒー淹れてくるから、邪魔しないでおくね。",
    "related": [
      "focus-on",
      "get-into"
    ]
  },
  "fair-enough": {
    "focus": "Fair enough",
    "note": "相手の言い分や事情を聞いて「なるほど、一理あるね」「それなら仕方ないか」と納得し、受け入れるときの相づちです。完全な賛成でなくても、相手の立場を尊重して話を前に進めたいときに便利です。",
    "alternative": "makes sense",
    "contrast": "makes senseは論理的に筋が通っていると納得する響きですが、fair enoughは相手の条件や主張を「まあ妥当だね」と折り合いをつけて認める感触です。",
    "example": "I can't join tonight because I have an early flight tomorrow.",
    "translation": "明日の朝早いフライトがあるから、今夜は行けないんだ。",
    "reply": "Fair enough, get some rest and have a safe trip.",
    "replyJa": "そりゃ仕方ないね、ゆっくり休んで気をつけて行ってきて。",
    "related": [
      "make-sense"
    ]
  },
  "ask-for": {
    "focus": "ask the manager for",
    "note": "人や店に対して、物や許可、助けなどをはっきり求めるときに使います。ask A for Bの形で「AにBを頼む」となり、丁寧なお願いから率直な要求まで、口調次第で幅広い場面に対応できます。",
    "alternative": "request",
    "contrast": "requestは書面やビジネスでよく使われる硬めで改まった響きですが、ask forは日常会話で自然に使える親しみやすさがあります。",
    "example": "Did you ask the manager for Friday off?",
    "translation": "店長に金曜の休みをお願いした？",
    "reply": "Yeah, she said it's fine as long as I finish my shift swaps.",
    "replyJa": "うん、シフトの交代さえ済ませればいいってさ。",
    "related": [
      "apply-for",
      "ask-someone-to-do"
    ]
  },
  "care-about": {
    "focus": "cares about",
    "note": "人や物事に対して「大事に思っている」「気にかけて心を配っている」という温かい関心を示す表現です。表面的な興味ではなく、相手の幸せや結果に本気で向き合う姿勢が伝わります。",
    "alternative": "be interested in",
    "contrast": "be interested inは好奇心や興味があるという知的なニュアンスですが、care aboutは愛情や責任感を持って大切に思う感情がこもります。",
    "example": "You can tell she really cares about her students.",
    "translation": "彼女、本当に生徒たちのことを大切に思ってるのが伝わるよね。",
    "reply": "Totally, she even stays late to help them prep for exams.",
    "replyJa": "ほんとそれ、試験対策のために遅くまで残って見てあげてるし。",
    "related": [
      "worry-about",
      "take-care-of"
    ]
  },
  "come-back": {
    "focus": "comes back",
    "note": "話し手が今いる場所へ、離れていた人や自分が再び戻ってくる動きを表します。旅行や外出からの帰宅だけでなく、気に入った店や土地をもう一度訪れる場面でも自然に使われます。",
    "alternative": "return",
    "contrast": "returnはやや硬く事務的な響きがあり書き言葉寄りですが、come backは会話で「戻ってくるよ」「また来るね」と温かく伝えられます。",
    "example": "Let's hide the cake before Maya comes back.",
    "translation": "マヤが戻ってくる前にケーキ隠そう。",
    "reply": "Good call, I'll tuck it in the back of the fridge.",
    "replyJa": "ナイス、冷蔵庫の奥にしまっとくね。",
    "related": [
      "go-back",
      "get-back"
    ]
  },
  "come-from": {
    "focus": "come from",
    "note": "出身地や原材料の出どころだけでなく、自信やアイデアなどが「何から生まれるか」という源泉を表すときにも使います。物事のルーツや背景をシンプルに説明したい場面で重宝します。",
    "alternative": "be from",
    "contrast": "be fromは人の出身地や物の産地を述べるのが中心ですが、come fromは原材料や感情の源など抽象的な由来まで幅広く表せます。",
    "example": "Where does that great smell come from?",
    "translation": "そのいい匂い、どこからしてるの？",
    "reply": "My neighbor is baking cinnamon rolls again.",
    "replyJa": "お隣さんがまたシナモンロール焼いてるんだよ。",
    "related": [
      "be-from",
      "come-out"
    ]
  },
  "come-in": {
    "focus": "come in",
    "note": "話し手がいる部屋や建物、乗り物などの中へ誰かが入ってくる場面で使います。ドアをノックされたときの「どうぞ入って」という呼びかけから、出社や入店の描写まで日常に密着した表現です。",
    "alternative": "enter",
    "contrast": "enterは案内表示や改まった文章向けの硬い語ですが、come inは日常の会話で気軽に中へ招き入れたり入室を語ったりできます。",
    "example": "Hey, the door's unlocked, so just come in!",
    "translation": "ねえ、鍵開いてるからそのまま入って！",
    "reply": "Thanks! I brought some pastries from the bakery downstairs.",
    "replyJa": "ありがとう！下のパン屋で焼き菓子買ってきたよ。",
    "related": [
      "go-in",
      "get-in"
    ]
  },
  "come-out": {
    "focus": "comes out",
    "note": "映画や新曲、ゲーム、商品などが世間に向けて新しく公開・発売されるときに使います。待ち望んでいたリリース日を話題にするときにぴったりで、主語には作品や製品そのものを置きます。",
    "alternative": "be released",
    "contrast": "be releasedは公式発表やニュース記事のような客観的で硬い響きですが、come outはファン同士の会話で「もうすぐ出るね」と気軽に話せます。",
    "example": "The new season of that drama comes out this Friday.",
    "translation": "あのドラマの新シーズン、今週の金曜に配信されるんだよ。",
    "reply": "No way, I'm canceling my weekend plans to binge it.",
    "replyJa": "マジで、週末の予定キャンセルして一気見するわ。",
    "related": [
      "come-out-of",
      "come-from"
    ]
  },
  "come-up": {
    "focus": "coming up",
    "note": "話し手がいる場所へ、南や遠方、あるいは低い場所から「上ってくる・やって来る」という移動を表します。地元から都市部へ出てくる、あるいは遊びに訪ねてくるような距離感や温かみが伝わります。",
    "alternative": "visit",
    "contrast": "visitは単に訪問するという中立的な表現ですが、come upは遠くや下のほうからわざわざこちらへ来てくれるという方向性や距離感が含まれます。",
    "example": "My parents are coming up to Tokyo next weekend.",
    "translation": "来週末、両親が東京に遊びに来るんだ。",
    "reply": "Nice! Are you taking them to that sushi place you like?",
    "replyJa": "いいね！お気に入りのあのお寿司屋さんに連れて行くの？",
    "related": [
      "come-back",
      "come-home"
    ]
  },
  "come-with": {
    "focus": "come with",
    "note": "商品に付属品がセットで付いてくる場合や、ある立場・経験に感情や責任が自然と伴う場合に使います。「それがセットになっている」という一体感を手軽に伝えられる便利な言い回しです。",
    "alternative": "include",
    "contrast": "includeはリストや仕様書のように「中身に含む」と事務的に説明する響きですが、come withは「おまけや特典が最初から付いてくる」という自然な感覚があります。",
    "example": "Does this camera come with a memory card?",
    "translation": "このカメラ、メモリーカードも付いてきますか？",
    "reply": "No, that's sold separately, but a spare battery is in the box.",
    "replyJa": "いえ、別売りですが予備バッテリーは箱に入っていますよ。",
    "related": [
      "go-with",
      "come-out"
    ]
  },
  "end-up-doing": {
    "focus": "ended up talking",
    "note": "当初の予定や意図とは違う流れになっても、紆余曲折の末に「結局〜する羽目になる・〜することになる」と結果を表す表現です。動名詞を後ろに置き、意外な結末や自然な成り行きを語るときに活躍します。",
    "alternative": "turn out",
    "contrast": "turn outは「結果的に〜だと判明する」という事実の着地に焦点がありますが、end up doingは自分が最終的にその行動に行き着いたという過程のニュアンスが強いです。",
    "example": "We meant to grab a quick coffee, but we ended up talking for three hours.",
    "translation": "ちょっとコーヒー飲むつもりが、結局3時間も話し込んじゃったよ。",
    "reply": "That's always a sign of a great catch-up.",
    "replyJa": "それだけ話が弾んだってことだね。",
    "related": [
      "end-up",
      "turn-out"
    ]
  },
  "figure-out": {
    "focus": "figure out",
    "note": "複雑な問題やわからない原因に対して、頭をひねって「考え出す」「解決策を見つける」ときに使います。ただ偶然知るのではなく、試行錯誤の末に納得へたどり着く手応えが込められています。",
    "alternative": "solve",
    "contrast": "solveは数学の問題や事件など明確な正解を解く硬めの響きですが、figure outは日常のモヤモヤや手順を自分なりに理解して解決する親しみやすさがあります。",
    "example": "I'm still trying to figure out how to sync this calendar.",
    "translation": "このカレンダーの同期方法、まだ格闘中なんだよね。",
    "reply": "Let me take a look, I set mine up yesterday.",
    "replyJa": "ちょっと見せて、昨日自分のを設定したばかりだから。",
    "related": [
      "find-out",
      "come-up-with"
    ]
  },
  "find-out": {
    "focus": "find out",
    "note": "それまで知らなかった事実や情報に、調べたり人から聞いたりして「気づく・知る」という意味です。驚きや発見のニュアンスがあり、疑問詞節を後ろに続けて「何が〜か知る」とよく使います。",
    "alternative": "discover",
    "contrast": "discoverは科学的な発見や未知の場所を見つけるような大げさな響きになりがちですが、find outは日常のちょっとした事実や答えを知る場面に自然になじみます。",
    "example": "Let's check the board to find out which gate we're leaving from.",
    "translation": "どのゲートから出発するか、案内板で確認しよう。",
    "reply": "Good idea, I think it's over by the coffee shop.",
    "replyJa": "そうだね、たしかコーヒーショップの向こう側だよ。",
    "related": [
      "figure-out"
    ]
  },
  "focus-on": {
    "focus": "focus on",
    "note": "散らばりがちな意識を特定の目標や作業にギュッと向ける表現です。勉強や仕事のアドバイスで「まずはこれに絞って取り組もう」と優先順位を示すときにも非常によく使われます。",
    "alternative": "concentrate on",
    "contrast": "concentrate onは精神を研ぎ澄ませて目の前の作業に集中する響きですが、focus onは視点を絞って特定のテーマや習慣に力を注ぐ広い意味で使えます。",
    "example": "This month I want to focus on improving my pronunciation.",
    "translation": "今月は発音を良くすることに集中したいんだ。",
    "reply": "Recording yourself for five minutes a day really helps with that.",
    "replyJa": "毎日5分自分の声を録音すると、けっこう効果あるよ。",
    "related": [
      "lock-in",
      "get-into"
    ]
  },
  "get-into": {
    "focus": "get into",
    "note": "趣味や作業、一日のスケジュールなどに「本格的に取りかかる」「どっぷり没頭する」ときの表現です。動画の冒頭で「さあ本題に入ろう」とテンポよく切り替える掛け声としても定番です。",
    "alternative": "dive into",
    "contrast": "dive intoは勢いよく飛び込むような積極的でダイナミックな響きですが、get intoは自然に話題や活動の中へ入っていく日常的な使いやすさがあります。",
    "example": "Alright, coffee's ready—let's get into today's tasks.",
    "translation": "よし、コーヒーも準備できたし、今日の作業に取りかかろう。",
    "reply": "Sounds good, which one should we knock out first?",
    "replyJa": "了解、どれから片付けようか？",
    "related": [
      "focus-on",
      "go-into"
    ]
  },
  "give-up": {
    "focus": "give up",
    "note": "続けてきた挑戦や努力を「あきらめる」「途中でやめる」という意味です。Don't give upのように相手を励ます場面や、自分の強い決意を語るときに感情を込めてよく使われます。",
    "alternative": "quit",
    "contrast": "quitは仕事や習慣をスパッと辞める行動そのものを指しますが、give upは困難に直面して希望や挑戦を手放す心理的なニュアンスが強く出ます。",
    "example": "This guitar chord is impossible, I'm about to give up.",
    "translation": "このギターのコード無理すぎる、もうあきらめそう。",
    "reply": "Don't give up yet—your fingers just need a few more days to adjust.",
    "replyJa": "まだあきらめないで、指が慣れるまであと数日だけだよ。",
    "related": [
      "stop-doing",
      "keep-going"
    ]
  },
  "go-back": {
    "focus": "go back",
    "note": "今いる場所から以前いた場所へ「戻る」、あるいは過去の作業や手順を「振り返ってやり直す」ときに使います。話し手がいる場所へ戻るcome backと対になる、離れていく方向の動きです。",
    "alternative": "return",
    "contrast": "returnはやや改まった表現で文書にも向きますが、go backは会話で「元の場所や手順に戻る」ことを軽やかに伝えられます。",
    "example": "I forgot my charger, so I have to go back to the office.",
    "translation": "充電器忘れちゃったから、オフィスに戻らなきゃ。",
    "reply": "Wait, you can just borrow mine for tonight.",
    "replyJa": "ちょっと待って、今夜だけ私の貸してあげるよ。",
    "related": [
      "come-back",
      "go-back-to"
    ]
  },
  "go-on": {
    "focus": "going on",
    "note": "身の回りで何かが「起こっている」「進行している」状態を表します。What's going on?は「どうしたの？」と状況を尋ねたり、親しい間柄で「最近どう？」と挨拶したりする定番フレーズです。",
    "alternative": "happen",
    "contrast": "happenは出来事の発生を客観的に述べる響きですが、go onは今まさに目の前で状況が進行しているライブ感や日常の会話らしさがあります。",
    "example": "Hey, what's going on with the kitchen renovation?",
    "translation": "ねえ、キッチンのリフォームって今どんな感じ？",
    "reply": "They just finished the tiles, so it's finally looking great.",
    "replyJa": "タイル貼り終わったところだから、ようやくいい感じになってきたよ。",
    "related": [
      "happen-to-someone",
      "keep-going"
    ]
  },
  "go-out": {
    "focus": "going out",
    "note": "食事や遊び、デートなどのために家から「出かける」ときに使います。単なる外出というより、おしゃれをしたり誰かと楽しんだりする社交的なお出かけのニュアンスが自然に含まれます。",
    "alternative": "leave the house",
    "contrast": "leave the houseは単に家を出るという物理的な行動を指しますが、go outは遊びや食事など楽しむ目的で外へ繰り出す響きがあります。",
    "example": "Do you feel like going out for Thai food tonight?",
    "translation": "今夜、タイ料理食べに出かけない？",
    "reply": "I'd love to, I've been craving pad thai all week.",
    "replyJa": "行きたい！今週ずっとパッタイ食べたかったんだ。",
    "related": [
      "hang-out",
      "get-out"
    ]
  },
  "go-through": {
    "focus": "go through",
    "note": "厳しい訓練や辛い時期、複雑な手続きなどを「身をもって経験する」「耐え抜く」という意味です。単なる体験ではなく、大変なプロセスを最初から最後までくぐり抜ける重みが伝わります。",
    "alternative": "experience",
    "contrast": "experienceは良いことも悪いことも中立的に「経験する」と言えますが、go throughは苦労や試練を乗り越える大変さに焦点が当たります。",
    "example": "I can't imagine how stressful it was to go through that move alone.",
    "translation": "あの引っ越しを一人で乗り切るの、どれだけ大変だったか想像もつかないよ。",
    "reply": "Honestly, I'm just glad all the boxes are finally unpacked.",
    "replyJa": "ほんと、ようやく段ボール全部開け終わってホッとしてる。",
    "related": [
      "get-through",
      "deal-with"
    ]
  },
  "go-to-bed": {
    "focus": "go to bed",
    "note": "一日の終わりに布団やベッドに入って「寝る・就寝する」という生活習慣を表します。実際に眠りに落ちる瞬間（fall asleep）よりも、「寝る準備をしてベッドに入る」行動そのものを指します。",
    "alternative": "fall asleep",
    "contrast": "fall asleepは意識が途切れて眠りに落ちる瞬間を指しますが、go to bedは寝るためにベッドへ行く行動全体を表すので夜のルーティンを語るのに自然です。",
    "example": "I usually read a chapter or two before I go to bed.",
    "translation": "寝る前にたいてい1、2章だけ本を読むんだ。",
    "reply": "Nice habit—I always end up scrolling on my phone instead.",
    "replyJa": "いい習慣だね、私はいつも代わりにスマホ見ちゃうよ。",
    "related": [
      "fall-asleep",
      "wake-up"
    ]
  },
  "grow-up": {
    "focus": "grew up",
    "note": "子ども時代から少しずつ「育つ・大人になる」という成長の過程を表します。育った環境や幼少期の習慣を振り返って語るときに、懐かしさや背景を添えて自然に使われます。",
    "alternative": "mature",
    "contrast": "matureは精神面や身体が成熟するというやや硬い響きですが、grow upは子ども時代の環境や思い出を交えて「育った」と温かく語れます。",
    "example": "I grew up near the ocean, so I still miss the sound of the waves.",
    "translation": "海の近くで育ったから、今でも波の音が恋しくなるんだ。",
    "reply": "That sounds amazing—we should plan a beach trip soon.",
    "replyJa": "それ最高だね、近いうちに海へ旅行計画しようよ。",
    "related": [
      "go-to-bed",
      "in-ones-life"
    ]
  },
  "have-no-idea": {
    "focus": "have no idea",
    "note": "「まったくわからない」「見当もつかない」と強調して伝える定番表現です。また、You have no idea how ...の形で「どれほど〜か想像もつかないよ」と感情の強さを表すのにもよく使われます。",
    "alternative": "don't know",
    "contrast": "don't knowは単純に知らないという中立的な答えですが、have no ideaは「本当にさっぱり見当がつかない」とお手上げのニュアンスが強まります。",
    "example": "I have no idea where I put my sunglasses.",
    "translation": "サングラスどこに置いたか、マジで見当もつかない。",
    "reply": "Check the top of your head—they're right there.",
    "replyJa": "頭の上見てみなよ、そこに乗ってるから。",
    "related": [
      "i-dont-know",
      "figure-out"
    ]
  },
  "look-at": {
    "focus": "Look at",
    "note": "意識して視線をある対象へ向ける「〜を見る」という意味です。写真や車を眺めるときだけでなく、詩や資料をじっくり検討・分析する場面でも幅広く使われる基本の句動詞です。",
    "alternative": "watch",
    "contrast": "watchはテレビやスポーツなど動きのあるものを継続して見る響きですが、look atは静止したものや特定の対象へパッと視線を向ける場面に合います。",
    "example": "Look at that sunset over the river!",
    "translation": "川の向こうの夕焼け見てよ！",
    "reply": "Whoa, the sky is completely pink—grab your phone!",
    "replyJa": "わあ、空が真っピンクじゃん、スマホ出して！",
    "related": [
      "look-for",
      "look-like"
    ]
  },
  "look-for": {
    "focus": "looking for",
    "note": "なくした物や探している人、条件に合うお店などを「見つけようとして探す」動作を表します。目的のものがまだ見つかっていない進行中の状態にぴったりで、店員に尋ねるときにも便利です。",
    "alternative": "search for",
    "contrast": "search forはデータ検索や徹底的な捜索など少し硬く大がかりな響きですが、look forは日常で人や物を気軽に探す場面に自然になじみます。",
    "example": "Excuse me, I'm looking for the oat milk.",
    "translation": "すみません、オーツミルクを探しているんですが。",
    "reply": "It's in aisle four, right next to the almond milk.",
    "replyJa": "4番通路の、アーモンドミルクのすぐ隣にありますよ。",
    "related": [
      "look-at",
      "find-out"
    ]
  },
  "look-like": {
    "focus": "looks like",
    "note": "外見や印象が「〜のように見える」「〜に似ている」と伝える表現です。名詞を続けて例え話にしたり、What does ... look like?で人や物の見た目を尋ねたりと、描写の場面で大活躍します。",
    "alternative": "seem like",
    "contrast": "seem likeは雰囲気や状況から「〜のようだ」と感じる全般的な印象ですが、look likeは主に目で見た外観や視覚的な類似を伝えるのに向きます。",
    "example": "That cloud looks like a giant turtle.",
    "translation": "あの雲、巨大なカメみたいに見えるよ。",
    "reply": "Oh yeah, I totally see the shell and everything!",
    "replyJa": "あ、ほんとだ、甲羅とかもろにそう見える！",
    "related": [
      "seem-like",
      "sound-like"
    ]
  },
  "pick-up": {
    "focus": "pick up",
    "note": "注文していた品物や修理が終わった車、焼き上がった作品などを「受け取りに行く」という意味です。準備が整ったものを取りに行って回収するイメージで、テイクアウトやクリーニングでも定番です。",
    "alternative": "collect",
    "contrast": "collectはイギリス英語や案内表示でよく使われるやや丁寧な響きですが、pick upは日常会話で「取りに行くね」と軽やかに言えます。",
    "example": "I'm swinging by the bakery to pick up our cake.",
    "translation": "ケーキ受け取りにパン屋さん寄ってくるね。",
    "reply": "Awesome, I'll clear some space in the fridge before you get back.",
    "replyJa": "やった、戻ってくる前に冷蔵庫のスペース空けとくね。",
    "related": [
      "take-out",
      "get-home"
    ]
  },
  "put-in": {
    "focus": "put a hundred-yen coin in",
    "note": "コインを投入口に入れたり、料理に牛乳や調味料を加えたりと、容器や空間の「中に入れる」動作を表します。put A in B のように対象を間に挟む形もよく使われます。",
    "alternative": "add",
    "contrast": "add に置き換えると、既存の料理やリストに何かを「追加する」ニュアンスになります。ロッカーにコインを入れるような物理的に穴や容器の中へ収める場面では put in が適しています。",
    "example": "You need to put a hundred-yen coin in to use the locker.",
    "translation": "このロッカーを使うには100円玉を入れなきゃいけないんだよ。",
    "reply": "Hold on, I've got some change right here.",
    "replyJa": "ちょっと待って、小銭ちょうど持ってるよ。",
    "related": [
      "add-in",
      "throw-in"
    ]
  },
  "put-on": {
    "focus": "put on",
    "note": "服や靴、アクセサリー、防寒具などを体へ「身につける・はめる」という動作そのものを表します。すでに着ている状態（wear）とは異なり、これから着替える・装着する動きに焦点があります。",
    "alternative": "wear",
    "contrast": "wearはすでに身につけている状態を表しますが、put onは服やギアを体に着ける・はめるという動作の瞬間をピンポイントで伝えられます。",
    "example": "It's freezing outside, so put on a warm scarf.",
    "translation": "外すごく寒いから、暖かいマフラー巻きなよ。",
    "reply": "Good call, I'll grab my gloves too.",
    "replyJa": "助かる、手袋も持っていくわ。",
    "related": [
      "get-dressed",
      "take-off"
    ]
  },
  "set-up": {
    "focus": "Setting up",
    "note": "機材や家具を「設置する」、あるいはサイトや仕組みを「立ち上げて整える」という意味です。使える状態になるように準備・配置するニュアンスがあり、ガジェットからイベント準備まで幅広く使えます。",
    "alternative": "install",
    "contrast": "installはソフトや設備を専門的に組み込む響きがありますが、set upは機材の配置やアカウント開設など「すぐ使える状態に整える」広い場面に合います。",
    "example": "Setting up this projector took less than five minutes.",
    "translation": "このプロジェクターの設置、5分もかからなかったよ。",
    "reply": "Seriously? Let's test it with a movie tonight!",
    "replyJa": "マジで？今夜映画流して試してみようよ！",
    "related": [
      "put-together",
      "get-ready-for"
    ]
  },
  "sit-down": {
    "focus": "sit down",
    "note": "立っている状態から腰を下ろす動作をそのまま表す。相手に着席を促すときは命令口調になりやすいため、pleaseを添えたり疑問形にしたりすると柔らかく響く。",
    "alternative": "have a seat",
    "contrast": "have a seatは接客や来客対応で丁寧な印象になり、sit downより気配りが感じられる。",
    "example": "Please sit down and make yourself comfortable.",
    "translation": "どうぞ座って楽にしてくださいね。",
    "reply": "Thanks, my feet were actually killing me.",
    "replyJa": "ありがとう、実は足がパンパンだったんだ。",
    "related": [
      "get-up",
      "calm-down"
    ]
  },
  "slow-down": {
    "focus": "slow down",
    "note": "話すスピードや車の速度、生活のペースなど幅広く落とす場面に使える。焦っている相手を落ち着かせたいときにも、ひと呼吸置こうというニュアンスで自然に挟める。",
    "alternative": "take it easy",
    "contrast": "take it easyは気楽に構える心の余裕に重きがあり、速度そのものを下げる響きは薄い。",
    "example": "I tend to speak too fast, so I'm trying to slow down.",
    "translation": "早口になりがちだから、ゆっくり話すようにしてるんだ。",
    "reply": "Good idea, it'll be way easier to follow.",
    "replyJa": "いいね、そのほうがずっと聞き取りやすいよ。",
    "related": [
      "calm-down",
      "stay-calm"
    ]
  },
  "talk-about": {
    "focus": "talk about",
    "note": "話題を挙げて中身を語り合うときに使う。前置詞aboutの後ろに名詞や動名詞を置く形が基本で、共通の趣味や映画の感想など軽い雑談から相談まで広く馴染む。",
    "alternative": "discuss",
    "contrast": "discussは会議や議論のように少し改まった響きがあり、雑談には堅く聞こえやすい。",
    "example": "Let's talk about what we want to do this weekend.",
    "translation": "今週末なにしたいか話そうよ。",
    "reply": "Sure, I was thinking about going to that new cafe.",
    "replyJa": "いいよ、あの新しいカフェ行こうかと思ってたんだ。",
    "related": [
      "talk-to",
      "have-a-conversation"
    ]
  },
  "think-of": {
    "focus": "think of",
    "note": "頭の中にパッと思い浮かべたり、ある対象をどう見なすかを語るときに使う。think of A as Bの形で「AをBとみなす」と表すことも多く、会話の前提を共有しやすい。",
    "alternative": "come up with",
    "contrast": "come up withは知恵を絞って新しい案を生み出す響きが強く、ふと思い浮かぶ感じとは異なる。",
    "example": "I never really think of money as the main goal.",
    "translation": "お金を一番の目的に考えたことはないかな。",
    "reply": "That's refreshing to hear these days.",
    "replyJa": "最近じゃそういう考え方、逆に新鮮だね。",
    "related": [
      "think-about",
      "come-up-with"
    ]
  },
  "turn-into": {
    "focus": "turn into",
    "note": "元の姿や性質ががらりと別のものに変わるイメージを持つ。turn A into Bで「AをBに変える」とするほか、主語自体が変化する自動詞的な使い方でもよく出る。",
    "alternative": "become",
    "contrast": "becomeは結果としての変化を淡々と伝えるが、turn intoは劇的に様変わりする勢いがある。",
    "example": "This small mistake could turn into a huge problem.",
    "translation": "この小さなミス、大きな問題に発展しかねないよ。",
    "reply": "Let's fix it now before anyone notices.",
    "replyJa": "誰かに気づかれる前に今すぐ直そう。",
    "related": [
      "turn-out",
      "go-wrong"
    ]
  },
  "wait-for": {
    "focus": "wait for",
    "note": "人や出来事の到着をじっと待つときに前置詞forとセットで使う。後ろに待つ対象を明示でき、セールの開始や返信など具体的なタイミングを心待ちにする場面にも合う。",
    "alternative": "hold on for",
    "contrast": "hold on forは電話口や作業中など、その場で少し待ってほしい切迫した響きがある。",
    "example": "I'll wait for the winter sale before buying that coat.",
    "translation": "あのコート、冬のセールを待ってから買うよ。",
    "reply": "Smart move, it'll probably be half off.",
    "replyJa": "賢いね、たぶん半額くらいになるよ。",
    "related": [
      "wait-a-minute",
      "look-forward-to"
    ]
  },
  "work-on": {
    "focus": "working on",
    "note": "プロジェクトや自分の課題など、時間と労力をかけて改善・完成させていく過程を表す。進行形にすると「今まさに進めている最中」という臨場感が出やすい。",
    "alternative": "focus on",
    "contrast": "focus onは意識を一点に集中させる意味合いで、手を動かして進める感触はwork onのほうが強い。",
    "example": "Right now I'm working on improving my presentation skills.",
    "translation": "今、プレゼンの腕を上げるのに取り組んでるんだ。",
    "reply": "Nice, let me know if you want to practice with me.",
    "replyJa": "いいね、練習相手が必要なら声かけて。",
    "related": [
      "focus-on",
      "work-hard"
    ]
  },
  "work-out": {
    "focus": "works out",
    "note": "計画や関係などが結果的にうまく収まることを表す。否定形にすると「どうにも噛み合わない」という諦めや見通しを率直に伝えられ、相談ごとの結論として使いやすい。",
    "alternative": "go well",
    "contrast": "go wellは進行中の順調さにも使えるが、work outは紆余曲折の末にうまく着地する響きがある。",
    "example": "I hope this new schedule works out for everyone.",
    "translation": "この新しいシフト、みんなにうまく合うといいんだけど。",
    "reply": "It looks solid, we'll adjust if anything comes up.",
    "replyJa": "よさそうだよ、何かあったら調整しよう。",
    "related": [
      "go-well",
      "turn-out"
    ]
  },
  "work-with": {
    "focus": "work with",
    "note": "同僚やクライアント、ブランドなどと組んで一緒に仕事を進める場面に使う。withの後ろに相手を置くだけで、協力関係やコラボのニュアンスをさらりと伝えられる。",
    "alternative": "collaborate with",
    "contrast": "collaborate withは共同制作や公式な提携の響きが強く、日常の業務には少し大げさに聞こえる。",
    "example": "I'd love to work with that design team again.",
    "translation": "あのデザインチームとまた一緒に仕事したいな。",
    "reply": "Same here, they always bring great ideas.",
    "replyJa": "わかる、いつもいいアイデア出してくれるよね。",
    "related": [
      "work-well-with",
      "work-together"
    ]
  },
  "worry-about": {
    "focus": "worry about",
    "note": "気がかりな対象をaboutの後ろに置いて不安を表す。相手を安心させたいときのDon't worry about it.は、気にしないでいいよと軽く受け流す定番の返しになる。",
    "alternative": "care about",
    "contrast": "care aboutは大切に思って気にかける前向きな響きもあり、不安や焦りの色合いは薄い。",
    "example": "Don't worry about the dishes, I'll do them later.",
    "translation": "洗い物は気にしないで、あとでやっとくから。",
    "reply": "Really? You're a lifesaver, thanks.",
    "replyJa": "本当？助かるよ、ありがとう。",
    "related": [
      "dont-worry",
      "be-worried-about"
    ]
  },
  "write-down": {
    "focus": "write down",
    "note": "忘れないように紙やノートに書き残す動作を指す。downには「書き留めて定着させる」感覚があり、頭の中のアイデアや予定を整理する場面でよく使われる。",
    "alternative": "jot down",
    "contrast": "jot downは走り書きでサッとメモする軽い響きがあり、丁寧に書き残す感じは薄い。",
    "example": "Let me write down your email so I don't forget.",
    "translation": "忘れないようにメールアドレスをメモさせて。",
    "reply": "Sure, it's just my first name at work.com.",
    "replyJa": "いいよ、下の名前アットworkドットコムだよ。",
    "related": []
  },
  "a-few": {
    "focus": "a few",
    "note": "数えられる名詞の前に置き、「2〜3の」「少しの」と控えめな数量を示す。aが付くことで「少しはある」という肯定的な響きになり、時間の経過を表す場面でも自然。",
    "alternative": "a couple of",
    "contrast": "a couple ofは「2つくらい」とより少ない数に寄り、a fewは3〜4つ程度まで含む感覚がある。",
    "example": "I moved to this neighborhood just a few months ago.",
    "translation": "数か月前にこの辺りに引っ越してきたばかりなんだ。",
    "reply": "Welcome! Let me show you the best bakery around here.",
    "replyJa": "ようこそ！この辺で一番おいしいパン屋を案内するよ。",
    "related": [
      "a-couple-of",
      "a-little"
    ]
  },
  "decide-to": {
    "focus": "decided to",
    "note": "迷った末に「〜しよう」と行動を決める場面で、後ろに動詞の原形を続ける。自分の進路や日常の選択まで幅広く使え、過去形にすると決断済みの事実をすっきり伝えられる。",
    "alternative": "choose to",
    "contrast": "choose toは複数の選択肢からあえてそれを選んだ響きが強く、単なる決心とは少し違う。",
    "example": "I finally decided to take a week off next month.",
    "translation": "来月、ついに1週間休みを取ることに決めたよ。",
    "reply": "About time! You really deserve a break.",
    "replyJa": "やっとだね！本当に休むべきだよ。",
    "related": [
      "make-a-decision",
      "want-to-do"
    ]
  },
  "have-got": {
    "focus": "'ve got",
    "note": "haveとほぼ同じ「持っている」の意味で、口語ではI've gotやIt's gotのように短縮して使われる。所有物だけでなく予定や特徴を語るときにもリズムよく響く。",
    "alternative": "have",
    "contrast": "haveは書き言葉にも話し言葉にも無難だが、have gotは会話らしい親しみと勢いが出る。",
    "example": "I've got two extra tickets for the concert tonight.",
    "translation": "今夜のコンサートのチケット、2枚余ってるんだ。",
    "reply": "No way, are you seriously inviting me?",
    "replyJa": "うそ、本気で誘ってくれてるの？",
    "related": [
      "got-to",
      "have-got-to-do"
    ]
  },
  "have-to": {
    "focus": "have to",
    "note": "外的な事情やルール、必要性から「〜する必要がある」と伝える。発音はハフトゥに近く、話し言葉ではgoing to have toがgonna have toとつながることも多い。",
    "alternative": "need to",
    "contrast": "need toは自分の内側の必要性に寄り、have toは義務や避けられない事情の響きが強い。",
    "example": "We have to leave by seven to catch the first train.",
    "translation": "始発に乗るには7時までに出ないとね。",
    "reply": "Got it, I'll set two alarms just in case.",
    "replyJa": "了解、念のためアラーム2つかけとくよ。",
    "related": [
      "have-to-do",
      "need-to"
    ]
  },
  "listen-to": {
    "focus": "listen to",
    "note": "音楽やポッドキャスト、相手の話などに意識を向けて耳を傾けるときに使います。対象の前には必ず to を置き、ただ音が耳に入るのではなく自分から聴きに行く姿勢が伝わります。",
    "alternative": "hear",
    "contrast": "hear に置き換えると、意識しなくても音が自然と耳に入ってくる状態を指します。通勤中に番組を選んで集中して聴くような場面では、能動的な listen to を使います。",
    "example": "I usually listen to podcasts while commuting.",
    "translation": "通勤中はだいたいポッドキャストを聴いてるよ。",
    "reply": "Any good ones you'd recommend?",
    "replyJa": "おすすめの番組ってある？",
    "related": [
      "pay-attention",
      "pay-attention-to"
    ]
  },
  "make-a-decision": {
    "focus": "make a decision",
    "note": "decide一語よりも「決断という行為をしっかり下す」重みが出る表現。複数の案を比べた末に結論を出す場面や、大事な判断を迫られる状況でよく選ばれる。",
    "alternative": "decide",
    "contrast": "decideは日常の軽い選択にもさらっと使えるが、make a decisionは判断の重みが強調される。",
    "example": "We need to make a decision by Friday afternoon.",
    "translation": "金曜の午後までには決断しないとね。",
    "reply": "Let's review the numbers once more tomorrow morning.",
    "replyJa": "明日の朝にもう一度数字を見直そう。",
    "related": [
      "decide-to",
      "make-a-mistake"
    ]
  },
  "make-a-mistake": {
    "focus": "made a mistake",
    "note": "うっかりした誤りから判断ミスまで幅広く使える。英語ではmistakeに動詞makeを合わせるのが自然で、自分の非を素直に認めたり相手をフォローしたりする場面で活きる。",
    "alternative": "mess up",
    "contrast": "mess upは「やらかす」に近い砕けた響きで、仕事や丁寧な場面ではmake a mistakeが無難。",
    "example": "Sorry, I made a mistake in the slide numbers.",
    "translation": "ごめん、スライドの番号を間違えちゃった。",
    "reply": "No big deal, I'll fix it before we send it out.",
    "replyJa": "全然大丈夫、送る前に直しとくよ。",
    "related": [
      "make-a-decision",
      "go-wrong"
    ]
  },
  "next-time": {
    "focus": "next time",
    "note": "「今度〜するときは」と未来の機会を指し、後ろに主語と動詞を続けて接続詞のように使える。atやonなどの前置詞は付けず、そのまま文頭や文末に置くのが自然。",
    "alternative": "the next time",
    "contrast": "the next timeは特定の次回をやや丁寧に指すが、日常会話ではtheを省いたほうが軽快に響く。",
    "example": "Let's try that ramen shop next time we're in town.",
    "translation": "今度こっちに来たら、あのラーメン屋に行ってみようよ。",
    "reply": "Definitely, I've been wanting to check it out.",
    "replyJa": "ぜひ、ずっと気になってたんだ。",
    "related": [
      "the-first-time",
      "this-time"
    ]
  },
  "right-now": {
    "focus": "right now",
    "note": "ただのnowにrightを添えることで「ちょうど今この瞬間」という即時性を強める。今の状況や気持ちを強調したいときや、すぐに行動してほしい場面でよく使われる。",
    "alternative": "at the moment",
    "contrast": "at the momentは「今のところは」と一時的な状況をやんわり伝える響きで、切迫感は薄い。",
    "example": "I'm a bit busy right now, can I call you back?",
    "translation": "今ちょっと手が離せなくて、かけ直してもいい？",
    "reply": "Sure, whenever you're free.",
    "replyJa": "もちろん、落ち着いたときでいいよ。",
    "related": [
      "right-away",
      "at-this-point"
    ]
  },
  "so-much": {
    "focus": "so much",
    "note": "数えられない名詞の前や動詞の後ろに置き、量や程度の大きさを感情を込めて強調する。驚きや感謝、大変さなど話し手の実感が乗りやすく、会話にメリハリが出る。",
    "alternative": "a lot of",
    "contrast": "a lot ofは量の多さを客観的に伝えるが、so muchは「こんなにたくさん」という感情が強く出る。",
    "example": "There's so much stuff in this closet!",
    "translation": "このクローゼット、物が多すぎるよ！",
    "reply": "Let's donate anything we haven't worn this year.",
    "replyJa": "今年着てない服は全部寄付しちゃおう。",
    "related": [
      "a-lot-of",
      "too-much"
    ]
  },
  "start-doing": {
    "focus": "started running",
    "note": "ある動作や習慣をスタートさせる場面で、動詞のing形を後ろに続ける。実際に動き出してしばらく続くイメージがあり、料理の手順や日常の変化を語るときに馴染む。",
    "alternative": "begin doing",
    "contrast": "begin doingはやや書き言葉寄りで丁寧な印象になり、日常会話ではstart doingのほうが自然。",
    "example": "I started running every morning last week.",
    "translation": "先週から毎朝ランニングを始めたんだ。",
    "reply": "Impressive! How are your legs holding up?",
    "replyJa": "すごいね！足の調子はどう？",
    "related": [
      "start-to-do",
      "start-by-doing"
    ]
  },
  "talk-to": {
    "focus": "talk to",
    "note": "特定の相手に向かって話しかけたり会話したりする場面で使う。toの後ろに人を置く形が基本で、相談を持ちかけるときや普段のやり取りを語るときに幅広く使える。",
    "alternative": "speak to",
    "contrast": "speak toは少し改まった響きがあり、上司や初対面の相手など丁寧な場面に向く。",
    "example": "I need to talk to Sarah about the schedule.",
    "translation": "スケジュールのことでサラと話さないといけないんだ。",
    "reply": "She just walked into the break room.",
    "replyJa": "さっき休憩室に入っていったよ。",
    "related": [
      "talk-about",
      "speak-to"
    ]
  },
  "think-about": {
    "focus": "thinking about",
    "note": "あるテーマや相手のことをじっくり頭の中で巡らせるときに使う。think ofより「時間をかけて検討する」ニュアンスが強く、迷っていることや提案を振り返る場面に合う。",
    "alternative": "consider",
    "contrast": "considerは条件を冷静に吟味する硬めの響きがあり、日常の会話にはthink aboutが馴染む。",
    "example": "I've been thinking about changing my job lately.",
    "translation": "最近、転職しようかずっと考えてるんだ。",
    "reply": "What kind of role are you looking for?",
    "replyJa": "どんな職種を探してるの？",
    "related": [
      "think-of",
      "let-me-think"
    ]
  },
  "try-to": {
    "focus": "try to",
    "note": "うまくいくか分からなくても「〜しようと努める」姿勢を表す。後ろに動詞の原形を置き、自分の心がけや挑戦を語るときに使うと、前向きに工夫している印象が伝わる。",
    "alternative": "attempt to",
    "contrast": "attempt toは公式な文書やニュース向きの硬い表現で、日常会話では大げさに聞こえる。",
    "example": "I always try to see things from the other side.",
    "translation": "いつも相手の立場から見るようにしてるんだ。",
    "reply": "That's a great habit, it saves a lot of drama.",
    "replyJa": "いい習慣だね、余計な揉め事も減るし。",
    "related": [
      "try-to-do",
      "try-out"
    ]
  },
  "work-hard": {
    "focus": "working hard",
    "note": "仕事や勉強、トレーニングなどに手を抜かず一生懸命打ち込む姿を表す。hardは副詞としてそのまま動詞の後ろに置き、結果だけでなく日々の積み重ねを評価するときにも響く。",
    "alternative": "put in effort",
    "contrast": "put in effortは労力を注ぐ過程をやや客観的に表し、work hardほど直感的で力強い響きはない。",
    "example": "You've been working hard all week, take a break.",
    "translation": "今週ずっと頑張ってたんだから、少し休みなよ。",
    "reply": "Thanks, I might actually leave early today.",
    "replyJa": "ありがとう、今日はちょっと早めに上がろうかな。",
    "related": [
      "work-on",
      "do-well"
    ]
  },
  "get-out-of": {
    "focus": "get out of",
    "note": "プールやベッド、車など囲まれた場所や状態から外へ抜け出す動作を表す。物理的に出るだけでなく、面倒な予定や状況をうまく回避する意味で使われることもある。",
    "alternative": "leave",
    "contrast": "leaveは単にその場を去る淡々とした響きだが、get out ofは中から外へ抜け出す動きが見える。",
    "example": "It's so hard to get out of bed on cold mornings.",
    "translation": "寒い朝ってベッドから出るのが本当につらいよね。",
    "reply": "Tell me about it, I hit snooze three times today.",
    "replyJa": "ほんとそれ、今日はスヌーズ3回押しちゃった。",
    "related": [
      "get-out",
      "get-up"
    ]
  },
  "pay-for": {
    "focus": "pay for",
    "note": "商品やサービスの対価としてお金を払うときに前置詞forとセットで使う。英語では「物」を直接payの後ろに置けないため、forを挟むのが自然な形になる。",
    "alternative": "cover",
    "contrast": "coverは食事代などを「ここは持つよ」と気前よく負担する響きがあり、会計全般とは少し違う。",
    "example": "I'll pay for the coffee since you drove us here.",
    "translation": "運転してくれたから、コーヒー代は私が出すよ。",
    "reply": "Aw, thanks! I'll grab a large iced latte then.",
    "replyJa": "わあ、ありがとう！じゃあアイスラテのLにするね。",
    "related": [
      "split-the-bill",
      "price-range"
    ]
  },
  "start-with": {
    "focus": "start with",
    "note": "手順や会話、食事などの最初のステップを示すときに使う。withの後ろに名詞を置くだけで「まずはこれから」と流れを整理でき、説明やプレゼンの導入にも便利。",
    "alternative": "begin with",
    "contrast": "begin withはやや丁寧で改まった響きがあり、普段の会話ではstart withのほうが気さくに聞こえる。",
    "example": "Let's start with a quick recap of last week.",
    "translation": "まずは先週の簡単な振り返りから始めよう。",
    "reply": "Sounds good, I pulled up the notes right here.",
    "replyJa": "いいね、メモを今ここに開いたよ。",
    "related": [
      "start-by-doing",
      "start-out"
    ]
  },
  "take-care-of": {
    "focus": "taking care of",
    "note": "人やペットの世話をしたり、任された用事を責任持って片付けたりする場面で使う。相手を気遣って「気をつけてね」と別れ際に言うTake care.にも通じる温かみがある。",
    "alternative": "look after",
    "contrast": "look afterは子どもやペットなど相手の世話を焼く場面に寄り、用事を片付ける意味合いは薄い。",
    "example": "Thanks for taking care of my plants while I was away.",
    "translation": "留守のあいだ、観葉植物の世話をしてくれてありがとう。",
    "reply": "Happy to help, they're all still alive and thriving!",
    "replyJa": "お安い御用だよ、みんな元気に育ってるよ！",
    "related": [
      "care-about",
      "cover-for"
    ]
  },
  "take-off": {
    "focus": "take off",
    "note": "靴やコート、時計など身に着けているものを外すときの定番表現。目的語が代名詞ならtake it offと間に挟み、名詞ならtake off your shoesのように後ろにも置ける。",
    "alternative": "remove",
    "contrast": "removeは空港の保安検査の案内や説明書など少しかしこまった響きがあり、日常会話で靴を脱ぐ場面ではtake offが自然。",
    "example": "Please take off your shoes at the door.",
    "translation": "玄関で靴を脱いでね。",
    "reply": "Oh right, sorry! I almost walked straight in.",
    "replyJa": "あ、そうだごめん！そのまま上がるところだった。",
    "related": [
      "put-on",
      "get-dressed"
    ]
  },
  "a-bit": {
    "focus": "a bit",
    "note": "動作や感情、状態の程度を「少しだけ」とやわらかく抑える口語表現。形容詞の前にも文末にも置け、一歩引いた発言や控えめな本音を伝えるときに角を立てずに済む。",
    "alternative": "slightly",
    "contrast": "slightlyは客観的で少し硬い響きになり、雑談で自分の気持ちを軽く伝える場面ではa bitのほうが親しみやすい。",
    "example": "I stepped back from work a bit this year.",
    "translation": "今年は仕事からちょっと距離を置いたんだ。",
    "reply": "Smart move. You looked pretty burned out last fall.",
    "replyJa": "いい判断だよ。去年の秋はかなり疲れて見えたもん。",
    "related": [
      "a-little",
      "a-little-bit"
    ]
  },
  "a-little": {
    "focus": "a little",
    "note": "量や程度が控えめなことを表し、形容詞の前や名詞の代わりに幅広く使える。自己紹介を軽く頼むときや、少し雑な状態を前置きするときにプレッシャーを下げる働きもある。",
    "alternative": "somewhat",
    "contrast": "somewhatは書き言葉寄りで距離感が出るため、会話で「ちょっと〜かも」と軽く断りを入れたいときはa littleがしっくりくる。",
    "example": "This meeting might be a little unstructured today.",
    "translation": "今日の会議、ちょっとまとまりがないかも。",
    "reply": "No worries, let's just brainstorm and sort it out later.",
    "replyJa": "大丈夫だよ、まずはアイデアを出してあとで整理しよう。",
    "related": [
      "a-bit",
      "a-little-bit"
    ]
  },
  "a-little-bit": {
    "focus": "a little bit",
    "note": "a littleよりさらに口語的で、「ほんのちょっと」とニュアンスを和らげる表現。深刻さを薄めたり、後ろにofを付けてストレスなどの不可算名詞の少なさを表したりできる。",
    "alternative": "a tiny bit",
    "contrast": "a tiny bitは「ほんのわずか」と小ささを強調する響きになるため、さりげなく程度を抑えたい場面ではa little bitが使いやすい。",
    "example": "There's a little bit of tension in the room.",
    "translation": "部屋の中、ちょっとピリついてるね。",
    "reply": "Yeah, everyone's waiting for the final numbers.",
    "replyJa": "うん、みんな最終の数字を待ってるからね。",
    "related": [
      "a-bit",
      "a-little-bit-of"
    ]
  },
  "a-lot": {
    "focus": "a lot",
    "note": "動詞の後ろで頻度や程度を強めるほか、比較級の前に置いて「ずっと〜」と差を大きく見せる使い方も定番。生活のシンプルさや価格の安さなど、実感のこもった比較に合う。",
    "alternative": "much",
    "contrast": "muchは比較級の前では丁寧で落ち着いた響きになるが、肯定文の文末で単独では使いにくく、会話ではa lotのほうが勢いが出る。",
    "example": "Cooking at home is a lot cheaper than eating out.",
    "translation": "自炊のほうが外食よりずっと安いよ。",
    "reply": "True, though I still hate doing the dishes.",
    "replyJa": "たしかに、でも皿洗いはやっぱり嫌いなんだよね。",
    "related": [
      "a-lot-of",
      "so-much"
    ]
  },
  "a-way-to-do": {
    "focus": "a way to cut",
    "note": "「〜する方法・手段」を具体的に示す型で、後ろに動詞の原形を続ける。解決策を探すときだけでなく、What better way to...のように「〜するのにこれ以上ない方法」と盛り上げるときにも効く。",
    "alternative": "a method to do",
    "contrast": "a method to doは手順や技法を指す硬い表現で、日常のちょっとした工夫や解決策を語るときはa way to doのほうが自然。",
    "example": "We need to find a way to cut our meeting time.",
    "translation": "会議の時間を減らす方法を見つけないと。",
    "reply": "How about making everyone stand up during updates?",
    "replyJa": "進捗報告のあいだ全員立ちっぱなしにするのはどう？",
    "related": [
      "how-to-do",
      "figure-out"
    ]
  },
  "after-that": {
    "focus": "after that",
    "note": "ある出来事や段階が終わったあとの展開をつなぐフレーズ。手順の説明や体験談で「そのあとは〜になる」と時間の流れを整理でき、文頭でも文末でも収まりがいい。",
    "alternative": "afterwards",
    "contrast": "afterwardsは一語で少しすっきりした響きになり、特定の出来事を指して「それが済んだら」と区切りたいときはafter thatが明確。",
    "example": "The first week is tough, but it gets easier after that.",
    "translation": "最初の1週間はきついけど、そのあとは楽になるよ。",
    "reply": "Good to know. I'll just survive until Friday then.",
    "replyJa": "聞いて安心した。じゃあ金曜までなんとか乗り切るよ。",
    "related": [
      "and-then",
      "right-after"
    ]
  },
  "all-day": {
    "focus": "all day",
    "note": "朝から晩まで途切れなく続く感覚を伝える表現。ずっと誰かに見られている窮屈さや、家で一人きりになる寂しさなど、時間の長さを実感たっぷりに表すときに文末へ添える。",
    "alternative": "the whole day",
    "contrast": "the whole dayは「丸一日」と時間の長さを強調する響きがあり、日常の動作をさらっと語るときはall dayのほうが軽快。",
    "example": "I've been stuck at my desk all day.",
    "translation": "一日中デスクにかじりつきだったよ。",
    "reply": "Let's grab a coffee outside before it gets dark.",
    "replyJa": "暗くなる前に外でコーヒーでも買ってこようよ。",
    "related": [
      "all-the-time",
      "every-single-day"
    ]
  },
  "all-right": {
    "focus": "All right",
    "note": "会話の区切りで「よし、では」と気持ちや話題を切り替える合図。相手を受け入れて手続きを始めるときや、観念して本音を話し出すときなど、場の空気を前に進める力がある。",
    "alternative": "okay",
    "contrast": "okayは単純な了解や確認に寄りやすく、これから行動を起こすぞという仕切り直しの勢いを出したいときはall rightが映える。",
    "example": "All right, let me check your reservation here.",
    "translation": "では、こちらでご予約を確認しますね。",
    "reply": "Thanks, it should be under Sato.",
    "replyJa": "ありがとうございます、サトウで入っているはずです。",
    "related": [
      "okay-so",
      "go-ahead"
    ]
  },
  "all-the-time": {
    "focus": "all the time",
    "note": "「いつも・しょっちゅう」と繰り返しの多さを表し、文末に置くのが基本。断り続けた過去の習慣や、完璧ではいられない日常のリアルを語るときに、少し大げさな響きで効く。",
    "alternative": "constantly",
    "contrast": "constantlyは「絶え間なく」と少し硬く不満げな響きになりやすく、日常のクセやあるあるを気軽に話すときはall the timeが合う。",
    "example": "No one's room is spotless all the time.",
    "translation": "いつも部屋がピカピカな人なんていないよ。",
    "reply": "Tell that to my mom before she visits.",
    "replyJa": "うちに来る前の母にそう言ってやってよ。",
    "related": [
      "every-day",
      "all-day"
    ]
  },
  "allow-someone-to-do": {
    "focus": "allows you to finish",
    "note": "人やツールが誰かに何かを可能にさせる表現。単なる許可だけでなく、相手の影響で自分が成長できる、機能のおかげで作業が加速するといった前向きな後押しにも使われる。",
    "alternative": "enable someone to do",
    "contrast": "enableはビジネス文書や技術説明向きの硬い響きになり、人間関係や日常会話で自然に「〜できるようにする」と言うならallowが馴染む。",
    "example": "This shortcut allows you to finish the report in minutes.",
    "translation": "このショートカットを使えば数分で報告書が終わるよ。",
    "reply": "Wait, you've been hiding that from me all month?",
    "replyJa": "え、今月ずっとそれを隠してたの？",
    "related": [
      "let-someone-do",
      "be-allowed-to-do"
    ]
  },
  "and-so": {
    "focus": "and so",
    "note": "前の話を受けて「だから・そうして」と自然な結果や次の展開へつなぐ言い回し。理屈を並べ立てるよりも、語り手が流れに沿って話を転がすときの柔らかいクッションになる。",
    "alternative": "therefore",
    "contrast": "thereforeは論文やプレゼン向きの堅い結論の響きになり、会話で「それでね」と流れをつなぐ場面ではand soのほうが自然。",
    "example": "The app updated overnight, and so the layout changed.",
    "translation": "夜中にアプリが更新されて、それで画面が変わったんだ。",
    "reply": "No wonder I couldn't find the settings button.",
    "replyJa": "どうりで設定ボタンが見つからないわけだ。",
    "related": [
      "so-then",
      "thats-why"
    ]
  },
  "and-then": {
    "focus": "and then",
    "note": "出来事や質問を順番に並べて「そして次に」と話を進める定番のつなぎ。インタビューで次の質問へ移るときや、自分の行動を時系列で振り返るときにテンポよく区切れる。",
    "alternative": "next",
    "contrast": "nextは手順を箇条書きのように淡々と進める響きになり、会話で体験談や質問を自然につなげたいときはand thenが滑らか。",
    "example": "I missed the train, and then it started pouring.",
    "translation": "電車に乗り遅れて、しかもそのあと土砂降りになってさ。",
    "reply": "Sounds like the universe really wanted you to stay home.",
    "replyJa": "完全に家にいろっていうお告げだったね。",
    "related": [
      "after-that",
      "so-then"
    ]
  },
  "anything-else": {
    "focus": "anything else",
    "note": "注文の最後や相談の締めくくりに「ほかに何かありますか？」と抜け漏れを確認する表現。短くAnything else?と聞くだけで、店員の応対から友人との確認まで幅広くこなせる。",
    "alternative": "what else",
    "contrast": "what elseは「ほかに何があるの？」と追加がある前提で聞く響きになり、有無を丁寧に確かめるならanything elseが穏やか。",
    "example": "Is there anything else I should know before signing?",
    "translation": "サインする前に知っておくべきことはほかにありますか？",
    "reply": "Just that the free trial ends in seven days.",
    "replyJa": "無料トライアルが7日で終わることくらいですね。",
    "related": [
      "as-well",
      "on-top-of-that"
    ]
  },
  "as-long-as": {
    "focus": "as long as",
    "note": "「〜でさえあれば」と最低限の条件を提示する接続詞。細かいことは気にせず、ここだけ満たせばOKという割り切りや、条件がそろったときの安心感をすっきりと伝えられる。",
    "alternative": "provided that",
    "contrast": "provided thatは契約書や公式な説明のような硬い響きになり、日常会話で「〜ならいいよ」と条件を出すときはas long asが自然。",
    "example": "I'm fine with any restaurant as long as they have good coffee.",
    "translation": "おいしいコーヒーがあれば、どのお店でもいいよ。",
    "reply": "Then I know the exact place to take you.",
    "replyJa": "それならぴったりの店を知ってるよ。",
    "related": [
      "even-if",
      "in-case"
    ]
  },
  "as-well": {
    "focus": "as well",
    "note": "文末に添えて「〜も同様に」と情報を軽く付け足す表現。書類に1枚追加したり、料理に調味料をひと振り足したりと、すでに話したことへ自然にもう一つ乗せるときに便利。",
    "alternative": "too",
    "contrast": "tooはよりカジュアルで会話寄りだが、as wellは少し落ち着いた響きがあり、丁寧な依頼やレシピの説明にもきれいに収まる。",
    "example": "I'll add a little sesame oil as well.",
    "translation": "ごま油もちょっと足しておこう。",
    "reply": "Ooh, that's going to smell amazing.",
    "replyJa": "わあ、絶対いい香りになるやつだ。",
    "related": [
      "on-top-of-that",
      "me-too"
    ]
  },
  "at-all": {
    "focus": "at all",
    "note": "否定文や疑問文の文末に置き、「まったく〜ない」と打ち消しの強さをはっきりさせる表現。誤解や迷いがないことを言い切るときに使うと、迷いのない潔い印象を与えられる。",
    "alternative": "in the slightest",
    "contrast": "in the slightestは「微塵も〜ない」と強調が強く少しドラマチックに響くため、普段の会話でさらっと否定するならat allが自然。",
    "example": "I don't see it as a shortcut at all.",
    "translation": "それを近道だとは全然思ってないよ。",
    "reply": "Glad to hear that. I was worried it looked lazy.",
    "replyJa": "そう言ってもらえて安心した。手抜きに見えるか心配で。",
    "related": [
      "not-at-all",
      "not-even"
    ]
  },
  "at-home": {
    "focus": "at home",
    "note": "「家で・在宅で」という場所だけでなく、外に出ず自宅にいる状態を指す表現。仕事や食事、一人で過ごす時間など、生活の拠点としての家を冠詞なしでシンプルに表せる。",
    "alternative": "at my house",
    "contrast": "at my houseは建物や自分の持ち家を意識させる響きがあり、くつろぐ場所や在宅の状態を言うときはat homeがすっきり収まる。",
    "example": "I try to cook whenever I'm at home now.",
    "translation": "最近は家にいるときはなるべく自炊するようにしてるんだ。",
    "reply": "Your wallet must be thanking you already.",
    "replyJa": "もうお財布が喜んでるんじゃない？",
    "related": [
      "at-work",
      "get-home"
    ]
  },
  "at-least": {
    "focus": "At least",
    "note": "「最低でも〜」と下限を示すほか、「せめて〜くらいは」と譲歩や気遣いを表す使い方もある。お礼にランチをおごりたいときなど、相手の遠慮を和らげる一言として頼もしい。",
    "alternative": "at a minimum",
    "contrast": "at a minimumはビジネスや規約で最低基準を示す硬い響きになり、「せめてこれだけは」と気持ちを添えるならat leastが温かみがある。",
    "example": "At least let me buy you a coffee for helping me move.",
    "translation": "引っ越しを手伝ってくれたんだから、せめてコーヒーくらいおごらせて。",
    "reply": "Deal, as long as I get to pick the pastry too.",
    "replyJa": "いいよ、焼き菓子も選ばせてくれるならね。",
    "related": [
      "more-than",
      "less-than"
    ]
  },
  "based-on": {
    "focus": "Based on",
    "note": "判断や評価、提案の根拠を「〜をもとに」と示す表現。スキルや最初のオファーなど、具体的な材料を踏まえて話を進めていることを明確にしたいときに文頭でも文中でも使える。",
    "alternative": "according to",
    "contrast": "according toは人や資料が言っている内容の引用に使い、材料や条件を土台にして判断する場面ではbased onを選ぶのが正確。",
    "example": "Based on your experience, this role fits you well.",
    "translation": "あなたのご経験からすると、このポジションはぴったりです。",
    "reply": "Thank you, it sounds like a great challenge.",
    "replyJa": "ありがとうございます、やりがいがありそうですね。",
    "related": [
      "according-to",
      "depend-on"
    ]
  },
  "be-about": {
    "focus": "is really about",
    "note": "be動詞と組み合わせて「〜が本質だ」「〜をテーマにしている」と核心を言い表す表現。人生の選択やブログの内容など、表面的な説明を超えて一番大事な軸を一言で示せる。",
    "alternative": "focus on",
    "contrast": "focus onは意識して焦点を絞る動作を強調するが、be aboutは「そもそもそういうものだ」と本質をさらっと言い切る響きになる。",
    "example": "Good cooking is really about timing.",
    "translation": "おいしい料理って、結局はタイミングなんだよね。",
    "reply": "That explains why my pasta is always mushy.",
    "replyJa": "どうりで僕のパスタがいつも伸びてるわけだ。",
    "related": [
      "the-point-is",
      "talk-about"
    ]
  },
  "be-done": {
    "focus": "'re done",
    "note": "作業が終わった合図だけでなく、「これでおしまい」「もうたくさんだ」と区切りを宣言する強い響きも持つ。We're done here.のように短く言い切ると、話を打ち切る決意が伝わる。",
    "alternative": "be finished",
    "contrast": "be finishedは単に作業が完了した事実を伝えることが多く、うんざりして見切りをつけたり場を締めたりする迫力はbe doneに出る。",
    "example": "We're done here. Let's pack up.",
    "translation": "ここはもう終わりだね。片付けよう。",
    "reply": "Finally! My feet are killing me.",
    "replyJa": "やっと！もう足がパンパンだよ。",
    "related": [
      "be-over",
      "get-done"
    ]
  },
  "be-like": {
    "focus": "was like",
    "note": "会話の中で自分や相手の発言・心の声を「〜って感じで」と再現するくだけた引用表現。実際のセリフだけでなく、驚いた瞬間のリアクションや表情ごと伝える臨場感がある。",
    "alternative": "say",
    "contrast": "sayは実際に口にした言葉をそのまま伝えるニュアンスが強く、心の中のツッコミや驚きの雰囲気まで再現するならbe likeがぴったり。",
    "example": "I saw the bill and I was like, wait, what?",
    "translation": "お会計を見て「え、ちょっと待って？」ってなったよ。",
    "reply": "Did they charge us for the extra table too?",
    "replyJa": "隣のテーブルの分まで入ってたんじゃない？",
    "related": [
      "quote-reaction",
      "its-like"
    ]
  },
  "be-sure": {
    "focus": "'m sure",
    "note": "根拠や実感があって「きっと〜だ」「間違いない」と言い切るときの表現。過去形I was sureで「てっきり〜だと思っていた」と予想外の結果を語る場面にもよくはまる。",
    "alternative": "be certain",
    "contrast": "be certainは確信の度合いが強く少し硬い響きになり、日常会話で「きっと楽しいよ」「てっきり〜かと」と軽く言うならbe sureが自然。",
    "example": "I'm sure you'll love the new team.",
    "translation": "新しいチーム、きっと気に入るよ。",
    "reply": "Hope so! Everyone seemed really friendly today.",
    "replyJa": "だといいな！今日はみんなすごく感じよかったよ。",
    "related": [
      "pretty-sure",
      "make-sure"
    ]
  },
  "because-of": {
    "focus": "because of",
    "note": "理由や原因を名詞・名詞句で端的に示す表現。becauseの後ろには文が来るのに対し、because ofはmy phoneやthis ring lightのように原因となるモノや出来事を直接つなげられる。",
    "alternative": "due to",
    "contrast": "due toは遅延のアナウンスや報告書などフォーマルな響きになり、普段の会話で原因をさらっと挙げるときはbecause ofが馴染む。",
    "example": "I stayed up late because of my phone.",
    "translation": "スマホのせいで夜更かししちゃったよ。",
    "reply": "Classic. Try charging it across the room tonight.",
    "replyJa": "あるあるだね。今夜は部屋の反対側で充電してみなよ。",
    "related": [
      "thats-why",
      "just-because"
    ]
  },
  "by-oneself": {
    "focus": "by myself",
    "note": "誰の手も借りず「一人で・自力で」やり遂げるニュアンス。一人ぼっちの寂しさよりも、プロジェクトを独力で進める自立感や、初めてのことを一人で試す感覚を表す場面に合う。",
    "alternative": "alone",
    "contrast": "aloneは単に周囲に人がいない状態を指すことが多く、助けを借りずに自分の力でこなす意味合いを出したいときはby oneselfが的確。",
    "example": "I actually built this shelf by myself.",
    "translation": "実はこの棚、一人で組み立てたんだ。",
    "reply": "Impressive! And it doesn't even wobble.",
    "replyJa": "すごいじゃん！しかも全然グラついてないね。",
    "related": [
      "on-ones-own",
      "ones-own"
    ]
  },
  "by-the-way": {
    "focus": "by the way",
    "note": "話の本筋から少し逸れて「ところで」「ちなみに」と関連情報を差し込む表現。文頭で話題を移すだけでなく、文末にポンと添えてちょっとした補足やオチを利かせることもできる。",
    "alternative": "incidentally",
    "contrast": "incidentallyは書き言葉や丁寧なスピーチ向きの硬い響きがあり、雑談で思いついた補足を軽く挟むならby the wayが自然。",
    "example": "We're meeting at seven, and bring a jacket, by the way.",
    "translation": "7時集合ね、ちなみに上着を持ってきて。",
    "reply": "Good call, it's been freezing after sunset.",
    "replyJa": "ナイスアドバイス、日が落ちるとめちゃくちゃ寒いもんね。",
    "related": [
      "quick-question",
      "on-top-of-that"
    ]
  },
  "dont-worry": {
    "focus": "Don't worry",
    "note": "相手が気に病んでいたり焦っていたりするときに「大丈夫、気にしないで」と安心させる一言。後ろに具体的なフォローやうれしい知らせを続けると、頼もしさがぐっと増す。",
    "alternative": "no worries",
    "contrast": "no worriesは謝罪への軽い「気にしないで」に寄りやすく、これから起きることへの不安を落ち着かせたいときはdon't worryがしっくりくる。",
    "example": "Don't worry, I'll save you a seat in the front.",
    "translation": "心配しないで、前の席を取っておくから。",
    "reply": "You're a lifesaver. My train is running late.",
    "replyJa": "神かよ。電車が遅れてるんだ。",
    "related": [
      "no-problem",
      "its-okay"
    ]
  },
  "each-other": {
    "focus": "each other",
    "note": "二人の人や二つのものが相互に関わり合う「お互い」を表す。相性の良さや近所づきあいの優しさなど、一方通行ではなく双方向の関係性を描くときに動詞や前置詞の後ろへ置く。",
    "alternative": "one another",
    "contrast": "one anotherは少し改まった響きや3人以上の関係で使われることが多く、会話で二人や身近な間柄を語るときはeach otherが定番。",
    "example": "We haven't seen each other since graduation.",
    "translation": "卒業してからお互い会ってないね。",
    "reply": "I know, right? We have so much to catch up on.",
    "replyJa": "ほんとだよね！話すことが山ほどあるよ。",
    "related": [
      "work-together",
      "work-well-with"
    ]
  },
  "even-if": {
    "focus": "even if",
    "note": "「たとえ〜だとしても」と仮定の条件を挙げ、それでも結論は変わらないと強調する接続詞。気恥ずかしさや失敗の可能性を織り込んだうえで、前向きに踏み出す姿勢を表せる。",
    "alternative": "even though",
    "contrast": "even thoughはすでに起きている事実に対して「〜だけれども」と使うため、まだ起きていない仮定の話にはeven ifを使うのが正確。",
    "example": "I'm going to post it even if it feels a little cringe.",
    "translation": "ちょっと気恥ずかしくても投稿してみるよ。",
    "reply": "Go for it! People love seeing the real process.",
    "replyJa": "やっちゃえ！リアルな過程を見るのって喜ばれるよ。",
    "related": [
      "even-though",
      "no-matter-what"
    ]
  },
  "even-though": {
    "focus": "even though",
    "note": "すでに起きた事実や確かな状況を認めつつ、それでも別の行動や結果になると示す表現です。evenを添えることで「〜なのに」という逆接の意外性や強さがくっきり出ます。",
    "alternative": "although",
    "contrast": "althoughに言い換えるとやや落ち着いた書き言葉寄りの響きになり、逆接の強調も少しやわらぎます。",
    "example": "I went for a run even though it was pouring outside.",
    "translation": "外はどしゃ降りだったのに走りに行ってきたよ。",
    "reply": "You're way more dedicated than I am.",
    "replyJa": "私よりずっとストイックだね。",
    "related": [
      "even-if",
      "instead-of"
    ]
  },
  "every-day": {
    "focus": "every day",
    "note": "「毎日」という習慣や反復を副詞的に表す表現で、文末に置かれることが多くなります。1語のeveryday（形容詞）とは違い、名詞の前ではなく動作の頻度として使うのがポイントです。",
    "alternative": "each day",
    "contrast": "each dayにすると一日一日を意識して区切るニュアンスが強まり、少し丁寧で落ち着いた響きになります。",
    "example": "I practice Spanish for twenty minutes every day.",
    "translation": "毎日20分スペイン語を練習してるんだ。",
    "reply": "That's how you actually get fluent.",
    "replyJa": "そうやって続けるのが一番伸びるよね。",
    "related": [
      "every-single-day",
      "every-time"
    ]
  },
  "every-time": {
    "focus": "Every time",
    "note": "「〜するたびに毎回」と、ある条件が起きるといつも同じ結果になることを表します。後ろに主語＋動詞を続けて接続詞のように使えるため、ちょっとした愚痴や習慣を語るときに便利です。",
    "alternative": "whenever",
    "contrast": "wheneverに言い換えると「〜するときはいつでも」と少し広く落ち着いた響きになり、毎回という反復の強調が弱まります。",
    "example": "Every time I wash my car, it rains the next day.",
    "translation": "車を洗うたびに、次の日雨が降るんだよね。",
    "reply": "Maybe you should check the forecast first.",
    "replyJa": "先に天気予報を見たほうがいいかもね。",
    "related": [
      "every-day",
      "all-the-time"
    ]
  },
  "excuse-me": {
    "focus": "Excuse me",
    "note": "人の前を通るときや会話に割り込むとき、店員を呼ぶときなどに使う軽い「すみません」です。深刻な謝罪ではなく、注意を引いたり小さな無礼を断ったりする場面でさっと差し込みます。",
    "alternative": "pardon me",
    "contrast": "pardon meにすると少し丁寧で改まった響きになり、フォーマルな場面や聞き返すときに合いやすくなります。",
    "example": "Excuse me, I think you dropped your scarf.",
    "translation": "すみません、マフラー落としましたよ。",
    "reply": "Oh, thank you so much! I didn't even notice.",
    "replyJa": "わあ、ありがとうございます！全然気づきませんでした。",
    "related": [
      "im-sorry",
      "thank-you"
    ]
  },
  "feel-like": {
    "focus": "feel like",
    "note": "はっきりした根拠はないけれど「〜な気がする」「〜したい気分だ」と主観的な感覚を伝える表現です。後ろに節を置けば印象を、名詞や動名詞を置けば願望や気分を自然に表せます。",
    "alternative": "have a feeling",
    "contrast": "have a feelingにすると「予感がする」という直感のニュアンスが強まり、日常のちょっとした気分には使いにくくなります。",
    "example": "I feel like we're forgetting something important.",
    "translation": "なんか大事なものを忘れてる気がするんだよね。",
    "reply": "Did you lock the back door before we left?",
    "replyJa": "出る前に裏口の鍵、ちゃんと閉めた？",
    "related": [
      "i-feel-like",
      "seem-like"
    ]
  },
  "for-a-while": {
    "focus": "for a while",
    "note": "具体的な時間は区切らず「しばらくの間」「結構長いこと」と幅のある期間を指す表現です。会話では数分から数か月まで文脈で柔軟に決まり、現在完了形と組み合わせると継続を表せます。",
    "alternative": "for some time",
    "contrast": "for some timeにすると少し硬めで書き言葉寄りの響きになり、かなり長い期間という印象が強まります。",
    "example": "We've been living in this neighborhood for a while now.",
    "translation": "この辺りに住んで、もうしばらくになるんだよね。",
    "reply": "Then you must know the best coffee shop around here.",
    "replyJa": "じゃあ、この辺で一番おいしいカフェ知ってるでしょ。",
    "related": [
      "for-a-second",
      "for-years"
    ]
  },
  "for-example": {
    "focus": "for example",
    "note": "抽象的な話のあとに具体例をひとつ挙げてわかりやすくする表現です。文頭にも文中にも置け、相手にイメージを共有したいときや説明に説得力を持たせたいときに活躍します。",
    "alternative": "for instance",
    "contrast": "for instanceに言い換えると意味はほぼ同じですが、やや洗練された響きや少し改まった印象が出ます。",
    "example": "You can try a quick snack, for example, some almonds.",
    "translation": "軽いおやつとか、例えばアーモンドとかどうかな。",
    "reply": "Good idea, I'll grab a bag on my way back.",
    "replyJa": "いいね、帰りに一袋買って帰るよ。",
    "related": [
      "such-as",
      "give-an-example"
    ]
  },
  "get-to-do": {
    "focus": "get to visit",
    "note": "「〜する機会に恵まれる」「〜できる」と、ただ可能なのではなく運よく実現するポジティブな響きを持つ表現です。否定形にすると「やりたかったのに機会がなかった」と残念さが出ます。",
    "alternative": "have a chance to",
    "contrast": "have a chance toにすると「機会がある」という事実寄りの説明になり、うれしさや特別感はやや控えめになります。",
    "example": "I finally get to visit Kyoto next month.",
    "translation": "来月ついに京都に行けることになったんだ。",
    "reply": "You're going to love the food there.",
    "replyJa": "あそこのごはん、絶対気に入るよ。",
    "related": [
      "be-able-to-do",
      "get-to"
    ]
  },
  "good-morning": {
    "focus": "Good morning",
    "note": "朝から昼前までの時間帯に交わす定番のあいさつです。職場や学校など相手を問わず使え、名前を添えたり短くMorningだけにしたりすることで、親しさや場面に合わせて調整できます。",
    "alternative": "morning",
    "contrast": "morningだけにするとぐっとカジュアルで親しい響きになり、初対面や目上の人には少し砕けすぎる場合があります。",
    "example": "Good morning, Sarah! Ready for the big presentation?",
    "translation": "おはよう、サラ！大事なプレゼンの準備はバッチリ？",
    "reply": "Mostly, just need one more cup of coffee first.",
    "replyJa": "だいたいね、その前にコーヒーもう一杯だけ飲ませて。",
    "related": [
      "in-the-morning",
      "welcome-to"
    ]
  },
  "got-to": {
    "focus": "got to",
    "note": "have got toの口語的な短縮形で、「〜しなきゃ」と切迫感や必要性をカジュアルに伝えます。発音ではgottaと短くなることが多く、勢いよく自分の予定や助言を言う場面に合います。",
    "alternative": "have to",
    "contrast": "have toにすると標準的で落ち着いた響きになり、切迫感や話し言葉特有のラフさが少し和らぎます。",
    "example": "I got to run, or I'll miss the last train.",
    "translation": "もう行かなきゃ、終電逃しちゃうよ。",
    "reply": "Text me when you get home safely!",
    "replyJa": "家に着いたらちゃんと連絡してね！",
    "related": [
      "have-got-to-do",
      "have-to-do"
    ]
  },
  "have-to-do": {
    "focus": "have to finish",
    "note": "規則や状況から「〜しなければならない」と外的な必要性を示す基本表現です。must ほど強い命令口調にならず、日常の予定や義務を淡々と伝えるときに使いやすいです。",
    "alternative": "need to",
    "contrast": "need to に置き換えると、締め切りなどの外的な義務よりも「自分にとって必要だ」という内面的なニュアンスが強まります。仕事のルールや期限に迫られている場面では have to のほうが状況に合います。",
    "example": "I have to finish this report before five.",
    "translation": "5時までにこのレポートを終わらせなきゃいけないんだ。",
    "reply": "Let me know if you want me to proofread it.",
    "replyJa": "校正が必要だったら言ってね。",
    "related": [
      "need-to-do",
      "got-to"
    ]
  },
  "help-someone-do": {
    "focus": "help me carry",
    "note": "「人が〜するのを手伝う」という形で、目的語の後ろにtoなしの原形動詞を置くのが話し言葉では一般的です。直接手を貸すだけでなく、物事が人の助けになる場合にも使えます。",
    "alternative": "assist someone in",
    "contrast": "assist someone inにするとビジネスや公的な場面向けの硬い響きになり、普段の会話では大げさに聞こえます。",
    "example": "Can you help me carry these boxes upstairs?",
    "translation": "この箱、2階まで運ぶの手伝ってくれる？",
    "reply": "Sure, hand me the heavy one.",
    "replyJa": "いいよ、重いやつこっちに貸して。",
    "related": [
      "let-someone-do",
      "make-someone-do"
    ]
  },
  "how-many": {
    "focus": "How many",
    "note": "数えられる名詞の複数形を後ろに続け、「いくつ」「何人」と数を尋ねる表現です。疑問文だけでなく、I don't know how many... のように間接疑問として文中に組み込む形も使われます。",
    "alternative": "how much",
    "contrast": "how much に置き換えると、時間やお金など数えられない量や金額を尋ねる表現になります。人数のように1人、2人と数えられるものを尋ねる場面では how many を使います。",
    "example": "How many people are coming to dinner tonight?",
    "translation": "今夜のディナー、何人来る予定だっけ？",
    "reply": "Six including us, so I'm making extra pasta.",
    "replyJa": "うちら含めて6人だから、パスタ多めに作ってるよ。",
    "related": [
      "how-much",
      "how-long"
    ]
  },
  "how-much": {
    "focus": "How much",
    "note": "金額を尋ねる「いくら」のほか、数えられないものの量や程度を聞く「どれくらい」にも使えます。動詞の後ろの程度を問う間接疑問でも使え、買い物から抽象的な話題まで幅広く対応します。",
    "alternative": "what amount of",
    "contrast": "what amount ofにすると事務的で硬い響きになり、値段を聞く場面や普段の会話には合いません。",
    "example": "How much is this ceramic mug?",
    "translation": "この陶器のマグカップ、いくらですか？",
    "reply": "It's eighteen dollars, and it's dishwasher safe.",
    "replyJa": "18ドルで、食洗機も使えますよ。",
    "related": [
      "how-many",
      "how-long"
    ]
  },
  "i-dont-know": {
    "focus": "I don't know",
    "note": "文字通り「知らない」と答えるだけでなく、「うーん、どうかな」と迷ったり言葉を濁したりするつなぎ言葉としても使います。少し間を置いて言うと、断定を避けてやわらかく響かせられます。",
    "alternative": "I'm not sure",
    "contrast": "I'm not sureにすると少し丁寧で落ち着いた響きになり、迷いを表現しつつも知的な印象を保てます。",
    "example": "I don't know, maybe we should wait until tomorrow.",
    "translation": "うーん、どうだろ、明日まで待ったほうがいいかもね。",
    "reply": "Yeah, rushing it won't help anyone.",
    "replyJa": "そうだね、急いでも誰も得しないし。",
    "related": [
      "have-no-idea",
      "i-guess"
    ]
  },
  "i-feel-like": {
    "focus": "I feel like",
    "note": "自分の意見や感覚を「〜な気がする」とやわらかく差し出す表現です。断定を避けつつも「自分はこう思う」と率直に伝えられるため、感想や提案を押しつけがましくなく言いたいときに重宝します。",
    "alternative": "I think",
    "contrast": "I thinkにすると少し理性的で明確な意見の響きになり、感覚的なぼかしやクッションの度合いが減ります。",
    "example": "I feel like this soup needs a little more salt.",
    "translation": "このスープ、もうちょっと塩があったほうがいい気がするな。",
    "reply": "Good call, I'll add a pinch right now.",
    "replyJa": "ナイス判断、今ひとつまみ足すね。",
    "related": [
      "feel-like",
      "i-think"
    ]
  },
  "i-know": {
    "focus": "I know",
    "note": "「そうだよね」「わかるよ」と相手の言葉に強く共感したり、すでに知っている事実に相づちを打ったりする表現です。少し驚いたあとや笑いながら言うと、同じ気持ちを共有している温かさが出ます。",
    "alternative": "I get it",
    "contrast": "I get itにすると「状況や理屈は理解した」という納得寄りの響きになり、共感のニュアンスが少し薄れます。",
    "example": "This week felt like it lasted a whole month.",
    "translation": "今週、まる1か月分くらい長く感じたよ。",
    "reply": "I know, right? I'm so glad it's finally Friday.",
    "replyJa": "ほんとそれ！やっと金曜になってうれしいよ。",
    "related": [
      "i-see",
      "me-too"
    ]
  },
  "i-think": {
    "focus": "I think",
    "note": "「〜だと思う」と自分の考えや推測を述べる基本の前置きです。文頭に置くと主張をやわらげられ、maybe や might と組み合わせるとさらに控えめな提案や見込みを表せます。",
    "alternative": "in my opinion",
    "contrast": "in my opinion に置き換えると、議論の場などで自分の見解をはっきり打ち出す改まった響きになります。旅行の便を選ぶような軽い相談では、I think のほうが柔らかく提案できます。",
    "example": "I think we should take the earlier flight.",
    "translation": "もう一本早い便に乗ったほうがいいと思うんだよね。",
    "reply": "Agreed, that gives us plenty of time to check in.",
    "replyJa": "賛成、それならチェックインも余裕を持てるしね。",
    "related": [
      "i-feel-like",
      "i-would-say"
    ]
  },
  "im-sorry": {
    "focus": "I'm sorry",
    "note": "ミスや迷惑を謝る基本表現ですが、道が混んでいるときや残念な知らせを伝えるときの「申し訳ない」「お気の毒に」にも使えます。相手への配慮を素直に示す場面で幅広く機能します。",
    "alternative": "my bad",
    "contrast": "my badにすると自分のうっかりミスを軽く認める砕けた響きになり、目上の人や深刻な場面には不向きです。",
    "example": "I'm sorry I'm late, the train got delayed.",
    "translation": "遅れてごめん、電車が遅延しちゃって。",
    "reply": "No worries at all, I just ordered our drinks.",
    "replyJa": "全然気にしないで、ちょうど飲み物頼んだところだよ。",
    "related": [
      "excuse-me",
      "no-problem"
    ]
  },
  "in-fact": {
    "focus": "In fact",
    "note": "前の発言を受けて「実は」「実際は」と話を強調したり、さらに踏み込んだ事実を付け加えたりする表現です。相手の予想を覆すときや、自分の主張を裏づける具体的な一言につなげるときに効きます。",
    "alternative": "actually",
    "contrast": "actuallyにすると「実を言うと」と会話的で軽い訂正の響きが強まり、強調や積み上げの印象はやや薄れます。",
    "example": "I love hiking. In fact, I climbed Mount Takao last weekend.",
    "translation": "ハイキング大好きなんだ。実際、先週末も高尾山に登ったよ。",
    "reply": "No way, how were the views up there?",
    "replyJa": "うそ、頂上からの景色どうだった？",
    "related": [
      "to-be-honest"
    ]
  },
  "in-the-morning": {
    "focus": "in the morning",
    "note": "「朝のうちに」「午前中に」と時間帯を広く指す表現です。毎日のルーティンや翌朝の予定を話すときに文末や文頭に置き、具体的な時刻を言わずに大まかなタイミングを伝えられます。",
    "alternative": "in the AM",
    "contrast": "in the AMにすると少し口語的でカジュアルな響きになり、時間帯をざっくり区切るビジネス寄りの言い方にも聞こえます。",
    "example": "I usually answer emails in the morning before meetings start.",
    "translation": "たいてい朝、会議が始まる前にメールを返してるんだ。",
    "reply": "Smart, it's hard to focus once the calls pile up.",
    "replyJa": "賢いね、ミーティングが続くと集中しづらくなるもんね。",
    "related": [
      "good-morning",
      "this-morning"
    ]
  },
  "instead-of": {
    "focus": "instead of",
    "note": "「〜の代わりに」と別の選択肢に置き換えることを表します。後ろには名詞だけでなく動名詞も置けるため、料理の材料変更から行動の切り替えまで、対比をはっきり示したいときに便利です。",
    "alternative": "rather than",
    "contrast": "rather thanにすると「〜というよりはむしろ」と好みの比較や選択の響きが強まり、単純な代用の意味が少し薄れます。",
    "example": "Let's walk to the station instead of taking a cab.",
    "translation": "タクシーに乗る代わりに、駅まで歩こうよ。",
    "reply": "Sounds good, the weather is way too nice to waste.",
    "replyJa": "いいね、この天気もったいないくらい気持ちいいし。",
    "related": [
      "rather-than",
      "even-though"
    ]
  },
  "its-like": {
    "focus": "it's like",
    "note": "「まるで〜みたいだ」と状況や感覚を身近な例えに置き換えて説明する表現です。後ろに名詞や動名詞、さらには文まるごとを続けられ、言葉にしにくい体験を生き生きと共有できます。",
    "alternative": "it's as if",
    "contrast": "it's as ifにすると少し書き言葉寄りでドラマチックな響きになり、普段のおしゃべりではやや堅苦しく聞こえます。",
    "example": "Learning to surf is tough; it's like trying to stand on jelly.",
    "translation": "サーフィン覚えるの難しいよ、まるでゼリーの上に立とうとしてるみたい。",
    "reply": "Haha, that's actually a pretty accurate description.",
    "replyJa": "はは、それめちゃくちゃ的確な例えだね。",
    "related": [
      "kind-of-like",
      "almost-like"
    ]
  },
  "keep-doing": {
    "focus": "keep practicing",
    "note": "「〜し続ける」と動作を止めずに継続したり、何度も繰り返したりする様子を表します。後ろは動名詞になり、努力を続ける前向きな場面から「また同じことが起きる」という嘆きまで使えます。",
    "alternative": "continue to",
    "contrast": "continue to に置き換えると、状態や活動が途切れず続くことを客観的に述べる響きになります。何度も練習を重ねる粘り強さや勢いを伝えたい場面では keep doing が合います。",
    "example": "If you keep practicing like that, you'll nail the song soon.",
    "translation": "そうやって練習し続けたら、すぐその曲弾けるようになるよ。",
    "reply": "Thanks, the chorus still trips me up a little.",
    "replyJa": "ありがとう、サビがまだちょっとつっかえるんだよね。",
    "related": [
      "keep-going",
      "stop-doing"
    ]
  },
  "kind-of-like": {
    "focus": "kind of like",
    "note": "「ちょっと〜みたいな」「いわば〜っぽい」と例えをぼかして伝えるクッション表現です。ぴったり当てはまる言葉がないときや、相手がイメージしやすい近いものに例えたいときに自然に使えます。",
    "alternative": "sort of like",
    "contrast": "sort of likeにするとほぼ同じぼかし効果がありますが、やや落ち着いた響きやイギリス英語寄りの印象が出ることがあります。",
    "example": "This new app is kind of like a digital notebook for recipes.",
    "translation": "この新しいアプリ、ちょっとレシピ用のデジタルノートみたいな感じなんだ。",
    "reply": "Oh, I definitely need something like that for my kitchen.",
    "replyJa": "へえ、うちのキッチンにもそういうの絶対欲しいな。",
    "related": [
      "kind-of",
      "its-like"
    ]
  },
  "last-night": {
    "focus": "last night",
    "note": "「昨夜」「昨日の夜」を指す表現で、yesterday nightとは言わずにこちらを使うのが英語の自然な形です。前置詞なしでそのまま副詞として使え、今朝の雑談や出来事の報告に欠かせません。",
    "alternative": "yesterday evening",
    "contrast": "yesterday eveningにすると夕方から夜にかけての少し早い時間帯を指し、やや改まった響きになります。",
    "example": "Did you catch the meteor shower last night?",
    "translation": "昨夜の流星群、見た？",
    "reply": "I tried, but I fell asleep on the couch by ten.",
    "replyJa": "見ようとしたんだけど、10時にはソファで寝落ちしてたよ。",
    "related": [
      "this-morning",
      "last-year"
    ]
  },
  "let-me-do": {
    "focus": "Let me grab",
    "note": "「ちょっと〜させて」「私が〜するよ」と自分から申し出たり、これから話す・作業する前の合図として使います。justやreal quickを添えると、相手を待たせない軽い配慮が伝わります。",
    "alternative": "allow me to",
    "contrast": "allow me toにすると接客やスピーチのような非常に丁寧で改まった響きになり、親しい会話には硬すぎます。",
    "example": "Let me grab the door for you since your hands are full.",
    "translation": "両手ふさがってるから、ドア開けるよ。",
    "reply": "Thanks a ton, these groceries are heavier than they look.",
    "replyJa": "すごく助かる、この食材見た目より重いんだよね。",
    "related": [
      "let-someone-do",
      "lets-see"
    ]
  },
  "let-someone-do": {
    "focus": "let me buy",
    "note": "「人に〜させてあげる」「〜するのを許す」と相手の行動を妨げず認める表現です。否定のDon't let...にすると「〜に振り回されないで」という励ましや注意喚起としてもよく使われます。",
    "alternative": "allow someone to",
    "contrast": "allow someone toにすると規則や権限で許可する硬い響きになり、日常の気さくなやり取りには少し距離感が出ます。",
    "example": "At least let me buy you coffee for helping me move.",
    "translation": "引っ越し手伝ってくれたんだし、せめてコーヒーくらい奢らせてよ。",
    "reply": "Deal, as long as I get to pick the cafe.",
    "replyJa": "いいよ、カフェは私が選んでいいならね。",
    "related": [
      "let-me-do",
      "allow-someone-to-do"
    ]
  },
  "let-someone-know": {
    "focus": "Let me know",
    "note": "「人に知らせる」「教えてあげる」と情報を共有する定番表現です。後ろにifやwhen、疑問詞節を続けて具体的な内容を示せ、依頼にも報告にもやわらかく使える便利な言い回しです。",
    "alternative": "inform someone",
    "contrast": "inform someoneにすると通知や通達のような事務的で硬い響きになり、友人や同僚との普段の連絡には堅苦しくなります。",
    "example": "Let me know when you're heading out so I can meet you.",
    "translation": "出るとき教えてね、そしたら合流するから。",
    "reply": "Will do, I should be ready in about fifteen minutes.",
    "replyJa": "了解、15分くらいで準備できそうだよ。",
    "related": [
      "let-someone-do",
      "let-me-do"
    ]
  },
  "lets-see": {
    "focus": "Let's see",
    "note": "「どれどれ」「えーっと」と何かを確認したり、記憶や予定をたどって考え込んだりするときの独り言のような表現です。相手と一緒に中身を確かめるときにも、会話の間をつなぐ一言としても自然です。",
    "alternative": "let me check",
    "contrast": "let me checkにすると「確認しますね」と相手に向けた実務的な響きが強まり、考え込む間のニュアンスは薄れます。",
    "example": "Let's see, I think I left my spare keys in this drawer.",
    "translation": "どれどれ、予備の鍵はこの引き出しに入れたはずなんだけどな。",
    "reply": "Check under the envelopes, that's where they usually hide.",
    "replyJa": "封筒の下見てみて、だいたいそこに隠れてるから。",
    "related": [
      "let-me-think",
      "let-me-do"
    ]
  },
  "lots-of": {
    "focus": "lots of",
    "note": "数えられる名詞にも数えられない名詞にも使え、a lot ofより少し砕けた響きがあります。料理の材料をたっぷり入れる場面や、楽しい時間が待っていることを気軽に伝えるときにぴったりです。",
    "alternative": "a lot of",
    "contrast": "a lot ofのほうがやや丁寧で書き言葉にも馴染み、lots ofは話し言葉で気さくに量を強調する響きになります。",
    "example": "We have lots of leftover pizza in the fridge.",
    "translation": "冷蔵庫にピザの残りがどっさりあるよ。",
    "reply": "Perfect, that saves me from cooking tonight.",
    "replyJa": "最高、今夜は料理しなくて済むね。",
    "related": [
      "a-lot-of",
      "plenty-of"
    ]
  },
  "make-someone-do": {
    "focus": "made me cry",
    "note": "相手の意思にかかわらず、そうせざるを得ない状況や感情を引き起こすときに使います。makeの後ろに人・物と動詞の原形を続け、作品に心を動かされたり、仕組みに動作を強制させたりする場面で活きます。",
    "alternative": "get someone to do",
    "contrast": "get someone to doは説得やお願いで動いてもらうニュアンスが強く、makeほど強制力や直接的な因果は出ません。",
    "example": "That movie really made me cry at the end.",
    "translation": "あの映画、最後ほんとに泣かされちゃったよ。",
    "reply": "I knew it—I brought tissues just for you.",
    "replyJa": "やっぱりね、ティッシュ持ってきといてよかった。",
    "related": [
      "get-someone-to-do",
      "let-someone-do"
    ]
  },
  "make-sure": {
    "focus": "Make sure",
    "note": "抜け漏れがないよう念押ししたり、安心できる状態を整えたりするときに使います。命令文で相手に声をかけることも多く、後ろにthat節を続けて確認してほしい条件を具体的に示せます。",
    "alternative": "be sure to",
    "contrast": "be sure toは「忘れずに〜してね」と軽く添える響きがあり、make sureのほうが確実に整える責任感が強く出ます。",
    "example": "Make sure you lock the back door before leaving.",
    "translation": "出る前に裏口の鍵、ちゃんと閉めたか確認してね。",
    "reply": "Already checked it twice, we're good to go.",
    "replyJa": "もう2回確認したよ、いつでも出られる。",
    "related": [
      "be-sure",
      "need-to-do"
    ]
  },
  "more-than": {
    "focus": "more than",
    "note": "単なる数値の比較だけでなく、「それ以上の価値や意味がある」と枠を超えるニュアンスでも使われます。数字の前に置けば目標ラインを少し上回りたい気持ちも自然に表せます。",
    "alternative": "over",
    "contrast": "overは年齢や金額など数値の上限を超える場面が中心で、more thanのように抽象的な価値や程度を広げる用途は狭めです。",
    "example": "It took more than two hours to fix the bug.",
    "translation": "そのバグ直すのに2時間以上かかったよ。",
    "reply": "At least you caught it before the release.",
    "replyJa": "リリース前に見つけられただけでもよかったじゃん。",
    "related": [
      "less-than",
      "as-much-as"
    ]
  },
  "need-to-do": {
    "focus": "need to grab",
    "note": "自分の内側の事情や状況から「どうしても〜しないと」と感じているときに使います。相手に大事な話を切り出す前置きや、目標のために避けて通れない課題を語るときに自然です。",
    "alternative": "have to do",
    "contrast": "have to doは規則や外からの義務感が強く、need to doは自分の判断や必要性から動くニュアンスが出ます。",
    "example": "I need to grab some coffee before the meeting.",
    "translation": "会議の前にちょっとコーヒー買ってこないといけないんだ。",
    "reply": "Get me an iced latte if there's no line.",
    "replyJa": "並んでなかったらアイスラテもお願い。",
    "related": [
      "need-to",
      "have-to-do"
    ]
  },
  "no-one": {
    "focus": "No one",
    "note": "「一人もいない」と存在をまるごと否定する表現で、単数扱いなので動詞にsが付く点に注意します。孤独感や、まだ誰も知らない隠れた存在を際立たせたいときに効果的です。",
    "alternative": "nobody",
    "contrast": "意味はほぼ同じですが、nobodyのほうがやや口語的で、no oneは話し言葉でも少しはっきり言い切る響きがあります。",
    "example": "No one answered when I knocked on the door.",
    "translation": "ドアをノックしたんだけど誰も出なかったよ。",
    "reply": "Maybe they stepped out for a quick lunch.",
    "replyJa": "ちょっとランチに出てるのかもね。",
    "related": [
      "not-even",
      "no-longer"
    ]
  },
  "no-problem": {
    "focus": "No problem",
    "note": "お礼への気軽な返しとしてだけでなく、「全然引き受けるよ」「気にしないで」と快諾や安心を伝える場面でも活躍します。丁寧すぎず、相手との距離を縮めたいときに便利です。",
    "alternative": "you're welcome",
    "contrast": "you're welcomeは礼儀正しく標準的な返しで、no problemのほうが「手間じゃないよ」と気楽に受け流す感じが出ます。",
    "example": "Thanks for picking up my package for me.",
    "translation": "代わりに荷物受け取ってくれてありがとう。",
    "reply": "No problem, I was home all afternoon anyway.",
    "replyJa": "全然いいよ、どうせ午後ずっと家にいたし。",
    "related": [
      "youre-welcome",
      "dont-worry"
    ]
  },
  "not-even": {
    "focus": "didn't even",
    "note": "最低ラインにすら届いていない驚きや呆れを強調したいときに使います。動詞の前や名詞の前に置くだけで、「〜すらしていない」「まだそんな段階でもない」と強い対比が作れます。",
    "alternative": "not at all",
    "contrast": "not at allは全面否定ですが、not evenは「せめて〜くらいは」という期待を下回る意外性を際立たせます。",
    "example": "He didn't even read the email I sent yesterday.",
    "translation": "彼、昨日送ったメール読んでさえないんだよ。",
    "reply": "Classic. Better just walk over to his desk.",
    "replyJa": "いつものことだね。直接デスク行ったほうが早いよ。",
    "related": [
      "not-at-all",
      "no-one"
    ]
  },
  "number-one": {
    "focus": "Number one",
    "note": "リストやアドバイスの最初を「まず一番大事なのは」と切り出すときや、名詞の前に置いて「一番の〜」と最優先事項を示すときに使います。話の軸を聞き手に印象づけたい場面に向きます。",
    "alternative": "first of all",
    "contrast": "first of allは話の順番を示すつなぎ言葉で、number oneのほうが「最重要」という優先度の高さが強く伝わります。",
    "example": "Number one, we need to set a realistic budget.",
    "translation": "まず第一に、現実的な予算を決めないとね。",
    "reply": "Agreed, otherwise we'll overspend in week one.",
    "replyJa": "賛成、じゃないと1週目で予算オーバーするよ。",
    "related": [
      "first-of-all",
      "make-sure"
    ]
  },
  "of-course": {
    "focus": "Of course",
    "note": "「当然だよ」「当たり前でしょ」と即答するときや、文頭に置いて「もちろん〜だけどね」と相手の予想を受け止めつつ話を続けるときに使います。声のトーン次第で温かくも皮肉にも響きます。",
    "alternative": "sure",
    "contrast": "sureは軽く同意するカジュアルな返事ですが、of courseは「聞くまでもなく当然」と迷いのない響きになります。",
    "example": "Are you coming to Sara's farewell party Friday?",
    "translation": "金曜のサラの送別会、来るよね？",
    "reply": "Of course, I wouldn't miss it for anything.",
    "replyJa": "もちろん、何があっても行くに決まってるよ。",
    "related": [
      "no-problem",
      "all-right"
    ]
  },
  "oh-my-gosh": {
    "focus": "Oh my gosh",
    "note": "驚きや感動、ちょっとした焦りを表現する感嘆詞です。oh my godより宗教的な響きを避けた柔らかい言い方なので、子どもがいる場や丁寧さを保ちたい会話でも安心して使えます。",
    "alternative": "oh my god",
    "contrast": "oh my godはより強い驚きや感情をぶつける響きで、場面によっては強すぎるため、oh my goshのほうが穏やかに収まります。",
    "example": "Oh my gosh, you actually finished the marathon!",
    "translation": "うわあ、本当にマラソン完走したんだね！",
    "reply": "Barely, my legs feel like jelly right now.",
    "replyJa": "ギリギリね、今もう足がガクガクだよ。",
    "related": [
      "oh-god",
      "oh-no"
    ]
  },
  "oh-no": {
    "focus": "Oh no",
    "note": "困った事態に気づいたときや、相手の悪い知らせに同情するとき、あるいは「いやいや大丈夫」と軽く否定するときにも使います。抑揚ひとつで焦りから優しい気遣いまで幅広く表せます。",
    "alternative": "uh oh",
    "contrast": "uh ohは「やばい、ミスった」と小さなトラブルに気づいた瞬間向けで、oh noのほうが落胆や同情まで広く使えます。",
    "example": "Oh no, I left my umbrella on the train again.",
    "translation": "うわあ、また電車に傘忘れちゃった。",
    "reply": "That's your third one this month, isn't it?",
    "replyJa": "今月これで3本目じゃない？",
    "related": [
      "oh-my-gosh",
      "oh-god"
    ]
  },
  "one-day": {
    "focus": "one day",
    "note": "はっきりした時期は決まっていないものの、「将来いつかきっと」と希望や予感を込めて語るときに使います。過去の「ある日」を指すこともありますが、未来への思いを重ねる場面が印象的です。",
    "alternative": "someday",
    "contrast": "somedayは未来の「いつか」専用で夢や希望の響きが強く、one dayは過去にも使え、もう少し現実的な見通しにも馴染みます。",
    "example": "I'd love to open a small bakery one day.",
    "translation": "いつか小さなパン屋さんを開けたらいいな。",
    "reply": "Save me a fresh croissant on opening day.",
    "replyJa": "オープン初日の焼きたてクロワッサン、取っといてね。",
    "related": [
      "in-the-future",
      "one-of"
    ]
  },
  "one-of": {
    "focus": "one of",
    "note": "複数ある候補や思い出の中から「そのうちのひとつ」を抜き出して紹介するときに使います。後ろには複数形の名詞を置き、自分の経験や選択肢を具体的に広げる土台になります。",
    "alternative": "a part of",
    "contrast": "a part of に置き換えると、全体を構成する「一部」を指す意味になります。お気に入りの旅行先リストの中から京都をひとつ挙げるような場面では one of を使います。",
    "example": "Kyoto is one of my favorite places to visit.",
    "translation": "京都って私のお気に入りの旅行先のひとつなんだ。",
    "reply": "Same here, especially in late November.",
    "replyJa": "わかる、特に11月の後半が最高だよね。",
    "related": [
      "part-of",
      "be-a-part-of"
    ]
  },
  "ones-own": {
    "focus": "my own",
    "note": "他人のものではなく「自分だけの」「独自の」と所有や独立性を強調したいときに使います。所有格とセットで名詞の前に置き、自分のペースや身近な環境を大切に語る場面で効きます。",
    "alternative": "personal",
    "contrast": "personalは「個人的な・私用の」という分類寄りの響きで、one's ownのほうが「他の誰でもなく自分の」と強調できます。",
    "example": "It feels great to finally have my own studio.",
    "translation": "ついに自分専用のスタジオを持てて最高だよ。",
    "reply": "You earned it—can't wait to see what you make.",
    "replyJa": "努力の賜物だね、何を作るのか楽しみ。",
    "related": [
      "by-oneself",
      "on-ones-own"
    ]
  },
  "or-something": {
    "focus": "or something",
    "note": "文末に添えて「〜とかそんな感じ」と例をぼかす表現です。提案をやんわり出して相手の負担を減らしたり、細かい種類を特定せず気軽に話を進めたりするときに重宝します。",
    "alternative": "or whatever",
    "contrast": "or whateverは投げやりで無関心な響きが出やすく、or somethingのほうが相手に選択肢を残す柔らかい印象になります。",
    "example": "Want to grab ramen or something after work?",
    "translation": "仕事終わりにラーメンか何か食べに行かない？",
    "reply": "Sounds great, I've been craving miso all week.",
    "replyJa": "いいね、今週ずっと味噌ラーメン食べたかったんだ。",
    "related": [
      "and-stuff",
      "things-like"
    ]
  },
  "over-there": {
    "focus": "over there",
    "note": "話し手から少し離れた場所を指差しながら示すときに使います。店内でレジの場所を案内したり、カメラや友人の位置を伝えたりと、視線を誘導する場面で自然に口から出ます。",
    "alternative": "right there",
    "contrast": "right thereは「まさにそこ」とピンポイントに指す響きで、over thereは少し距離のある向こう側を示す感覚です。",
    "example": "You can leave your coat on the rack over there.",
    "translation": "コートはあっちのラックに掛けておいていいよ。",
    "reply": "Got it, thanks for letting me drop by early.",
    "replyJa": "了解、早めにお邪魔させてもらってありがとう。",
    "related": [
      "over-here",
      "right-here"
    ]
  },
  "part-of": {
    "focus": "part of",
    "note": "大きな計画や日常の流れの中に「要素として組み込まれている」ことを表します。冠詞を付けずに使うと、全体と切り離せない自然な一部というニュアンスがすっきり伝わります。",
    "alternative": "piece of",
    "contrast": "piece ofは物理的なかけらや切り分けた一片の感覚が強く、part ofは仕組みや生活など抽象的な全体にも広く使えます。",
    "example": "Making mistakes is just part of learning a skill.",
    "translation": "ミスするのはスキルを身につける過程の一部だよ。",
    "reply": "True, though I wish I made fewer in public.",
    "replyJa": "確かにね、人前ではもうちょっと減らしたいけど。",
    "related": [
      "be-part-of",
      "be-a-part-of"
    ]
  },
  "rather-than": {
    "focus": "rather than",
    "note": "AではなくBを選ぶ、と優先順位や対比をはっきりさせたいときに使います。動詞の原形や動名詞、副詞など幅広い形をつなげられ、単なる否定よりも「こっちのほうが望ましい」という判断が伝わります。",
    "alternative": "instead of",
    "contrast": "instead ofは単純な置き換えや代替を示し、rather thanは話し手の好みや合理的な選択のニュアンスがより強く出ます。",
    "example": "Let's take the train rather than driving downtown.",
    "translation": "街中まで運転するより電車で行こうよ。",
    "reply": "Smart call, parking there is a nightmare.",
    "replyJa": "賢いね、あそこの駐車場ほんと地獄だから。",
    "related": [
      "instead-of",
      "one-of"
    ]
  },
  "right-here": {
    "focus": "right here",
    "note": "「他の場所じゃなく、まさに今ここ」と位置をピンポイントで強調したいときに使います。傷や物を指差す場面や、相手をすぐそばに呼び寄せたいときに臨場感が出ます。",
    "alternative": "over here",
    "contrast": "over hereは少し離れた相手をこちら側へ呼ぶ響きがあり、right hereは目の前の一点をはっきり指し示す感覚です。",
    "example": "I dropped my earring right here a minute ago.",
    "translation": "1分前にちょうどここにピアス落としたんだよね。",
    "reply": "Don't move, I think I see it by your shoe.",
    "replyJa": "動かないで、靴のすぐ横に光ってるかも。",
    "related": [
      "over-here",
      "over-there"
    ]
  },
  "so-that": {
    "focus": "so that",
    "note": "前の行動の「目的」や「狙い」を後ろの節で説明するつなぎ言葉です。後ろにはcanやwillを伴うことが多く、「こうしておけば後で困らないように」と段取りを語る場面に馴染みます。",
    "alternative": "in order to",
    "contrast": "in order toはやや硬く動詞の原形しか続けられませんが、so thatは主語を変えて日常会話で自然に目的を述べられます。",
    "example": "I set two alarms so that I won't oversleep.",
    "translation": "寝坊しないようにアラーム2つかけといたよ。",
    "reply": "Good thinking, our flight leaves way too early.",
    "replyJa": "ナイス、今回のフライト早すぎるもんね。",
    "related": [
      "that-way",
      "thats-why"
    ]
  },
  "sort-of": {
    "focus": "sort of",
    "note": "断言を避けて「なんとなく」「ちょっと〜っぽい」と語気を和らげるときに使います。動詞や形容詞の前に挟むだけで、自分の感覚や変化の兆しを控えめに表現できます。",
    "alternative": "kind of",
    "contrast": "意味や使い方はほぼ同じですが、アメリカ英語ではkind of、イギリス英語ではsort ofがやや好まれる傾向があります。",
    "example": "I sort of forgot to reply to his text.",
    "translation": "彼のメッセージに返信するの、ちょっと忘れてたんだよね。",
    "reply": "Better send a quick sorry before he thinks you're mad.",
    "replyJa": "怒ってると思われる前に一言謝っときなよ。",
    "related": [
      "kind-of",
      "kind-of-like"
    ]
  },
  "sound-like": {
    "focus": "sound like",
    "note": "耳にした内容や相手の話しぶりから「〜みたいに聞こえる」「〜っぽいね」と印象を返すときに使います。後ろに名詞や文を続け、ツッコミや共感を軽やかに伝える場面で活きます。",
    "alternative": "seem like",
    "contrast": "seem likeは見た目や全体の状況から判断する響きで、sound likeは聞いた話や声のトーンに基づく印象に絞られます。",
    "example": "You sound like you had a really long week.",
    "translation": "なんか今週すごく大変だったみたいに聞こえるよ。",
    "reply": "You have no idea—Friday couldn't come fast enough.",
    "replyJa": "ほんとそれ、金曜が待ち遠しすぎたよ。",
    "related": [
      "seem-like",
      "look-like"
    ]
  },
  "stop-doing": {
    "focus": "stopped checking",
    "note": "今まで続けていた習慣や動作を「きっぱりやめる」ときに使います。後ろに動名詞（-ing）を置くのがポイントで、to不定詞にすると「〜するために立ち止まる」と別意味になるため注意が必要です。",
    "alternative": "quit doing",
    "contrast": "quit doingは仕事や喫煙など大きな習慣を完全に断つ響きが強く、stop doingは一時的な中断から習慣まで広く使えます。",
    "example": "I stopped checking my phone right before bed.",
    "translation": "寝る直前にスマホ見るのやめたんだ。",
    "reply": "Has it actually helped you fall asleep faster?",
    "replyJa": "それで実際、寝つきよくなった？",
    "related": [
      "keep-doing",
      "start-doing"
    ]
  },
  "thank-you": {
    "focus": "Thank you",
    "note": "感謝を伝える基本の表現で、後ろに for を続ければ何に対するお礼なのか具体的に添えられます。親しい相手にも丁寧な場にもそのまま使え、会話の締めくくりを温かく整えます。",
    "alternative": "thanks",
    "contrast": "thanks に置き換えると、より気軽で親しみやすい響きになります。駅まで送ってくれたことへ丁寧に感謝を伝えたい場面や、目上の相手には thank you のほうが改まった気持ちが伝わります。",
    "example": "Thank you for walking me back to the station.",
    "translation": "駅まで送ってくれてありがとう。",
    "reply": "Anytime, text me once you're home safe.",
    "replyJa": "いつでもいいよ、無事着いたら連絡してね。",
    "related": [
      "thank-you-so-much",
      "thank-you-for"
    ]
  },
  "that-way": {
    "focus": "that way",
    "note": "「そのやり方なら」「そうしておけば」と前の話を受けて、望ましい結果や状態を導くときに使います。会話の締めに添えるだけで、提案のメリットをすっきりと印象づけられます。",
    "alternative": "like that",
    "contrast": "like thatは動作や様子の「そんなふうに」を指すことが多く、that wayは「そうすることで得られる利点」を語りやすいです。",
    "example": "Let's split the tasks—that way we finish by five.",
    "translation": "作業を分担しよう、そうすれば5時までに終わるよ。",
    "reply": "Deal, I'll handle the slides if you do the notes.",
    "replyJa": "それでいこう、メモお願いできたらスライドやるよ。",
    "related": [
      "so-that",
      "this-way"
    ]
  },
  "thats-why": {
    "focus": "that's why",
    "note": "前の文で述べた理由を受けて「だから〜なんだよ」と結論へつなぐ定番表現です。自分の行動のわけを納得してもらいたいときや、動画や説明で本題に入るきっかけ作りに便利です。",
    "alternative": "so",
    "contrast": "soは軽く結果をつなぐ接続詞ですが、that's whyは「まさにそれが理由で」と原因と結果の結びつきを強調します。",
    "example": "The road was flooded, so that's why I'm late.",
    "translation": "道が冠水しててさ、だから遅れたんだ。",
    "reply": "Glad you made it safely—grab a towel first.",
    "replyJa": "無事でよかったよ、まずはタオル使って。",
    "related": [
      "which-is-why",
      "because-of"
    ]
  },
  "the-fact-that": {
    "focus": "the fact that",
    "note": "後ろに続く文をまるごと名詞のかたまりにして「〜という事実」と焦点化するときに使います。前置詞の後ろに文を置きたいときの受け皿としても便利で、話の核心をしっかり押さえられます。",
    "alternative": "that",
    "contrast": "that節だけでも文は作れますが、the fact thatにすると「確かな事実である」という重みが増し、前置詞の後ろにも置けます。",
    "example": "I love the fact that this cafe stays open late.",
    "translation": "このカフェ夜遅くまで開いてるの、ほんといいよね。",
    "reply": "Same, it's my favorite spot for late-night reading.",
    "replyJa": "わかる、夜に読書するならここが一番だよ。",
    "related": [
      "thats-why",
      "the-point-is"
    ]
  },
  "too-much": {
    "focus": "too much",
    "note": "「多すぎる」「やりすぎ」と限度を超えて困っている気持ちを表す表現です。数えられない名詞の前や動詞の後ろに置き、緊張しすぎや考えすぎなど、バランスが崩れた状態を率直に伝えられます。",
    "alternative": "so much",
    "contrast": "so muchは「すごくたくさん」と肯定的な驚きにも使えますが、too muchは常に「過剰でマイナス」という響きになります。",
    "example": "I drank way too much coffee this morning.",
    "translation": "今朝コーヒー飲みすぎちゃったよ。",
    "reply": "No wonder you're talking twice as fast as usual.",
    "replyJa": "どうりでいつもより2倍速で喋ってるわけだ。",
    "related": [
      "so-much",
      "more-than"
    ]
  },
  "used-to": {
    "focus": "used to",
    "note": "「昔はよく〜していた」「以前は〜だった」と、今はもう終わった過去の習慣や状態を振り返るときに使います。今との変化や懐かしさをにじませたい場面で自然に響きます。",
    "alternative": "would",
    "contrast": "wouldは過去の繰り返し行動にしか使えず、used toのように「昔は寂しかった」といった状態や今との対比は表せません。",
    "example": "I used to live two blocks from this park.",
    "translation": "昔、この公園から2ブロック先に住んでたんだ。",
    "reply": "No way, the neighborhood must look totally different now.",
    "replyJa": "うそ、じゃあ今とは景色が全然違うでしょ。",
    "related": [
      "used-to-do",
      "have-got"
    ]
  },
  "used-to-do": {
    "focus": "used to play",
    "note": "今はもうやっていない過去の習慣や状態を振り返るときに使う。Didで尋ねる疑問文では発音に引かれてusedのまま書くこともあるが、基本は動詞の原形を続けて昔の当たり前を対比させる。",
    "alternative": "would do",
    "contrast": "wouldは過去の反復行動だけを指し、昔の状態には使えない。現在との対比もused toほど強く出ない。",
    "example": "I used to play soccer every weekend in college.",
    "translation": "大学時代は毎週末サッカーしてたんだ。",
    "reply": "No wonder you still have great stamina!",
    "replyJa": "道理で今でもスタミナすごいわけだ！",
    "related": [
      "used-to",
      "grow-up"
    ]
  },
  "want-to-do": {
    "focus": "want to launch",
    "note": "自分の希望や計画をストレートに伝える基本表現。話し言葉ではwannaと縮まることが多く、過去形のwanted toにすると「〜したかったんだけど」と少し控えめな切り出しにも使える。",
    "alternative": "would like to do",
    "contrast": "would like toは丁寧で落ち着いた響きになり、初対面やお店での注文に合う。want toはより直接的で気さくな印象。",
    "example": "We want to launch a new podcast next month.",
    "translation": "来月、新しいポッドキャストを始めたいんだ。",
    "reply": "Awesome! Let me know when the first episode drops.",
    "replyJa": "最高じゃん！初回が出たら教えてね。",
    "related": [
      "would-like-to-do",
      "want-someone-to-do"
    ]
  },
  "welcome-to": {
    "focus": "welcome to",
    "note": "場所やイベント、新しい環境に来た相手を温かく迎える決まり文句。面接の冒頭や動画のオープニングなど、場の空気を和らげて「さあ始めよう」と区切りをつける合図としても機能する。",
    "alternative": "glad to have you",
    "contrast": "glad to have youは「あなたが来てくれて嬉しい」と相手個人への歓迎が強まり、場所より人への気持ちが出る。",
    "example": "Hi, welcome to the studio! Make yourself at home.",
    "translation": "ようこそスタジオへ！くつろいでね。",
    "reply": "Thanks! This place is way bigger than I imagined.",
    "replyJa": "ありがとう！想像してたよりずっと広いね。",
    "related": [
      "good-morning",
      "nice-to-meet-you"
    ]
  },
  "what-if": {
    "focus": "What if",
    "note": "まだ起きていない仮定を持ち出し、「もしこうだったらどうなる？」と想像を広げたり提案したりする言い方。深刻な不安を口にするときから、ちょっとした雑談のもしも話まで幅広く使える。",
    "alternative": "suppose",
    "contrast": "supposeは論理的に仮定を置く少し硬めな響きになる。what ifのほうが会話で「ねえ、もしさ」と気軽に切り出しやすい。",
    "example": "What if we miss the last train tonight?",
    "translation": "もし今夜、終電を逃したらどうする？",
    "reply": "Then we grab late-night ramen and take a cab.",
    "replyJa": "そしたら深夜ラーメン食べてタクシーで帰ろうよ。",
    "related": [
      "even-if",
      "why-not"
    ]
  },
  "why-not": {
    "focus": "Why not",
    "note": "相手の断りや否定的な返事を受けて「どうしてダメなの？」と理由を尋ねるときに使う。語気を上げると少し食い下がる感じになり、軽く聞けば純粋な疑問として自然な会話のキャッチボールになる。",
    "alternative": "how come",
    "contrast": "how comeは「なんでそうなの？」と背景や経緯を広く尋ねる響きで、why notほど相手の否定に直接切り込む感じはない。",
    "example": "I don't think I can join the trip. — Why not?",
    "translation": "旅行には行けなさそう。— なんでダメなの？",
    "reply": "My sister's wedding is on the exact same weekend.",
    "replyJa": "妹の結婚式がちょうど同じ週末なんだよね。",
    "related": [
      "what-if",
      "why-dont-you"
    ]
  },
  "would-have-done": {
    "focus": "would have told",
    "note": "「もしあのとき〜だったら、こうしていたはず」と過去の仮定を語る形。実際には起きなかったことを振り返るため、後悔や助言、もしもの結果へのツッコミとして会話でよく生きる。",
    "alternative": "could have done",
    "contrast": "could have doneは「やろうと思えばできたのに」という可能性に焦点が当たる。would haveは「確実にそうした」という強い推測。",
    "example": "I would have told you to skip that overpriced café.",
    "translation": "私なら、あの高すぎるカフェはやめときなって言ったのに。",
    "reply": "Yeah, I definitely learned my lesson after paying $12 for coffee.",
    "replyJa": "だよね、コーヒーに12ドル払って完全に懲りたよ。",
    "related": [
      "could-have-done",
      "should-have-done"
    ]
  },
  "you-guys": {
    "focus": "you guys",
    "note": "性別を問わず複数人に呼びかけるカジュアルな表現。友人グループへの声かけはもちろん、動画の視聴者に向かって親しみを込めて語りかけるときにも定番で、距離をぐっと縮める効果がある。",
    "alternative": "everyone",
    "contrast": "everyoneは丁寧でフォーマルな場でも使える安心感がある一方、you guysほどの仲間内っぽい親近感は出にくい。",
    "example": "Hey, you guys ready to order?",
    "translation": "ねえ、みんな注文決まった？",
    "reply": "Give us two more minutes, everything looks too good!",
    "replyJa": "あと2分ちょうだい、どれも美味しそうで迷う！",
    "related": [
      "good-morning",
      "welcome-to"
    ]
  },
  "a-couple-of": {
    "focus": "A couple of",
    "note": "厳密に「2つ」とは限らず、「2、3個」「ちょっとした数」をざっくり示す口語表現。人におすすめを聞かれたときや、例を軽く挙げたいときに添えると、肩の力が抜けた自然な話し方になる。",
    "alternative": "a few",
    "contrast": "a fewも少数を表すが、a couple ofのほうが「ほんの2、3」とさらに少なく気軽なニュアンスになる。",
    "example": "A couple of my friends recommended this ramen shop.",
    "translation": "友達の何人かがこのラーメン屋をおすすめしてくれたんだ。",
    "reply": "They have good taste—get the spicy miso!",
    "replyJa": "いいセンスしてるね、辛味噌を頼むべきだよ！",
    "related": [
      "a-few",
      "a-bunch-of"
    ]
  },
  "be-interested-in": {
    "focus": "Are you interested in",
    "note": "物事への関心を伝える定番の形。後ろに動詞を置くときは動名詞（-ing）にするのがポイントで、相手の話題に genuinely などを添えると「本当に関心がある」と好印象を与えられる。",
    "alternative": "be into",
    "contrast": "be intoは「ハマっている・夢中だ」という熱量が高くカジュアルな響き。be interested inはもう少しフラットで丁寧。",
    "example": "Are you interested in joining our weekend book club?",
    "translation": "週末の読書会、興味ある？",
    "reply": "Definitely! What are you reading this month?",
    "replyJa": "ぜひ！今月は何を読んでるの？",
    "related": [
      "good-at",
      "be-good-at"
    ]
  },
  "social-media": {
    "focus": "social media",
    "note": "SNS全般をまとめて指す英語表現。日本語の「SNS」は英語圏では通じにくいため、日常会話やニュースでInstagramやTikTokなどの総称を言いたいときはこの形を使うのが自然。",
    "alternative": "networking sites",
    "contrast": "networking sitesは少し古く硬いビジネス寄りの響きになる。今の日常会話でSNS全般を言うならsocial media一択。",
    "example": "I'm trying to spend less time on social media lately.",
    "translation": "最近、SNSを見る時間を減らそうとしてるんだ。",
    "reply": "Good call. Deleting the apps from my home screen really helped.",
    "replyJa": "いい判断だね。ホーム画面からアプリ消すの結構効いたよ。",
    "related": [
      "on-time",
      "good-at"
    ]
  },
  "believe-in": {
    "focus": "believe in",
    "note": "単に「本当だと思う」のではなく、人の可能性や理念の価値を心から信頼・支持するときに使う。自分を信じる話から、会社が大切にする方針を語るときまで、前向きな信念を込められる。",
    "alternative": "trust",
    "contrast": "trustは「嘘をつかない・任せられる」という信用に寄り、believe inのような「価値や可能性を信じる」ニュアンスは薄い。",
    "example": "We really believe in giving everyone a fair chance here.",
    "translation": "うちは全員に公平なチャンスを与えることを大切にしてるんだ。",
    "reply": "That's exactly why I wanted to apply to this team.",
    "replyJa": "まさにそれが、このチームに応募したかった理由です。",
    "related": [
      "rely-on",
      "depend-on"
    ]
  },
  "calm-down": {
    "focus": "calm down",
    "note": "慌てたり怒ったりしている自分や相手を落ち着かせるときに使う。calm me downのように間に人を入れると「〜を落ち着かせる」になり、感情の波をすっと静める場面で幅広く使える。",
    "alternative": "relax",
    "contrast": "relaxは「力を抜いてくつろぐ」という日常的な響き。calm downはパニックや怒りなど、高ぶった感情を抑える場面に合う。",
    "example": "Hey, calm down. We still have plenty of time before the flight.",
    "translation": "ねえ落ち着いて。フライトまでまだたっぷり時間あるよ。",
    "reply": "You're right, sorry. I just hate being late to the airport.",
    "replyJa": "そうだよね、ごめん。空港に遅れるのがどうしても嫌で。",
    "related": [
      "stay-calm",
      "take-a-breath"
    ]
  },
  "check-out": {
    "focus": "check out",
    "note": "「ちょっとこれ見てよ」と相手の注意を引くときや、話題の店・動画などを試してみるときに使う。itやthisを挟んでcheck it outにすると、ワクワク感を共有する自然な一言になる。",
    "alternative": "take a look at",
    "contrast": "take a look atは「ちょっと確認して」と少し落ち着いたビジネス寄りにも使える響き。check outのほうが気軽で楽しげ。",
    "example": "Hey, check out this vintage jacket I found!",
    "translation": "ねえ、見つけたこのヴィンテージジャケット見てよ！",
    "reply": "Whoa, that fits you like it was tailor-made.",
    "replyJa": "うわ、オーダーメイドみたいにぴったりじゃん。",
    "related": [
      "look-at",
      "try-out"
    ]
  },
  "come-out-of": {
    "focus": "comes out of",
    "note": "物や光が中から出てくる物理的な場面だけでなく、三つ編みをほどいた後のように「ある状態から抜けて出る」感覚でも使う。内側や拘束された状態から外へ現れるイメージを持つと応用しやすい。",
    "alternative": "emerge from",
    "contrast": "emerge fromは「姿を現す」という書き言葉的でドラマチックな響き。日常のちょっとした変化にはcome out ofが自然。",
    "example": "My hair is super wavy after it comes out of braids.",
    "translation": "三つ編みをほどくと、髪がすごくウェーブになるんだよね。",
    "reply": "It looks great! Way easier than using a curling iron.",
    "replyJa": "すごく似合ってる！コテで巻くよりずっと楽だね。",
    "related": [
      "come-out",
      "get-out-of"
    ]
  },
  "go-back-to": {
    "focus": "go back to",
    "note": "昔の場所や習慣、以前の話題・作業に立ち返るときに使います。物理的に戻るだけでなく、「元のやり方に戻る」「前の動画を見返す」のように、過去の地点へ意識を戻す場面でも使えます。",
    "alternative": "return to",
    "contrast": "return to に置き換えると、会議の進行や案内文のように改まった響きになります。チームで「元の案に戻そうよ」と気軽に話し合う場面では、go back to のほうが打ち解けたトーンに合います。",
    "example": "Let's go back to the original plan—it was much simpler.",
    "translation": "元の計画に戻そうよ、そのほうがずっとシンプルだったし。",
    "reply": "Agreed. We were definitely overcomplicating things.",
    "replyJa": "賛成。ちょっと複雑にしすぎてたよね。",
    "related": [
      "go-back",
      "get-back-to"
    ]
  },
  "go-for": {
    "focus": "go for",
    "note": "いくつかある選択肢から「これにする！」と決めたり、ある目標・スタイルを狙ったりするときに使う。料理の注文から撮影アングルの選び方まで、迷った末に方針を定める場面にぴったり。",
    "alternative": "choose",
    "contrast": "chooseは単純に「選ぶ」という事実を述べるニュアンス。go forのほうが「よし、これでいこう」と勢いや狙いが出る。",
    "example": "I think I'll go for the salmon bowl today.",
    "translation": "今日はサーモン丼にしようかな。",
    "reply": "Nice pick—their avocado topping is worth adding too.",
    "replyJa": "ナイス選択。アボカドのトッピングも付ける価値あるよ。",
    "related": [
      "decide-to",
      "go-with"
    ]
  },
  "go-over": {
    "focus": "go over",
    "note": "ノートや資料、手順などを最初から順を追って丁寧に確認・説明するときに使う。単に見るだけでなく、漏れがないように一緒に目を通すニュアンスがあり、勉強や仕事の打ち合わせで活躍する。",
    "alternative": "review",
    "contrast": "reviewは「見直す・評価する」という少し硬めの響き。go overのほうが「一緒にざっと確認しよう」と会話になじむ。",
    "example": "Can we go over the presentation slides one last time?",
    "translation": "プレゼンのスライド、最後にもう一回だけ確認してもいい？",
    "reply": "Sure, let's check the timing on the demo part too.",
    "replyJa": "もちろん、デモのパートの時間配分も見ておこう。",
    "related": [
      "check-out",
      "go-through"
    ]
  },
  "go-with": {
    "focus": "goes with",
    "note": "食べ物と調味料、服の色同士、さらには言葉の相性まで、「〜とよく合う・しっくりくる」を表す。go with AでAを引き立てて調和するイメージなので、組み合わせを語るときに重宝する。",
    "alternative": "match",
    "contrast": "matchは色や柄が「揃っている・一致する」ニュアンスが強い。go withは違っていてもうまく調和する相性の良さを指す。",
    "example": "This chili oil really goes with almost any noodle dish.",
    "translation": "このラー油、だいたいどんな麺類にもめちゃくちゃ合うんだよね。",
    "reply": "Pass it over! I need to try it on my dumplings too.",
    "replyJa": "こっちにも回して！餃子にもかけて試したい。",
    "related": [
      "align-with",
      "go-for"
    ]
  },
  "hear-of": {
    "focus": "heard of",
    "note": "詳しい内容までは知らなくても、「名前だけは聞いたことがある」「存在を知っている」と伝えるときに使う。完了形のhave heard ofにすると、これまでの経験として知っている響きになる。",
    "alternative": "know about",
    "contrast": "know aboutは内容や詳細まで知っているニュアンス。hear ofは「名前を耳にしたことがある」くらいの浅い認知にとどまる。",
    "example": "Have you ever heard of a small town called Sedona?",
    "translation": "セドナっていう小さな町、聞いたことある？",
    "reply": "Yeah, isn't it famous for those huge red rocks?",
    "replyJa": "うん、あの巨大な赤い岩で有名なところだよね？",
    "related": [
      "hear-about",
      "find-out"
    ]
  },
  "show-up": {
    "focus": "showing up",
    "note": "約束の場所に姿を見せたり、アプリのフィードにひょっこり表示されたりするときに使う。arriveより口語的で、「ちゃんと顔を出す」「時間どおりに現れる」という行動そのものに焦点が当たる。",
    "alternative": "turn up",
    "contrast": "turn upは「ひょっこり現れる・見つかる」という偶然性や少しイギリス英語寄りの響き。show upは予定どおり姿を見せる場面に強い。",
    "example": "Thanks for showing up so early to help set up!",
    "translation": "準備を手伝いにこんなに早く来てくれてありがとう！",
    "reply": "No problem at all—I brought extra coffee for the crew.",
    "replyJa": "全然いいよ、スタッフのみんなにコーヒーも多めに持ってきたし。",
    "related": [
      "make-it",
      "on-time"
    ]
  },
  "ask-someone-to-do": {
    "focus": "asked my neighbor to water",
    "note": "「人に〜してほしいと頼む」をすっきり表す語順です。ask の後ろに相手を置き、to＋動詞の原形で頼みごとを続けます。仕事での依頼から日常のちょっとしたお願いまで幅広く使えます。",
    "alternative": "tell someone to do",
    "contrast": "tell someone to do に置き換えると、お願いではなく指示や命令として伝える響きになります。近所の人に水やりを頼むような好意に頼る場面では ask someone to do を使います。",
    "example": "I asked my neighbor to water my plants while I'm away.",
    "translation": "留守の間、近所の人に観葉植物の水やりをお願いしたんだ。",
    "reply": "That's so kind of them. Don't forget a little souvenir!",
    "replyJa": "優しいね。ちょっとしたお土産忘れないようにしないと！",
    "related": [
      "tell-someone-to-do",
      "want-someone-to-do"
    ]
  },
  "at-the-same-time": {
    "focus": "at the same time",
    "note": "2つの出来事がまったく同じ瞬間に起きるときだけでなく、「そうは言っても一方で」と別の視点や条件を付け足す接続表現としても使える。会話でバランスよく意見を述べたいときに便利。",
    "alternative": "simultaneously",
    "contrast": "simultaneouslyは「同時発生」を正確に表す硬い書き言葉。会話の「一方で〜」というニュアンスには置き換えにくい。",
    "example": "My phone and my earbuds both died at the same time.",
    "translation": "スマホとイヤホン、両方同時に充電切れちゃったよ。",
    "reply": "Ouch, that's the worst way to start a long commute.",
    "replyJa": "うわ、長い通勤の始まりとしては最悪だね。",
    "related": [
      "as-well",
      "instead-of"
    ]
  },
  "be-able-to-do": {
    "focus": "be able to ride",
    "note": "canと同じ「できる」だが、willやshouldなど他の助動詞と組み合わせたり、特定の状況で「〜できるようになる・できなくなる」と能力や可能性の変化を表したりするときに欠かせない。",
    "alternative": "can",
    "contrast": "canは現在や一般的能力を手軽に言えるが、will canのようには使えない。将来の可能性や条件付きならbe able toが必要。",
    "example": "With this new pass, you'll be able to ride any local bus.",
    "translation": "この新しいパスがあれば、どの路線バスにも乗れるようになるよ。",
    "reply": "Nice! That's going to save me so much walking.",
    "replyJa": "いいね！これで歩く距離がだいぶ減りそう。",
    "related": [
      "be-able-to",
      "know-how-to-do"
    ]
  },
  "be-going-to-do": {
    "focus": "We're going to repaint",
    "note": "すでに心の中で決めている予定や、今の状況から見て「きっとこうなる」と予測できる未来を語る定番表現。話し言葉ではgonnaと発音されることが多く、willより計画性や現実味が伝わる。",
    "alternative": "will do",
    "contrast": "willはその場での即決や強い意志に向く。be going toのほうが、前から決めていた予定や見えつつある流れを自然に表せる。",
    "example": "We're going to repaint the kitchen this weekend.",
    "translation": "今週末、キッチンの壁を塗り直すつもりなんだ。",
    "reply": "Ooh, what color? Let me know if you need an extra roller.",
    "replyJa": "おお、何色にするの？ローラーもう一本必要なら言ってね。",
    "related": [
      "be-going-to",
      "want-to-do"
    ]
  },
  "be-supposed-to-do": {
    "focus": "It's supposed to clear up",
    "note": "天気予報の予測や事前の約束、社会のルールなどから「本来〜するはず・〜ということになっている」と述べるときに使う。過去形のwere supposed toにすると「〜するはずだったのに」と予定外を含ませられる。",
    "alternative": "be expected to do",
    "contrast": "be expected toは周囲からの期待や義務が強調され、少しフォーマル。be supposed toは「〜の予定だったのに」まで広く使える。",
    "example": "It's supposed to clear up by noon today.",
    "translation": "今日の正午までには晴れるはずなんだけどね。",
    "reply": "Fingers crossed—I really want to eat lunch outside.",
    "replyJa": "晴れますように！どうしても外でランチ食べたいんだよね。",
    "related": [
      "be-going-to-do",
      "should-have-done"
    ]
  },
  "be-willing-to-do": {
    "focus": "I'm willing to swap",
    "note": "嫌々ではなく「自分から進んで〜する気がある」「条件が合えば〜してもいい」と前向きな姿勢を示す表現。交渉で譲歩を提案するときや、挑戦への心の準備ができていることを伝えるときに光る。",
    "alternative": "be ready to do",
    "contrast": "be ready toは「準備が整っている」状態を指す。be willing toは準備よりも「喜んで引き受ける気持ちがあるか」に焦点がある。",
    "example": "I'm willing to swap shifts if you need Friday off.",
    "translation": "金曜休みたいなら、シフト代わってもいいよ。",
    "reply": "You're a lifesaver! I'll definitely cover for you next week.",
    "replyJa": "命の恩人だ！来週ぜったい代わりにカバーするね。",
    "related": [
      "be-ready",
      "be-ready-to-do"
    ]
  },
  "have-got-to-do": {
    "focus": "We've got to leave",
    "note": "「どうしても〜しないと」「今すぐやるべきだ」という切迫感や強い必要性を込めて話す口語表現。会話ではhaveが落ちてgottaになることが多く、have toより勢いと感情が乗る。",
    "alternative": "have to do",
    "contrast": "have toは客観的な義務や必要性をフラットに伝える。have got toのほうが「もう待ったなしだ」という話し手の強い気持ちが出る。",
    "example": "We've got to leave in ten minutes or we'll miss the opening.",
    "translation": "あと10分で出ないと、オープニング間に合わないよ。",
    "reply": "Grabbing my coat right now—meet you by the door!",
    "replyJa": "今コート取るとこ！玄関で合流しよう！",
    "related": [
      "have-to-do",
      "need-to-do"
    ]
  },
  "tell-someone-to-do": {
    "focus": "told me to cut back",
    "note": "相手に行動をはっきり指示したり、注意・アドバイスを強く伝えたりする形。askより強制力が強く、「〜しろと言う」に近い響きになるため、命令やはっきりした方針を語るときに使われる。",
    "alternative": "ask someone to do",
    "contrast": "askは相手にお願いする柔らかな響き。tellにすると「〜するよう指示する」と上下関係や強い口調がはっきり出る。",
    "example": "My doctor told me to cut back on caffeine for a month.",
    "translation": "お医者さんに、1ヶ月カフェインを控えるよう言われたんだ。",
    "reply": "Tough break—want me to recommend a good decaf roast?",
    "replyJa": "それはつらいね。美味しいデカフェの豆、おすすめしようか？",
    "related": [
      "ask-someone-to-do",
      "want-someone-to-do"
    ]
  },
  "thank-you-so-much": {
    "focus": "Thank you so much",
    "note": "thank youにso muchを添えて、心からの感謝をしっかり伝える定番表現。待たせてしまった相手への労いや、家族・友人への深いお礼など、一言で温かさと誠意をぐっと強められる。",
    "alternative": "thanks a lot",
    "contrast": "thanks a lotは親しみやすい反面、言い方によっては皮肉にも聞こえる。thank you so muchのほうが素直で丁寧な感謝が伝わる。",
    "example": "Thank you so much for waiting in the rain for me.",
    "translation": "雨の中待っててくれて本当にありがとう。",
    "reply": "Don't mention it! Let's get somewhere warm right away.",
    "replyJa": "気にしないで！すぐどこか暖かいところに入ろう。",
    "related": [
      "thank-you",
      "thank-you-for-doing"
    ]
  },
  "want-someone-to-do": {
    "focus": "want you to try",
    "note": "相手に対して「〜してほしい」「〜してもらいたい」と望みを伝える基本構文。wantとtoの間に人を挟むのがポイントで、真剣なお願いから「よく考えてみてほしい」という助言まで幅広く使える。",
    "alternative": "would like someone to do",
    "contrast": "would likeのほうが丁寧で一歩引いたビジネス向きの響き。want someone toは親しい相手への率直な願いや期待に合う。",
    "example": "I want you to try this homemade curry and be honest.",
    "translation": "この手作りカレー食べて、正直な感想を聞かせてほしいんだ。",
    "reply": "Smells amazing already—hand me a spoon!",
    "replyJa": "もうすでにいい匂いするじゃん、スプーンちょうだい！",
    "related": [
      "want-to-do",
      "ask-someone-to-do"
    ]
  },
  "would-like-to-do": {
    "focus": "I'd like to see",
    "note": "want to の角を取った丁寧な言い方で、店員への注文や職場での依頼、インタビューでの希望表明など幅広く使える。話し言葉では I'd like to と短縮されるのが自然だ。",
    "alternative": "want to do",
    "contrast": "want to は率直でカジュアルな響きになり、初対面や目上の相手にはやや直接的に聞こえることがある。",
    "example": "I'd like to see the dessert menu, please.",
    "translation": "デザートメニューを見せていただけますか。",
    "reply": "Sure thing, I'll bring it right over.",
    "replyJa": "かしこまりました、すぐにお持ちしますね。",
    "related": [
      "would-like-to",
      "would-love-to-do"
    ]
  },
  "a-lot-of": {
    "focus": "a lot of",
    "note": "可算名詞にも不可算名詞にも使える万能な表現で、肯定文を中心に会話で重宝する。人やモノの数だけでなく、プレッシャーや時間など目に見えない量を表す場面にもぴったりだ。",
    "alternative": "plenty of",
    "contrast": "plenty of は「十分すぎるほどある」という余裕や満足感が加わり、単なる量の多さより充足感を伝える。",
    "example": "Moving abroad puts a lot of pressure on you.",
    "translation": "海外に引っ越すって、すごくプレッシャーがかかるんだよね。",
    "reply": "Totally, take it one step at a time.",
    "replyJa": "わかるよ、焦らず一歩ずついこう。",
    "related": [
      "lots-of",
      "a-bunch-of"
    ]
  },
  "be-able-to": {
    "focus": "be able to",
    "note": "can と同じく能力や可能性を表すが、will や should などの助動詞の後ろに置けるのが大きな強み。未来の予定や条件つきの可能性を丁寧に語るときに欠かせない。",
    "alternative": "can",
    "contrast": "can はより軽快で日常的だが、will などの助動詞と並べられないため、時制やニュアンスの調整がしにくい。",
    "example": "Multiple classes will be able to use this room.",
    "translation": "この部屋、複数のクラスで使えるようになるよ。",
    "reply": "That's going to save us so much scheduling trouble.",
    "replyJa": "それで時間割の調整がだいぶ楽になるね。",
    "related": [
      "be-able-to-do",
      "know-how-to-do"
    ]
  },
  "be-going-to": {
    "focus": "You're going to",
    "note": "すでに心の中で決めている予定や、目の前の状況から見えつつある未来を伝えるときに使う。口語では gonna に縮むことも多く、買い物や進路など身近な計画に自然に馴染む。",
    "alternative": "will",
    "contrast": "will はその場で決めた意志や単なる予測に寄りやすく、以前から立てていた予定というニュアンスは薄れる。",
    "example": "You're going to need a cart for all those groceries.",
    "translation": "それだけ食材を買うなら、カートがいるよ。",
    "reply": "Good call, my arms are already tired.",
    "replyJa": "たしかに、もう腕が疲れてきた。",
    "related": [
      "be-going-to-do",
      "be-about-to"
    ]
  },
  "could-have-done": {
    "focus": "could have answered",
    "note": "過去にあり得た別の展開を振り返るときに使う表現。面接の受け答えを反省する場面のように「もっとうまくできたのに」という後悔や、事実とは違う可能性を語るのに向く。",
    "alternative": "should have done",
    "contrast": "should have done は「すべきだった」という義務や強い後悔が前に出て、単なる可能性の響きではなくなる。",
    "example": "I could have answered that interview question better.",
    "translation": "あの面接の質問、もっとうまく答えられたかも。",
    "reply": "Don't sweat it, you still nailed the rest.",
    "replyJa": "気にしなくて大丈夫、ほかはバッチリだったよ。",
    "related": [
      "should-have-done",
      "would-have-done"
    ]
  },
  "dont-have-to": {
    "focus": "don't have to",
    "note": "義務や強制がないことを伝え、相手や自分の負担を軽くする表現。「してはいけない」と禁止するわけではなく、やりたくなければやらなくていいという自由さを示すのがポイントだ。",
    "alternative": "don't need to",
    "contrast": "don't need to は個人的な必要性のなさに焦点が当たり、ルールや外部からの義務がない響きはやや弱まる。",
    "example": "I don't have to be at work early this Friday.",
    "translation": "今週の金曜は、朝早く出社しなくていいんだ。",
    "reply": "Nice, you can finally sleep in a bit.",
    "replyJa": "いいね、やっと少し朝寝坊できるね。",
    "related": [
      "dont-have-to-do",
      "have-to"
    ]
  },
  "get-better": {
    "focus": "getting better",
    "note": "体調や症状の回復だけでなく、スキルの上達や状況の好転まで幅広く表せる。be better が状態を指すのに対し、get を使うことで「だんだん良くなっていく」変化が伝わる。",
    "alternative": "improve",
    "contrast": "improve は少し硬めで客観的な響きになり、体調の回復や日常会話での気軽な励ましにはやや事務的に聞こえる。",
    "example": "My cold is finally getting better.",
    "translation": "風邪、やっと良くなってきたよ。",
    "reply": "Glad to hear it, don't push yourself too hard yet.",
    "replyJa": "よかった、でもまだ無理しないでね。",
    "related": [
      "feel-better",
      "feel-good"
    ]
  },
  "got-it": {
    "focus": "Got it",
    "note": "相手の説明や指示を「了解、わかった」とテンポよく受け止める相づち。I've got it の省略形で、友人同士から職場のチャットや口頭のやり取りまで軽快に使える。",
    "alternative": "understood",
    "contrast": "understood は業務的できっちりした響きになり、親しい間柄や普段の会話では少し堅苦しく聞こえやすい。",
    "example": "Can you send the slides before noon?",
    "translation": "お昼までにスライド送ってもらえる？",
    "reply": "Got it, I'll email them right after this call.",
    "replyJa": "了解、この通話が終わったらすぐ送るね。",
    "related": [
      "get-it",
      "i-see"
    ]
  },
  "have-someone-do": {
    "focus": "had three testers come",
    "note": "依頼や業務の段取り、実験への協力など、自然な流れで誰かに何かをしてもらうときに使う使役表現。強制的な響きが少なく、動詞は原形を置くのが文法上の大事なルールだ。",
    "alternative": "make someone do",
    "contrast": "make someone do は相手の意思に関わらず強制する響きが強くなり、単なる依頼や手配にはきつく聞こえる。",
    "example": "We had three testers come into the lab today.",
    "translation": "今日は3人のテスターにラボへ来てもらったよ。",
    "reply": "Awesome, did they give you useful feedback?",
    "replyJa": "いいね、参考になるフィードバックはもらえた？",
    "related": [
      "make-someone-do",
      "get-someone-to-do"
    ]
  },
  "how-long": {
    "focus": "How long",
    "note": "所要時間や継続期間を尋ねる定番の疑問詞。質問文だけでなく、I want to see how long it takes のように文中に組み込んで「どれくらいかかるか」を表す形もよく使われる。",
    "alternative": "how much time",
    "contrast": "how much time は「残り時間や費やす時間の量」に焦点が当たり、期間の始まりから終わりまでの長さには向きにくい。",
    "example": "How long did you work at that cafe?",
    "translation": "あのカフェでどれくらい働いてたの？",
    "reply": "About two years, right through college.",
    "replyJa": "大学の間ずっとだから、2年くらいかな。",
    "related": [
      "how-much",
      "how-many"
    ]
  },
  "in-front-of": {
    "focus": "in front of",
    "note": "物の正面や建物の前という物理的な位置だけでなく、人前で話すときの「〜の目の前で」という場面にも使える。right を前に添えると「すぐ目の前に」と位置がぐっと明確になる。",
    "alternative": "ahead of",
    "contrast": "ahead of は進行方向の前方や時間的な先行を指すことが多く、静止した物の正面や人前という場面には合いにくい。",
    "example": "Let's meet right in front of the station.",
    "translation": "駅のすぐ前で待ち合わせよう。",
    "reply": "Sounds good, I'll be near the south exit.",
    "replyJa": "了解、南口のあたりにいるね。",
    "related": [
      "next-to",
      "right-here"
    ]
  },
  "need-to": {
    "focus": "need to",
    "note": "客観的な必要性や、自分の内側から湧く「やらなきゃ」という気持ちを表す。have to よりも個人的な事情や目的意識がにじみ、荷物の片付けや予定の確認など日常の段取りに馴染む。",
    "alternative": "have to",
    "contrast": "have to はルールや外部の事情に押されて義務的にやる響きが強まり、自分の判断というニュアンスが薄れる。",
    "example": "I need to pick up my stuff from the old office.",
    "translation": "前のオフィスから自分の荷物を回収しなきゃ。",
    "reply": "Want me to drive you over after lunch?",
    "replyJa": "お昼のあと、車で送っていこうか？",
    "related": [
      "need-to-do",
      "have-to"
    ]
  },
  "such-a": {
    "focus": "such a",
    "note": "単数名詞の前に置いて「なんて〜な」と感情を込めて強調する言い方。such a close relationship のように形容詞＋名詞を丸ごと強められ、称賛にも驚きにも自然に使える。",
    "alternative": "so",
    "contrast": "so は形容詞単体を強めるのが基本で、名詞までまとめて「なんて〜な人・出来事」と強調する語順にはできない。",
    "example": "You two have such a close relationship.",
    "translation": "2人って本当に仲がいいよね。",
    "reply": "Thanks, we've been neighbors since we were kids.",
    "replyJa": "ありがとう、子どもの頃からのご近所さんなんだ。",
    "related": [
      "so-much",
      "too-much"
    ]
  },
  "thats-it": {
    "focus": "that's it",
    "note": "手順や説明をひと通り終えて「これで終わり」「以上です」と区切りをつける決め台詞。料理の仕上げや要点のまとめに添えると、シンプルさや手軽さがぐっと引き立つ。",
    "alternative": "that's all",
    "contrast": "that's all は事務的に「以上です」と締める響きが強く、that's it の持つ「たったこれだけ！」という軽快さは控えめだ。",
    "example": "Add a pinch of salt, stir well, and that's it.",
    "translation": "塩をひとつまみ入れてよく混ぜたら、それで完成。",
    "reply": "Seriously? Even I can make that tonight.",
    "replyJa": "マジで？それなら私でも今夜作れそう。",
    "related": [
      "be-done",
      "be-over"
    ]
  },
  "what-kind-of": {
    "focus": "What kind of",
    "note": "相手の好みや探している物のタイプを具体的に聞き出すときの定番フレーズ。植物や音楽、仕事のスタイルなど、漠然とした話題から一歩踏み込んで詳細を知りたいときに重宝する。",
    "alternative": "what type of",
    "contrast": "what type of は分類やカテゴリーをきっちり問う少し硬い響きになり、日常の雑談ではやや分析的に聞こえる。",
    "example": "What kind of plant are you looking for?",
    "translation": "どんな種類の観葉植物を探してるの？",
    "reply": "Something small that survives low light.",
    "replyJa": "日当たりが悪くても枯れない小さめのやつ。",
    "related": [
      "type-of",
      "kind-of"
    ]
  },
  "would-like-to": {
    "focus": "would like to",
    "note": "自分の希望や目標を控えめかつ丁寧に伝える表現。大学の志望動機や仕事の相談など、礼儀を保ちつつ前向きな意欲を示したい場面で重宝し、後ろには動詞の原形が続く。",
    "alternative": "want to",
    "contrast": "want to に変えると元気で率直な印象になる一方、フォーマルな面談や目上の人への希望表明では少し幼く響く。",
    "example": "This is a skill I would like to develop this year.",
    "translation": "これは今年ぜひ伸ばしていきたいスキルなんです。",
    "reply": "Let's find a project where you can practice it.",
    "replyJa": "じゃあ実践できるプロジェクトを探してみよう。",
    "related": [
      "would-like-to-do",
      "would-love-to-do"
    ]
  },
  "a-bunch-of": {
    "focus": "a bunch of",
    "note": "まとまった数の人やモノをざっくり指すくだけた表現。買い物袋いっぱいの食材や、頭の中に浮かぶあれこれの用事など、きっちり数えない日常会話の「いろいろ・どっさり」に合う。",
    "alternative": "a lot of",
    "contrast": "a lot of はニュートラルで書き言葉にも馴染むが、a bunch of の持つ「雑多にどっさり」という口語感は薄れる。",
    "example": "I have a bunch of errands to run before five.",
    "translation": "5時までに片付けたい用事があれこれあるんだ。",
    "reply": "Better get moving before the bank closes.",
    "replyJa": "銀行が閉まる前に動き出したほうがいいね。",
    "related": [
      "a-lot-of",
      "lots-of"
    ]
  },
  "ask-a-question": {
    "focus": "ask a question",
    "note": "疑問を投げかける行為そのものを指す基本のコロケーション。面接官からの広い質問や会議での質疑応答など、「質問をぶつける・尋ねる」という動作をはっきり表したいときに使う。",
    "alternative": "pose a question",
    "contrast": "pose a question は討論や論文などで問題提起をする硬い響きになり、普段の会話や授業の質問には大げさに聞こえる。",
    "example": "Feel free to ask a question anytime during the demo.",
    "translation": "デモの途中でもいつでも気軽に質問してね。",
    "reply": "Thanks, I already have one about the pricing.",
    "replyJa": "ありがとう、料金のことでさっそく1つあるんだ。",
    "related": [
      "quick-question",
      "ask-for"
    ]
  },
  "do-well": {
    "focus": "do well",
    "note": "テストや仕事、スポーツなどで良い結果を出すことを表す。well は副詞なので動詞 do を自然に修飾でき、口語では do good と言う人もいるが、標準的で安心感があるのはこちらだ。",
    "alternative": "succeed",
    "contrast": "succeed は大きな目標の達成や成功を指す重みがあり、日々の発表や試合を「うまくこなす」場面には少し大げさだ。",
    "example": "I'm sure your team will do well at the pitch.",
    "translation": "きみのチームならピッチで絶対うまくいくよ。",
    "reply": "Hope so, we rehearsed it five times yesterday.",
    "replyJa": "だといいけど、昨日5回もリハーサルしたんだ。",
    "related": [
      "go-well",
      "good-at"
    ]
  },
  "every-single": {
    "focus": "every single",
    "note": "every に single を添えて「1つ残らず・毎日欠かさず」と強く言い切る表現。毎朝のルーティンや細かいチェック項目など、例外がまったくないことを印象づけたいときに効く。",
    "alternative": "every",
    "contrast": "every だけだと事実を淡々と述べる響きにとどまり、「例外なく全部」という話者の実感や強調が弱くなる。",
    "example": "I do a load of laundry every single morning.",
    "translation": "毎朝欠かさず洗濯を1回まわしてるんだ。",
    "reply": "That's impressive, mine piles up until Sunday.",
    "replyJa": "すごいね、うちは日曜までため込んじゃうよ。",
    "related": [
      "every-single-day",
      "every-day"
    ]
  },
  "good-at": {
    "focus": "good at",
    "note": "スポーツの技術からフィードバックの伝え方まで、特定の技能や立ち回りが上手であることを表す。at の後ろには名詞だけでなく、giving のように動名詞を置けるのが使い勝手の良さだ。",
    "alternative": "skilled at",
    "contrast": "skilled at は専門的な訓練を積んだ熟練の響きが強くなり、日常のちょっとした得意分野には少し硬すぎる。",
    "example": "You're really good at giving clear feedback.",
    "translation": "わかりやすいフィードバックをするのが本当に上手だね。",
    "reply": "Thanks, I try to keep it short and honest.",
    "replyJa": "ありがとう、短く率直に伝えるようにしてるんだ。",
    "related": [
      "be-good-at",
      "do-well"
    ]
  },
  "bring-in": {
    "focus": "bring in",
    "note": "外にあるモノや人を建物の中や職場へ運び入れるときに使う句動詞。おやつをオフィスに持参する気軽な場面から、外部の専門家を招き入れるビジネスシーンまで幅広く活躍する。",
    "alternative": "carry in",
    "contrast": "carry in は手で抱えて運ぶ物理的な動作に焦点が当たり、人やアイデアを中に招き入れる意味合いには使いにくい。",
    "example": "Did you bring in homemade cookies again?",
    "translation": "また手作りクッキー持ってきてくれたの？",
    "reply": "Yep, grab a few before they're gone.",
    "replyJa": "そうだよ、なくなる前にいくつか取ってね。",
    "related": [
      "come-in",
      "get-in"
    ]
  },
  "cut-off": {
    "focus": "cut off",
    "note": "パンの耳や生地の端など、不要な部分を刃物でスパッと切り離すときに使う。off が「離れる」イメージを添えるため、元の本体から完全に取り除く動きがくっきり伝わる。",
    "alternative": "trim off",
    "contrast": "trim off は形を整えるために端を少しずつ刈り取る響きが強く、ざっくり大きく切り落とす場面には合いにくい。",
    "example": "I'm going to cut off the burnt edges first.",
    "translation": "先に焦げた端っこを切り落とすね。",
    "reply": "Good idea, the middle still looks delicious.",
    "replyJa": "いいね、真ん中はまだおいしそうだよ。",
    "related": [
      "take-off",
      "take-out"
    ]
  },
  "get-in": {
    "focus": "get in",
    "note": "狭い隙間や車、建物の中へ入り込む動きを表す。go in よりも「なんとか入り込む・たどり着く」という到達感があり、鍵を使って入室するときや隙間に入り込む様子にもぴったりだ。",
    "alternative": "enter",
    "contrast": "enter は案内表示や書き言葉に向くフォーマルな響きで、車に乗る・隙間に入るといった身近な動作には硬すぎる。",
    "example": "How did the cat get in that tiny box?",
    "translation": "猫、どうやってあんな小さい箱に入ったの？",
    "reply": "No idea, cats basically defy physics.",
    "replyJa": "さあね、猫ってだいたい物理法則を無視するから。",
    "related": [
      "get-out",
      "go-in"
    ]
  },
  "go-into": {
    "focus": "go into",
    "note": "部屋や職場へ物理的に入るだけでなく、本題や楽しいパートへ「話を進める・切り替える」ときにも大活躍する。into が「中へ踏み込む」感覚を生み、話題の転換にも自然につながる。",
    "alternative": "move into",
    "contrast": "move into は引っ越しや次の段階への移行という響きが強く、本題にさっと入るトークの切り替えには少し重い。",
    "example": "Now let's go into the fun part of the workshop.",
    "translation": "それじゃあ、ワークショップの楽しいパートに入ろう。",
    "reply": "Finally, I've been waiting for the hands-on stuff.",
    "replyJa": "やっとだね、手を動かすのを待ってたんだ。",
    "related": [
      "get-into",
      "go-in"
    ]
  },
  "go-up": {
    "focus": "going up",
    "note": "税金や物価、検査の数値などがじわじわ上がっていく様子を伝える日常的な表現。ニュースの話題や家計のやりくり、健康診断の結果など、数字の変化を会話で気軽に語るときに重宝する。",
    "alternative": "increase",
    "contrast": "increase は報告書やニュース原稿に合う少し硬い響きで、普段の会話で値上がりを嘆く場面ではやや堅苦しくなる。",
    "example": "I heard grocery prices are going up again next month.",
    "translation": "来月からまた食料品の値段が上がるらしいよ。",
    "reply": "Seriously? Time to start cooking in bulk.",
    "replyJa": "マジで？そろそろ作り置きを始めなきゃね。",
    "related": [
      "go-down",
      "get-better"
    ]
  },
  "look-forward-to": {
    "focus": "look forward to",
    "note": "これから起こる出来事を心待ちにする温かい表現。to は前置詞なので、後ろに動詞を置くときは doing の形にするのが定番のルールで、朝の小さな楽しみから旅行の予定まで幅広く使える。",
    "alternative": "can't wait for",
    "contrast": "can't wait for は「待ちきれない！」という興奮が強く、ビジネスメールや落ち着いた期待には少しカジュアルすぎる。",
    "example": "Having good coffee is what I look forward to every morning.",
    "translation": "おいしいコーヒーを飲むのが毎朝の楽しみなんだ。",
    "reply": "Same here, I can't even function without it.",
    "replyJa": "わかる、あれがないと一日が始まらないよね。",
    "related": [
      "cant-wait-to-do",
      "i-hope"
    ]
  },
  "make-it": {
    "focus": "make it",
    "note": "約束の時間やイベントに「なんとか顔を出す・間に合う」ことを表す便利な表現。I can't make it と否定にすれば「都合がつかず行けない」という角の立たない断り文句になる。",
    "alternative": "attend",
    "contrast": "attend は式典や会議への出席を指すフォーマルな響きで、友人との集まりを断る場面には少し事務的に聞こえる。",
    "example": "Sorry, I won't be able to make it to dinner tonight.",
    "translation": "ごめん、今夜のディナー行けなくなっちゃった。",
    "reply": "No worries at all, let's raincheck for next week.",
    "replyJa": "全然大丈夫だよ、また来週にでも仕切り直そう。",
    "related": [
      "on-time",
      "show-up"
    ]
  },
  "struggle-with": {
    "focus": "struggle with",
    "note": "スピーキングや時間管理など、なかなか思うようにいかず悪戦苦闘している状態を表す。単に「難しい」と言うより、本人が一生懸命向き合って悩んでいるニュアンスが伝わる。",
    "alternative": "have trouble with",
    "contrast": "have trouble with は困っている事実を淡々と伝える響きが強く、粘り強く格闘しているニュアンスはやや控えめだ。",
    "example": "A lot of learners struggle with speaking naturally.",
    "translation": "自然に話すことに苦労してる学習者って多いよね。",
    "reply": "True, listening is way easier than talking on the spot.",
    "replyJa": "たしかに、とっさに話すより聞くほうがずっと楽だもんね。",
    "related": [
      "deal-with",
      "handle-stress"
    ]
  },
  "know-how-to-do": {
    "focus": "know how to cook",
    "note": "料理の手順やツールの操作など、具体的な方法やコツを心得ているときに使う。単なる知識ではなく「実際にできるスキルがある」という響きがあり、得意分野を語るときにも自然に馴染む。",
    "alternative": "be able to do",
    "contrast": "be able to do は状況や能力として可能かどうかを指し、手順やコツを熟知しているというニュアンスは薄れる。",
    "example": "Do you know how to cook with fresh ginger?",
    "translation": "生のしょうがを使った料理の仕方、知ってる？",
    "reply": "Yeah, just grate a little into the stir-fry at the end.",
    "replyJa": "うん、炒め物の最後にちょっとすりおろすといいよ。",
    "related": [
      "how-to-do",
      "be-able-to-do"
    ]
  },
  "thank-you-for-doing": {
    "focus": "Thank you for driving",
    "note": "相手の具体的な行動に対して感謝を伝える表現で、forの後ろには動名詞（-ing）を置きます。動画の締めで視聴にお礼を言ったり、手伝いや配慮に丁寧にお礼を返したりする場面で自然に使えます。",
    "alternative": "thanks for doing",
    "contrast": "thanks for doingに替えるとぐっとカジュアルになり、親しい間柄や軽いお礼には合いますが、フォーマルな場では少し砕けて響きます。",
    "example": "Thank you for driving me to the station this morning.",
    "translation": "今朝は駅まで送ってくれてありがとう。",
    "reply": "Anytime! Let me know when you get there safely.",
    "replyJa": "いつでもいいよ！無事着いたら教えてね。",
    "related": [
      "thank-you-for",
      "thanks-for"
    ]
  },
  "when-it-comes-to": {
    "focus": "When it comes to",
    "note": "話題を特定の分野やテーマに絞り込むときに使う前置き表現です。toは前置詞なので後ろには名詞や動名詞が来ます。恋愛や料理、仕事など「〜の話になるとね」と本題へ切り替える場面で重宝します。",
    "alternative": "as for",
    "contrast": "as forに替えると少し書き言葉寄りで事務的な響きになり、話題を並列に並べて切り替える印象が強く、会話の自然な流れより硬めになります。",
    "example": "When it comes to coffee, I'm pretty picky about the roast.",
    "translation": "コーヒーに関して言うと、焙煎にはけっこううるさいんだよね。",
    "reply": "Good to know—I'll skip the instant stuff when you visit.",
    "replyJa": "なるほど、遊びに来るときはインスタントはやめとくよ。",
    "related": [
      "be-about",
      "for-me"
    ]
  },
  "a-piece-of": {
    "focus": "a piece of",
    "note": "ケーキやパン生地、紙やゴミなど、そのままでは数えにくいものを「1つ・1切れ」と切り出して数えるときの表現です。littleを挟んでa little piece ofにすると、少量や小さなかけらを表せます。",
    "alternative": "a bit of",
    "contrast": "a bit ofに替えると「少しの量」という漠然としたニュアンスになり、ひとつのかたまりや切れ端を具体的に指す感じは薄れます。",
    "example": "Can I grab a piece of that banana bread before we leave?",
    "translation": "出かける前にそのバナナブレッドを一切れもらってもいい？",
    "reply": "Go ahead, I baked way too much for just myself anyway.",
    "replyJa": "どうぞ、どうせ一人じゃ食べきれないほど焼いちゃったから。",
    "related": [
      "a-bit-of",
      "a-little-bit-of"
    ]
  },
  "all-the-way": {
    "focus": "all the way",
    "note": "距離や動作、程度が「端から端まで」「完全に最後まで」届くことを強調する副詞句です。ブラインドを閉め切ったり坂を下り切ったりする物理的な動きだけでなく、応援や協力の徹底ぶりにも使えます。",
    "alternative": "completely",
    "contrast": "completelyに替えると状態が100%完了した事実を淡々と伝える響きになり、端までやり切る動きや距離感のニュアンスが消えます。",
    "example": "Did you really walk all the way back from the downtown station?",
    "translation": "中心街の駅から本当にずっと歩いて帰ってきたの？",
    "reply": "Yeah, the weather was so nice I didn't even notice the distance.",
    "replyJa": "うん、天気がすごくよくて距離も気にならなかったよ。",
    "related": [
      "all-day",
      "at-all"
    ]
  },
  "be-about-to": {
    "focus": "is about to",
    "note": "今まさに次の行動へ移る直前であることを表す表現です。toの後ろには動詞の原形を置きます。電話に出た瞬間に「ちょうど出かけるところだった」と伝えたり、これから見せる内容を予告したりするときに自然です。",
    "alternative": "be going to",
    "contrast": "be going toに替えると少し先の予定や意図まで広く指すため、「まさに今この瞬間」という切迫感や直前感が弱まります。",
    "example": "Hurry up, the movie is about to start in two minutes.",
    "translation": "急いで、あと2分で映画が始まるところだよ。",
    "reply": "I'm right behind you—just grabbing the popcorn!",
    "replyJa": "すぐ後ろにいるよ、ポップコーンを取ってるところ！",
    "related": [
      "be-going-to-do",
      "be-going-to"
    ]
  },
  "be-called": {
    "focus": "is called",
    "note": "生き物の種名や店の名前、グループの名称などを相手に紹介するときに使う受け身の表現です。後ろにそのまま名前を続けるだけでよく、聞き慣れない固有名詞を会話の中で自然に説明する際に役立ちます。",
    "alternative": "be named",
    "contrast": "be namedに替えると「名付けられた」という命名の経緯に焦点が当たりやすく、人名や施設名以外では少し硬く響くことがあります。",
    "example": "My favorite ramen shop near the office is called Noodle Lab.",
    "translation": "会社の近くにあるお気に入りのラーメン屋はヌードル・ラボっていうんだ。",
    "reply": "Oh, I've walked past that place! Is the broth actually good?",
    "replyJa": "ああ、前を通ったことある！スープ、実際おいしいの？",
    "related": [
      "call-someone-something",
      "be-about"
    ]
  },
  "but-then": {
    "focus": "but then",
    "note": "話の流れが急に変わったり、予想外の出来事が割り込んだりする瞬間を切り出すつなぎ言葉です。体験談や物語を語るときに、前の状況から一気に展開をひっくり返すリズムが生まれます。",
    "alternative": "however",
    "contrast": "howeverに替えると論理的な対比や書き言葉の硬さが出てしまい、体験談の「ところがその時」という臨場感が薄れます。",
    "example": "I was totally ready to cancel the trip, but then the sun came out.",
    "translation": "旅行をキャンセルする気満々だったんだけど、その時晴れてきたんだよね。",
    "reply": "Classic weekend weather—glad you didn't unpack yet.",
    "replyJa": "週末あるあるの天気だね、まだ荷ほどきしてなくてよかったね。",
    "related": [
      "and-then",
      "so-then"
    ]
  },
  "for-me": {
    "focus": "For me",
    "note": "自分の立場や個人的な感覚を前置きするときに使う表現です。文頭に置くと「私の場合はね」と話を自分事へ引き寄せられ、他の人とは違うかもしれないという柔らかい余白を残しながら意見を述べられます。",
    "alternative": "in my opinion",
    "contrast": "in my opinionに替えると「私の意見では」と議論や評価を述べる硬めの響きになり、個人的な都合や感覚を軽く語る場面には大げさです。",
    "example": "For me, mornings are the only time I can actually focus.",
    "translation": "私の場合、本当に集中できるのは朝だけなんだよね。",
    "reply": "Same here—after lunch my brain basically clocks out.",
    "replyJa": "私も同じ、昼ごはんのあとは頭がほぼ閉店状態だよ。",
    "related": [
      "i-would-say",
      "i-feel-like"
    ]
  },
  "get-it": {
    "focus": "get it",
    "note": "相手の説明や状況の背景を「なるほど、そういうことか」と腹落ちしたときに使う口語表現です。I get it.で共感や納得を示したり、You get it.で「分かってるね」と相手を認めたりできます。",
    "alternative": "understand",
    "contrast": "understandに替えると丁寧で客観的な響きになりますが、会話で「なるほどね」「分かってるね」と距離を縮める軽快さは薄れます。",
    "example": "I get it, you're swamped this week, so let's push dinner to Friday.",
    "translation": "分かったよ、今週はバタバタなんだね。じゃあ夕飯は金曜にずらそう。",
    "reply": "Thanks for being so flexible—I owe you one.",
    "replyJa": "柔軟に合わせてくれてありがとう、今度お礼するね。",
    "related": [
      "got-it",
      "i-see"
    ]
  },
  "get-married": {
    "focus": "get married",
    "note": "独身から結婚する「状態の変化」に焦点を当てた日常的な表現です。特定の相手を言いたいときは後ろにtoを続けてget married to ~の形にします。将来の夢やカップルの予定を話す場面で自然に使えます。",
    "alternative": "marry",
    "contrast": "marryは後ろにすぐ相手の名詞を置く形が基本で、少し改まった響きや事実を端的に述べる印象になりやすいです。",
    "example": "Did you hear that Maya and Leo are going to get married next spring?",
    "translation": "マヤとレオが来年の春に結婚するって聞いた？",
    "reply": "No way! I'm so happy for them—they've been together forever.",
    "replyJa": "うそ！すごく嬉しいな、ずっと長いこと付き合ってたもんね。",
    "related": []
  },
  "here-you-go": {
    "focus": "Here you go",
    "note": "飲み物や書類、おつりなど、頼まれたものや用意したものを相手に手渡すときの定番のひと言です。店員とお客の間でも友人同士でも幅広く使え、気さくで感じのよい響きがあります。",
    "alternative": "here you are",
    "contrast": "here you areに替えると少し丁寧で落ち着いた響きになり、レストランの接客や目上の人への手渡しに寄りやすくなります。",
    "example": "Here you go, one iced latte with oat milk.",
    "translation": "はいどうぞ、オーツミルクのアイスラテおひとつです。",
    "reply": "Awesome, thank you! I really needed this today.",
    "replyJa": "最高、ありがとう！今日はこれが本当に必要だったんだ。",
    "related": [
      "here-you-are",
      "here-is"
    ]
  },
  "less-than": {
    "focus": "less than",
    "note": "時間や金額、数量などが基準より少ないことを示す比較表現です。後ろに数字や期間を置き、a little less thanのように少しだけ下回るニュアンスを足すこともできます。",
    "alternative": "under",
    "contrast": "underに替えると会話でより短くすっきり響きますが、less thanのほうが数値や期間をきちんと比較している印象が出ます。",
    "example": "The train gets here in less than five minutes, so let's head down.",
    "translation": "あと5分もしないうちに電車が来るから、ホームに降りよう。",
    "reply": "Lead the way—I definitely don't want to wait for the next one.",
    "replyJa": "先に行って、次の電車を待つのは絶対イヤだから。",
    "related": [
      "more-than",
      "close-to"
    ]
  },
  "next-to": {
    "focus": "next to",
    "note": "建物や人、物などがすぐ横に並んでいる位置関係を表す表現です。道案内で「銀行の隣」「時計塔の隣」と目印を伝えるときや、席の配置を説明するときに迷わず使えます。",
    "alternative": "beside",
    "contrast": "besideに替えるとやや文語的で丁寧な響きになり、日常の道案内やカジュアルな会話では少し硬く聞こえることがあります。",
    "example": "The bakery is right next to the post office on Main Street.",
    "translation": "そのパン屋さんはメインストリートの郵便局のすぐ隣だよ。",
    "reply": "Got it, I know that corner. I'll grab some croissants on my way.",
    "replyJa": "分かった、あの角ね。向かう途中でクロワッサン買っていくよ。",
    "related": [
      "in-front-of",
      "close-to"
    ]
  },
  "plenty-of": {
    "focus": "plenty of",
    "note": "単に量が多いだけでなく、「十分すぎるほどある」「足りなくならないくらいある」という安心感を含んだ表現です。可算名詞にも不可算名詞にも使え、水分補給や時間の余裕を話す場面に合います。",
    "alternative": "a lot of",
    "contrast": "a lot ofに替えると単純に量や数が多い事実だけを表し、「十分に足りている」という余裕のニュアンスは薄れます。",
    "example": "Don't rush—we still have plenty of time before boarding starts.",
    "translation": "急がなくていいよ、搭乗が始まるまでまだたっぷり時間があるから。",
    "reply": "Oh good, then I'm definitely grabbing a sandwich first.",
    "replyJa": "ああよかった、それなら先にサンドイッチ買ってくるよ。",
    "related": [
      "a-lot-of",
      "lots-of"
    ]
  },
  "should-have-done": {
    "focus": "should have brought",
    "note": "過去にしなかった行動を振り返って「〜しておけばよかった」と後悔や反省を表す形です。doneの部分には過去分詞を置きます。軽い失敗から真剣な反省まで、自分の判断を悔やむ場面でよく使われます。",
    "alternative": "ought to have done",
    "contrast": "ought to have doneに替えると道徳的な義務感や硬さが増し、日常会話で自分のうっかりを悔やむ場面には重く響きます。",
    "example": "I should have brought an umbrella—it's pouring out there.",
    "translation": "傘を持ってくればよかったな、外は土砂降りだよ。",
    "reply": "We can share mine until we hit the subway entrance.",
    "replyJa": "地下鉄の入口まで私の傘に一緒に入ろうよ。",
    "related": [
      "could-have-done",
      "would-have-done"
    ]
  },
  "work-for": {
    "focus": "worked for",
    "note": "特定の会社や組織、あるいは個人のもとで雇用されて働いていることを表す表現です。面接で志望先を語ったり、初対面の会話で勤務先を尋ねたりする場面でそのまま使えます。",
    "alternative": "be employed by",
    "contrast": "be employed byに替えると書類や履歴書のようなフォーマルな響きになり、日常会話や普通の自己紹介では堅苦しくなります。",
    "example": "How long have you worked for that design studio downtown?",
    "translation": "中心街にあるあのデザイン事務所にはどれくらい勤めてるの？",
    "reply": "Almost three years now, and I still love the team there.",
    "replyJa": "もうすぐ3年になるけど、今でもチームがすごく好きなんだ。",
    "related": [
      "work-with",
      "at-work"
    ]
  },
  "be-ready": {
    "focus": "be ready",
    "note": "料理ができあがったり、荷物や人の支度が整ったりして「いつでも始められる状態」にあることを表します。後ろにfor＋名詞やto＋動詞を続けると、何に対する準備かも明確にできます。",
    "alternative": "be prepared",
    "contrast": "be preparedに替えると事前の対策や心構えが整っている硬めの響きになり、料理や外出支度のような日常の場面には大げさです。",
    "example": "Dinner will be ready in about ten minutes, so wash your hands.",
    "translation": "あと10分くらいで夕飯できるから、手洗ってね。",
    "reply": "Smells amazing—I'm already starving!",
    "replyJa": "すごくいい匂い、もうお腹ぺこぺこだよ！",
    "related": [
      "be-ready-to-do",
      "get-ready-for"
    ]
  },
  "first-time": {
    "focus": "first time",
    "note": "ある体験をする「最初の機会」を指す名詞句です。my first time cookingのように後ろに動名詞を続けたり、the first time I triedのように節をつないだりして初体験を語れます。",
    "alternative": "for the first time",
    "contrast": "for the first timeは副詞句として文末に置く形が基本で、first time単独で主語や補語として使う場面とは文法役割が異なります。",
    "example": "This is actually my first time making homemade pasta from scratch.",
    "translation": "実は生地から手作りパスタを作るの、今回が初めてなんだ。",
    "reply": "No kidding? It looks like something straight out of an Italian bistro.",
    "replyJa": "マジで？イタリアンビストロで出てきそうな見た目だよ。",
    "related": [
      "the-first-time",
      "for-the-first-time"
    ]
  },
  "grocery-store": {
    "focus": "grocery store",
    "note": "生鮮食品や日用品など、毎日の食卓に必要なものを買うお店を指す日常的な表現です。買い物リストを作って出かける普段の買い出しの文脈で、日本の「スーパー」に近い感覚で使えます。",
    "alternative": "supermarket",
    "contrast": "supermarketに替えると、通路が広く品ぞろえの豊富な大型店舗を連想させます。近所の小さめな食料品店も含めて「食料品を買う店」と広く言いたいときはgrocery storeが合います。",
    "example": "I'm running to the grocery store—do we need eggs or milk?",
    "translation": "スーパー行ってくるけど、卵か牛乳っている？",
    "reply": "Grab some milk, and maybe strawberries if they look fresh.",
    "replyJa": "牛乳お願い。あと新鮮そうだったらイチゴも買ってきて。",
    "related": [
      "on-sale",
      "pick-up"
    ]
  },
  "learn-from": {
    "focus": "learned a lot from",
    "note": "本や経験、失敗、人との関わりなどをきっかけに知識や教訓を得ることを表す表現です。単に勉強するだけでなく、「そこから何をつかんだか」という学びの源を示すときに自然に使えます。",
    "alternative": "pick up from",
    "contrast": "pick up fromに替えると、誰かのクセやコツを自然と身につけるカジュアルな響きになり、教訓や体系的な学びには軽すぎます。",
    "example": "That project was rough, but I learned a lot from the experience.",
    "translation": "あのプロジェクトはきつかったけど、その経験からすごく学んだよ。",
    "reply": "That's the best way to look at it—next time will be way smoother.",
    "replyJa": "そう捉えられるのが一番だね、次はもっとスムーズにいくよ。",
    "related": [
      "learn-to-do",
      "figure-out"
    ]
  },
  "spend-time": {
    "focus": "spent way too much time",
    "note": "ある活動や人との関わりに時間を使うことを表す基本表現です。後ろに動詞の-ing形を続けて「〜するのに時間を費やす」とするのが定番で、有意義な時間にも無駄にしたと感じる時間にも使えます。",
    "alternative": "pass time",
    "contrast": "pass timeに替えると暇つぶしや待ち時間をやり過ごすニュアンスになり、目的を持って時間を使う場面には合いません。",
    "example": "I spent way too much time scrolling on my phone last night.",
    "translation": "昨夜はスマホをダラダラ見るのに時間を使いすぎちゃった。",
    "reply": "Tell me about it—one quick check always turns into an hour.",
    "replyJa": "分かるわ、ちょっと見るつもりがいつも1時間たってるよね。",
    "related": [
      "for-a-while",
      "for-years"
    ]
  },
  "come-up-with": {
    "focus": "come up with",
    "note": "企画や答え、言い訳などを頭をひねって考え出すときに使う句動詞です。ふと浮かぶだけでなく、議論や試行錯誤の末にアイデアをひねり出す場面にもぴったり合います。",
    "alternative": "think of",
    "contrast": "think ofに替えると「ふと思い浮かぶ・思い出す」という軽い響きになり、苦労して案や解決策を編み出す感じは弱まります。",
    "example": "How did you come up with such a catchy name for the podcast?",
    "translation": "ポッドキャストのそんなキャッチーな名前、どうやって思いついたの？",
    "reply": "Honestly, it just hit me while I was washing the dishes.",
    "replyJa": "正直、皿洗いしてる時にふと降ってきたんだよね。",
    "related": [
      "think-of",
      "figure-out"
    ]
  },
  "get-back": {
    "focus": "get your security deposit back",
    "note": "一度手放したお金や失った感覚・時間などを再び自分の手元に戻すときに使う表現です。get the deposit backのように、目的語をgetとbackの間に挟む形も会話で自然に使われます。",
    "alternative": "recover",
    "contrast": "recoverに替えると損失や体調の回復を表す少し硬い響きになり、敷金や貸した物を取り戻す日常会話では堅苦しく聞こえます。",
    "example": "Did you manage to get your security deposit back from the old apartment?",
    "translation": "前のアパートの敷金、ちゃんともどってきた？",
    "reply": "Every single yen! Scrubbing that oven for two hours paid off.",
    "replyJa": "1円残らず戻ったよ！オーブンを2時間こすったかいがあったわ。",
    "related": [
      "get-back-to",
      "come-back"
    ]
  },
  "get-back-to": {
    "focus": "get back to",
    "note": "休憩や寄り道、中断をはさんだあとで、元の場所や仕事、話題に再び戻ることを表す表現です。電話や会話の切り上げ際に「そろそろ仕事に戻らなきゃ」と伝える場面で特によく使われます。",
    "alternative": "return to",
    "contrast": "return toに替えると改まった書き言葉の響きになり、普段の会話で「お店に戻る」「作業に戻る」と言うには少し硬めです。",
    "example": "Sorry to cut this short, but I've got to get back to the office.",
    "translation": "途中で切り上げてごめん、そろそろオフィスに戻らないと。",
    "reply": "No worries at all—let's catch up properly over lunch next week.",
    "replyJa": "全然気にしないで、来週ランチしながらゆっくり話そう。",
    "related": [
      "go-back-to",
      "get-back"
    ]
  },
  "get-out": {
    "focus": "get out",
    "note": "部屋や車、建物などの閉じた空間から外へ出る動きを表す表現です。状況によっては「今すぐ出て行って」と強く追い出したり、窮地から抜け出したりする切迫したニュアンスも出せます。",
    "alternative": "leave",
    "contrast": "leaveに替えると単にその場を去る事実を淡々と表す響きになり、中から外へ出る動きや「出ていけ」という勢いは薄れます。",
    "example": "It's stuffy in here—let's get out for a few minutes and grab some air.",
    "translation": "ここちょっと息苦しいね、数分外に出て空気吸ってこようよ。",
    "reply": "Great idea, I've been staring at this screen since nine.",
    "replyJa": "いい考えだね、9時からずっとこの画面を見っぱなしだったよ。",
    "related": [
      "get-out-of",
      "go-out"
    ]
  },
  "open-up": {
    "focus": "open up",
    "note": "包み紙や箱、袋などを広げて中を開ける動作を表す表現です。単なるopenにupを足すことで、しっかり開け切る・勢いよくめくるような動きのイメージが加わります。",
    "alternative": "unwrap",
    "contrast": "unwrapに替えると「包装紙をはがす」動作に限定されるため、箱や袋を開ける場面全体にはopen upのほうが広く使えます。",
    "example": "Go ahead and open up that box—I want to see if it fits.",
    "translation": "ほら、その箱開けてみてよ、サイズ合うか見たいんだ。",
    "reply": "Ooh, you got me the olive jacket! Let me try it on right now.",
    "replyJa": "おっ、オリーブ色のジャケット買ってくれたの！今すぐ着てみるね。",
    "related": [
      "take-out",
      "put-together"
    ]
  },
  "put-together": {
    "focus": "put together",
    "note": "バラバラの部品や材料、資料、アイデアなどを組み合わせて一つの形に仕上げる表現です。料理の盛り合わせや衣装の準備、プレゼン資料の作成まで、幅広い「組み立て」の場面で使えます。",
    "alternative": "assemble",
    "contrast": "assembleに替えると家具の組み立てや機械の組立など物理的で硬い響きになり、料理や衣装、企画をまとめる会話には不自然です。",
    "example": "We only have an hour to put together the slides for tomorrow's pitch.",
    "translation": "明日のプレゼン用のスライドをまとめるの、あと1時間しかないよ。",
    "reply": "Don't panic—you handle the charts and I'll tighten up the copy.",
    "replyJa": "焦らないで、グラフは任せた、私は文章をスッキリさせるよ。",
    "related": [
      "set-up",
      "work-together"
    ]
  },
  "turn-on": {
    "focus": "turn on",
    "note": "スイッチや蛇口、設定などを操作して、電気や水、機器の機能をオンにする表現です。家電だけでなく、カメラの撮影モードやアプリの機能をオンにする場面でもそのまま使えます。",
    "alternative": "switch on",
    "contrast": "switch onに替えると物理的なスイッチを入れるイメージが強くなり、蛇口をひねって水を出す場面などには使いにくくなります。",
    "example": "Could you turn on the kitchen light? It's getting dark in here.",
    "translation": "キッチンの電気つけてくれる？ここ暗くなってきたよ。",
    "reply": "Sure thing—I didn't even realize how late it got.",
    "replyJa": "いいよ、もうそんな時間になってたの気づかなかった。",
    "related": [
      "set-up",
      "shut-down"
    ]
  },
  "nice-to-meet-you": {
    "focus": "Nice to meet you",
    "note": "初対面の相手に挨拶するときの定番のフレーズです。It's nice to meet you.と文にしても使え、相手から言われたら最後にtooを付けて返せます。",
    "alternative": "Pleased to meet you",
    "contrast": "Pleased to meet youに替えると、より丁寧で改まった響きになります。商談や格式ある場では落ち着いた印象になりますが、カジュアルな出会いでは少し距離があるように聞こえることがあります。",
    "example": "Hi, I'm Kenji from the Tokyo office. Nice to meet you.",
    "translation": "こんにちは、東京オフィスのケンジです。はじめまして。",
    "reply": "Nice to meet you too, Kenji! I've heard great things about your team.",
    "replyJa": "はじめまして、ケンジさん！あなたのチームの評判はよく聞いていますよ。",
    "related": [
      "good-morning",
      "welcome-to"
    ]
  },
  "would-love-to-do": {
    "focus": "'d love to visit",
    "note": "want toやwould like toよりも強いワクワク感や前向きな気持ちを込めた「ぜひ〜したい」の表現です。誘いを快諾するときや、心から楽しみにしている希望を丁寧に伝える場面で好印象を与えます。",
    "alternative": "would like to do",
    "contrast": "would like to doに替えると丁寧で落ち着いた願望になり、相手への強い喜びや「ぜひとも！」という熱意は少し控えめになります。",
    "example": "I'd love to visit Kyoto in the autumn when the leaves turn red.",
    "translation": "紅葉の季節にぜひ京都に行ってみたいんだよね。",
    "reply": "You should! Just book your hotel early because it fills up fast.",
    "replyJa": "絶対行くべきだよ！すぐ埋まるからホテルだけは早めに予約してね。",
    "related": [
      "would-like-to-do",
      "want-to-do"
    ]
  },
  "and-stuff": {
    "focus": "and stuff",
    "note": "会話で具体例をいくつか挙げたあと、細かい項目を省いてざっくりまとめる表現です。くだけた響きがあり、友人との雑談や日常の話題を軽く流したい場面にぴったりです。",
    "alternative": "and things like that",
    "contrast": "and things like thatはやや丁寧で落ち着いた響きになり、プレゼンや少し改まった場でも違和感なく使えます。",
    "example": "I spent the weekend cleaning my room and stuff.",
    "translation": "週末は部屋の掃除とかして過ごしたよ。",
    "reply": "Nice, that must feel refreshing!",
    "replyJa": "いいね、気分もすっきりしたでしょ！",
    "related": [
      "or-something",
      "things-like"
    ]
  },
  "be-back": {
    "focus": "is back",
    "note": "一時的に離れていた人や物、あるいは以前あった状態が再び戻ってきたことを表します。人の帰宅だけでなく、定番メニューや人気シリーズの復活を喜ぶ場面でも活躍します。",
    "alternative": "return",
    "contrast": "returnは書き言葉やアナウンス向きの硬い響きがあり、日常の「戻ったよ」という軽快さや親しみやすさは薄れます。",
    "example": "Guess what? The pumpkin latte is back!",
    "translation": "ねえ聞いて、パンプキンラテが復活したよ！",
    "reply": "No way, let's grab one after work.",
    "replyJa": "うそ、仕事終わりに買いに行こうよ。",
    "related": [
      "come-back",
      "get-back"
    ]
  },
  "be-good-for": {
    "focus": "is good for",
    "note": "食べ物や習慣などが健康や記憶力、特定の相手にプラスの効果をもたらす時に使います。否定形にしてペットに危険な食材を伝えるなど、実用的な注意喚起にも便利です。",
    "alternative": "be beneficial for",
    "contrast": "be beneficial forは論文やビジネス記事のような硬い響きになり、日常の健康トークでは少し大げさに聞こえます。",
    "example": "Drinking green tea is good for your focus.",
    "translation": "緑茶を飲むと集中力にいいんだよ。",
    "reply": "I should switch from coffee in the afternoon.",
    "replyJa": "午後はコーヒーから切り替えようかな。",
    "related": [
      "be-good",
      "be-good-at"
    ]
  },
  "be-on": {
    "focus": "is on",
    "note": "テレビ番組やポッドキャスト、YouTubeなどのメディアに出演している状態を指します。前置詞onを使うことで「放送や配信の場に乗っている」という感覚が出ます。",
    "alternative": "appear on",
    "contrast": "appear onは「出演する」という動作や事実を客観的に述べる響きで、ニュース記事や公式プロフィールに向いています。",
    "example": "Did you know Sam is on a cooking podcast now?",
    "translation": "サムが料理のポッドキャストに出てるの知ってた？",
    "reply": "Really? Send me the link, I'll listen tonight.",
    "replyJa": "ほんと？リンク送って、今夜聴くよ。",
    "related": [
      "show-up",
      "come-out"
    ]
  },
  "be-over": {
    "focus": "is over",
    "note": "休憩時間やショー、雨などが完全に終わった状態を表します。動作の完了というより「もう終了している」という区切りや切り替えのニュアンスが強く出ます。",
    "alternative": "be finished",
    "contrast": "be finishedは作業や課題を手を動かしてやり終えた感覚が強く、イベントや時間の終了にはbe overの方が自然です。",
    "example": "Break time is over, back to the desk.",
    "translation": "休憩終わり、デスクに戻ろう。",
    "reply": "Already? That fifteen minutes flew by.",
    "replyJa": "もう？15分ってあっという間だね。",
    "related": [
      "be-done",
      "at-the-end"
    ]
  },
  "feel-better": {
    "focus": "feel better",
    "note": "体調が回復した時だけでなく、落ち込んでいた気分が晴れたり安心したりした時にも使います。誰かの親切や温かい言葉で心が軽くなった場面でよく出てきます。",
    "alternative": "recover",
    "contrast": "recoverは病気や大きなショックから本格的に回復するニュアンスが強く、ちょっとした気分の好転には重すぎます。",
    "example": "Thanks for listening, I already feel better.",
    "translation": "話聞いてくれてありがとう、もう気分が楽になったよ。",
    "reply": "Anytime. Call me whenever you need to vent.",
    "replyJa": "いつでもどうぞ。愚痴りたい時はまた電話してね。",
    "related": [
      "get-better",
      "feel-good"
    ]
  },
  "first-of-all": {
    "focus": "First of all",
    "note": "話を始める際、一番大事な点や前提を最初に切り出すフレーズです。反論やツッコミを入れる前置きとして使うと、少し強気でハッキリした口調になります。",
    "alternative": "to begin with",
    "contrast": "to begin withは順序立てて説明する落ち着いた響きがあり、感情的な前置きというより論理的な導入に向いています。",
    "example": "First of all, why didn't you tell me earlier?",
    "translation": "まず第一に、なんでもっと早く言ってくれなかったの？",
    "reply": "I didn't want to worry you before the trip.",
    "replyJa": "旅行前に心配かけたくなかったんだよ。",
    "related": [
      "in-the-first-place",
      "start-with"
    ]
  },
  "just-because": {
    "focus": "just because",
    "note": "「深い理由はなく、ただ〜だから」と動機を軽く説明したり、逆に「〜というだけの理由で」と相手の判断をたしなめたりする時に使います。話し言葉ではjust 'causeと縮めることも多いです。",
    "alternative": "simply because",
    "contrast": "simply becauseは少し整った硬めの響きになり、カジュアルな会話での「なんとなく〜だから」という軽さは薄れます。",
    "example": "I bought this mug just because it looked cute.",
    "translation": "このマグ、ただ可愛かったから買っちゃった。",
    "reply": "Honestly, that's the best reason to buy one.",
    "replyJa": "正直、買う理由としてはそれが一番いいよ。",
    "related": [
      "because-of",
      "thats-why"
    ]
  },
  "no-longer": {
    "focus": "no longer",
    "note": "以前は続いていた習慣や状態が、今はもう終わっていることを示します。not anymoreより少し引き締まった響きがあり、仕事観の変化や決意を語る場面にもなじみます。",
    "alternative": "not anymore",
    "contrast": "not anymoreは文末に置いて日常会話で気軽に使える一方、no longerは動詞の前に入り少し改まった印象を与えます。",
    "example": "I no longer check work emails after eight.",
    "translation": "もう夜8時以降は仕事のメールを見ないようにしてるんだ。",
    "reply": "Smart move. Your evenings must be way more peaceful.",
    "replyJa": "賢いね。夜の時間がずっと穏やかになりそう。",
    "related": [
      "not-yet",
      "not-even"
    ]
  },
  "thank-you-for": {
    "focus": "Thank you for",
    "note": "何に対して感謝しているのかをforの後ろに名詞や動名詞で具体的に添える表現です。面接や仕事の場面でも失礼にならず、丁寧に気持ちを伝えたい時に重宝します。",
    "alternative": "I appreciate",
    "contrast": "I appreciateは「ありがたく思います」という落ち着いた感謝の響きになり、ビジネスメールや少し大人っぽい表現に向きます。",
    "example": "Thank you for taking the time to meet today.",
    "translation": "今日はお時間をいただきありがとうございます。",
    "reply": "My pleasure, it was great catching up with you.",
    "replyJa": "こちらこそ、久しぶりに話せてよかったです。",
    "related": [
      "thank-you-for-doing",
      "thanks-for"
    ]
  },
  "things-like": {
    "focus": "things like",
    "note": "具体的な例を挙げてイメージを膨らませたい時に使います。名詞だけでなく、会話のセリフや行動の例を後ろに続けられるため、アドバイスや説明の場面で柔軟に使えます。",
    "alternative": "such as",
    "contrast": "such asは書き言葉やフォーマルな説明に向いており、口頭で気軽に例を並べるには少し堅苦しく響きます。",
    "example": "You can try things like stretching before bed.",
    "translation": "寝る前のストレッチみたいなことを試してみるといいよ。",
    "reply": "Good idea, my shoulders have been super tight lately.",
    "replyJa": "いいね、最近ずっと肩がガチガチなんだよね。",
    "related": [
      "for-example",
      "such-as"
    ]
  },
  "try-to-do": {
    "focus": "trying to cut",
    "note": "結果がうまくいくかは別として、何かを成し遂げようと力を注ぐニュアンスです。現在進行形で使うと、相手が今まさに伝えようとしている意図を察する場面にも使えます。",
    "alternative": "attempt to",
    "contrast": "attempt toは公式な記録やニュースのような硬い響きがあり、日常の「〜しようとする」に使うと不自然に堅苦しくなります。",
    "example": "I'm trying to cut down on sugar this month.",
    "translation": "今月は砂糖を控えようとしてるんだ。",
    "reply": "Good luck! I'll hide the donuts from you.",
    "replyJa": "頑張って！ドーナツは隠しておくね。",
    "related": [
      "try-to",
      "try-out"
    ]
  },
  "whatever-it-is": {
    "focus": "Whatever it is",
    "note": "具体的な中身を特定せず「それが何であっても」と大きく受け止める表現です。相手を励ましたり、目標に向かって継続することの大切さを語ったりする文脈で力強く響きます。",
    "alternative": "no matter what it is",
    "contrast": "no matter what it isは「どんなことであっても」と条件を強調する響きがあり、少し丁寧で説明的な印象になります。",
    "example": "Whatever it is, just take it one step at a time.",
    "translation": "それが何であれ、一歩ずつ進めば大丈夫だよ。",
    "reply": "Thanks, I really needed to hear that today.",
    "replyJa": "ありがとう、今日その言葉が聞けてよかった。",
    "related": [
      "no-matter-what",
      "anything-else"
    ]
  },
  "be-part-of": {
    "focus": "be part of",
    "note": "チームやコミュニティなどの一員として所属している感覚を表します。冠詞のaを省くことで、個人の存在よりも「集団の一員であること」という役割や一体感が強調されます。",
    "alternative": "belong to",
    "contrast": "belong toは「〜に所属する」という客観的な事実や会員資格の響きが強く、仲間意識ややりがいのニュアンスは薄れます。",
    "example": "I'm really glad to be part of this project.",
    "translation": "このプロジェクトの一員になれて本当にうれしいよ。",
    "reply": "We're lucky to have your energy on the team.",
    "replyJa": "君のその活気がチームに入ってくれて心強いよ。",
    "related": [
      "be-a-part-of",
      "part-of"
    ]
  },
  "get-to": {
    "focus": "got to",
    "note": "目的地に到着する、あるいは情報や商品が狙った相手に届くことを表します。arriveよりずっと口語的で、移動の大変さや「無事にたどり着く」という実感がこもります。",
    "alternative": "reach",
    "contrast": "reachは「到達する」というやや硬い響きになり、日常の空港や駅への移動を話す場面では少し事務的に聞こえます。",
    "example": "Traffic was crazy, so I barely got to the station.",
    "translation": "渋滞がひどくて、駅に着いたのギリギリだったよ。",
    "reply": "Did you still catch your train?",
    "replyJa": "それでも電車には間に合ったの？",
    "related": [
      "get-to-do",
      "get-in"
    ]
  },
  "pay-attention": {
    "focus": "paying attention",
    "note": "目の前の話や周囲の変化に意識をしっかり向ける表現です。授業や会議で集中を促す時だけでなく、日常の小さな気づきを大切にする姿勢を語る場面でも使われます。",
    "alternative": "focus",
    "contrast": "focusは一点に深く集中するニュアンスが強く、周囲に広く目を配ったり話を聞き逃さないようにしたりする感覚とは少しずれます。",
    "example": "Sorry, I wasn't paying attention. Could you repeat that?",
    "translation": "ごめん、聞いてなかった。もう一回言ってくれる？",
    "reply": "No worries, I just asked if you want Thai food.",
    "replyJa": "気にしないで、タイ料理食べたいか聞いただけだよ。",
    "related": [
      "pay-attention-to",
      "focus-on"
    ]
  },
  "take-a-photo": {
    "focus": "take a photo",
    "note": "スマホやカメラで写真を撮る時の定番表現です。旅行先で他の人に撮影をお願いする場面や、カフェの飲み物など日常のワンシーンを撮った話をする時に自然に出てきます。",
    "alternative": "snap a picture",
    "contrast": "snap a pictureは「パシャッと気軽に撮る」という軽快な響きがあり、本格的な撮影よりもスナップ感覚が強調されます。",
    "example": "Could you take a photo of us by the fountain?",
    "translation": "噴水の前で私たちの写真を撮ってもらえますか？",
    "reply": "Sure thing! Smile on three.",
    "replyJa": "もちろんです！3で笑ってくださいね。",
    "related": [
      "take-a-break",
      "take-a-breath"
    ]
  },
  "here-is": {
    "focus": "Here is",
    "note": "プレゼントや料理、書類などを相手に差し出しながら「はい、どうぞ」と渡す時の決まり文句です。複数のものであればHere areに変えて使います。",
    "alternative": "Here you go",
    "contrast": "Here you goは物を手渡す時のさらにカジュアルな掛け声で、渡す物の名前を言わずにサッと差し出す場面に向いています。",
    "example": "Here is the umbrella you lent me last week.",
    "translation": "先週貸してくれた傘、はい返すね。",
    "reply": "Oh, I totally forgot I even gave it to you!",
    "replyJa": "あ、貸してたことすら完全に忘れてたよ！",
    "related": [
      "here-you-go",
      "here-you-are"
    ]
  },
  "lets-do": {
    "focus": "Let's grab",
    "note": "相手を誘って「一緒に〜しよう」と提案する時の基本フレーズです。動詞の原形をすぐ後ろに置くだけで、軽いお誘いから共同作業のスタートまで幅広く使えます。",
    "alternative": "Shall we",
    "contrast": "Shall weは丁寧で上品な響きになり、友人同士のカジュアルな誘いでは少し芝居がかって聞こえることがあります。",
    "example": "Let's grab some coffee before the meeting starts.",
    "translation": "会議が始まる前にコーヒーでも買っていこうよ。",
    "reply": "Count me in, I definitely need caffeine.",
    "replyJa": "乗った、カフェインが絶対必要だわ。",
    "related": [
      "lets-see",
      "why-not"
    ]
  },
  "this-time": {
    "focus": "this time",
    "note": "過去と対比して「今回は」と強調したい時に使います。前回と同じミスをしないよう念押ししたり、前とは違うやり方を試したりする場面でよく使われます。",
    "alternative": "on this occasion",
    "contrast": "on this occasionは式典や公式スピーチのような硬い響きがあり、日常のやり取りには大げさすぎます。",
    "example": "Make sure you save the file this time.",
    "translation": "今回はちゃんとファイルを保存してね。",
    "reply": "Already hit save twice, just to be safe.",
    "replyJa": "念のためもう2回保存ボタン押したよ。",
    "related": [
      "next-time",
      "the-first-time"
    ]
  },
  "be-allowed-to-do": {
    "focus": "Are we allowed to bring",
    "note": "ルールや相手の許可のもとで「〜してよい」と認められている状態を表します。否定形にして禁止事項を伝える使い方も多く、施設やゲームのルール説明でよく見かけます。",
    "alternative": "be permitted to",
    "contrast": "be permitted toは看板の注意書きや規約のような硬い響きになり、口頭でのやり取りでは少し事務的に聞こえます。",
    "example": "Are we allowed to bring water into the theater?",
    "translation": "劇場の中に水を持ち込んでもいいのかな？",
    "reply": "Only bottled water with a cap, I think.",
    "replyJa": "キャップ付きのペットボトルなら大丈夫だと思うよ。",
    "related": [
      "allow-someone-to-do",
      "let-someone-do"
    ]
  },
  "come-home": {
    "focus": "come home",
    "note": "話し手が家にいる視点から「帰ってくる」と言う時や、誰かが自宅へ戻る習慣を語る時に使います。go homeと違い、家の側へ近づいてくる温かな視点が感じられます。",
    "alternative": "return home",
    "contrast": "return homeはニュース記事や物語の地の文のような硬い響きがあり、日常の「ただいま」「家に帰る」には堅苦しいです。",
    "example": "What time does your brother come home today?",
    "translation": "お兄ちゃん、今日は何時に帰ってくるの？",
    "reply": "Around seven, right in time for dinner.",
    "replyJa": "7時ごろだよ、ちょうど夕飯に間に合うくらい。",
    "related": [
      "get-home",
      "come-back"
    ]
  },
  "expect-someone-to-do": {
    "focus": "expect us to finish",
    "note": "相手が当然そうするだろうと見込んだり、暗黙の前提として求めたりする表現です。仕事の交渉から家族間のちょっとした不満まで、期待と現実のギャップを語る場面にも合います。",
    "alternative": "count on someone to",
    "contrast": "count on someone toは「〜してくれると頼りにする」という信頼の響きが強く、単なる想定や要求とはニュアンスが異なります。",
    "example": "They expect us to finish the report by Friday.",
    "translation": "金曜までにレポートを仕上げる前提みたいだよ。",
    "reply": "Then we'd better start outlining it today.",
    "replyJa": "じゃあ今日のうちに構成を書き始めた方がいいね。",
    "related": [
      "want-someone-to-do",
      "ask-someone-to-do"
    ]
  },
  "stay-calm": {
    "focus": "stay calm",
    "note": "忙しい場面やトラブルが起きた時でも、慌てず冷静さを保つことを表します。面接でストレス耐性をアピールしたり、緊急時に自分や相手を落ち着かせたりする時に使えます。",
    "alternative": "keep one's cool",
    "contrast": "keep one's coolは「カッとならずに冷静でいる」という口語的で少しくだけた響きがあり、怒りや焦りを抑える場面に向きます。",
    "example": "Try to stay calm even if the flight gets delayed.",
    "translation": "フライトが遅れても落ち着いていこうね。",
    "reply": "Easy for you to say, you already checked in!",
    "replyJa": "もうチェックイン済ませた人は余裕だね！",
    "related": [
      "calm-down",
      "handle-stress"
    ]
  },
  "a-bit-of": {
    "focus": "a bit of",
    "note": "名詞の前に置いて「少しの〜」「ちょっとした〜」と量や程度を和らげる表現です。誇張を避けて控えめに言いたい時や、料理のひと手間を説明する場面でも自然です。",
    "alternative": "a little bit of",
    "contrast": "a little bit ofは「ほんの少し」と小ささをさらに強調する響きがあり、より親しみやすく柔らかい口調になります。",
    "example": "This soup just needs a bit of salt.",
    "translation": "このスープ、あと少しだけ塩があれば完璧だね。",
    "reply": "Let me pass you the shaker.",
    "replyJa": "ほら、塩渡すよ。",
    "related": [
      "a-bit",
      "a-little-bit-of"
    ]
  },
  "all-of-that": {
    "focus": "all of that",
    "note": "直前までに話題に上った複数の事柄や手間を「そういうの全部」とひとまとめに指す表現です。長い説明を繰り返さず、話の展開をテンポよく次へ進めたい時に便利です。",
    "alternative": "everything like that",
    "contrast": "everything like thatは「そういう類のものすべて」と範囲を少し広げて説明する響きがあり、やや長めの言い回しになります。",
    "example": "Booking flights, packing, all of that wears me out.",
    "translation": "航空券の予約とか荷造りとか、そういうの全部で疲れちゃうんだよね。",
    "reply": "Same, I just want to teleport to the beach.",
    "replyJa": "わかる、ビーチまで一瞬でワープしたいよ。",
    "related": [
      "all-the-way",
      "the-rest-of"
    ]
  },
  "around-here": {
    "focus": "around here",
    "note": "今いる場所の周辺や、職場・地元などの身近な環境を指して「この辺では」「ここでは」と言います。お店探しから職場の雰囲気をぼやく場面まで幅広く使えます。",
    "alternative": "in this area",
    "contrast": "in this areaは地図や不動産案内のような客観的で少し硬い響きになり、日常会話の「この辺り」より距離感が出ます。",
    "example": "Is there a good ramen spot around here?",
    "translation": "この辺においしいラーメン屋さんある？",
    "reply": "Yeah, there's a tiny place two blocks down.",
    "replyJa": "うん、2ブロック先に小さい名店があるよ。",
    "related": [
      "right-here",
      "over-here"
    ]
  },
  "as-much-as": {
    "focus": "as much free time as",
    "note": "数えられない名詞や程度を比べて「〜と同じくらい」と表します。否定文で使うと「〜ほど多くはない」という意味になり、予算や時間の制約を伝える場面でよく使われます。",
    "alternative": "just as much as",
    "contrast": "just as much asは「まったく同じくらい」と等しさを強くアピールする響きがあり、強調したい場面に向いています。",
    "example": "I don't have as much free time as I used to.",
    "translation": "前ほど自由な時間がないんだよね。",
    "reply": "Welcome to adult life, my friend.",
    "replyJa": "大人の世界へようこそ、友よ。",
    "related": [
      "more-than",
      "less-than"
    ]
  },
  "at-night": {
    "focus": "at night",
    "note": "「夜に」「夜間は」と時間帯を指す基本表現です。in the nightと違い、特定の夜ではなく習慣や一般的な傾向として「夜になると〜」と語る時によく使われます。",
    "alternative": "in the evening",
    "contrast": "in the eveningは夕方から寝る前までの時間帯を指し、夜更けや就寝時を含むat nightより早い時間の響きになります。",
    "example": "I always get my best ideas at night.",
    "translation": "いいアイデアっていつも夜に浮かぶんだよね。",
    "reply": "Just make sure you write them down before you forget.",
    "replyJa": "忘れる前にちゃんとメモしておきなよ。",
    "related": [
      "in-the-morning",
      "last-night"
    ]
  },
  "be-a-part-of": {
    "focus": "be a part of",
    "note": "チームや誰かの人生、プロジェクトなどの大切な一部として関わっていることを表します。be part ofとほぼ同じですが、aが入ることで「ひとつの大切な要素」という温かみが増します。",
    "alternative": "be involved in",
    "contrast": "be involved inは「〜に関与する・参加する」という活動面の響きが強く、家族や仲間の絆のような情緒的なニュアンスは弱まります。",
    "example": "I'm proud to be a part of such a kind community.",
    "translation": "こんなに温かいコミュニティの一部でいられて誇らしいよ。",
    "reply": "You helped build it, so you should be!",
    "replyJa": "あなたが一緒に作ってきたんだから、胸張っていいよ！",
    "related": [
      "be-part-of",
      "part-of"
    ]
  },
  "go-and-do": {
    "focus": "Go and grab",
    "note": "移動してから行動する流れをそのまま表す言い方で、動詞の原形をandでつなぎます。命令文なら「ほら行ってやってきなよ」と背中を押す響きがあり、説明文では一連の動作を順に追うときにも自然です。",
    "alternative": "go to do",
    "contrast": "go to do は目的をきちんと示す少し整った響き。go and do は口語で気軽に行動を促す感じが出る。",
    "example": "Go and grab some coffee before the meeting starts.",
    "translation": "会議が始まる前にコーヒー買っておいでよ。",
    "reply": "Good idea, want me to get you an iced latte?",
    "replyJa": "いいね、アイスラテ買ってこようか？",
    "related": [
      "go-do",
      "lets-do"
    ]
  },
  "go-do": {
    "focus": "go grab",
    "note": "andを省いて動詞を直接つなげることで、ぐっとテンポが速くなり、今すぐ動き出す勢いが出ます。Let'sやcanの後ろに置くと「よし、〜しに行こう」「〜してきなよ」とカジュアルに促す響きになります。",
    "alternative": "go and do",
    "contrast": "go and do よりさらに口語的でテンポが速い。余計な間を省いて今すぐ動く勢いを強める響きになる。",
    "example": "Let's go grab some ramen after this class.",
    "translation": "この授業が終わったらラーメン食べに行こうよ。",
    "reply": "Count me in! I'm starving already.",
    "replyJa": "乗った！もうお腹ペコペコなんだ。",
    "related": [
      "go-and-do",
      "lets-do"
    ]
  },
  "i-think-so": {
    "focus": "I think so",
    "note": "相手の質問や意見に対し、100%の確信はないけれど「たぶんそうだと思うよ」と柔らかく肯定するときの相づちです。後ろにtooを足せば「私もそう思う」と共感を示せ、言い切りを避けたい場面で重宝します。",
    "alternative": "I guess so",
    "contrast": "I guess so は少し自信が薄く、消極的に同意する響き。I think so の方が前向きな確信寄り。",
    "example": "Is the cafe on the corner still open?",
    "translation": "角のカフェってまだ開いてるかな？",
    "reply": "I think so, they usually close at ten.",
    "replyJa": "たぶん開いてるよ、たいてい10時までだから。",
    "related": [
      "i-think",
      "i-guess"
    ]
  },
  "in-the-future": {
    "focus": "in the future",
    "note": "「いずれは」「これから先」と、今から先の漠然とした未来を指す言い方です。キャリアの目標や将来の計画だけでなく、「いつかちょうどいいタイミングが来る」といった少し遠い見通しを語るときにもしっくりきます。",
    "alternative": "someday",
    "contrast": "someday は「いつか」と漠然とした願い寄りの響き。in the future は現在と対比した先の時期を指す。",
    "example": "I'd love to live near the ocean in the future.",
    "translation": "将来は海の近くに住みたいな。",
    "reply": "Same here, waking up to the waves sounds amazing.",
    "replyJa": "わかる、波の音で目覚めるの最高だよね。",
    "related": [
      "one-day",
      "so-far"
    ]
  },
  "me-too": {
    "focus": "Me too",
    "note": "相手の肯定的な発言に対して「私もそうだよ！」と即座に共感を示す定番の返しです。好みや体調、ちょっとした悩みまで幅広く使え、後ろに自分の状況をひとこと添えると会話が自然に広がります。",
    "alternative": "same here",
    "contrast": "same here は「こっちも同じ」とさらに砕けた響き。me too は相手を選ばず素直に同調できる。",
    "example": "I really need a nap after that huge lunch.",
    "translation": "あんなにランチ食べたから、マジで昼寝したい。",
    "reply": "Me too, I can barely keep my eyes open.",
    "replyJa": "私も、もう目が開けていられないよ。",
    "related": [
      "i-think-so",
      "i-know"
    ]
  },
  "not-at-all": {
    "focus": "Not at all",
    "note": "Do you mind...?（〜してもいいですか）や謝罪、感謝への返しとして使い、「全然気にしないで」「とんでもない」と丁寧に安心させる響きがあります。少し改まった場面でも感じよく応じられる表現です。",
    "alternative": "no problem",
    "contrast": "no problem は気軽でフランクな返し。not at all の方が丁寧で、相手の遠慮を柔らかく解く響きがある。",
    "example": "Do you mind if I take this empty chair?",
    "translation": "この空いてる椅子、使ってもいいですか？",
    "reply": "Not at all, go right ahead.",
    "replyJa": "もちろん構いませんよ、どうぞ。",
    "related": [
      "no-problem",
      "youre-welcome"
    ]
  },
  "out-of": {
    "focus": "out of",
    "note": "映画の評価を「10点満点中9点」と言ったり、テストの得点を「6問中3問」と伝えたりするときに、分母と分子をつなぐ役割をします。数字の割合を会話でパッと分かりやすく示すのに欠かせない表現です。",
    "alternative": "in",
    "contrast": "in は「10人に1人」のような確率や割合に使うことが多い。out of は点数や満点からのスコアにぴったり。",
    "example": "How was that new sci-fi movie last night?",
    "translation": "昨日の新作SF映画どうだった？",
    "reply": "Honestly, a solid nine out of ten.",
    "replyJa": "正直、文句なしの10点満点中9点だね。",
    "related": [
      "one-of",
      "the-rest-of"
    ]
  },
  "over-here": {
    "focus": "over here",
    "note": "ただのhereより「こっちのスペースに」「すぐそこの場所に」と手招きして示すような距離感があります。受付で案内するときや、席を勧めるときに添えると、相手の視線を自然に誘導できる柔らかな言い方です。",
    "alternative": "right here",
    "contrast": "right here は「まさにここ」とピンポイントに強調する響き。over here はもう少し広い一角を示す。",
    "example": "Excuse me, where should I leave my umbrella?",
    "translation": "すみません、傘はどこに置けばいいですか？",
    "reply": "You can put it in the stand over here.",
    "replyJa": "こちらの傘立てに入れておいてくださいね。",
    "related": [
      "right-here",
      "over-there"
    ]
  },
  "seem-like": {
    "focus": "seems like",
    "note": "目の前の状況や話の流れから「どうやら〜っぽいね」と印象を述べるときに使います。後ろに名詞だけでなくthat節を続けられるのが便利で、断定を避けつつ自分の見立てを共有したいときに自然です。",
    "alternative": "look like",
    "contrast": "look like は見た目の印象が中心。seem like は状況や雰囲気全体から受ける感覚に広く使える。",
    "example": "It seems like we're going to miss the last train.",
    "translation": "これ、終電逃しそうな感じだね。",
    "reply": "Let's just split a cab then, no point rushing.",
    "replyJa": "じゃあタクシー割り勘しよう、急いでも仕方ないし。",
    "related": [
      "look-like",
      "sound-like"
    ]
  },
  "theres-no-way": {
    "focus": "There's no way",
    "note": "「そんなの絶対ありえない」「どう考えても無理だよ」と、可能性をきっぱり否定する強い口語表現です。後ろに主語＋動詞を続けて具体的な内容を言ったり、単独で驚きのリアクションとして使ったりもします。",
    "alternative": "it's impossible",
    "contrast": "it's impossibleに替えると、状況や条件から見て不可能だと客観的に述べる響きになります。there's no wayは「とても無理だ」「ありえない」と話し手の感情や勢いが乗るため、同僚への愚痴や驚きの反応などに向きます。",
    "example": "There's no way I can finish this report by five.",
    "translation": "5時までにこのレポート終わらせるなんて絶対無理だよ。",
    "reply": "Send me the data part, I'll help you out.",
    "replyJa": "データのとこ送ってよ、手伝うから。",
    "related": [
      "are-you-kidding-me",
      "cant-believe"
    ]
  },
  "depend-on": {
    "focus": "depends on",
    "note": "「それは状況によるね」「〜次第だよ」と、条件によって結果が変わることを伝える定番表現です。旅行の持ち物や設定の調整など、一概に答えられない質問への返しとして、It depends on...の形が特に自然です。",
    "alternative": "be up to",
    "contrast": "be up to は「人の判断次第」に限られる。depend on は天気や予算など物事全般の条件に使える。",
    "example": "How much should I pack for the weekend trip?",
    "translation": "週末旅行の荷物、どれくらい持っていけばいいかな？",
    "reply": "It really depends on the weather forecast.",
    "replyJa": "それはマジで天気予報次第だね。",
    "related": [
      "based-on",
      "rely-on"
    ]
  },
  "get-dressed": {
    "focus": "get dressed",
    "note": "朝起きて普段着に着替える場面から、ディナーに向けてちょっときれいに身支度を整える場面まで幅広く使えます。put onと違って「特定の服」を言わず、着替えという行動全体を指すのがポイントです。",
    "alternative": "put on clothes",
    "contrast": "put on clothes は服を身につける動作そのもの。get dressed は身支度を整えるニュアンスが強い。",
    "example": "Hurry up and get dressed, the taxi is almost here.",
    "translation": "早く着替えて、タクシーもうすぐ着くよ。",
    "reply": "Give me two minutes, I just need my shoes.",
    "replyJa": "あと2分待って、靴履くだけだから。",
    "related": [
      "put-on",
      "get-ready-for"
    ]
  },
  "get-off": {
    "focus": "get off",
    "note": "電車やバス、シャトルなど、立って歩けるタイプの乗り物から降りるときに使います。場所を言うときはat the next stationのようにatを続け、乗り物名を直接後ろに置くこともできます。",
    "alternative": "get out of",
    "contrast": "get out of は車やタクシーなど身をかがめて出る乗り物向き。get off は電車やバスなどに使う。",
    "example": "Which stop do we get off at for the museum?",
    "translation": "美術館ってどの駅で降りるんだっけ？",
    "reply": "Two more stops, right after Central Park.",
    "replyJa": "あと2駅、セントラルパークの次だよ。",
    "related": [
      "get-on",
      "get-out-of"
    ]
  },
  "go-in": {
    "focus": "go in",
    "note": "会議室や建物、特定のエリアの中へ入っていく動きをシンプルに表します。物理的に部屋へ入るだけでなく、「会議に臨む」「ある分野に踏み込む」といった場面でも幅広く使えます。",
    "alternative": "enter",
    "contrast": "enterに替えると、案内表示や報告書のように少し改まった響きになります。店の前で「中に入ろうか」と連れに声をかけるような場面では、go inのほうが気取らない言い方になります。",
    "example": "Should we wait here or just go in?",
    "translation": "ここで待つ？それともそのまま入っちゃおうか？",
    "reply": "Let's go in, it's freezing out here.",
    "replyJa": "入ろうよ、外は凍えるくらい寒いし。",
    "related": [
      "come-in",
      "get-in"
    ]
  },
  "laugh-at": {
    "focus": "laugh at",
    "note": "冗談や面白い出来事に笑う意味もありますが、後ろに人が来ると「〜をバカにして笑う」「笑い者にする」という少しきつい響きになりがちです。文脈によって微笑ましい笑いなのかからかいなのかを見極めましょう。",
    "alternative": "make fun of",
    "contrast": "make fun of は明確にからかう意図がある。laugh at は文脈次第で純粋にウケて笑う場合にも使える。",
    "example": "I was scared people would laugh at my accent.",
    "translation": "自分のなまりを笑われるんじゃないかって怖かったんだ。",
    "reply": "Nobody cares about that, your English is super clear.",
    "replyJa": "そんなの誰も気にしないよ、英語すごく分かりやすいし。",
    "related": [
      "stare-at",
      "be-afraid-of"
    ]
  },
  "stick-to": {
    "focus": "stick to",
    "note": "予算や計画を「しっかり守る」という前向きな意味と、同じやり方ばかりに「固執して変えない」という少し批判的な意味の両方で使えます。元のラインから離れずピタッとくっついているイメージが核にあります。",
    "alternative": "follow",
    "contrast": "follow はルールや指示に素直に従う響き。stick to は誘惑や変化に負けずブレずに貫く感じが出る。",
    "example": "We really need to stick to our budget this month.",
    "translation": "今月は本当に予算どおりにやりくりしないとね。",
    "reply": "True, no more impulse takeout orders for me.",
    "replyJa": "だね、私も衝動的なデリバリーはもうやめるよ。",
    "related": [
      "stick-with",
      "keep-doing"
    ]
  },
  "take-out": {
    "focus": "take out",
    "note": "ポケットやバッグの中からカメラや財布などをサッと取り出すときの定番表現です。代名詞はtake it outのように真ん中に挟みます。手順を説明するときも、余計な硬さが出ず自然に響きます。",
    "alternative": "pull out",
    "contrast": "pull out は「引っ張り出す」と少し力や動きを感じる響き。take out はよりフラットに取り出す感じ。",
    "example": "Can you take out your passport before we reach the gate?",
    "translation": "ゲートに着く前にパスポート出しておいてくれる？",
    "reply": "Already got it in my hand, I'm ready.",
    "replyJa": "もう手に持ってるよ、準備万端。",
    "related": [
      "pick-up",
      "get-out"
    ]
  },
  "throw-up": {
    "focus": "threw up",
    "note": "体調不良や乗り物酔い、食べすぎなどで「吐く」「戻す」と言うときの日常的な表現です。薬や食べ物を戻してしまったときもI threw it up.のように目的語を挟んで使えます。",
    "alternative": "vomit",
    "contrast": "vomitに替えると、診察や医療記録で使われるような直接的で生々しい響きになります。友人との会話で「船酔いで吐きそうだった」と伝えるような場面では、throw upのほうが柔らかい印象になります。",
    "example": "That boat ride was so rough I almost threw up.",
    "translation": "あの船、揺れがすごくて吐きそうになったよ。",
    "reply": "Grab some ginger ale, it'll settle your stomach.",
    "replyJa": "ジンジャーエール飲みなよ、胃が落ち着くから。",
    "related": [
      "feel-better",
      "freak-out"
    ]
  },
  "turn-out": {
    "focus": "Turns out",
    "note": "最初は別の予想をしていたのに、蓋を開けてみたら「結局〜だった」と分かったときに使います。文頭でTurns out, ...と主語を省いて切り出すと、「実はね」「分かってみたらさ」と会話らしいテンポが出ます。",
    "alternative": "end up",
    "contrast": "end up は「最終的に〜になる」という結果重視。turn out は「実は〜だと判明する」という発見の響き。",
    "example": "Turns out, the concert wasn't sold out after all.",
    "translation": "蓋を開けてみたら、コンサート売り切れてなかったんだよ。",
    "reply": "No way, did you manage to grab us tickets?",
    "replyJa": "マジで、うちらのチケット取れたの？",
    "related": [
      "end-up",
      "find-out"
    ]
  },
  "be-afraid-of": {
    "focus": "be afraid of",
    "note": "お化けなどへの恐怖だけでなく、「失敗するのが怖い」「非難されるのが不安だ」といった心理的なためらいにも使えます。後ろに動作を置くときはof being...のように動名詞にするのがコツです。",
    "alternative": "be scared of",
    "contrast": "be scared of はより口語的で感情的な怖さが出る。be afraid of は不安や懸念にも幅広く使える。",
    "example": "Don't be afraid of making mistakes when you speak.",
    "translation": "話すときに間違いを怖がらなくていいんだよ。",
    "reply": "Thanks, I just need to stop overthinking it.",
    "replyJa": "ありがとう、考えすぎるのをやめないとね。",
    "related": [
      "worry-about",
      "be-worried-about"
    ]
  },
  "i-see": {
    "focus": "I see",
    "note": "相手の説明を聞いて「ああ、そういうことか」「なるほどね」と腑に落ちたときの相づちです。Oh, I see.とOhを添えると温かみが増し、冷たく聞こえるのを防げます。会話のテンポを保つ基本のひと言です。",
    "alternative": "Got it",
    "contrast": "Got it は「了解」と指示や要点を受け止める響き。I see は事情や背景を納得したときの相づち。",
    "example": "The train was delayed because of a signal issue.",
    "translation": "信号トラブルで電車が遅れてたんだって。",
    "reply": "Oh, I see. That explains why the platform was packed.",
    "replyJa": "ああ、なるほど。ホームが混んでたのも納得だね。",
    "related": [
      "got-it",
      "thats-right"
    ]
  },
  "i-swear": {
    "focus": "I swear",
    "note": "「マジで本当なんだって」「ウソじゃないよ」と、自分の言葉の確かさを感情たっぷりに強調する言い方です。少し大げさな冗談や、相手が信じなさそうな話を切り出すときに文頭に置くと、会話に熱量が出ます。",
    "alternative": "I promise",
    "contrast": "I promise は未来の約束を保証する響き。I swear は今言っていることの真実味を強く訴える感じ。",
    "example": "I swear, I left my keys right on this table.",
    "translation": "本当に、鍵はこのテーブルの上に置いたはずなんだって。",
    "reply": "Check your coat pocket, they're always in there.",
    "replyJa": "コートのポケット見てみなよ、いっつもそこにあるじゃん。",
    "related": [
      "to-be-honest",
      "be-honest"
    ]
  },
  "in-the-world": {
    "focus": "in the world",
    "note": "最上級の名詞の後ろに添えて「世界で一番の〜」とスケールを大きく言い切る定番の形です。純粋な事実だけでなく、「世界一のスターになりたい」のように誇張や憧れを込めて語るときにも勢いが出ます。",
    "alternative": "on earth",
    "contrast": "on earth は疑問詞の後ろで「いったい」と強調する使い方が多い。in the world は最上級と相性がいい。",
    "example": "This bakery makes the best croissants in the world.",
    "translation": "このパン屋、世界一おいしいクロワッサン作るんだよ。",
    "reply": "Bold claim, now I have to try one myself.",
    "replyJa": "大きく出たね、それなら自分で確かめなきゃ。",
    "related": [
      "number-one",
      "the-rest-of"
    ]
  },
  "oh-god": {
    "focus": "Oh god",
    "note": "思わず頭を抱えたくなる失敗や、予想外のショック、強い焦りを感じたときに漏れる感嘆詞です。声のトーン次第でパニックにも呆れにも響きます。やや強い言葉なので、改まった場では控えめにするのが無難です。",
    "alternative": "oh my gosh",
    "contrast": "oh my gosh は宗教色を避けた穏やかで軽い響き。oh god はより切実な焦りやショックが出る。",
    "example": "Oh god, I completely forgot to reply to Sarah's email.",
    "translation": "うわ、サラのメールに返信するのすっかり忘れてた。",
    "reply": "Better late than never, just send a quick note now.",
    "replyJa": "やらないよりマシだよ、今すぐ一言送っちゃいな。",
    "related": [
      "oh-my-gosh",
      "oh-no"
    ]
  },
  "so-far": {
    "focus": "so far",
    "note": "「今までのところは順調だよ」「これまでの経験では〜」と、過去から現在までの途中経過を切り取る表現です。現在完了形と相性がよく、今後の変化の余地を残しつつ現状を伝えたいときにすっきり収まります。",
    "alternative": "up to now",
    "contrast": "up to now は少し硬く説明的な響き。so far は会話で気軽に「今のところね」と添えられる。",
    "example": "How are you liking your new apartment so far?",
    "translation": "新しいアパート、今のところ住み心地どう？",
    "reply": "Loving it, the morning sunlight is unreal.",
    "replyJa": "最高だよ、朝の日当たりが信じられないくらいよくて。",
    "related": [
      "at-this-point",
      "in-the-future"
    ]
  },
  "youre-welcome": {
    "focus": "You're welcome",
    "note": "感謝されたときの丁寧な返事です。目上の相手や仕事相手にも安心して使え、Thank you.に対して落ち着いて応じたいときに合います。短縮せずYou are welcome.と言うと、より丁寧な響きになります。",
    "alternative": "no problem",
    "contrast": "no problemに替えると「気にしないで」「お安い御用だよ」と気軽に応じる響きになります。初対面の相手や仕事上のやり取りできちんと礼儀正しく返したいときは、you're welcomeのほうが改まった印象になります。",
    "example": "Thank you so much for carrying my suitcase upstairs.",
    "translation": "スーツケースを2階まで運んでくれて本当にありがとう。",
    "reply": "You're welcome, glad I could help.",
    "replyJa": "どういたしまして、力になれてよかったよ。",
    "related": [
      "not-at-all",
      "no-problem"
    ]
  },
  "be-ready-to-do": {
    "focus": "'m ready to order",
    "note": "物理的な準備が整った状態だけでなく、「いつでもやるよ」「気持ちはできている」という意欲や覚悟を表すときにも使います。物や料理が「出来上がった」「食べ頃だ」と言うときにも主語をモノにして自然に使えます。",
    "alternative": "be prepared to do",
    "contrast": "be prepared to do は入念な備えや覚悟を強調する硬めの響き。be ready to do はもっと日常的。",
    "example": "Are you ready to order, or do you need a minute?",
    "translation": "注文決まりましたか、それとももう少し見ますか？",
    "reply": "I'm ready to order, I'll have the grilled salmon.",
    "replyJa": "もう決まってます、グリルサーモンをお願いします。",
    "related": [
      "be-ready",
      "get-ready-for"
    ]
  },
  "dont-have-to-do": {
    "focus": "don't have to explain",
    "note": "「〜する必要はないよ」「無理しなくていいよ」と相手の負担や義務を軽くしてあげるときに使います。must not（〜してはいけない）と混同しやすいですが、禁止ではなく「やらなくてもOK」という優しい響きです。",
    "alternative": "don't need to do",
    "contrast": "ほぼ同じ意味だが、don't need to do は必要性がないこと、don't have to do は義務がないことに寄る。",
    "example": "You don't have to explain if you're not comfortable.",
    "translation": "話しにくかったら、無理に説明しなくていいからね。",
    "reply": "Thanks, I appreciate you not pushing me.",
    "replyJa": "ありがとう、無理に聞かないでくれて助かるよ。",
    "related": [
      "dont-have-to",
      "have-to-do"
    ]
  },
  "forget-about": {
    "focus": "forgot about",
    "note": "単に記憶から抜けるだけでなく、いつもの景色に溶け込んで「存在を意識しなくなる」「頭から離れる」といったニュアンスでもよく使われます。日常のちょっとした抜けや、悩み事をいったん忘れる場面にも自然です。",
    "alternative": "forget",
    "contrast": "forget は予定や持ち物をうっかり忘れる感じ。forget about は頭の中から意識ごと消える響きがある。",
    "example": "I got so into the game I completely forgot about dinner.",
    "translation": "ゲームに夢中になりすぎて、夕飯のこと完全に忘れてた。",
    "reply": "Good thing I ordered extra pizza then.",
    "replyJa": "ピザ多めに頼んでおいて正解だったね。",
    "related": [
      "forget-to-do",
      "think-about"
    ]
  },
  "get-someone-to-do": {
    "focus": "get your brother to wash",
    "note": "説得したり工夫したりして「相手に〜してもらう」「うまく〜させる」という表現です。makeのような強制ではなく、頼んで本を読んでもらったり、AIにコードを書かせたりと、働きかけて動かす場面に合います。",
    "alternative": "ask someone to do",
    "contrast": "ask someone to do は単に頼むことまで。get someone to do は実際に相手にやらせた結果まで含む。",
    "example": "How did you get your brother to wash the dishes?",
    "translation": "どうやってお兄ちゃんに皿洗いさせたの？",
    "reply": "I bribed him with homemade brownies.",
    "replyJa": "手作りブラウニーで釣ったんだよ。",
    "related": [
      "make-someone-do",
      "have-someone-do"
    ]
  },
  "have-a-conversation": {
    "focus": "have a conversation",
    "note": "単なるおしゃべりというより、腰を据えて相手と意見を交わしたり、少し真面目な話題を話し合ったりする場面にしっくりくる。withで相手を、aboutで話題を補う形が基本。",
    "alternative": "have a chat",
    "contrast": "have a chatはもっと気軽な雑談や立ち話の響きになり、深刻な相談や本格的な話し合いには少し軽すぎる。",
    "example": "We really need to have a conversation about our weekend budget.",
    "translation": "週末の予算について、ちゃんと話し合わないとね。",
    "reply": "Fair enough, let's grab some coffee and sort it out.",
    "replyJa": "そうだね、コーヒーでも飲みながら整理しよう。",
    "related": [
      "talk-to",
      "talk-about"
    ]
  },
  "ice-cream": {
    "focus": "ice cream",
    "note": "デザート全般を指す名詞で、特定の味を言うときはvanilla ice creamのように前に置く。数えられない名詞だが、商品や種類ごとに指すときは複数形になることもある。",
    "alternative": "gelato",
    "contrast": "gelatoはイタリア風の濃厚で滑らかな氷菓を指し、市販の定番アイスや一般的なデザート全体には使いにくい。",
    "example": "Excuse me, which aisle is the ice cream in?",
    "translation": "すみません、アイスクリームはどの通路にありますか？",
    "reply": "It's in aisle five, right next to the frozen fruit.",
    "replyJa": "5番通路の、冷凍フルーツのすぐ隣ですよ。",
    "related": [
      "grocery-store",
      "hot-dog"
    ]
  },
  "in-the-end": {
    "focus": "in the end",
    "note": "迷いや試行錯誤、いろいろな出来事を経て「結局どうなったか」を締めくくるときに使う。文頭でも文末でも置けて、最終的な決断や結果に焦点を当てる響きがある。",
    "alternative": "eventually",
    "contrast": "eventuallyは「いずれ・やがて」と時間の経過を強調し、迷った末の結論というニュアンスは少し薄れる。",
    "example": "I almost quit the class, but in the end, I decided to stick with it.",
    "translation": "クラス辞めようかと思ったけど、結局続けることにしたよ。",
    "reply": "Good call. You've already come this far anyway.",
    "replyJa": "いい判断だよ。せっかくここまで来たんだしね。",
    "related": [
      "at-the-end",
      "end-up"
    ]
  },
  "last-year": {
    "focus": "last year",
    "note": "「昨年」を表す副詞的な塊なので、前置詞inを付けずにそのまま文頭や文末に置ける。過去の出来事を振り返る話の起点として、時制は過去形や過去進行形と組み合わせるのが自然。",
    "alternative": "a year ago",
    "contrast": "a year agoは「ちょうど1年前」と今の時点からの長さを指すため、暦上の「去年」とは少しズレが出る。",
    "example": "We visited Kyoto last year and fell in love with the food.",
    "translation": "去年京都に行って、ご飯にすっかりハマっちゃったんだ。",
    "reply": "No wonder you keep talking about going back!",
    "replyJa": "どうりでまた行きたいってずっと言ってるわけだ！",
    "related": [
      "last-night",
      "for-years"
    ]
  },
  "pretty-good": {
    "focus": "pretty good",
    "note": "絶賛するほどではないものの、十分に満足できるレベルを伝えるときの定番表現。控えめな褒め言葉として相づちにも使いやすく、皮肉っぽくならずに好印象を伝えられる。",
    "alternative": "quite good",
    "contrast": "quite goodは少し改まった響きがあり、イギリス英語では「まあまあ」と控えめな評価に聞こえることもある。",
    "example": "How's the new ramen place down the street?",
    "translation": "通りの先の新しいラーメン屋、どう？",
    "reply": "Honestly, it's pretty good. The broth isn't too heavy.",
    "replyJa": "正直かなりいいよ。スープも重すぎなくて。",
    "related": [
      "pretty-much",
      "not-bad"
    ]
  },
  "the-rest-of": {
    "focus": "the rest of",
    "note": "すでに話題に出た一部を除いた「残り全部」をひとまとめに指す。時間・人数・食べ物から世界全体まで幅広く使え、ofの後ろの名詞に合わせて動詞の単複が決まる。",
    "alternative": "the remaining part of",
    "contrast": "the remaining part ofは書き言葉寄りで硬く、日常会話で「残りの時間」などをさらっと言うには大げさ。",
    "example": "Go ahead and eat the rest of the pizza if you're still hungry.",
    "translation": "まだお腹すいてるなら、残りのピザ食べちゃっていいよ。",
    "reply": "Are you sure? I won't say no to that!",
    "replyJa": "本当に？じゃあ遠慮なくいただくよ！",
    "related": [
      "part-of",
      "all-of-that"
    ]
  },
  "be-good-at": {
    "focus": "You're really good at",
    "note": "生まれつきの才能だけでなく、練習や経験で身についた得意分野にも使える。atの後ろには名詞や動名詞を置き、会話では人柄や仕事の強みを紹介する場面でよく出る。",
    "alternative": "skilled at",
    "contrast": "skilled atは専門的な技術や熟練度を強調する硬めの表現で、日常のちょっとした得意分野には少し仰々しい。",
    "example": "You're really good at explaining complicated stuff simply.",
    "translation": "複雑なことをわかりやすく説明するの、本当に上手だよね。",
    "reply": "Thanks, I've had plenty of practice teaching my little brother.",
    "replyJa": "ありがとう、弟に教えてたから場数は踏んでるんだ。",
    "related": [
      "good-at",
      "do-well"
    ]
  },
  "can-you-do": {
    "focus": "Can you grab",
    "note": "相手への気軽な頼みごとの切り出し。Can youの後ろに動詞の原形を続け、語尾にpleaseを添えると丁寧さが増す。親しい間柄や日常のちょっとしたお願いにぴったり。",
    "alternative": "could you",
    "contrast": "could youはより丁寧で控えめな響きになり、初対面の相手や少し負担の大きいお願いをするときに向く。",
    "example": "Can you grab some milk on your way home?",
    "translation": "帰りに牛乳ちょっと買ってきてくれない？",
    "reply": "Sure thing. Regular or oat milk?",
    "replyJa": "いいよ。普通のとオーツミルクどっち？",
    "related": [
      "go-ahead",
      "ask-someone-to-do"
    ]
  },
  "every-single-day": {
    "focus": "every single day",
    "note": "every dayにsingleを挟むことで「1日も欠かさず・来る日も来る日も」という強調が加わる。習慣の継続を誇る場面でも、同じことの繰り返しにうんざりする場面でも活きる。",
    "alternative": "day after day",
    "contrast": "day after dayは単調さや疲れがにじむことが多く、前向きなルーティンを語るときには少し重く響く。",
    "example": "I've been practicing Spanish for ten minutes every single day.",
    "translation": "毎日欠かさず10分ずつスペイン語を練習してるんだ。",
    "reply": "That's impressive. Consistency really pays off.",
    "replyJa": "すごいね。継続ってやっぱり裏切らないよね。",
    "related": [
      "every-day",
      "every-single"
    ]
  },
  "go-to-the-gym": {
    "focus": "go to the gym",
    "note": "特定のジムを思い浮かべていても、習慣や行動として「ジム通いをする」と言うときはtheを付けるのが英語の決まり。運動習慣や週末の予定を話すときの定番フレーズ。",
    "alternative": "work out",
    "contrast": "work outは場所を問わず運動すること全般を指し、家での筋トレやランニングも含むためジムに行くとは限らない。",
    "example": "I'm trying to go to the gym at least twice a week now.",
    "translation": "最近は週に2回はジムに行くようにしてるんだ。",
    "reply": "Nice! Let me know if you ever want a workout buddy.",
    "replyJa": "いいね！一緒にやる相手がほしくなったら声かけて。",
    "related": [
      "work-out",
      "every-day"
    ]
  },
  "click-on": {
    "focus": "click on",
    "note": "マウス操作だけでなく、画面上のアイコンやリンクを指でタップする文脈でもそのまま使われる。操作手順を説明するときは、onの後ろに対象のボタン名などをはっきり置く。",
    "alternative": "tap on",
    "contrast": "tap onはスマホやタブレットの画面を指で軽く押す動作に限られ、PCのマウス操作には使えない。",
    "example": "Just click on the settings icon in the top right corner.",
    "translation": "右上の設定アイコンをクリックするだけでいいよ。",
    "reply": "Got it, now I see the audio options.",
    "replyJa": "わかった、音声のオプションが出てきた。",
    "related": [
      "turn-on",
      "how-to-do"
    ]
  },
  "according-to": {
    "focus": "According to",
    "note": "情報源やルール、人の発言を根拠として示すときに文頭や文末に置く。「〜によれば」と客観性を出せるが、自分の意見に対してaccording to meとは言わない点に注意。",
    "alternative": "based on",
    "contrast": "based onはデータや事実を土台にして判断するニュアンスが強く、誰かの発言をそのまま引用する場面とは少し違う。",
    "example": "According to the weather app, it's supposed to clear up by noon.",
    "translation": "天気アプリによると、昼までには晴れるらしいよ。",
    "reply": "Fingers crossed. I really don't want to cancel our picnic.",
    "replyJa": "晴れるといいな。ピクニック中止にしたくないし。",
    "related": [
      "based-on",
      "so-far"
    ]
  },
  "at-the-end": {
    "focus": "at the end",
    "note": "映画や話の結末、イベントの終盤など「終わりの時点・場所」を指す。in the endが「結局のところ」という結果に焦点を当てるのに対し、こちらは時間や位置の区切りが明確。",
    "alternative": "finally",
    "contrast": "finallyは待ち望んだことが「ついに」起きた感情が乗りやすく、物語の末尾や物理的な端を指すのには使えない。",
    "example": "Did you stay until the very end of the credits?",
    "translation": "エンドロールの一番最後まで観た？",
    "reply": "Yeah, and there was a surprise scene right at the end!",
    "replyJa": "うん、まさに一番最後にサプライズシーンがあったよ！",
    "related": [
      "in-the-end",
      "at-this-point"
    ]
  },
  "at-the-time": {
    "focus": "at the time",
    "note": "過去の出来事を振り返りながら「その当時はそうだった」と今との違いを対比させるときに効く。文末や文中にさらっと差し込むと、昔の状況や考え方を自然に説明できる。",
    "alternative": "back then",
    "contrast": "back thenは「あの頃は」と少し懐かしさや時代的な隔たりを感じさせ、特定の瞬間よりもう少し広い過去を指す。",
    "example": "I didn't realize how stressful that job was at the time.",
    "translation": "当時はあの仕事がどれだけストレスだったか気づいてなかったよ。",
    "reply": "It's always easier to see clearly once you step away.",
    "replyJa": "離れてみて初めて客観的に見えることってあるよね。",
    "related": [
      "at-this-point",
      "used-to"
    ]
  },
  "at-this-point": {
    "focus": "At this point",
    "note": "状況が進んだ結果「この段階まで来たら・こうなったら」と区切りや見切りをつける表現。手順の説明で「ここで〜する」とタイミングを示すときにも、諦めを伝えるときにも使える。",
    "alternative": "by now",
    "contrast": "by nowは「今ごろはもう〜しているはず」と推測や期待のニュアンスが強く、現在の段階を切り取る響きとは異なる。",
    "example": "At this point, I'm too tired to cook anything fancy.",
    "translation": "もうこの時間だし、凝った料理を作る気力がないよ。",
    "reply": "Totally fair. Want to just order Thai food instead?",
    "replyJa": "そりゃそうだ。代わりにタイ料理でも頼む？",
    "related": [
      "at-the-time",
      "at-the-end"
    ]
  },
  "be-proud-of": {
    "focus": "be really proud of",
    "note": "自分の成果だけでなく、家族や友人の頑張りを心から誇らしく思うときに使う。ofの後ろに名詞や動名詞を置き、褒め言葉として「よくやったね」の代わりに伝えることも多い。",
    "alternative": "satisfied with",
    "contrast": "satisfied withは「満足している・納得した」と冷静な評価にとどまり、胸を張るような誇らしさは出ない。",
    "example": "You should be really proud of how you handled that presentation.",
    "translation": "あのプレゼンのさばき方、本当に誇っていいと思うよ。",
    "reply": "Thanks, my hands were shaking the whole time though.",
    "replyJa": "ありがとう、実はずっと手が震えてたんだけどね。",
    "related": [
      "be-grateful-for",
      "be-worried-about"
    ]
  },
  "be-worried-about": {
    "focus": "I'm a bit worried about",
    "note": "目の前の課題や将来の出来事に対して不安や気がかりを抱えている状態を表す。worry aboutより「今まさに気にかけている」という心理状態に焦点が当たり、会話でよく使われる。",
    "alternative": "anxious about",
    "contrast": "anxious aboutは胸がざわつくような強い緊張や焦りを含み、日常のちょっとした心配事には少し大げさに響く。",
    "example": "I'm a bit worried about making my connecting flight.",
    "translation": "乗り継ぎ便に間に合うかちょっと心配なんだよね。",
    "reply": "Don't stress too much—the gates are usually pretty close.",
    "replyJa": "あんまり気負わなくて大丈夫、ゲートは大体近いから。",
    "related": [
      "worry-about",
      "be-afraid-of"
    ]
  },
  "call-someone-something": {
    "focus": "calls him the spreadsheet wizard",
    "note": "人や物を特定のあだ名や呼び名で呼ぶときの基本語順。call＋相手＋呼び名と続けて前置詞は挟まない。皮肉や冗談めかした呼び方を紹介する場面でも軽快に使える。",
    "alternative": "refer to someone as",
    "contrast": "refer to someone asはフォーマルで書き言葉寄りの表現になり、日常会話であだ名などを話すには堅苦しい。",
    "example": "Everyone in the office calls him the spreadsheet wizard.",
    "translation": "オフィスの人はみんな彼を表計算の魔術師って呼んでるよ。",
    "reply": "Honestly, after seeing his formulas, he earned that title.",
    "replyJa": "たしかに、あの数式見たらその呼び名も納得だわ。",
    "related": [
      "be-called",
      "be-about-to"
    ]
  },
  "cant-believe": {
    "focus": "can't believe",
    "note": "予想外の出来事や相手のすごい行動に対して「まさか！信じられない」と驚きを表す口語表現。肯定的な感動にも、呆れやショックにも使え、thatを省いて文を続けるのが自然。",
    "alternative": "hard to believe",
    "contrast": "hard to believeは客観的に「信じがたい」と述べる響きになり、目の前の出来事への瞬発的な驚きはやや薄れる。",
    "example": "I can't believe you ran a full marathon in that rain!",
    "translation": "あの雨の中でフルマラソン完走したなんて信じられないよ！",
    "reply": "Neither can I, honestly. My shoes are still soaked.",
    "replyJa": "正直自分でも信じられない。靴まだびしょ濡れだし。",
    "related": [
      "are-you-kidding-me",
      "theres-no-way"
    ]
  },
  "close-to": {
    "focus": "close to",
    "note": "物理的な距離の近さだけでなく、家族や友人との心理的な親密さ、目標までの近さにも使える。toの後ろに対象を置き、比較級closer toにすれば「より近く」と変化も表せる。",
    "alternative": "near",
    "contrast": "nearは主に物理的な距離の近さを表すため、人間関係の親しさや「〜に近い感じ」には使いにくい。",
    "example": "It must be nice living so close to the beach.",
    "translation": "ビーチのこんなに近くに住めるなんていいなあ。",
    "reply": "It is, except for the sand that somehow gets everywhere.",
    "replyJa": "最高だよ、なぜか家じゅう砂だらけになること以外はね。",
    "related": [
      "next-to",
      "in-front-of"
    ]
  },
  "full-of": {
    "focus": "full of",
    "note": "容器が中身でいっぱいの状態から、人であふれる場所、エネルギーやアイデアに満ちた人まで幅広く形容できる。be full ofの形で使うと、溢れんばかりの生き生きとした印象が出る。",
    "alternative": "filled with",
    "contrast": "filled withは「〜で満たされた」と少し改まった響きがあり、感情がこみ上げる描写など書き言葉でもよく選ばれる。",
    "example": "My backpack is full of snacks for the road trip.",
    "translation": "ドライブ旅行用のお菓子でリュックがいっぱいだよ。",
    "reply": "You're officially my favorite travel companion.",
    "replyJa": "もう公式に一番好きな旅の相棒に認定するよ。",
    "related": [
      "plenty-of",
      "lots-of"
    ]
  },
  "i-dont-think": {
    "focus": "I don't think",
    "note": "英語では「〜しないと思う」と言いたいとき、thinkの側を否定してI don't think ...にするのが自然。断定を避けて柔らかい反対意見や控えめな推測を伝えるクッションになる。",
    "alternative": "I doubt",
    "contrast": "I doubtは「まず〜ないだろう」と懐疑的な度合いが強くなり、相手の提案をやんわり断る場面では少しきつく響く。",
    "example": "I don't think we have enough time to stop by the museum.",
    "translation": "美術館に寄る時間はさすがにないと思うんだよね。",
    "reply": "Good point, let's save it for tomorrow morning instead.",
    "replyJa": "たしかに、じゃあ明日の朝に回そうか。",
    "related": [
      "i-think",
      "i-think-so"
    ]
  },
  "in-case": {
    "focus": "in case",
    "note": "「万が一〜したら困るから」と前もって備える場面で使う。In case you ...と文頭に置くと「念のため言っておくと」とさりげなく情報を補う前置きにもなり、会話で重宝する。",
    "alternative": "if",
    "contrast": "ifは「もし〜ならそのときする」という条件を表すのに対し、in caseは起きる前にあらかじめ準備しておく点が異なる。",
    "example": "I packed an extra charger in case your phone dies.",
    "translation": "スマホの充電切れたときのために予備の充電器も入れたよ。",
    "reply": "You're a lifesaver—mine is already down to twenty percent.",
    "replyJa": "神すぎる、実はもう20%切ってるんだよね。",
    "related": [
      "even-if",
      "as-long-as"
    ]
  },
  "its-okay": {
    "focus": "It's okay",
    "note": "相手が謝ったときに「気にしないで」と許す場面でも、落ち込んでいる人を「大丈夫だよ」と安心させる場面でも使える万能フレーズ。声のトーン次第で温かさがしっかり伝わる。",
    "alternative": "no worries",
    "contrast": "no worriesはよりカジュアルで軽い響きになり、深刻に落ち込んでいる相手を慰める場面には少し軽すぎる。",
    "example": "I'm so sorry I spilled coffee on your notes!",
    "translation": "うわ、ノートにコーヒーこぼしちゃって本当にごめん！",
    "reply": "It's okay, I already took a photo of them earlier.",
    "replyJa": "大丈夫だよ、さっき写真撮っておいたから。",
    "related": [
      "dont-worry",
      "no-problem"
    ]
  },
  "look-good": {
    "focus": "looks good",
    "note": "見た目や服装を褒めるときだけでなく、企画や状況が「順調そうだ・良さそうだ」と評価するときにも使える。主語にitや計画を置けば、前向きな見通しをさらっと伝えられる。",
    "alternative": "seem promising",
    "contrast": "seem promisingは「見込みがありそうだ」とビジネス寄りの硬い響きで、服装や料理の見た目には使えない。",
    "example": "How does the schedule look for next week?",
    "translation": "来週のスケジュール、どんな感じ？",
    "reply": "It looks good so far—we even have Friday afternoon free.",
    "replyJa": "今のところ順調だよ、金曜の午後なんて空いてるし。",
    "related": [
      "look-like",
      "pretty-good"
    ]
  },
  "not-bad": {
    "focus": "not bad",
    "note": "期待以上だったときや、控えめに高評価を伝えるときの口語表現。日本語の「悪くないね」に近く、褒めすぎず素直に感心したニュアンスが出る。tooを挟むとさらに柔らかい。",
    "alternative": "decent",
    "contrast": "decentは「まずまず・そこそこまとも」と少し客観的な評価に寄り、驚きまじりの「意外と良いね」感は薄れる。",
    "example": "I tried making curry from scratch for the first time.",
    "translation": "初めてスパイスからカレー作ってみたんだ。",
    "reply": "Whoa, not bad at all! Did you follow a recipe?",
    "replyJa": "おっ、全然悪くないじゃん！レシピ見て作ったの？",
    "related": [
      "pretty-good",
      "look-good"
    ]
  },
  "not-exactly": {
    "focus": "Not exactly",
    "note": "相手の言葉を真っ向から否定せず、「正確にはちょっと違って」「必ずしもそうではない」とやんわり修正するときに使います。角を立てずに微妙なズレを伝えられる表現です。",
    "alternative": "not really",
    "contrast": "not reallyに替えると「あまりそうでもない」「いや、別に」と曖昧に否定する響きになります。相手の認識の細かなズレを訂正して補足説明につなげたい場面では、not exactlyのほうが意図がはっきり伝わります。",
    "example": "So you're moving to London permanently?",
    "translation": "じゃあロンドンに完全移住するってこと？",
    "reply": "Not exactly—it's just a one-year contract for now.",
    "replyJa": "正確には違って、今のところは1年契約なんだ。",
    "related": [
      "not-necessarily",
      "not-at-all"
    ]
  },
  "on-top": {
    "focus": "on top",
    "note": "物理的に「その上に乗せる・重ね着する」という意味と、前の内容に「さらに重ねて・おまけに」と付け足す意味の両方で使える。文末にさらっと置けて会話のテンポを崩さない。",
    "alternative": "on top of that",
    "contrast": "on top of thatは「それに加えて」と話題を足す接続表現に特化しており、服を重ね着するといった物理的な意味では使えない。",
    "example": "It's chilly outside, so throw a jacket on top.",
    "translation": "外ちょっと肌寒いから、上にジャケット羽織っていきなよ。",
    "reply": "Good idea, I almost walked out in just a T-shirt.",
    "replyJa": "そうする、危うくTシャツ1枚で出るところだった。",
    "related": [
      "on-top-of-that",
      "put-on"
    ]
  },
  "thanks-for": {
    "focus": "Thanks for",
    "note": "Thank you forよりカジュアルで親しみやすいお礼の言い方。forの後ろには名詞だけでなく動名詞（〜ing）も置けるので、相手の具体的な気遣いにピンポイントで感謝できる。",
    "alternative": "thank you for",
    "contrast": "thank you forはより丁寧でしっかりした響きになり、ビジネスや目上の相手にはそちらのほうが無難。",
    "example": "Thanks for covering my shift yesterday!",
    "translation": "昨日シフト代わってくれて本当にありがとう！",
    "reply": "Anytime! Just owe me a coffee next week.",
    "replyJa": "いつでもいいよ！来週コーヒー1杯おごってね。",
    "related": [
      "thank-you-for",
      "thank-you-for-doing"
    ]
  },
  "thousands-of": {
    "focus": "thousands of",
    "note": "具体的な人数や数を数えたわけではなく、「何千もの」「数えきれないほど多くの」と規模の大きさを強調する表現です。thousandを複数形にしてofを続け、後ろには複数名詞を置きます。",
    "alternative": "hundreds of",
    "contrast": "hundreds ofに替えると「何百もの」と規模が一桁小さくなります。会場を埋め尽くすような圧倒的な多さを伝えたい場面ではthousands of、もう少し現実的なまとまった数を表したい場面ではhundreds ofが合います。",
    "example": "There were thousands of people waiting outside the stadium.",
    "translation": "スタジアムの外に何千人もの人が並んでたよ。",
    "reply": "Good thing we bought our tickets online ahead of time.",
    "replyJa": "事前にネットでチケット買っておいて大正解だったね。",
    "related": [
      "a-lot-of",
      "lots-of"
    ]
  },
  "why-dont-you": {
    "focus": "Why don't you",
    "note": "相手に何かを提案したり、軽く背中を押したりするときに使う柔らかい切り出し方。疑問文の形だが理由を尋ねるわけではなく、後ろに動詞の原形を置いて親しみやすく誘える。",
    "alternative": "How about",
    "contrast": "How about は名詞や動名詞が続きアイデアを軽く出す響きだが、why don't you は相手の行動を具体的に促す感じが出る。",
    "example": "Why don't you take a break and grab some coffee?",
    "translation": "ちょっと休憩してコーヒーでも飲んでみたら？",
    "reply": "Good idea, my eyes are starting to hurt.",
    "replyJa": "いいね、目が疲れてきたところだったんだ。",
    "related": [
      "why-not",
      "lets-do"
    ]
  },
  "be-good": {
    "focus": "we're good",
    "note": "トラブルや心配事がないこと、あるいは「もう十分」「問題ない」と伝える口語表現。相手を安心させたり、店員に「大丈夫です」と断ったりする場面でも幅広く活躍する。",
    "alternative": "be fine",
    "contrast": "be fine は少し事務的だったり距離感が出たりすることもあるが、be good はより気さくで安心感のある響きになる。",
    "example": "Are you sure you don't need a ride home?",
    "translation": "本当に家まで送らなくていいの？",
    "reply": "Yeah, we're good. I'll text you when we get back.",
    "replyJa": "うん、大丈夫だよ。着いたら連絡するね。",
    "related": [
      "its-okay",
      "all-right"
    ]
  },
  "do-it": {
    "focus": "do it",
    "note": "難しい挑戦や目標を「やり遂げる」「成功させる」という達成感がこもった表現。励ますときの \"You can do it\" や、完了した瞬間の \"We did it\" など、感情を込めて使われる。",
    "alternative": "make it",
    "contrast": "make it は時間や基準に「なんとか間に合う・到達する」響きが強く、do it は行動そのものを成し遂げる力強さがある。",
    "example": "I'm nervous about the presentation, but I know I can do it.",
    "translation": "プレゼン緊張するけど、自分ならやり遂げられるはず。",
    "reply": "You've practiced all week, you're going to crush it.",
    "replyJa": "1週間ずっと練習したんだから、絶対うまくいくよ。",
    "related": [
      "make-it",
      "be-done"
    ]
  },
  "get-through": {
    "focus": "get through",
    "note": "迷路や混雑を抜ける物理的な移動だけでなく、つらい時期や難しい課題を乗り越えるときにも使う。前置詞 through が「最初から最後まで突き抜ける」感覚を伝えてくれる。",
    "alternative": "get over",
    "contrast": "get over は失恋や病気など気持ち・体調の回復に寄りやすいが、get through は目の前の難関を地道に突破するニュアンスが強い。",
    "example": "I don't know how I'm going to get through this busy week.",
    "translation": "この忙しい1週間をどう乗り切ればいいのかわからないよ。",
    "reply": "Take it one day at a time, and treat yourself on Friday.",
    "replyJa": "1日ずつこなしていこう、金曜日にご褒美を用意しなよ。",
    "related": [
      "deal-with",
      "struggle-with"
    ]
  },
  "go-by": {
    "focus": "goes by",
    "note": "時間や年月が静かに、あるいはあっという間に過ぎていく様子を表す。主語には time, years, seconds などが来て、会話では「気づけばもうそんなに経った」という実感とよく結びつく。",
    "alternative": "pass",
    "contrast": "pass は客観的で少し硬い響きもあるが、go by は時間が目の前をすっと流れ去っていくような日常的な感覚が出る。",
    "example": "It's crazy how fast the weekend goes by.",
    "translation": "週末ってあっという間に過ぎちゃうね。",
    "reply": "Tell me about it, it feels like it was just Friday night.",
    "replyJa": "ほんとそれ、ついさっき金曜の夜だった気がするよ。",
    "related": [
      "for-years",
      "over-the-years"
    ]
  },
  "go-down": {
    "focus": "went down",
    "note": "出来事や事件が「どんなふうに起こったか」「どう展開したか」を語るときのくだけた言い方。特に揉め事や印象的な出来事の経緯を振り返る文脈で、臨場感を出したいときにぴったり。",
    "alternative": "happen",
    "contrast": "happen は中立的でどんな場面でも使えるが、go down は少しドラマチックで「一部始終がそう展開した」という口語感が出る。",
    "example": "So, tell me how the meeting actually went down.",
    "translation": "それで、その会議は実際どう展開したのか教えてよ。",
    "reply": "Long story short, they agreed to our budget without a fight.",
    "replyJa": "手短に言うと、揉めることもなく予算が通ったんだ。",
    "related": [
      "happen-to-someone",
      "turn-out"
    ]
  },
  "hear-about": {
    "focus": "hear about",
    "note": "ニュースや噂、誰かの話題などを「耳にする」「聞いて知っている」と言いたいときの定番。hear of より具体的な内容や詳細を聞いたニュアンスがあり、会話のきっかけ作りにも便利。",
    "alternative": "hear of",
    "contrast": "hear of は存在や名前を聞いたことがある程度だが、hear about はその出来事の詳細や経緯まで耳にした響きになる。",
    "example": "Did you hear about the new ramen shop downtown?",
    "translation": "駅前にできた新しいラーメン屋の話、聞いた？",
    "reply": "Yeah, my coworker said the line was crazy long yesterday.",
    "replyJa": "うん、昨日同僚がすごい行列だったって言ってたよ。",
    "related": [
      "hear-of",
      "let-someone-know"
    ]
  },
  "here-you-are": {
    "focus": "here you are",
    "note": "メニューや荷物、頼まれた物などを相手に手渡すときの丁寧なフレーズ。お店でのやり取りから家庭内まで幅広く使え、語尾を軽く上げると親切で感じのよい印象になる。",
    "alternative": "Here you go",
    "contrast": "Here you go の方がカジュアルで親しみやすく、Here you are は少し丁寧できちんとした響きになる。",
    "example": "Excuse me, could I get some extra napkins?",
    "translation": "すみません、ナプキンを追加でもらえますか？",
    "reply": "Sure, here you are. Let me know if you need anything else.",
    "replyJa": "はい、どうぞ。他に何かあれば言ってくださいね。",
    "related": [
      "here-you-go",
      "here-it-is"
    ]
  },
  "lead-to": {
    "focus": "led to",
    "note": "ある出来事や選択が引き金になって、次の結果や状況を生み出す流れを表す。後ろには名詞や動名詞が続き、良い結果にも悪い結果にも使えて、話の因果関係をすっきり整理できる。",
    "alternative": "result in",
    "contrast": "result in は少し書き言葉寄りで客観的だが、lead to は原因から結果へ自然につながっていく流れを会話でも言いやすい。",
    "example": "Skipping sleep all week led to me catching a bad cold.",
    "translation": "1週間ずっと寝不足だったせいで、ひどい風邪をひいちゃった。",
    "reply": "You really need to rest up this weekend, no excuses.",
    "replyJa": "今週末は言い訳なしでしっかり休まないとダメだよ。",
    "related": [
      "thats-why",
      "which-is-why"
    ]
  },
  "make-a-difference": {
    "focus": "make a huge difference",
    "note": "自分の行動やちょっとした工夫が、状況や誰かの人生に「確かな変化・良い影響」をもたらすときに使う。仕事やボランティアなど、やりがいを語る場面で前向きな響きを持つ。",
    "alternative": "have an impact",
    "contrast": "have an impact は客観的な影響力全般を指すが、make a difference は「状況をより良く変える」という温かい手応えが伝わる。",
    "example": "Even small daily habits can make a huge difference over time.",
    "translation": "毎日の小さな習慣でも、続ければ大きな違いを生むよね。",
    "reply": "Totally, stretching for five minutes fixed my back pain.",
    "replyJa": "ほんとそれ、5分のストレッチで腰痛が治ったんだ。",
    "related": [
      "contribute-to",
      "do-well"
    ]
  },
  "play-with": {
    "focus": "playing with",
    "note": "おもちゃだけでなく、スマホや道具、楽器などを「いじって遊ぶ」「試しに扱ってみる」という軽いニュアンスで使える。深刻にならず、手を動かしながら楽しむ感じが出る。",
    "alternative": "mess around with",
    "contrast": "mess around with は目的なく適当にいじる響きが強いが、play with は純粋に楽しんだり試したりする素直な印象になる。",
    "example": "Stop playing with your phone and help me cook dinner.",
    "translation": "スマホいじるのやめて、夕飯づくり手伝ってよ。",
    "reply": "Okay, okay, hand me the knife and I'll chop the onions.",
    "replyJa": "わかったわかった、包丁貸して、玉ねぎ切るよ。",
    "related": [
      "mess-with",
      "try-out"
    ]
  },
  "right-away": {
    "focus": "right away",
    "note": "頼まれごとや緊急の対応など、「今すぐ」「間髪入れずに」動くニュアンスを伝える。right now よりも「待たせず即座に取りかかる」という行動の素早さに焦点が当たる。",
    "alternative": "immediately",
    "contrast": "immediately は少し硬く事務的な印象もあるが、right away は会話で自然に「すぐやるよ」と返せる親しみやすさがある。",
    "example": "I'll send you the updated file right away.",
    "translation": "更新したファイル、すぐに送るね。",
    "reply": "Thanks, no rush as long as I have it before noon.",
    "replyJa": "ありがとう、お昼までに届けば急がなくて大丈夫だよ。",
    "related": [
      "right-now",
      "right-after"
    ]
  },
  "stand-out": {
    "focus": "stood out",
    "note": "周囲のものや人の中で、デザイン・実力・個性などがパッと目を引き「際立つ」様子を表す。良い意味で印象に残ることを褒めるときにも、違和感があって目立つときにも使える。",
    "alternative": "stick out",
    "contrast": "stick out は物理的に飛び出したり浮いて見えたりする響きもあるが、stand out は魅力や特徴が際立つ前向きな場面で使いやすい。",
    "example": "Your portfolio really stood out from the other applicants.",
    "translation": "あなたのポートフォリオ、他の応募者の中ですごく目立ってたよ。",
    "reply": "That means a lot, I spent weeks polishing those case studies.",
    "replyJa": "そう言ってもらえて嬉しいな、何週間もかけて仕上げたんだ。",
    "related": [
      "look-like",
      "stare-at"
    ]
  },
  "stare-at": {
    "focus": "staring at",
    "note": "驚いたり、ぼんやり考え込んだりして、一点をじっと見つめ続ける動作。相手に対して使うと「じろじろ見る」という少し失礼な響きにもなるため、会話ではツッコミにも使われる。",
    "alternative": "look at",
    "contrast": "look at は普通に目を向けるだけだが、stare at は瞬きもせず長い間じっと見続けている強い視線のニュアンスが出る。",
    "example": "Why are you staring at the menu like it's a math test?",
    "translation": "なんで数学のテストみたいにメニューをじっと睨んでるの？",
    "reply": "Everything sounds so good, I literally can't pick just one.",
    "replyJa": "どれもおいしそうで、本当に1つに絞れないんだよ。",
    "related": [
      "look-at",
      "look-for"
    ]
  },
  "stick-with": {
    "focus": "stick with",
    "note": "他の選択肢や新しいものに変えず、「いつものこれにする」「今のやり方を続ける」と決めるときに使う。注文や方針選びで、迷った末に元の案へ落ち着く場面にしっくりくる。",
    "alternative": "keep using",
    "contrast": "keep using は単に使い続ける事実を述べるが、stick with は他に目移りせずあえてそれを選び続ける意志が感じられる。",
    "example": "I tried the new app, but I'll stick with my paper planner.",
    "translation": "新しいアプリ試したけど、やっぱり紙の手帳のままでいくよ。",
    "reply": "Fair enough, nothing beats writing things down by hand.",
    "replyJa": "なるほどね、手書きの良さはやっぱり代えがたいよね。",
    "related": [
      "stick-to",
      "keep-doing"
    ]
  },
  "try-out": {
    "focus": "try out",
    "note": "新しいお店、サービス、機能などを「お試しで使ってみる・体験してみる」ときにぴったり。本番導入や購入の前に、相性や良さを確かめる気軽なニュアンスがある。",
    "alternative": "give it a try",
    "contrast": "give it a try は行動全般への挑戦に使えるが、try out はモノやサービスを実際に試して感触を確かめる響きが強い。",
    "example": "We should try out that new bakery around the corner.",
    "translation": "角のところにできた新しいパン屋さん、試してみようよ。",
    "reply": "I'm in, I've been craving a good croissant all week.",
    "replyJa": "賛成、今週ずっとおいしいクロワッサンが食べたかったんだ。",
    "related": [
      "try-to",
      "check-out"
    ]
  },
  "walk-around": {
    "focus": "walked around",
    "note": "目的地へ急ぐのではなく、部屋の中や街中をぶらぶら「歩き回る」様子。観光で散策するときや、電話しながら部屋をうろうろするような何気ない動きにも自然に当てはまる。",
    "alternative": "stroll around",
    "contrast": "stroll around はのんびり散歩する優雅な響きだが、walk around は観光から室内でのうろうろまで幅広く日常的に使える。",
    "example": "We just walked around the old town with no map.",
    "translation": "地図も持たずに旧市街をぶらぶら歩き回ったんだ。",
    "reply": "Honestly, that's the best way to find hidden cafes.",
    "replyJa": "正直、隠れたカフェを見つけるにはそれが一番だよね。",
    "related": [
      "go-out",
      "walk-away"
    ]
  },
  "get-something-done": {
    "focus": "got my taxes done",
    "note": "宿題、家事、仕事などのタスクを「片付ける」「やり終える」という完了にフォーカスした言い方。do よりも「山積みだったことをきちんと終わらせた」という達成感が出やすい。",
    "alternative": "finish",
    "contrast": "finish は単純に終える意味だが、get something done は手間のかかる用事をしっかり片付けた手応えが強く響く。",
    "example": "I finally got my taxes done before the deadline.",
    "translation": "やっと締め切り前に確定申告を終わらせたよ。",
    "reply": "Nice! Now you can actually enjoy your weekend guilt-free.",
    "replyJa": "いいね！ これで罪悪感なく週末を楽しめるね。",
    "related": [
      "get-done",
      "be-done"
    ]
  },
  "here-it-is": {
    "focus": "here it is",
    "note": "探していた物が見つかった瞬間や、相手に見せたかった物を「ほら、これだよ」と差し出すときに使う。発見の喜びや「お待たせ」という軽い達成感が声のトーンに乗りやすい。",
    "alternative": "There it is",
    "contrast": "There it is は少し離れた場所で見つけた響きだが、here it is は手元にあるものを見せる・差し出す距離感がある。",
    "example": "Where did I put my wallet? Oh, here it is, in my coat pocket.",
    "translation": "財布どこ置いたっけ？ あ、あった、コートのポケットだ。",
    "reply": "Classic move, at least you found it before leaving.",
    "replyJa": "あるあるだね、出かける前に見つかってよかったよ。",
    "related": [
      "here-you-are",
      "here-is"
    ]
  },
  "i-hope": {
    "focus": "I hope",
    "note": "「〜だといいな」「〜ならいいけど」と、これからの結果や相手の状況に対して素直な願いを添える表現。後ろに that を省略して文を続けるのが会話では定番で、柔らかい期待感が伝わる。",
    "alternative": "I wish",
    "contrast": "I wish は現実には難しい仮定の願望に使うが、I hope はこれから十分起こり得ることを前向きに願う響きになる。",
    "example": "I hope the weather holds up for our picnic tomorrow.",
    "translation": "明日のピクニック、天気がもつといいんだけどな。",
    "reply": "The forecast looked clear, so fingers crossed.",
    "replyJa": "天気予報は晴れそうだったから、祈っておこう。",
    "related": [
      "cant-wait-to-do",
      "i-think"
    ]
  },
  "in-ones-life": {
    "focus": "in my life",
    "note": "「人生で一度も〜ない」「これまでで一番〜」と、経験のスケールを大きく強調したいときに使う。never や ever、最上級と組み合わせると、感情のこもった大げさな響きも出せる。",
    "alternative": "ever",
    "contrast": "ever は短くシンプルに経験を問うが、in one's life は「生まれてこのかた」という重みや実感がぐっと増す。",
    "example": "That was the spiciest curry I've ever had in my life.",
    "translation": "あれは人生で食べた中で一番辛いカレーだったよ。",
    "reply": "And yet you still finished the whole plate, impressive.",
    "replyJa": "それでも完食したんでしょ、すごいよ。",
    "related": [
      "learn-to-do",
      "for-the-first-time"
    ]
  },
  "learn-to-do": {
    "focus": "learn to play",
    "note": "練習や勉強を重ねて、新しいスキルや動作を「できるようになる」「やり方を身につける」ときに使う。幼児が言葉を覚える場面から、大人がスポーツや料理を習う話まで幅広く使える。",
    "alternative": "pick up",
    "contrast": "pick up は自然とコツを掴む気軽な響きだが、learn to do は意識して練習し、基礎から身につけていく印象がある。",
    "example": "I've always wanted to learn to play the guitar.",
    "translation": "ずっとギターを弾けるようになりたかったんだよね。",
    "reply": "Never too late to start, my cousin began at forty.",
    "replyJa": "始めるのに遅すぎることはないよ、いとこは40歳から始めたし。",
    "related": [
      "know-how-to-do",
      "learn-from"
    ]
  },
  "so-then": {
    "focus": "so then",
    "note": "話し言葉で出来事を順番に語るとき、「それでね、その後〜」と次の展開へ自然につなぐクッション表現。so だけよりも「前の流れを受けて次へ進む」リズムが作りやすい。",
    "alternative": "and then",
    "contrast": "and then は単純に出来事を並べる響きだが、so then は前の話の結果として次の行動が起きた流れを感じさせる。",
    "example": "We missed the last train, so then we decided to walk home.",
    "translation": "終電逃しちゃって、それで歩いて帰ることにしたんだ。",
    "reply": "Wait, isn't that like an hour walk from downtown?",
    "replyJa": "えっ、街中からだと1時間くらい歩くんじゃない？",
    "related": [
      "and-then",
      "after-that"
    ]
  },
  "start-to-do": {
    "focus": "started to feel",
    "note": "動作や状態の変化が「〜し始める」瞬間を表す。start doing とほぼ同じ意味で使えるが、気持ちや体調がじわじわ変わっていく描写などでも自然に馴染み、会話で使いやすい。",
    "alternative": "begin to do",
    "contrast": "begin to do は少し改まった書き言葉の響きがあるが、start to do は日常会話で気負わず使える。",
    "example": "My legs started to feel sore after the fifth mile.",
    "translation": "5マイル走ったあたりから脚が痛くなり始めたよ。",
    "reply": "That's your body telling you to cool down and stretch.",
    "replyJa": "クールダウンしてストレッチしろっていう体からのサインだね。",
    "related": [
      "start-doing",
      "start-by-doing"
    ]
  },
  "there-is": {
    "focus": "There is",
    "note": "モノや人、状況が「存在する」「そこにある」と新しく話題に出すときの基本構文。時制に合わせて There was にすれば過去の出来事も語れ、会話の情景描写に欠かせない。",
    "alternative": "There exists",
    "contrast": "There exists は論文や硬い説明向けの表現だが、there is は日常のあらゆる場面で自然に存在を伝えられる。",
    "example": "There is a weird noise coming from the fridge.",
    "translation": "冷蔵庫から変な音がしてるんだけど。",
    "reply": "Uh-oh, let's check the back before it gives out on us.",
    "replyJa": "うわ、壊れる前に後ろを見てみよう。",
    "related": [
      "here-is",
      "here-it-is"
    ]
  },
  "wait-a-minute": {
    "focus": "Wait a minute",
    "note": "相手に少し待ってほしいときだけでなく、話を聞いて「ちょっと待って、どういうこと？」と驚いたりツッコミを入れたりするときにもよく出る。感情が動いた瞬間の相づちとしても便利。",
    "alternative": "hold on",
    "contrast": "hold on は電話や作業中に少し止まってほしい響きが強いが、wait a minute は驚きや疑問で話を止める場面でもよく映える。",
    "example": "Wait a minute, did you just say you're moving to Tokyo?",
    "translation": "ちょっと待って、今東京に引っ越すって言った？",
    "reply": "Surprise! I just got the job offer this morning.",
    "replyJa": "サプライズ！ 今朝ちょうど内定をもらったんだ。",
    "related": [
      "for-a-second",
      "wait-for"
    ]
  },
  "be-from": {
    "focus": "Are you from",
    "note": "出身地や育った場所を伝えるときの定番表現。自己紹介で使うだけでなく、相手の方言や話題から「〜出身なの？」と尋ねて距離を縮める会話でも自然に活躍する。",
    "alternative": "come from",
    "contrast": "come from は背景やルーツまで広く含む響きがあるが、be from は出身地をさらっと伝える一番身近な言い方になる。",
    "example": "Are you from Seattle originally?",
    "translation": "もともとシアトル出身なんですか？",
    "reply": "Born and raised, though I've lived in Chicago for five years.",
    "replyJa": "生まれも育ちもそうだよ、でもシカゴに5年住んでるんだ。",
    "related": [
      "come-from",
      "nice-to-meet-you"
    ]
  },
  "best-friend": {
    "focus": "best friend",
    "note": "何でも話せて一番信頼している「大親友」を指す。友人関係だけでなく、自分自身を大切にする意味で \"your own best friend\" のように比喩的に使われることもある。",
    "alternative": "close friend",
    "contrast": "close friend は仲の良い友達全般を指すが、best friend は「一番の親友」という特別な距離感がはっきり伝わる。",
    "example": "I'm meeting my best friend from college for brunch.",
    "translation": "大学時代の大親友とブランチに行くんだ。",
    "reply": "Sounds fun, you two always have the best stories to catch up on.",
    "replyJa": "楽しそうだね、2人ともいつも面白い近況があるし。",
    "related": [
      "in-ones-life",
      "each-other"
    ]
  },
  "cant-wait-to-do": {
    "focus": "can't wait to try",
    "note": "楽しみな予定や出来事を前にして、「もう待ちきれない！」「早く〜したい！」とワクワクした気持ちを素直に表す表現。メールの結びから友人との会話まで、期待感を伝えるのにぴったり。",
    "alternative": "look forward to",
    "contrast": "look forward to は丁寧でビジネスにも合うが、can't wait to do は感情が弾むようなカジュアルで熱い期待が伝わる。",
    "example": "I can't wait to try the street food in Taipei.",
    "translation": "台北の屋台グルメを食べるのが待ちきれないよ。",
    "reply": "Make sure you save room for the night market dumplings.",
    "replyJa": "夜市の水餃子を食べるお腹の余裕も残しておきなよ。",
    "related": [
      "look-forward-to",
      "i-hope"
    ]
  },
  "clean-up": {
    "focus": "clean up",
    "note": "散らかった部屋やテーブル、こぼした汚れなどを「片付ける」「きれいに掃除する」ときに使う。up が付くことで「すっきり元のきれいな状態にする」という完了のニュアンスが出る。",
    "alternative": "tidy up",
    "contrast": "tidy up は物を整頓する軽い片付けの響きだが、clean up は汚れを拭いたりゴミを捨てたりしてしっかりきれいにする感じがある。",
    "example": "Can you help me clean up the kitchen before guests arrive?",
    "translation": "お客さんが来る前にキッチン片付けるの手伝ってくれる？",
    "reply": "Sure, I'll load the dishwasher if you wipe the counters.",
    "replyJa": "いいよ、そっちがカウンター拭いてくれたら食洗機に入れとくね。",
    "related": [
      "do-laundry",
      "get-something-done"
    ]
  },
  "compared-to": {
    "focus": "compared to",
    "note": "価格や手間などを別の選択肢と並べて差を際立たせる表現です。文頭でも文末でも置け、後ろには名詞や動名詞が来ます。「〜と比べると」と基準を添えて説得力を出せます。",
    "alternative": "in contrast to",
    "contrast": "in contrast to は対照的な違いを硬めに示す響きがあり、日常会話で気軽に比べるなら compared to が自然です。",
    "example": "This jacket was cheap compared to the leather one.",
    "translation": "このジャケット、革のやつと比べると安かったよ。",
    "reply": "Nice find, and it looks way easier to clean too.",
    "replyJa": "いい買い物だね、お手入れもずっと楽そうだし。",
    "related": [
      "rather-than",
      "instead-of"
    ]
  },
  "fall-asleep": {
    "focus": "fell asleep",
    "note": "意識が遠のいて眠りに落ちる瞬間を指す表現です。寝ようとして寝るだけでなく、疲れてうっかり寝落ちする場面にもぴったりで、get sleepy よりも実際に眠る動作に焦点を当てます。",
    "alternative": "doze off",
    "contrast": "doze off はうとうと居眠りする軽い響きがあり、しっかり眠り込む場合や寝つきの話には fall asleep が合います。",
    "example": "I almost fell asleep on the train home tonight.",
    "translation": "今夜、帰りの電車でうっかり寝落ちしそうになったよ。",
    "reply": "Good thing you didn't miss your stop!",
    "replyJa": "乗り過ごさなくてよかったね！",
    "related": [
      "go-to-bed",
      "take-a-nap"
    ]
  },
  "for-the-first-time": {
    "focus": "for the first time",
    "note": "これまで一度もなかった経験が初めて起きたことを表します。文末に置くのが基本で、料理への挑戦や人生の節目など、新鮮さや記念すべき実感を込めたい場面で活きます。",
    "alternative": "initially",
    "contrast": "initially は手順や時系列の「最初は」という事務的な響きになり、初体験のワクワク感は for the first time が伝えます。",
    "example": "I tried making homemade ramen for the first time.",
    "translation": "初めて自家製ラーメン作りに挑戦してみたんだ。",
    "reply": "No way, how did the broth turn out?",
    "replyJa": "マジで、スープはどう仕上がった？",
    "related": [
      "the-first-time",
      "first-time"
    ]
  },
  "give-an-example": {
    "focus": "give an example",
    "note": "抽象的な話や面接の質問に対し、具体的なエピソードを一つ挙げるよう求めたり提示したりする表現です。後ろに of 〜 を続けると、何についての例かを明確に示せます。",
    "alternative": "illustrate",
    "contrast": "illustrate は図解や詳しい説明で裏付ける硬めの響きがあり、会話や面接で具体例を頼むなら give an example が自然です。",
    "example": "Could you give an example of a project you led?",
    "translation": "あなたが主導したプロジェクトの例を挙げてもらえますか？",
    "reply": "Sure, last spring I ran our website redesign.",
    "replyJa": "はい、去年の春にサイト刷新を担当しました。",
    "related": [
      "for-example",
      "tell-a-story"
    ]
  },
  "happen-to-someone": {
    "focus": "happens to me",
    "note": "思いがけない出来事や不運などが「誰かの身に降りかかる」と表す表現です。自分の意図とは無関係に起きたニュアンスが出やすく、驚いた出来事や愚痴を話す場面にしっくりきます。",
    "alternative": "occur to someone",
    "contrast": "occur to someone は「ふと思いつく」という意味になり、出来事が身に起きるニュアンスには happen to someone を使います。",
    "example": "My phone alarm didn't go off—of course it happens to me today.",
    "translation": "スマホのアラームが鳴らなくてさ、よりによって今日に限ってだよ。",
    "reply": "Ugh, the worst timing. Did you still make your meeting?",
    "replyJa": "うわ、最悪のタイミングだね。会議には間に合った？",
    "related": [
      "happen-to-do",
      "go-wrong"
    ]
  },
  "have-fun": {
    "focus": "had so much fun",
    "note": "その場の時間や活動を心から満喫する様子を表す定番表現です。別れ際に Have fun! と声をかけたり、後ろに -ing を続けて「〜して楽しむ」と具体化したりできます。",
    "alternative": "enjoy oneself",
    "contrast": "enjoy oneself は少し改まった丁寧な響きがあり、友達同士で気軽に「楽しむ」と言うなら have fun の方が自然です。",
    "example": "Thanks for inviting me, I had so much fun today.",
    "translation": "誘ってくれてありがとう、今日は本当に楽しかったよ。",
    "reply": "Me too! Let's check out that cafe again soon.",
    "replyJa": "私も！また近いうちにあのカフェ行こうね。",
    "related": [
      "feel-good",
      "hang-out"
    ]
  },
  "seem-to": {
    "focus": "seem to",
    "note": "確証はないものの、様子や状況から「〜のようだ」と控えめに判断を述べる表現です。後ろには動詞の原形が続き、断定を避けてやわらかく観察を伝えたいときに重宝します。",
    "alternative": "appear to",
    "contrast": "appear to は客観的で少し硬い書き言葉寄りの響きがあり、普段の会話で見た印象を伝えるなら seem to が自然です。",
    "example": "He doesn't seem to know the meeting was moved.",
    "translation": "彼、会議が変更になったのを知らないみたいだね。",
    "reply": "I'll text him the new link right now.",
    "replyJa": "今すぐ新しいリンクを送っておくよ。",
    "related": [
      "seem-like",
      "sound-like"
    ]
  },
  "take-a-break": {
    "focus": "take a break",
    "note": "作業や勉強を一時中断してリフレッシュすることを表します。後ろに from 〜 を添えると「〜から離れて休む」と対象を示せ、ストレス対策や作業の区切りを提案する場面で使えます。",
    "alternative": "have a rest",
    "contrast": "have a rest は横になって体を休める響きが強く、作業の合間にコーヒーを飲むような小休止には take a break が合います。",
    "example": "My eyes are tired—let's take a break for ten minutes.",
    "translation": "目が疲れたな、10分だけ一息入れようよ。",
    "reply": "Sounds great, I'll go brew some fresh coffee.",
    "replyJa": "いいね、淹れたてのコーヒー作ってくるよ。",
    "related": [
      "take-a-breath",
      "take-a-nap"
    ]
  },
  "tell-a-story": {
    "focus": "tell you a story",
    "note": "体験談やちょっとしたエピソードを相手に語って聞かせる表現です。昔話に限らず、雑談で面白い出来事を共有したり、誰かに経緯を話したりする場面にも自然に使えます。",
    "alternative": "share an anecdote",
    "contrast": "share an anecdote は気の利いた小話を披露するやや硬い響きがあり、日常の雑談で話をするなら tell a story が自然です。",
    "example": "Wait, let me tell you a story about my commute today.",
    "translation": "ねえ、今日の通勤であった話ちょっと聞いてよ。",
    "reply": "Oh no, what happened on the train this time?",
    "replyJa": "うわ、今度は電車で何があったの？",
    "related": [
      "give-an-example",
      "share-with"
    ]
  },
  "have-plans": {
    "focus": "have any plans",
    "note": "週末や誕生日などに決まっている予定があることを表します。複数形の plans にするのが自然で、後ろに for 〜 を付けて「〜の予定がある」と誘いを断ったり尋ねたりできます。",
    "alternative": "be booked",
    "contrast": "be booked はスケジュールがびっしり埋まっているビジネス寄りの響きがあり、プライベートな予定なら have plans が自然です。",
    "example": "Do you have any plans for Saturday night?",
    "translation": "土曜の夜って何か予定ある？",
    "reply": "Not yet—were you thinking of grabbing dinner?",
    "replyJa": "まだだよ、ごはんでも行こうとしてた？",
    "related": [
      "hang-out",
      "be-out"
    ]
  },
  "in-the-first-place": {
    "focus": "in the first place",
    "note": "議論や後悔の場面で「そもそも」「最初から」と根本の理由や前提に立ち返る表現です。文末に置くことが多く、原因を指摘したり、なぜ特別なのかを強調したりするときに効きます。",
    "alternative": "originally",
    "contrast": "originally は単に時系列の「元々は」を示す中立な響きで、前提を問い直す強いニュアンスは in the first place が出ます。",
    "example": "Why did we even buy this gadget in the first place?",
    "translation": "そもそもなんでこのガジェット買ったんだっけ？",
    "reply": "Because it was half off and we got carried away.",
    "replyJa": "半額だったからテンション上がって買っちゃったんだよ。",
    "related": [
      "first-of-all",
      "in-fact"
    ]
  },
  "feel-good": {
    "focus": "feels good",
    "note": "体調の良さだけでなく、誰かに頼られた満足感や納得感など心の心地よさも表す表現です。It feels good to 〜 の形にすると「〜するのは気持ちいい」と理由も添えられます。",
    "alternative": "feel great",
    "contrast": "feel great は「最高に気分がいい」とテンション高めの響きになり、穏やかな満足感や心地よさには feel good が合います。",
    "example": "It really feels good to finish everything before Friday.",
    "translation": "金曜の前に全部終わらせると本当に気分がいいね。",
    "reply": "Right? Now we can actually enjoy the weekend.",
    "replyJa": "だよね！これで思いっきり週末を楽しめるよ。",
    "related": [
      "feel-better",
      "have-fun"
    ]
  },
  "get-rid-of": {
    "focus": "get rid of",
    "note": "不要な物や厄介な悩み、思い込みなどを「なくす・処分する」と表す口語的な表現です。物理的に捨てる場面だけでなく、古い習慣や考え方を手放す比喩的な使い方にもぴったりです。",
    "alternative": "eliminate",
    "contrast": "eliminate は問題や要因を徹底的に排除する硬めの響きがあり、日常で不用品や癖をなくすなら get rid of が自然です。",
    "example": "I need to get rid of these old cables in my drawer.",
    "translation": "引き出しの古いケーブル、そろそろ処分しないと。",
    "reply": "Same here, I don't even know what half of mine are for.",
    "replyJa": "私もだよ、半分くらい何のやつかもう分からないし。",
    "related": [
      "throw-away",
      "clean-up"
    ]
  },
  "hold-on-to": {
    "focus": "hold on to",
    "note": "手にある物を離さず握り続ける意味から、希望や大切な思い出を「手放さずに持ち続ける」という比喩でも使われます。失いたくない気持ちや踏ん張る姿勢がにじむ表現です。",
    "alternative": "cling to",
    "contrast": "cling to は必死にしがみつく執着の響きが強く、希望や思い出を大切に保ち続ける前向きさには hold on to が合います。",
    "example": "You should hold on to that concert ticket as a keepsake.",
    "translation": "そのコンサートのチケット、記念に取っておきなよ。",
    "reply": "Good idea, I'll tuck it into my travel journal.",
    "replyJa": "いい考えだね、旅のノートに挟んでおくよ。",
    "related": [
      "stick-to",
      "stick-with"
    ]
  },
  "pay-attention-to": {
    "focus": "Pay attention to",
    "note": "特定の相手や情報に意識を向けてしっかり見聞きする表現です。発音のコツを聞き取るときや、最新ニュースを追うのを一時やめる話題など、注意の向け先を明示したい場面で使えます。",
    "alternative": "focus on",
    "contrast": "focus on は一点に集中して取り組む響きが強く、周囲の変化や細部に気を配って見聞きするなら pay attention to が合います。",
    "example": "Pay attention to how she links those two words together.",
    "translation": "彼女がその2つの単語をどうつなげて発音するか注目してみて。",
    "reply": "Oh, I hear it now—it almost sounds like one word!",
    "replyJa": "あ、本当だ！ほとんど1つの単語みたいに聞こえるね。",
    "related": [
      "pay-attention",
      "focus-on"
    ]
  },
  "this-morning": {
    "focus": "this morning",
    "note": "話し手がいる「今日の朝」を指す表現です。午前中なら現在形や未来形と、午後以降に振り返るなら過去形と組み合わせて使え、前置詞の in は付けずにそのまま文末などに置きます。",
    "alternative": "earlier today",
    "contrast": "earlier today は「今日のもう少し前」と時間帯が広く、朝に起きたことだと明確に伝えるなら this morning が自然です。",
    "example": "I went for a quick jog around the park this morning.",
    "translation": "今朝、公園の周りを軽くジョギングしてきたんだ。",
    "reply": "No wonder you look so awake right now!",
    "replyJa": "なるほど、だから今そんなにシャキッとしてるんだね！",
    "related": [
      "in-the-morning",
      "last-night"
    ]
  },
  "your-honor": {
    "focus": "Your Honor",
    "note": "法廷で裁判官に向かって呼びかけるときの決まった敬称です。映画やドラマの裁判シーンで発言の締めくくりや許可を求める際に使われ、日常の接客や職場では使いません。",
    "alternative": "Judge",
    "contrast": "Judge は職業名としての呼びかけでやや直接的な響きがあり、法廷内で最大限の敬意を示すなら Your Honor を使います。",
    "example": "No further questions for this witness, Your Honor.",
    "translation": "裁判長、この証人への質問は以上です。",
    "reply": "Thank you, counselor. You may be seated.",
    "replyJa": "ありがとう、弁護人。着席してよろしい。",
    "related": []
  },
  "almost-like": {
    "focus": "almost like",
    "note": "「まるで〜みたい」と身近なものにたとえてイメージを伝える表現です。名詞の前や文の前に気軽に置け、厳密ではないけれどすごく似ている感覚を会話で柔らかく表現できます。",
    "alternative": "just like",
    "contrast": "just like は「そっくりそのまま」と強い一致を示すのに対し、almost like は「ほとんど〜に近い」と少し控えめな響きです。",
    "example": "This foam pillow feels almost like sleeping on a cloud.",
    "translation": "この低反発枕、まるで雲の上で寝てるみたいだよ。",
    "reply": "Now I really want to try one for myself.",
    "replyJa": "そんなこと言われたら、私も試してみたくなるじゃん。",
    "related": [
      "kind-of-like",
      "look-like"
    ]
  },
  "share-with": {
    "focus": "share with",
    "note": "情報や体験、食べ物などを「誰かと分かち合う・伝える」表現です。share A with B の形で、友達に近況を話したり、SNSや動画でおすすめのコツを教えたりする場面に馴染みます。",
    "alternative": "tell",
    "contrast": "tell は単に事実を伝える響きになり、自分の思いや役立つ情報を相手と分かち合いたい温かさは share with で出ます。",
    "example": "I found a great study tip I wanted to share with you.",
    "translation": "すごくいい勉強のコツを見つけたから共有したくて。",
    "reply": "Yes, please! I'm always looking for better ways to review.",
    "replyJa": "ぜひ教えて！もっと効率よく復習する方法をずっと探してたんだ。",
    "related": [
      "tell-a-story",
      "talk-to"
    ]
  },
  "take-a-breath": {
    "focus": "take a breath",
    "note": "緊張したときや焦ったときに、一度立ち止まって息を吸い、心を落ち着ける表現です。面接やプレゼン前など、冷静さを取り戻してから話し出したい場面で自分に言い聞かせるようにも使えます。",
    "alternative": "calm down",
    "contrast": "calm down は興奮や怒りを鎮める響きが強く、緊張をほぐして一呼吸置く具体的な動作には take a breath が合います。",
    "example": "You look nervous—just take a breath before you go on stage.",
    "translation": "緊張してるね、ステージに出る前に一回深呼吸して。",
    "reply": "Thanks, I really needed that reminder.",
    "replyJa": "ありがとう、そう言ってもらえて助かったよ。",
    "related": [
      "take-a-break",
      "calm-down"
    ]
  },
  "the-first-time": {
    "focus": "the first time",
    "note": "後ろに主語と動詞を続けて「初めて〜したとき」と特定の出来事を指す表現です。接続詞のように文をつなげられ、初回と2回目を比べたり、初体験の記憶を語ったりするときに便利です。",
    "alternative": "when ... first",
    "contrast": "when ... first は少し説明的な響きになり、会話で「初めて〜したとき」とテンポよく切り出すなら the first time が自然です。",
    "example": "I was way faster today than the first time I ran this route.",
    "translation": "このコース、初めて走ったときより今日の方がずっと速かったよ。",
    "reply": "That's awesome—all that practice is really paying off.",
    "replyJa": "すごいじゃん、練習の成果がしっかり出てるね。",
    "related": [
      "for-the-first-time",
      "first-time"
    ]
  },
  "along-the-way": {
    "focus": "along the way",
    "note": "旅やキャリア、何かの取り組みを続ける「その途中で・これまでの過程で」を表す表現です。ゴールだけでなく、途中で出会った人や得た経験に光を当てたいときに温かく響きます。",
    "alternative": "in the process",
    "contrast": "in the process は作業の副産物のような事務的な響きがあり、人生や挑戦の道のりを振り返るなら along the way が合います。",
    "example": "I met so many helpful mentors along the way.",
    "translation": "これまでの道のりで、本当にたくさんの頼れるメンターに出会えたよ。",
    "reply": "Having the right people around you makes all the difference.",
    "replyJa": "いい人たちとの出会いって本当に大きいよね。",
    "related": [
      "over-the-years",
      "in-ones-life"
    ]
  },
  "at-work": {
    "focus": "at work",
    "note": "職場という場所だけでなく、「仕事中で」という状態も表せる便利な表現です。冠詞の the は付けず、職場での出来事を面接で語ったり、勤務中の状況を伝えたりする場面で使います。",
    "alternative": "in the office",
    "contrast": "in the office はオフィスという物理的な場所に限定されますが、at work は場所を問わず勤務中全般に使えます。",
    "example": "Sorry I missed your call, I was still at work.",
    "translation": "電話に出られなくてごめん、まだ職場にいたんだ。",
    "reply": "No worries at all—just call me when you're free.",
    "replyJa": "全然大丈夫だよ、手が空いたときにかけ直して。",
    "related": [
      "at-home",
      "work-with"
    ]
  },
  "be-out": {
    "focus": "you're out",
    "note": "自宅や職場から離れて「外出している・出かけている」状態を表します。while I'm out のように「出かけたついでに」と用事を足す文脈や、外食時の習慣を話す場面で自然に使えます。",
    "alternative": "be away",
    "contrast": "be away は旅行や出張でしばらく留守にする響きが強く、ちょっとした外出や買い物中なら be out がぴったりです。",
    "example": "Can you grab some milk while you're out?",
    "translation": "出かけてるついでに牛乳買ってきてくれる？",
    "reply": "Sure thing, I'm passing by the grocery store anyway.",
    "replyJa": "いいよ、どっちみちスーパーの前を通るし。",
    "related": [
      "go-out",
      "at-work"
    ]
  },
  "brand-new": {
    "focus": "brand new",
    "note": "買ったばかりで一度も使われていない「ピカピカの新品」や、生まれたて・出たばかりの真新しさを強調する表現です。単なる new よりもワクワク感や新鮮さがぐっと際立ちます。",
    "alternative": "fresh",
    "contrast": "fresh は食べ物やアイデアの新鮮さに広く使われますが、製品や道具がまったくの新品だと強調するなら brand new です。",
    "example": "Check out my brand new running shoes!",
    "translation": "見てよ、新品のランニングシューズ！",
    "reply": "Whoa, those look super light—ready for a test run?",
    "replyJa": "おお、めちゃくちゃ軽そう！さっそく試し走りする？",
    "related": [
      "for-the-first-time",
      "first-time"
    ]
  },
  "by-the-time": {
    "focus": "By the time",
    "note": "後ろに主語と動詞を続け、「〜する頃にはもう」と、ある時点までに別のことが完了している状況を表します。料理の火の通り具合や、計画の進み具合を説明する場面でよく使われます。",
    "alternative": "when",
    "contrast": "when は「〜するとき」と同時点を指すのに対し、by the time はその時点にはすでに終わっている完了感が出ます。",
    "example": "By the time we got to the bakery, the croissants were gone.",
    "translation": "パン屋に着く頃には、クロワッサンは売り切れてたよ。",
    "reply": "Classic! We'll have to wake up earlier next weekend.",
    "replyJa": "あるあるだね！来週末はもっと早起きしないと。",
    "related": [
      "at-the-time",
      "right-after"
    ]
  },
  "for-a-second": {
    "focus": "for a second",
    "note": "文字通りの1秒ではなく、「ほんの一瞬・ちょっとの間」を表す口語表現です。名前をど忘れした瞬間や、映画に没入して現実を忘れる感覚など、ごく短い時間を軽く言うときに使えます。",
    "alternative": "briefly",
    "contrast": "briefly は「簡潔に・短時間」という少し硬い響きがあり、会話で「一瞬だけ」と気軽に言うなら for a second が自然です。",
    "example": "I completely forgot my own PIN for a second at the register.",
    "translation": "レジで一瞬だけ自分の暗証番号を完全にど忘れしちゃったよ。",
    "reply": "Haha, it happens to the best of us under pressure.",
    "replyJa": "はは、焦ってるときは誰にでもあるよ。",
    "related": [
      "for-a-while",
      "wait-a-minute"
    ]
  },
  "for-years": {
    "focus": "for years",
    "note": "具体的な年数を言わずに「何年もずっと」と長い期間を表す表現です。現在完了形や過去形と相性が良く、長年続けてきた趣味や仕事、変わらぬ習慣を語るときに重みが出ます。",
    "alternative": "for a long time",
    "contrast": "for a long time は数時間から数年まで幅広く使えますが、for years は年単位の確かな長さをはっきり示せます。",
    "example": "I've been following her cooking channel for years.",
    "translation": "彼女の料理チャンネル、何年もずっとフォローしてるんだ。",
    "reply": "Same! Her pasta recipes never miss.",
    "replyJa": "私も！あの人のパスタレシピは外れがないよね。",
    "related": [
      "over-the-years",
      "for-a-while"
    ]
  },
  "get-done": {
    "focus": "get done",
    "note": "やるべき作業やタスクを「やり終える・片付ける」という完了のニュアンスを表す口語表現です。get done -ing で「〜し終える」、get A done で「Aを済ませる」と柔軟に使えます。",
    "alternative": "finish",
    "contrast": "finish は普通に終える中立な響きですが、get done にはひと仕事片付けた達成感や勢いが加わります。",
    "example": "Once I get done with this report, I'm heading home.",
    "translation": "このレポートを終わらせたら、もう帰るよ。",
    "reply": "You've earned it—it's been a long day.",
    "replyJa": "お疲れさま、今日は本当に長い一日だったもんね。",
    "related": [
      "get-something-done",
      "be-done"
    ]
  },
  "go-well": {
    "focus": "go well",
    "note": "面接やプレゼン、計画などが「順調に進む・うまくいく」と表す表現です。否定の not going well で「うまくいっていない」と言うことも多く、結果や経過をさらっと報告するときに便利です。",
    "alternative": "work out",
    "contrast": "work out は試行錯誤の末に解決・成功する響きがあり、物事が滞りなく順調に進む様子には go well が合います。",
    "example": "Hey, how did your client presentation go? Did it go well?",
    "translation": "ねえ、クライアントへのプレゼンどうだった？うまくいった？",
    "reply": "Better than expected—they approved the whole proposal!",
    "replyJa": "思った以上だったよ、提案まるごと通ったんだ！",
    "related": [
      "go-wrong",
      "work-out"
    ]
  },
  "go-wrong": {
    "focus": "goes wrong",
    "note": "予定や仕組みが途中で狂ってトラブルになる場面で使う。人のミスを直接責めるより、何か手違いが起きたと状況を客観的に伝える響きがあり、原因説明や注意喚起にも向く。",
    "alternative": "fail",
    "contrast": "failは努力や機能そのものが失敗した強い響きになるが、go wrongは予期せぬ不具合や手違いに焦点がある。",
    "example": "If anything goes wrong with the projector, call me right away.",
    "translation": "プロジェクターに何か不具合があったら、すぐ呼んでね。",
    "reply": "Got it, I'll keep my fingers crossed during the presentation.",
    "replyJa": "了解、プレゼン中は何事も起きないよう祈ってるよ。",
    "related": [
      "go-well",
      "make-a-mistake"
    ]
  },
  "happen-to-do": {
    "focus": "happens to be",
    "note": "偶然そうだったと伝えるほか、相手の意外な一面や事実をさりげなく切り出すときにも便利。あえて「たまたま」を挟むことで、自慢や断定を和らげるクッションになる。",
    "alternative": "by chance",
    "contrast": "by chanceは純粋な偶然を強調する副詞句だが、happen to doはさりげない事実の提示や丁寧な前置きにも使える。",
    "example": "My neighbor happens to be a chef at that Italian place.",
    "translation": "うちの隣人、実はあのイタリアンのシェフなんだよね。",
    "reply": "No way, you must get the best dinner recommendations!",
    "replyJa": "うそ、絶対おいしいお店とか教えてもらえるじゃん！",
    "related": [
      "happen-to-someone",
      "in-fact"
    ]
  },
  "have-something-done": {
    "focus": "have the apartment cleaned",
    "note": "自分の手が及ばないところで何かを処理されたり、プロや他人に整えてもらったりする状況を表す。過去分詞を後ろに置く形が鍵で、ホテルのベッドメイクから書類の修正まで幅広い。",
    "alternative": "get something done",
    "contrast": "get something doneは自分で段取りして終わらせる響きが強く、haveは受け身やサービスを受けるニュアンスが出やすい。",
    "example": "It feels so nice to have the apartment cleaned before the weekend.",
    "translation": "週末前に部屋を掃除してもらうと、すごく気持ちいいね。",
    "reply": "Right? Now we can just relax on the couch all day.",
    "replyJa": "だよね！これで一日中ソファでのんびりできるよ。",
    "related": [
      "get-something-done",
      "have-someone-do"
    ]
  },
  "here-we-go": {
    "focus": "Here we go",
    "note": "いよいよ本番が始まる瞬間や、作業に取りかかるときの掛け声。ワクワクした前向きな気分だけでなく、ちょっとした緊張感をほぐして「よし、やるぞ」と踏み出す合図にもなる。",
    "alternative": "let's go",
    "contrast": "let's goは相手を誘って勢いよく進む感じだが、here we goは「さあ始まるぞ」と状況の切り替わりを味わう響き。",
    "example": "Okay, everyone's on the call. Here we go!",
    "translation": "よし、みんな通話に入ったね。さあ始めよう！",
    "reply": "Deep breath, you've got this presentation in the bag.",
    "replyJa": "深呼吸して、このプレゼン絶対うまくいくよ。",
    "related": [
      "lets-do",
      "okay-so"
    ]
  },
  "how-to-do": {
    "focus": "how to make",
    "note": "具体的な手順やコツを話題にするとき、動詞の目的語として名詞のかたまりのように使える便利な形。料理のレシピからツールの操作法まで、やり方を尋ねたり教えたりする場面で活躍する。",
    "alternative": "the way to do",
    "contrast": "the way to doは方法そのものを指す少し硬めの言い方で、how to doのほうが会話で手順を聞くときに自然。",
    "example": "Do you know how to make that crispy garlic rice?",
    "translation": "あのカリカリのガーリックライスの作り方知ってる？",
    "reply": "Sure, the secret is using cold leftover rice from yesterday.",
    "replyJa": "もちろん、コツは昨日の冷やご飯を使うことだよ。",
    "related": [
      "know-how-to-do",
      "a-way-to-do"
    ]
  },
  "id-say": {
    "focus": "I'd say",
    "note": "自分の見解や見積もりを述べるときに、言い切りを避けて少し控えめに出す表現。I thinkより「私ならこう評するかな」という客観的なニュアンスがあり、印象や割合を語るときに馴染む。",
    "alternative": "I think",
    "contrast": "I thinkは素直な意見の表明だが、I'd sayは「あえて言うなら」と一歩引いた柔らかい見積もりに聞こえる。",
    "example": "I'd say we're about eighty percent done with the packing.",
    "translation": "荷造りはだいたい8割くらい終わったかなって感じ。",
    "reply": "Nice, then we definitely have time for a quick coffee break.",
    "replyJa": "いいね、それならちょっとコーヒー休憩する時間はありそう。",
    "related": [
      "i-would-say",
      "i-think"
    ]
  },
  "in-here": {
    "focus": "in here",
    "note": "話し手が今いる部屋や空間の内側を指して「ここ」と伝える言い方。ただのhereよりも、壁や屋根に囲まれた場所の空気感や、箱・店の中身を意識しているときに自然に出てくる。",
    "alternative": "inside",
    "contrast": "insideは外との対比で内側を説明する響きだが、in hereは今まさに自分がいる空間の臨場感が強い。",
    "example": "Whoa, it's freezing in here! Did someone crank up the AC?",
    "translation": "うわ、ここめっちゃ寒い！誰か冷房ガンガンにした？",
    "reply": "Sorry, that was me. I'll turn it down a bit.",
    "replyJa": "ごめん、私だ。ちょっと弱めるね。",
    "related": [
      "right-here",
      "over-here"
    ]
  },
  "let-me-think": {
    "focus": "Let me think",
    "note": "質問にすぐ答えられないとき、黙り込まずに思考中のサインを出す定番のつなぎ言葉。記憶をたどったり選択肢を比べたりするときに挟むと、会話のテンポを崩さず自然に間を取れる。",
    "alternative": "let's see",
    "contrast": "let's seeは「えーっと、どれどれ」と軽く確認する響きで、let me thinkはしっかり頭を働かせる感じが出る。",
    "example": "Where did we eat after the concert? Let me think.",
    "translation": "コンサートのあとどこで食べたっけ？ちょっと考えさせて。",
    "reply": "Take your time, it was that tiny ramen shop by the station.",
    "replyJa": "ゆっくりでいいよ、駅前のちっちゃいラーメン屋だったじゃん。",
    "related": [
      "lets-see",
      "let-me-do"
    ]
  },
  "living-room": {
    "focus": "living room",
    "note": "家族や友人が集まってくつろぐ家の中心的な部屋を指す。掃除や模様替え、ソファで映画を見るといった日常の話題でそのまま使え、日本語のリビングより「居間」の実態に近い。",
    "alternative": "lounge",
    "contrast": "loungeはホテルや空港の待合室、あるいは少ししゃれたくつろぎ空間の響きがあり、家庭の居間ならliving roomが自然。",
    "example": "I'm finally decluttering the living room this afternoon.",
    "translation": "今日の午後こそリビングを片付けるつもりなんだ。",
    "reply": "Good luck, let me know if you find my missing charger!",
    "replyJa": "がんばって、なくした充電器が見つかったら教えて！",
    "related": [
      "at-home",
      "clean-up"
    ]
  },
  "no-matter-what": {
    "focus": "No matter what",
    "note": "どんな条件や障害があっても結論は変わらないと強調したいときに使う。後ろに節を続けることも、文末にポンと置いて「何があっても」と強い意志を示すこともできる。",
    "alternative": "regardless of",
    "contrast": "regardless ofは書き言葉寄りで冷静な響きだが、no matter whatは会話で強い決意や譲れない姿勢が伝わる。",
    "example": "No matter what happens tomorrow, we're grabbing celebratory tacos.",
    "translation": "明日何が起きても、お祝いのタコス食べに行こうね。",
    "reply": "Deal! That's the kind of motivation I need right now.",
    "replyJa": "決定！今の私に一番必要なモチベーションだわ。",
    "related": [
      "even-if",
      "whatever-it-is"
    ]
  },
  "not-yet": {
    "focus": "Not yet",
    "note": "予定していることや期待されていることが現時点では終わっていないと伝える言い方。単独で「まだだよ」と返事することも、完了形の文末にyetを置いて「まだ〜していない」と言うこともできる。",
    "alternative": "still not",
    "contrast": "still notは「いまだに〜ない」と焦れったさや不満が混ざりやすいが、not yetは今後やる前提のフラットな返答になる。",
    "example": "Have you booked our train tickets for Kyoto? Not yet?",
    "translation": "京都行きの電車のチケット予約した？まだ？",
    "reply": "Not yet, I'm waiting for Sam to confirm his arrival time.",
    "replyJa": "まだなんだ、サムの到着時間の連絡待ちでさ。",
    "related": [
      "so-far",
      "no-longer"
    ]
  },
  "nothing-but": {
    "focus": "nothing but",
    "note": "「それ以外のものは何もない」と極端に絞り込んで強調する表現。相手への純粋な願いを語るときにも、逆に「文句ばかり」のようにうんざりした気持ちを表すときにも効く。",
    "alternative": "only",
    "contrast": "onlyは事実を淡々と限定するだけだが、nothing butは「それオンリー！」という感情のこもった強調になる。",
    "example": "Ever since we adopted that puppy, it's been nothing but chaos.",
    "translation": "あの子犬を迎えてから、もう毎日ドタバタばっかりだよ。",
    "reply": "Cute chaos though, right? Send me a photo!",
    "replyJa": "でも可愛いドタバタでしょ？写真送ってよ！",
    "related": [
      "not-even",
      "no-one"
    ]
  },
  "okay-so": {
    "focus": "Okay, so",
    "note": "話を本題へ切り替えたり、説明の次のステップへ進んだりするときの口語的な合図。聞き手の注意をスッと集められるので、エピソードを語り始めるときや会議の仕切り直しに重宝する。",
    "alternative": "alright then",
    "contrast": "alright thenは一区切りつけて行動に移る響きが強いが、okay soはこれから話や説明を展開していく導入に向く。",
    "example": "Okay, so the first thing we need to decide is the venue.",
    "translation": "ええと、それで最初に決めないといけないのが会場なんだ。",
    "reply": "Let's pick somewhere close to the station so everyone can make it.",
    "replyJa": "みんな来やすいように、駅から近いところにしようよ。",
    "related": [
      "so-then",
      "and-so"
    ]
  },
  "over-the-years": {
    "focus": "over the years",
    "note": "数年から十数年の長いスパンで、じわじわと起きた変化や積み重ねを振り返るときに使う。単なる期間の指定ではなく、時間の経過に伴う成長や移り変わりを噛みしめる響きがある。",
    "alternative": "for years",
    "contrast": "for yearsは同じ状態が長年続いている感じだが、over the yearsはその間に少しずつ変化してきたニュアンスが強い。",
    "example": "This neighborhood has changed so much over the years.",
    "translation": "この辺りも長年の間にずいぶん変わったね。",
    "reply": "I know, I still miss that old bakery on the corner.",
    "replyJa": "ほんとだね、角にあった古いパン屋さんが今でも懐かしいよ。",
    "related": [
      "for-years",
      "along-the-way"
    ]
  },
  "right-after": {
    "focus": "right after",
    "note": "ある出来事が終わったすぐ直後に別のことが起きる、時間的な近さを強調する言い方。rightを足すことで「間髪入れずに」というスピード感が出て、予定や出来事の順番がくっきり伝わる。",
    "alternative": "immediately after",
    "contrast": "immediately afterはニュースや文書向けの硬い響きだが、right afterは日常会話でテンポよく直後を表せる。",
    "example": "Let's grab lunch right after the morning meeting wraps up.",
    "translation": "午前の会議が終わったら、すぐお昼食べに行こうよ。",
    "reply": "Sounds great, I'm already starving just thinking about it.",
    "replyJa": "いいね、考えただけでもうお腹すいてきた。",
    "related": [
      "after-that",
      "right-away"
    ]
  },
  "see-if": {
    "focus": "see if",
    "note": "実際に試したり確認したりして、うまくいくか・本当かどうかを確かめる場面で使う。checkより気負わない響きがあり、「ちょっと見てみるよ」と軽く様子を探るときにぴったり。",
    "alternative": "check if",
    "contrast": "check ifは事実や条件をきっちり確認する印象だが、see ifは「どうなるか試してみる・様子を見る」と柔らかい。",
    "example": "I'll call the restaurant to see if they have a table for four.",
    "translation": "4人席が空いてるか、レストランに電話して聞いてみるね。",
    "reply": "Thanks! Ask if we can sit on the patio if it's not too windy.",
    "replyJa": "ありがとう！風が強くなければテラス席にできるかも聞いてみて。",
    "related": [
      "find-out",
      "whether-or-not"
    ]
  },
  "start-by-doing": {
    "focus": "start by listing",
    "note": "何か大きな作業や会話に入るとき、最初の一歩を具体的に示す表現。後ろは動名詞（-ing）になるのがポイントで、面接の自己紹介や手順の説明をスマートに案内できる。",
    "alternative": "begin with",
    "contrast": "begin withの後ろには名詞が来るのが基本だが、start by doingは「〜する」という具体的な動作を最初の一歩に置ける。",
    "example": "Let's start by listing all the tasks we need to finish today.",
    "translation": "まずは今日終わらせなきゃいけないタスクを全部書き出すところから始めよう。",
    "reply": "Good call, seeing everything on paper always calms me down.",
    "replyJa": "いいね、紙に書き出して見える化すると落ち着くんだよね。",
    "related": [
      "start-with",
      "start-doing"
    ]
  },
  "thats-what": {
    "focus": "that's what",
    "note": "直前に出た話や相手の言葉を受けて、「まさにそれが〜なんだよ」と核心を指し示す言い方。文頭で強く受けることで、納得感や共感、あるいは「そういうものだよ」という割り切りが伝わる。",
    "alternative": "that's why",
    "contrast": "that's whyは「だから〜なんだ」と理由と結果をつなぐが、that's whatは「それこそが〜するもの・ことだ」と本質を指す。",
    "example": "He always double-checks the numbers, and that's what makes him reliable.",
    "translation": "彼いつも数字を二重チェックするし、そこが信頼できるところなんだよね。",
    "reply": "Totally, I'd trust him with any spreadsheet.",
    "replyJa": "ほんとそれ、彼にならどんなスプレッドシートも任せられるよ。",
    "related": [
      "thats-why",
      "thats-it"
    ]
  },
  "the-point-is": {
    "focus": "The point is",
    "note": "話が長くなったり細かい議論に逸れたりしたとき、一番伝えたい核心へ引き戻す決めフレーズ。会話ではtheを省いてPoint is...と切り出すことも多く、説得力のあるまとめになる。",
    "alternative": "basically",
    "contrast": "basicallyは全体をざっくり要約する軽い響きだが、the point isは「ここが一番大事」と核心を突きつける強さがある。",
    "example": "The point is, we don't have enough time to redesign the whole page.",
    "translation": "要は、ページ全体をデザインし直す時間がないってことなんだよ。",
    "reply": "Fair enough, let's just fix the header for now.",
    "replyJa": "なるほどね、じゃあとりあえずヘッダーだけ直そう。",
    "related": [
      "long-story-short",
      "in-the-end"
    ]
  },
  "this-way": {
    "focus": "this way",
    "note": "目の前でやり方を見せたり、具体的な例を挙げたりしながら「こういう風に」と指し示す言い方。方法だけでなく道案内で「こちらへ」と言うときにも使え、身振りと相性がいい。",
    "alternative": "like this",
    "contrast": "like thisは目の前の動作や見た目をそのまま真似てほしい感じだが、this wayは手順や仕組み全般のやり方にも広く使える。",
    "example": "If you fold the shirt this way, it won't wrinkle in your suitcase.",
    "translation": "シャツをこうやって畳むと、スーツケースの中でシワにならないよ。",
    "reply": "Oh, that's way neater than my usual roll-and-pray method.",
    "replyJa": "おお、いつもの丸めて祈る方式よりずっときれいじゃん。",
    "related": [
      "that-way",
      "a-way-to-do"
    ]
  },
  "type-of": {
    "focus": "type of",
    "note": "物事をカテゴリーや傾向で分類するときに使う。kind ofより少しだけ「型・分類」を意識した響きがあり、新しい形式のコンテンツや旅行のスタイルなどを説明する場面に馴染む。",
    "alternative": "kind of",
    "contrast": "kind ofは会話で幅広く「〜みたいな」とぼかすときにも使うが、type ofは特徴や分類をはっきり分ける響きがある。",
    "example": "What type of music do you usually listen to while working?",
    "translation": "仕事中って普段どんなタイプの音楽聴いてるの？",
    "reply": "Mostly lo-fi beats, anything with lyrics distracts me.",
    "replyJa": "だいたいローファイかな、歌詞があると気が散っちゃうんだよね。",
    "related": [
      "what-kind-of",
      "kind-of"
    ]
  },
  "whether-or-not": {
    "focus": "whether or not",
    "note": "「そうなのか、そうでないのか」という二択の迷いや不確かさをはっきり示す言い方。ifでも代用できる場面はあるが、or notを添えることで両方の可能性を天秤にかけているニュアンスが強まる。",
    "alternative": "if",
    "contrast": "ifは会話で気軽に「〜かどうか」を表せるが、whether or notは二つの選択肢を対等に比べている感じが出る。",
    "example": "I can't decide whether or not to bring my laptop on this trip.",
    "translation": "今回の旅行にノートPCを持っていくかどうか迷ってるんだよね。",
    "reply": "Leave it behind! You deserve a real break from work.",
    "replyJa": "置いていきなよ！たまには仕事から完全に離れないと。",
    "related": [
      "see-if",
      "even-if"
    ]
  },
  "which-is-why": {
    "focus": "which is why",
    "note": "直前に述べた事情や原因を丸ごと受けて、「そういうわけで〜なんだ」と結果へ自然につなぐ表現。会話の流れを止めずに理由と結論を1文で結びつけられるので、説明に説得力が出る。",
    "alternative": "so",
    "contrast": "soは単純に原因と結果をつなぐ軽い接続詞だが、which is whyは前の事実が決め手になっている因果関係を強調する。",
    "example": "The Wi-Fi keeps dropping out here, which is why I moved to a cafe.",
    "translation": "ここのWi-Fiすぐ切れるから、それでカフェに移動したんだよ。",
    "reply": "Smart move, plus you get an excuse to order a latte.",
    "replyJa": "ナイス判断、ついでにラテ頼む口実にもなるしね。",
    "related": [
      "thats-why",
      "and-so"
    ]
  },
  "work-together": {
    "focus": "work together",
    "note": "同じ目標に向けて力を合わせたり、息を合わせて動いたりする場面で使う。仕事のプロジェクトからゲームのチームプレイまで、お互いの役割をかみ合わせる前向きな響きがある。",
    "alternative": "collaborate",
    "contrast": "collaborateはビジネスや制作現場での専門的な協業の響きがあり、work togetherのほうが日常的で親しみやすい。",
    "example": "If we work together on the slides, we can finish before five.",
    "translation": "スライド作りを一緒に進めれば、5時前に終わらせられるよ。",
    "reply": "Count me in, I'll handle the charts if you write the copy.",
    "replyJa": "乗った！文章書いてくれるなら、グラフは私が作るよ。",
    "related": [
      "work-well-with",
      "work-with"
    ]
  },
  "a-little-bit-of": {
    "focus": "a little bit of",
    "note": "後ろに数えられない名詞などを置いて、「ほんの少しの〜」と控えめな量や度合いを表す。a bit ofより少し柔らかく親しみやすい響きで、天気のニュアンスや気分の変化にも自然に使える。",
    "alternative": "a bit of",
    "contrast": "a bit ofはより簡潔でテンポよく「少しの」と伝えるが、a little bit ofは「ほんのちょっと」と丸みが出る。",
    "example": "We just need a little bit of luck to beat the rain.",
    "translation": "雨に降られずに帰るには、あとちょっと運があればいいんだけどね。",
    "reply": "Well, I brought an umbrella just in case, so we're covered.",
    "replyJa": "まあ念のため傘持ってきたから、大丈夫だよ。",
    "related": [
      "a-bit-of",
      "a-little-bit"
    ]
  },
  "be-grateful-for": {
    "focus": "I'm really grateful for",
    "note": "相手の親切や恵まれた状況に対して、心の底からありがたいと感じる気持ちを表す。thankfulより少し深く、当たり前のことや日々の小さな幸せを噛みしめる落ち着いた響きがある。",
    "alternative": "be thankful for",
    "contrast": "be thankful forは災難を免れた安堵感にも使えるが、be grateful forは人や状況への深い感謝の気持ちが中心。",
    "example": "I'm really grateful for all the help you gave me this week.",
    "translation": "今週はいろいろ助けてくれて、本当に感謝してるよ。",
    "reply": "Anytime! You'd do the exact same thing for me.",
    "replyJa": "いつでも言って！逆の立場なら絶対同じことしてくれるでしょ。",
    "related": [
      "thank-you-so-much",
      "thank-you-for"
    ]
  },
  "come-down": {
    "focus": "come down",
    "note": "高いところにある壁や建物、雪などが重力に従ってドッと落ちてくるイメージ。物理的に崩壊する場面で使われ、ただ落ちるだけでなく「上から下へ一気に崩れてくる」迫力が伝わる。",
    "alternative": "collapse",
    "contrast": "collapseは構造が内側から崩れ落ちる硬めの語だが、come downは上から下へ落ちてくる動きを視覚的に表す。",
    "example": "Parts of the old stone wall started to come down during the storm.",
    "translation": "嵐のせいで古い石垣の一部が崩れ落ちてきたんだって。",
    "reply": "Yikes, I hope nobody was walking near it when that happened.",
    "replyJa": "うわ、そのとき近くに誰も歩いてなかったといいけど。",
    "related": [
      "go-down",
      "come-out-of"
    ]
  },
  "freak-out": {
    "focus": "freak out",
    "note": "予想外の出来事に動揺してパニックになったり、感情が爆発して大騒ぎしたりする口語表現。怖いときや焦ったときだけでなく、うれしすぎてテンションが振り切れる場面でも使われる。",
    "alternative": "panic",
    "contrast": "panicは恐怖や緊急事態で慌てる場面に限られるが、freak outは怒りや大興奮で取り乱すときにもカジュアルに使える。",
    "example": "Don't freak out, but I think I left the stove on.",
    "translation": "パニックにならないでね、でもコンロつけっぱなしかも。",
    "reply": "That's literally the worst sentence to start with \"don't freak out\"!",
    "replyJa": "「パニックにならないで」で始める文として最悪なんだけど！",
    "related": [
      "calm-down",
      "stay-calm"
    ]
  },
  "get-lost": {
    "focus": "get lost",
    "note": "地理的に道に迷うだけでなく、難しい説明や手順の途中で「今どこにいるのかわからなくなる」状態にも使う。会話で相手についていけなくなったとき、素直に迷子になったと伝えられる。",
    "alternative": "be confused",
    "contrast": "be confusedは頭が混乱している状態全般を指すが、get lostは道筋や話の流れを見失って迷子になる感覚が強い。",
    "example": "I always get lost in this station—there are way too many exits.",
    "translation": "この駅いつも迷うんだよね、出口が多すぎるよ。",
    "reply": "Just follow the yellow signs for the west gate, you'll be fine.",
    "replyJa": "西口の黄色い案内表示についていけば大丈夫だよ。",
    "related": [
      "be-lost",
      "figure-out"
    ]
  },
  "get-on": {
    "focus": "get on",
    "note": "飛行機や電車、バスなど、歩いて乗り込める大型の乗り物に乗るときの定番表現。車のようにかがんで入り込む乗り物にはget inを使うため、乗り物のサイズ感で使い分けるのがコツ。",
    "alternative": "board",
    "contrast": "boardは空港のアナウンスや案内表示で使うフォーマルな響きだが、get onは旅行中の会話で一番自然な言い方。",
    "example": "Let's grab a quick snack before we get on the plane.",
    "translation": "飛行機に乗る前に、ちょっと軽食でも買っておこうよ。",
    "reply": "Good idea, airline pretzels never really fill me up.",
    "replyJa": "いいね、機内のプレッツェルだけじゃ全然足りないしね。",
    "related": [
      "get-off",
      "get-in"
    ]
  },
  "hang-out": {
    "focus": "hang out",
    "note": "特別な予定を立てず、友達とのんびり時間を過ごすときに使う気さくな表現です。カフェでおしゃべりしたり家で映画を観たりする場面にぴったりで、相手を気軽に誘うときにも重宝します。",
    "alternative": "spend time together",
    "contrast": "spend time togetherは家族や恋人との少し丁寧な表現にも合いますが、hang outは友達同士の気軽な集まりに響きます。",
    "example": "Do you want to hang out after work today?",
    "translation": "今日、仕事終わりにちょっと遊ばない？",
    "reply": "Sure, let's grab some coffee and catch up.",
    "replyJa": "いいよ、コーヒーでも飲みながら近況報告しよう。",
    "related": [
      "spend-time",
      "go-out"
    ]
  },
  "in-ones-mind": {
    "focus": "In my mind",
    "note": "自分の頭の中にあるイメージや、個人的な基準・考え方を示す表現です。文頭に置いて「私の中では〜という感覚だ」と前置きしたり、文末に添えて主観的な見方であることをやわらかく伝えたりします。",
    "alternative": "in my opinion",
    "contrast": "in my opinionは議論などで意見を述べる硬めの響きですが、in my mindは個人的な感覚や思い込みを語るニュアンスです。",
    "example": "In my mind, Sunday is strictly for resting.",
    "translation": "私の中では、日曜日は完全に休む日なんだよね。",
    "reply": "Tell that to my pile of laundry.",
    "replyJa": "それをうちの山積みの洗濯物に言ってやってよ。",
    "related": [
      "i-think",
      "i-feel-like"
    ]
  },
  "make-up": {
    "focus": "make up",
    "note": "話やルールをゼロから作り上げる場面と、複数の要素が集まって全体の割合を構成する場面の両方で使われます。受け身のbe made upで「誰かが創作したもの」と表す形も会話でよく見かけます。",
    "alternative": "invent",
    "contrast": "inventは新しい道具や仕組みを発明するニュアンスが強く、make upは言い訳や物語をでっち上げたり全体を構成したりするときに使います。",
    "example": "Students make up half of the audience tonight.",
    "translation": "今夜の観客の半分は学生なんだって。",
    "reply": "No wonder the energy in here is so high.",
    "replyJa": "どうりで会場の熱気がすごいわけだ。",
    "related": [
      "part-of",
      "come-up-with"
    ]
  },
  "meet-with": {
    "focus": "meet with",
    "note": "仕事の打ち合わせや面談など、明確な目的を持って誰かと会うときに使う表現です。偶然ばったり会うのではなく、事前に予定を組んで話し合うニュアンスがあるため、職場やビジネスの場面で自然になじみます。",
    "alternative": "meet",
    "contrast": "meetは初対面の挨拶や待ち合わせ全般に使えますが、meet withは話し合いや相談を目的とした改まった面談の響きになります。",
    "example": "I have to meet with my manager at three.",
    "translation": "3時にマネージャーと面談があるんだ。",
    "reply": "Hope it's about that promotion you wanted.",
    "replyJa": "希望してた昇進の話だといいね。",
    "related": [
      "speak-to",
      "have-a-conversation"
    ]
  },
  "mess-with": {
    "focus": "messing with",
    "note": "相手を冗談半分でからかったり、わざと困らせて反応を楽しんだりするときに使います。親しい間柄での軽い冗談にも、相手が本気か冗談か測りかねて「からかってるの？」と確かめる場面にも合います。",
    "alternative": "tease",
    "contrast": "teaseは軽く冷やかす可愛らしい響きもありますが、mess withは少しいたずらっぽく、ときには相手をいら立たせるニュアンスも含みます。",
    "example": "Are you messing with me, or did you really win?",
    "translation": "からかってるの？ それとも本当に当たったの？",
    "reply": "Look at the ticket yourself if you don't believe me.",
    "replyJa": "信じないなら自分の目でチケット見てみなよ。",
    "related": [
      "are-you-kidding-me",
      "laugh-at"
    ]
  },
  "on-ones-own": {
    "focus": "on your own",
    "note": "誰の手も借りずに自分の力でやり遂げたときや、同伴者なしで単独行動するときに使う表現です。自立して行動する前向きなニュアンスがあり、食事や旅行を一人で楽しむ場面でも自然に使えます。",
    "alternative": "by oneself",
    "contrast": "by oneselfは「そばに誰もいない孤独な状態」に焦点が当たりやすく、on one's ownは「自分の力で自立して」という響きが強めです。",
    "example": "Did you fix the leaky sink on your own?",
    "translation": "水漏れしてたシンク、自分で直したの？",
    "reply": "Yeah, a ten-minute video saved me a plumber bill.",
    "replyJa": "うん、10分の動画のおかげで業者代が浮いたよ。",
    "related": [
      "by-oneself",
      "ones-own"
    ]
  },
  "point-out": {
    "focus": "pointing out",
    "note": "相手が見落としている事実や間違い、注目してほしい点に意識を向けさせるときに使います。人前でミスを突く場面だけでなく、解説中に「ここで注目したいのは〜」と話題を絞るときにも便利です。",
    "alternative": "mention",
    "contrast": "mentionは会話の流れで軽く触れるだけですが、point outは相手が気づくように特定の点をはっきり示すニュアンスがあります。",
    "example": "Thanks for pointing out that typo before I sent it.",
    "translation": "送る前に誤字を指摘してくれてありがとう。",
    "reply": "Anytime, my eyes just jumped straight to it.",
    "replyJa": "どういたしまして、たまたま目に入っただけだよ。",
    "related": [
      "pay-attention",
      "pay-attention-to"
    ]
  },
  "put-down": {
    "focus": "Put that heavy box down",
    "note": "手に持っている物をテーブルや床などの平面にそっと置く動作を表します。壊れやすい物や危険な物を相手から離すよう促す場面で「まずそれを置いて」と指示するときにもはっきり伝わります。",
    "alternative": "set down",
    "contrast": "set downは丁寧にそっと置く少し上品な響きがあり、put downは日常のあらゆる場面で気兼ねなく使える標準的な言い方です。",
    "example": "Put that heavy box down before you hurt your back.",
    "translation": "腰を痛める前に、その重い箱を下に置きなよ。",
    "reply": "Good call, I didn't realize how heavy it was.",
    "replyJa": "そうだね、こんなに重いとは思わなかったよ。",
    "related": [
      "pick-up",
      "put-in"
    ]
  },
  "put-out": {
    "focus": "puts out",
    "note": "相手からの性的な誘いに応じることを指す、かなりくだけたスラングです。ドラマやコメディの軽口で登場することがありますが、相手を軽く見る失礼な響きになりやすいため、使う相手や場面には注意が必要です。",
    "alternative": "sleep with someone",
    "contrast": "sleep with someoneは性的な関係を持つこと全般をやや婉曲に表しますが、put outは「誘いに応じるかどうか」に焦点を当てた俗語です。",
    "example": "That movie joke about who puts out felt pretty dated.",
    "translation": "あの映画の「誰がすぐ応じるか」ってジョーク、だいぶ古く感じたな。",
    "reply": "Yeah, early 2000s comedies were full of lines like that.",
    "replyJa": "たしかに、2000年代初頭のコメディはああいうセリフだらけだったよね。",
    "related": []
  },
  "rely-on": {
    "focus": "rely on",
    "note": "相手や仕組みを信頼して助けを任せたり、それがなければ成り立たないほど支えにしたりするときに使います。ビジネスで特定の収益源に依存している状況から、人への信頼を語る場面まで幅広く使えます。",
    "alternative": "depend on",
    "contrast": "depend onは条件次第で変わる「〜次第だ」の意味でも使いますが、rely onは相手を信じて頼りにするニュアンスがより強く出ます。",
    "example": "We can always rely on Ken to stay calm in a crisis.",
    "translation": "危機のときでも、ケンなら絶対冷静でいてくれるって頼りになるよ。",
    "reply": "True, he never panics even when the server crashes.",
    "replyJa": "ほんと、サーバーが落ちても全然慌てないもんね。",
    "related": [
      "depend-on",
      "believe-in"
    ]
  },
  "shut-down": {
    "focus": "shuts down",
    "note": "機械やシステムの電源を完全に落とすほか、店や施設を閉鎖する、あるいは頭が疲れて思考を止めるといった比喩的な場面でも使います。動きを完全に止める力強い響きがあります。",
    "alternative": "turn off",
    "contrast": "turn offはスイッチを軽く消す日常的な動作ですが、shut downはシステム全体や営業を完全に停止させる大がかりな響きになります。",
    "example": "My brain completely shuts down after nine at night.",
    "translation": "夜9時を過ぎると、頭が完全に働かなくなるんだよね。",
    "reply": "Same here, that's why I never answer emails late.",
    "replyJa": "わかる、だから遅い時間にメールは返さないことにしてるよ。",
    "related": [
      "turn-on",
      "stop-doing"
    ]
  },
  "speak-to": {
    "focus": "speak to",
    "note": "誰かに向かって言葉をかけたり、少し改まって話をしたりするときに使います。上司や客に「少しお話よろしいでしょうか」と切り出す丁寧な場面のほか、自分自身に優しく語りかける表現にも合います。",
    "alternative": "talk to",
    "contrast": "talk toは普段の気さくな会話に向きますが、speak toはやや丁寧で改まった響きがあり、仕事や礼儀正しい場面で好まれます。",
    "example": "Excuse me, may I speak to the store manager?",
    "translation": "すみません、店長さんとお話しできますか？",
    "reply": "Of course, I'll let her know you're here right away.",
    "replyJa": "かしこまりました、すぐにお呼びいたします。",
    "related": [
      "talk-to",
      "meet-with"
    ]
  },
  "start-out": {
    "focus": "started out",
    "note": "仕事や趣味、プロジェクトなどの「最初の段階」を振り返ったり、初心者の出発点を語ったりするときに使います。その後の成長や変化と対比させて「最初はこうだった」と話す流れによく合います。",
    "alternative": "begin",
    "contrast": "beginは単に物事が始まる瞬間を指しますが、start outは「最初のうちは〜という状態でスタートする」という経過のニュアンスを含みます。",
    "example": "When I first started out, I had no idea how to edit video.",
    "translation": "始めたばかりの頃は、動画編集のやり方なんて全然わからなかったよ。",
    "reply": "Look at you now, your channel just hit ten thousand.",
    "replyJa": "今を見てみなよ、チャンネルもう1万人突破したじゃないか。",
    "related": [
      "start-doing",
      "start-by-doing"
    ]
  },
  "take-over": {
    "focus": "take over",
    "note": "企業や地域、仕事の主導権を別の誰かが引き継いだり、力で奪って支配したりするときに使います。ビジネスでの買収や引き継ぎのほか、感情や流行が場を席巻するような場面でも使われる表現です。",
    "alternative": "take control of",
    "contrast": "take control ofは状況を制御下に置く客観的な表現ですが、take overは前の持ち主から取って代わるニュアンスがはっきり出ます。",
    "example": "A huge chain is going to take over that old bookstore.",
    "translation": "あの古い本屋さん、大手チェーンに買収されるらしいよ。",
    "reply": "That's a shame, I loved the quirky local vibe there.",
    "replyJa": "それは残念だな、あの地元ならではの雰囲気が好きだったのに。",
    "related": [
      "bring-in",
      "shut-down"
    ]
  },
  "throw-away": {
    "focus": "throw away",
    "note": "不要になった物をゴミ箱に捨てる具体的な動作から、古い思い込みやチャンスを手放す比喩的な場面まで広く使えます。動詞とawayの間に代名詞を挟んでthrow it awayとする語順が自然です。",
    "alternative": "get rid of",
    "contrast": "get rid ofは邪魔な物をどうにか処分する広い意味ですが、throw awayはゴミとして物理的に捨てるイメージが強く残ります。",
    "example": "Don't throw away that receipt, we might need to return it.",
    "translation": "そのレシート捨てないで、返品するかもしれないから。",
    "reply": "Good catch, I was just about to toss it.",
    "replyJa": "危ない、ちょうどゴミ箱に入れようとしてたところだよ。",
    "related": [
      "get-rid-of",
      "take-out"
    ]
  },
  "throw-in": {
    "focus": "threw in",
    "note": "料理で具材をさっと加えたり、箱に物を無造作に放り込んだりするときに使う気さくな表現です。きっちり計量するよりも「ついでにこれも足しておこう」と気楽に加えるニュアンスが伝わります。",
    "alternative": "add in",
    "contrast": "add inは手順に沿って材料や要素を加える標準的な響きですが、throw inは手早くざっくり放り込むカジュアルな感覚が出ます。",
    "example": "I just threw in some spinach and garlic to finish the soup.",
    "translation": "仕上げにほうれん草とにんにくをさっとスープに入れただけだよ。",
    "reply": "Smells amazing, no wonder dinner is ready so fast.",
    "replyJa": "すごくいい匂い、どうりで夕飯ができるのが早いわけだ。",
    "related": [
      "add-in",
      "put-in"
    ]
  },
  "turn-around": {
    "focus": "turned around",
    "note": "体の向きをぐるっと変えて後ろを振り返るときに使う基本表現です。後ろから声をかけられたときや、誰かに「後ろを見て」と促す場面で、そのまま命令文のTurn around.としてもよく使われます。",
    "alternative": "look back",
    "contrast": "look backは首だけ後ろに向ける動作や過去を思い返す意味にも使いますが、turn aroundは体ごと反対向きに回転する動きを指します。",
    "example": "I heard someone call my name, so I turned around.",
    "translation": "誰かに名前を呼ばれた気がして、振り返ったんだ。",
    "reply": "And let me guess, nobody was even there?",
    "replyJa": "で、当てようか、誰もいなかったんでしょ？",
    "related": [
      "look-at",
      "walk-away"
    ]
  },
  "walk-away": {
    "focus": "walk away",
    "note": "その場から歩いて離れる物理的な動きだけでなく、もめ事や不利な取引から潔く手を引く場面でも使います。怒ったまま立ち去るなど、後ろに形容詞を添えて立ち去り方の様子を描くこともできます。",
    "alternative": "leave",
    "contrast": "leaveは単に場所を後にする中立的な言葉ですが、walk awayは問題や相手から距離を取って立ち去る意志がにじみます。",
    "example": "Sometimes it's better to walk away than keep arguing.",
    "translation": "言い合いを続けるより、その場から離れた方がいいこともあるよ。",
    "reply": "You're right, I'll cool off and talk to him tomorrow.",
    "replyJa": "そうだね、頭を冷やして明日また話してみるよ。",
    "related": [
      "walk-around",
      "get-out"
    ]
  },
  "be-honest": {
    "focus": "be honest",
    "note": "隠し事や建前をやめて本音を話す姿勢を表す表現です。I'll be honestと前置きして厳しい現実や本心を打ち明けたり、相手に「今は正直に話してほしい」と促したりする場面で自然に使えます。",
    "alternative": "tell the truth",
    "contrast": "tell the truthは嘘をつかず事実を述べることに重きがありますが、be honestは建前を外して率直な気持ちを表す響きが強めです。",
    "example": "I'll be honest, this project has been tougher than I expected.",
    "translation": "正直に言うと、この案件は思ってたよりずっと大変だったよ。",
    "reply": "I'm glad you said it, I've been feeling the exact same way.",
    "replyJa": "言ってくれてよかった、私もまったく同じように感じてたんだ。",
    "related": [
      "to-be-honest",
      "in-ones-mind"
    ]
  },
  "as-if": {
    "focus": "as if",
    "note": "実際の出来事や感覚を、別のイメージにたとえて生き生きと描写するときに使う接続表現です。後ろに主語と動詞を続け、現実とは違うけれど「まるで〜みたいだ」と感じる臨場感を伝えられます。",
    "alternative": "like",
    "contrast": "likeは会話で気軽に使えるくだけた表現ですが、as ifは物語の描写や少し改まった語りでも映える、情景が浮かびやすい言い方です。",
    "example": "He spoke as if he had known everyone in the room for years.",
    "translation": "彼、その場にいた全員と何年も知り合いだったかのように話してたよ。",
    "reply": "That's classic Tom, he makes friends in five seconds.",
    "replyJa": "トムらしいな、5秒で誰とでも仲良くなるからね。",
    "related": [
      "its-like",
      "almost-like"
    ]
  },
  "be-lost": {
    "focus": "I'm a bit lost",
    "note": "今いる場所や目的地への行き方がわからなくなった状態を表します。道に迷ったときだけでなく、話の流れについていけなくなったときにも使えるため、少し困った様子をやわらかく伝えたい場面に便利です。",
    "alternative": "get lost",
    "contrast": "get lostは道に迷う「変化」を表し、命令文だと「あっちへ行け」の強い意味になりますが、be lostは迷っている今の「状態」を穏やかに伝えます。",
    "example": "Excuse me, I think I'm a bit lost. Is the station near here?",
    "translation": "すみません、ちょっと道に迷ったみたいで。駅はこの近くですか？",
    "reply": "You're super close, just take a left at the bakery.",
    "replyJa": "すぐそこですよ、パン屋さんの角を左に曲がるだけです。",
    "related": [
      "get-lost",
      "excuse-me"
    ]
  },
  "forget-to-do": {
    "focus": "forgot to bring",
    "note": "やるべきだった行動をうっかり忘れて実行しなかったときに使います。後ろに動詞の原形を置くのがポイントで、薬の飲み忘れや連絡し忘れなど、日常のちょっとした失敗を報告する場面で自然に出ます。",
    "alternative": "miss doing",
    "contrast": "missは機会を逃したり欠席したりする響きですが、forget to doは頭から抜けていて実行できなかったことに焦点が当たります。",
    "example": "Oh no, I forgot to bring my umbrella again.",
    "translation": "うわ、また傘を持ってくるの忘れちゃった。",
    "reply": "Lucky for you, I always keep a spare one in my bag.",
    "replyJa": "ラッキーだね、いつもカバンに予備を1本入れてるんだよ。",
    "related": [
      "forget-about",
      "oh-no"
    ]
  },
  "get-someone-something": {
    "focus": "get you anything",
    "note": "誰かのために飲み物やプレゼントを買ってきたり、手元に用意してあげたりするときに使う親切な表現です。カフェで「何か買っていこうか？」と声をかける場面から、サプライズの贈り物まで幅広く使えます。",
    "alternative": "buy someone something",
    "contrast": "buy someone somethingは「お金を払って買う」動作に絞られますが、get someone somethingは買ってくるだけでなく取ってくる場面にも使えます。",
    "example": "I'm heading to the cafe. Can I get you anything?",
    "translation": "カフェに行ってくるけど、何か買ってこようか？",
    "reply": "An iced latte would be a lifesaver, thanks!",
    "replyJa": "アイスラテがあったら生き返るよ、ありがとう！",
    "related": [
      "here-you-go",
      "pay-for"
    ]
  },
  "guess-what": {
    "focus": "guess what",
    "note": "相手を驚かせたいニュースや面白い話を切り出すときの定番の合図です。文頭に置いて「ねぇ聞いて」と注意を引いたり、話の途中で「それでどうなったと思う？」と聞き手を巻き込んだりできます。",
    "alternative": "you won't believe this",
    "contrast": "you won't believe thisは驚きを大げさに強調する響きですが、guess whatは日常のちょっとした嬉しい報告にも気軽に使える軽快さがあります。",
    "example": "Hey, guess what? I finally passed my driving test!",
    "translation": "ねぇ聞いて！ ついに運転免許の試験に受かったよ！",
    "reply": "No way, congrats! So where are you driving us first?",
    "replyJa": "うそ、おめでとう！ で、最初はどこに連れてってくれるの？",
    "related": [
      "by-the-way",
      "quick-question"
    ]
  },
  "happy-birthday": {
    "focus": "Happy birthday",
    "note": "誕生日を祝うときの定番の挨拶です。Happy 13th birthday!のように年齢を入れたり、後ろに相手の名前を添えたりすると、より親しみのある響きになります。",
    "alternative": "many happy returns",
    "contrast": "many happy returnsに替えると「これからもよい誕生日を何度も迎えられますように」という改まった祝辞の響きになり、主にメッセージカードやフォーマルな挨拶で用いられます。普段の会話で気軽に祝う場面ではhappy birthdayが合います。",
    "example": "Happy birthday, Maya! Did you do anything fun today?",
    "translation": "マヤ、誕生日おめでとう！ 今日なにか楽しいことした？",
    "reply": "Thanks! Just a huge slice of cake and zero emails.",
    "replyJa": "ありがとう！ 大きなケーキを食べてメールを一切見ない日にしたよ。",
    "related": [
      "good-morning",
      "nice-to-meet-you"
    ]
  },
  "keep-going": {
    "focus": "keep going",
    "note": "作業や移動を止めずにそのまま続けるときや、大変な状況でも諦めずに前へ進み続けるときに使います。道案内で「そのまままっすぐ進んで」と伝える場面から、相手を励ます声かけまで幅広く活躍します。",
    "alternative": "carry on",
    "contrast": "carry onは中断のあとに淡々と続ける少し落ち着いた響きですが、keep goingは勢いを保って前へ進み続けるエネルギーを感じさせます。",
    "example": "You're almost at the finish line, just keep going!",
    "translation": "ゴールはもうすぐだよ、そのまま走り続けて！",
    "reply": "Thanks, my legs are burning, but I'm not stopping now.",
    "replyJa": "ありがとう、足がパンパンだけど今さら止まれないよ。",
    "related": [
      "keep-doing",
      "go-on"
    ]
  },
  "on-sale": {
    "focus": "on sale",
    "note": "店やスーパーの商品が通常より安い割引価格で売られている状態を表します。売り出し中全般を指すfor saleと混同しやすいですが、アメリカ英語の日常会話で「安くなっている」と言いたいときはon saleを使います。",
    "alternative": "discounted",
    "contrast": "discountedは値札や説明文で使う少し事務的な響きですが、on saleは買い物中の会話で「安くなってるよ」と気軽に伝える言い方です。",
    "example": "These strawberries are on sale for half price today.",
    "translation": "このイチゴ、今日半額セールになってるよ。",
    "reply": "Grab two packs then, we'll eat them before the weekend.",
    "replyJa": "じゃあ2パック買おう、週末までに食べきっちゃうよ。",
    "related": [
      "grocery-store",
      "price-range"
    ]
  },
  "out-loud": {
    "focus": "out loud",
    "note": "心の中だけで考えるのではなく、周囲に聞こえるように実際に声に出すことを表します。英語の音読練習を促す場面や、つい本音を口にしてしまったときの「声に出して言っちゃダメ」といった会話にぴったりです。",
    "alternative": "aloud",
    "contrast": "aloudは朗読や文章の中で使われるやや硬めの語ですが、out loudは普段の会話で「声に出して笑う・言う」と表すときに自然になじみます。",
    "example": "Reading the dialogue out loud really helps me remember it.",
    "translation": "会話文を声に出して読むと、本当に覚えやすいんだよね。",
    "reply": "Same, my cat probably thinks I'm talking to him though.",
    "replyJa": "わかる、うちの猫には自分に話しかけてると思われてそうだけどね。",
    "related": [
      "speak-to",
      "talk-to"
    ]
  },
  "such-as": {
    "focus": "such as",
    "note": "前に述べたグループや話題の具体例をいくつか挙げるときに使います。名詞や名詞句を後ろに並べるのが基本で、説明やプレゼンで少しきちんと具体例を示したいときにもすっきりと収まります。",
    "alternative": "like",
    "contrast": "likeに替えるとくだけた会話向きの軽い響きになります。説明やプレゼンなどで具体例をきちんと整理して示したい場面では、such asを使うと落ち着いた印象になります。",
    "example": "We're looking for outdoor hobbies, such as hiking or kayaking.",
    "translation": "ハイキングやカヤックみたいな、アウトドアの趣味を探してるんだ。",
    "reply": "Try kayaking first, the river near town is super calm.",
    "replyJa": "まずはカヤックがいいよ、町の近くの川がすごく穏やかだから。",
    "related": [
      "for-example",
      "things-like"
    ]
  },
  "try-again": {
    "focus": "try again",
    "note": "うまくいかなかったことや不正解だったことに、気を取り直して再挑戦するときに使います。クイズで「惜しい、もう一回」と促す場面や、失敗しても前向きにやり直す気持ちを伝える場面に自然に合います。",
    "alternative": "have another go",
    "contrast": "have another goはイギリス英語寄りで気さくな響きがあり、try againは地域を問わず直球でわかりやすく再挑戦を促す言い方です。",
    "example": "Close, but not quite. Want to try again?",
    "translation": "惜しい、あとちょっと。もう一回やってみる？",
    "reply": "Give me one second, I've definitely got it this time.",
    "replyJa": "ちょっと待って、今度こそ絶対いけるから。",
    "related": [
      "try-to",
      "try-out"
    ]
  }
};
