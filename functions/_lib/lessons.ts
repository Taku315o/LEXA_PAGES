import { featureGuides } from "./feature-guides.ts";
import { generated } from "./generated.ts";
export interface Lesson {
  level: string;
  deck?: string;
  steps?: string[];
  register?: string;
  check?: [string,string,string];
  slug: string;
  title: string;
  meaning: string;
  en: string;
  ja: string;
  note: string;
  group: number;
  kind: "phrase" | "compare" | "video" | "topic" | "guide";
  wrong?: string[];
  video?: string;
  start?: number;
  end?: number;
}

export const groups = [
  ["会話のつなぎ言葉", "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4"],
  ["面接と仕事", "298668f5-7cac-4e43-bbb4-51f508394e52"],
  ["朝の習慣と暮らし", "f742da73-a78b-49d0-ab80-deeda22844ba"],
  ["旅行と食事", "bf3844de-9bf6-4e26-8597-dfc895ca886f"],
  ["ドラマのひとこと", "51ba8c71-7052-44f8-a168-7ca3cd3a3037"],
];

export const baseLessons: Lesson[] = [
  {
    "slug": "you-know",
    "title": "you know",
    "meaning": "ほら、あのね",
    "en": "It was, you know, a little awkward.",
    "ja": "ほら、ちょっと気まずかったんだ。",
    "note": "文の途中なら言葉を探す間をつなぎます。文末で声を上げると「分かるよね？」と共感を求める響きに。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "知っているはずだ",
      "教えてくれる？"
    ],
    "register": "会話",
    "level": "標準"
  },
  {
    "slug": "i-mean",
    "title": "I mean",
    "meaning": "というか、つまり",
    "en": "I'll call on Friday. I mean, Thursday.",
    "ja": "金曜に電話するよ。というか、木曜だ。",
    "note": "言い間違えた直後に置けば訂正の合図。相手に謝るほどでもない小さな修正に使えます。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "金曜のつもりだ",
      "念のため"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "long-story-short",
    "title": "long story short",
    "meaning": "かいつまんで言うと",
    "en": "Long story short, we missed the train.",
    "ja": "手短に言うと、電車に乗り遅れた。",
    "note": "事情を省いて結論へ飛ぶ表現。先に経緯を話し始め、途中で切り上げるときにも使います。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "昔々",
      "話を戻すと"
    ],
    "register": "会話",
    "level": "標準"
  },
  {
    "slug": "to-be-honest",
    "title": "to be honest",
    "meaning": "正直に言うと",
    "en": "To be honest, I'd rather stay home.",
    "ja": "正直、家にいたいな。",
    "note": "相手の期待と違う本音を切り出す前置き。批判の前に置くと、かえって辛口に聞こえることがあります。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "確かに",
      "たとえば"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "on-top-of-that",
    "title": "on top of that",
    "meaning": "そのうえ",
    "en": "It was cold. On top of that, it started raining.",
    "ja": "寒かった。そのうえ雨まで降ってきた。",
    "note": "すでにある状況にもう一つ重なる感覚です。良い話にも悪い話にも使えます。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "その代わり",
      "それにもかかわらず"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "i-guess",
    "title": "I guess",
    "meaning": "まあ、そうかな",
    "en": "I guess we could try again.",
    "ja": "まあ、もう一度やってみてもいいかな。",
    "note": "提案に対する控えめな同意。短く I guess. だけで返すと、乗り気でない印象にもなります。",
    "group": 0,
    "kind": "phrase",
    "wrong": [
      "絶対にそうしよう",
      "断固反対だ"
    ],
    "register": "会話",
    "level": "標準"
  },
  {
    "slug": "guess-think",
    "title": "I guess と I think の違い",
    "meaning": "意見を伝えるなら I think、少しためらいがあるなら I guess が自然です。",
    "en": "I think we should leave. / I guess we should leave.",
    "ja": "「出ようと思う」と「そろそろ出たほうがいいかな」。",
    "note": "終電の時刻を見て自分から提案する場合と、相手に促されてしぶしぶ応じる場合を声に出して比べましょう。",
    "group": 0,
    "kind": "compare",
    "check": [
      "控えめに同意したいときは？",
      "I guess.",
      "Absolutely!"
    ],
    "level": "標準"
  },
  {
    "slug": "mean-know",
    "title": "I mean と you know の違い",
    "meaning": "自分の発言を言い直すときは I mean、相手と感覚を共有したいときは you know が便利です。",
    "en": "I mean, it's risky. / It's risky, you know?",
    "ja": "つまり危険なんだ。／危ないでしょ？",
    "note": "同じ risky でも、前の発言を説明し直す場面と相手に同意を求める場面では語尾の上がり方を変えてみましょう。",
    "group": 0,
    "kind": "compare",
    "check": [
      "直前の言葉を訂正するなら？",
      "I mean …",
      "You know?"
    ],
    "level": "標準"
  },
  {
    "slug": "extra-detail",
    "title": "英語の語りに情報を足す瞬間",
    "meaning": "花束の準備にもう一つの行動が重なります。何が追加されたか聞き取ってください。",
    "en": "On top of that, he wrote a card.",
    "ja": "そのうえ、彼はカードも書いた。",
    "note": "that の直後に注目。先に出た情報を一つ覚えておき、追加された行動と二つに分けてメモします。",
    "group": 0,
    "kind": "video",
    "video": "-FVQeh20TI0",
    "start": 811,
    "end": 817,
    "check": [
      "情報をさらに重ねる表現は？",
      "On top of that",
      "Instead"
    ],
    "level": "標準"
  },
  {
    "slug": "quote-reaction",
    "title": "I was like の後に何が来る？",
    "meaning": "話を読んだときの反応を再現する場面です。like を「好き」と訳さず、声が切り替わる位置を探しましょう。",
    "en": "I was like, “Really?”",
    "ja": "「本当に？」って感じだった。",
    "note": "引用の前の was と like をひとかたまりでまねします。口に出した言葉のほか、心の声も導けます。",
    "group": 0,
    "kind": "video",
    "video": "-FVQeh20TI0",
    "start": 1080,
    "end": 1085,
    "check": [
      "自分の反応を再現する導入は？",
      "I was like …",
      "I like …"
    ],
    "level": "応用"
  },
  {
    "slug": "conversation",
    "title": "英会話のつなぎ言葉を使う順番",
    "meaning": "友人に旅行の失敗談を話す場面。結論を急ぐなら long story short、途中で訂正するなら I mean を選びます。",
    "en": "I missed the bus. I mean, the last bus.",
    "ja": "バスに乗り遅れたんだ。というか、最終バスにね。",
    "note": "会話を続けて「しかも雨が降ってきた」と付け足してください。On top of that, it started raining. と続けられます。",
    "group": 0,
    "kind": "topic",
    "check": [
      "話を短くまとめる合図は？",
      "Long story short",
      "Once upon a time"
    ],
    "level": "標準"
  },
  {
    "slug": "shadowing",
    "title": "短い動画でシャドーイングする手順",
    "meaning": "最初の一周は字幕を見ず、話者が言い直した箇所で止めます。次に字幕を見て、弱く発音された語を一つ探します。",
    "en": "I mean, we could try.",
    "ja": "つまり、やってみてもいいよね。",
    "note": "三周目は半拍遅れて声を重ねます。最後に try を wait に変え、音をまねた表現を自分の提案に変えます。",
    "group": 0,
    "kind": "guide",
    "check": [
      "音をまねた後、自分の提案に変えるなら？",
      "動詞を変えて言い直す",
      "訳を見ながら聞くだけ"
    ],
    "level": "標準"
  },
  {
    "slug": "adapt-to",
    "title": "adapt to",
    "meaning": "〜に適応する",
    "en": "I adapted to working nights.",
    "ja": "夜勤に慣れました。",
    "note": "to は前置詞。後ろに動作を置くときは working のように ing 形にします。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "〜を断る",
      "〜を提案する"
    ],
    "register": "中立",
    "level": "標準"
  },
  {
    "slug": "work-well-with",
    "title": "work well with",
    "meaning": "〜とうまく協力する",
    "en": "I work well with small teams.",
    "ja": "少人数のチームで力を発揮します。",
    "note": "with の後ろで協力する相手を示します。面接では、どう分担したかまで話すと強みが伝わります。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "〜を雇う",
      "〜を指導する"
    ],
    "register": "仕事",
    "level": "基礎"
  },
  {
    "slug": "contribute-to",
    "title": "contribute to",
    "meaning": "〜に貢献する",
    "en": "I contributed to reducing wait times.",
    "ja": "待ち時間の短縮に貢献しました。",
    "note": "チームの成果に自分も関わったと伝えられます。自分一人で達成したという含みはありません。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "〜を延期する",
      "〜を予測する"
    ],
    "register": "仕事",
    "level": "標準"
  },
  {
    "slug": "apply-for",
    "title": "apply for",
    "meaning": "〜に応募する",
    "en": "I applied for a weekend job.",
    "ja": "週末の仕事に応募しました。",
    "note": "for の後ろに求める仕事を置きます。応募先の組織を言う場合は apply to the company です。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "〜を辞める",
      "〜を紹介する"
    ],
    "register": "中立",
    "level": "標準"
  },
  {
    "slug": "deal-with",
    "title": "deal with",
    "meaning": "〜に対処する",
    "en": "How do you deal with complaints?",
    "ja": "苦情にどう対応しますか。",
    "note": "問題や状況を扱う表現です。解決まで言いたいなら、最後にどう収まったかを一文足します。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "〜を引き起こす",
      "〜を防止する"
    ],
    "register": "中立",
    "level": "標準"
  },
  {
    "slug": "tell-me-about-yourself",
    "title": "Tell me about yourself",
    "meaning": "自己紹介をお願いします",
    "en": "Tell me about yourself and your latest project.",
    "ja": "自己紹介と直近のプロジェクトについて教えてください。",
    "note": "面接では現在の役割、実績、応募先との接点の順に話すと、経歴を最初から読み上げずに済みます。",
    "group": 1,
    "kind": "phrase",
    "wrong": [
      "志望動機は何ですか",
      "質問はありますか"
    ],
    "register": "面接",
    "level": "標準"
  },
  {
    "slug": "work-for-with",
    "title": "work for と work with の違い",
    "meaning": "雇い主は for、一緒に作業する相手は with で表せます。同じ会社名でも関係が変わります。",
    "en": "I work for A. / I work with A.",
    "ja": "A社に勤めています。／A社と仕事をしています。",
    "note": "取引先の社員と誤解されたくないなら、所属を for で先に示し、協業先を with で続けます。",
    "group": 1,
    "kind": "compare",
    "check": [
      "協力相手を表すのは？",
      "work with",
      "work for"
    ],
    "level": "基礎"
  },
  {
    "slug": "apply-to-for",
    "title": "apply to と apply for の違い",
    "meaning": "応募先の組織には to、手に入れたい職や奨学金には for を使います。",
    "en": "I applied to a hotel for a front desk position.",
    "ja": "ホテルのフロント職に応募しました。",
    "note": "ホテルを大学に、職を奨学金に変えてみましょう。I applied to a university for a scholarship. になります。",
    "group": 1,
    "kind": "compare",
    "check": [
      "応募する職種の前に置くのは？",
      "apply for",
      "apply to"
    ],
    "level": "標準"
  },
  {
    "slug": "colleagues",
    "title": "英語面接で新しい同僚への適応を語る",
    "meaning": "新しい環境に慣れるまでの時間について話す場面。adapt の後に続く相手を聞き取ります。",
    "en": "I need time to adapt to a new team.",
    "ja": "新しいチームに慣れるには時間が必要です。",
    "note": "二つの to の役割を区別します。最初は動詞 adapt を導き、次は慣れる対象を導いています。",
    "group": 1,
    "kind": "video",
    "video": "-2UHU93KF9k",
    "start": 522,
    "end": 528,
    "check": [
      "adapt to の後に動作を置くなら？",
      "working nights",
      "work nights"
    ],
    "level": "標準"
  },
  {
    "slug": "teamwork",
    "title": "英語面接で協調性を聞き取るコツ",
    "meaning": "work well with の直前に否定語が入る例です。面接の解説中に登場する発言なので、そのまま自己PRにしないよう注意。",
    "en": "I work well with others.",
    "ja": "周りの人とうまく協力できます。",
    "note": "動画の否定形を肯定形にしてから、I share progress daily. と行動を加えましょう。",
    "group": 1,
    "kind": "video",
    "video": "-AOQl94ZYn8",
    "start": 472,
    "end": 477,
    "check": [
      "協調性を強みにする返答は？",
      "I work well with others.",
      "I don't work well with others."
    ],
    "level": "標準"
  },
  {
    "slug": "job-interview",
    "title": "英語面接の自己紹介を3文で組み立てる",
    "meaning": "今の仕事、数字を含む実績、応募先でしたいことを一文ずつ用意します。",
    "en": "I run a café. I trained six staff members. I'd like to lead your new team.",
    "ja": "カフェを運営し、6人を育てました。御社の新チームを率いたいです。",
    "note": "未経験なら学校やボランティアで担った役割に置き換えます。数字は自分で説明できる事実だけを使いましょう。",
    "group": 1,
    "kind": "topic",
    "check": [
      "自己紹介で具体的な実績を示す文は？",
      "I trained six staff members.",
      "I'd like to lead a team."
    ],
    "level": "標準"
  },
  {
    "slug": "interview-practice",
    "title": "英語面接の答えを丸暗記せずに練習する方法",
    "meaning": "質問を一つ選び、状況・行動・結果を表す単語を一つずつ書きます。英文を隠したまま、その3語を見て話します。",
    "en": "We were short-staffed. I changed the schedule. We opened on time.",
    "ja": "人手が足りず、シフトを変更して時間どおり開店しました。",
    "note": "二回目は結果から話してください。順番を変えても意味を保てれば、想定外の聞き方にも対応しやすくなります。",
    "group": 1,
    "kind": "guide",
    "check": [
      "面接で答えの順番を変える練習の狙いは？",
      "別の聞き方にも対応する",
      "いつも同じ順序で暗唱する"
    ],
    "level": "応用"
  },
  {
    "slug": "wake-up",
    "title": "wake up",
    "meaning": "目が覚める",
    "en": "I woke up before my alarm.",
    "ja": "アラームが鳴る前に目が覚めた。",
    "note": "目覚めた時点を指します。人を起こすときは wake me up のように代名詞を真ん中に置きます。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "寝坊する",
      "寝つく"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "get-up",
    "title": "get up",
    "meaning": "ベッドから出る",
    "en": "I got up to make coffee.",
    "ja": "コーヒーをいれるために起き上がった。",
    "note": "朝の話では寝床から出る動作。椅子の話なら立ち上がる意味にもなります。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "眠り直す",
      "横になる"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "take-a-nap",
    "title": "take a nap",
    "meaning": "昼寝をする",
    "en": "I took a quick nap after lunch.",
    "ja": "昼食後に少し昼寝した。",
    "note": "短い眠りを一回と数えるので a が入ります。時間を添えるなら a twenty-minute nap です。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "夜更かしする",
      "散歩する"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "do-laundry",
    "title": "do the laundry",
    "meaning": "洗濯する",
    "en": "I'll do the laundry tonight.",
    "ja": "今晩は私が洗濯するよ。",
    "note": "洗濯物全体を laundry と呼びます。洗濯機一回分なら a load of laundry と数えます。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "掃除機をかける",
      "食器を洗う"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "get-home",
    "title": "get home",
    "meaning": "帰宅する",
    "en": "Text me when you get home.",
    "ja": "家に着いたらメッセージして。",
    "note": "ここでの home は方向を表す副詞なので to は不要。駅なら get to the station と言います。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "家を出る",
      "家を探す"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "end-up",
    "title": "end up",
    "meaning": "結局〜することになる",
    "en": "We ended up ordering pizza.",
    "ja": "結局ピザを頼むことになった。",
    "note": "当初の予定とは違う結末を語るときに便利です。動作を続ける場合は ordering のように ing 形にします。",
    "group": 2,
    "kind": "phrase",
    "wrong": [
      "注文を取り消す",
      "〜するつもりだ"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "wake-up-vs-get-up",
    "title": "wake up と get up の違い",
    "meaning": "目が覚めた時刻には wake up、ベッドを出た時刻には get up を使います。",
    "en": "I woke up at seven but got up at eight.",
    "ja": "7時に目を覚ましたけれど8時に起き上がった。",
    "note": "目は覚めていても布団の中にいた1時間がポイント。過去形は woke と got です。",
    "group": 2,
    "kind": "compare",
    "check": [
      "目が覚めた瞬間の表現は？",
      "I woke up.",
      "I got up."
    ],
    "level": "標準"
  },
  {
    "slug": "sleep-again",
    "title": "二度寝と寝坊は英語でどう違う？",
    "meaning": "目覚めてまた眠るのが go back to sleep、予定より遅く起きてしまうのが oversleep です。",
    "en": "I went back to sleep and overslept.",
    "ja": "二度寝して寝坊した。",
    "note": "二度寝しても時間に間に合えば前半だけで十分です。休みの日にゆっくり寝るなら sleep in が使えます。",
    "group": 2,
    "kind": "compare",
    "check": [
      "二度寝しても遅刻しなかった場合に合うのは？",
      "I went back to sleep.",
      "I overslept."
    ],
    "level": "標準"
  },
  {
    "slug": "morning-order",
    "title": "朝の習慣を英語で順番に話す",
    "meaning": "朝の行動を番号で紹介する場面です。何番目の行動として get up が出てくるか聞いてみましょう。",
    "en": "The first thing I do is drink water.",
    "ja": "最初にするのは水を飲むことです。",
    "note": "動画では二番目の行動を説明しています。自分なら二番目に何をするか、The second thing I do is … と続けましょう。",
    "group": 2,
    "kind": "video",
    "video": "ecF1y2bI2T4",
    "start": 67,
    "end": 72,
    "check": [
      "二番目の習慣を紹介するなら？",
      "The second thing I do …",
      "The last thing I did …"
    ],
    "level": "基礎"
  },
  {
    "slug": "morning-time",
    "title": "英語で朝の時刻を聞き取る練習",
    "meaning": "毎朝の起床時刻を話す冒頭です。時と分を分けてメモし、字幕で確認しましょう。",
    "en": "I wake up at six fifty-nine.",
    "ja": "6時59分に目が覚めます。",
    "note": "答えは6時59分。fifty の後に nine が続くところまで聞きます。次は自分の起床時刻に置き換えましょう。",
    "group": 2,
    "kind": "video",
    "video": "VsqkTzOVP9U",
    "start": 0,
    "end": 5,
    "check": [
      "six fifty-nine は何時？",
      "6時59分",
      "6時15分"
    ],
    "level": "基礎"
  },
  {
    "slug": "roommates",
    "title": "シェアハウスで家事を分担する英語",
    "meaning": "洗濯機を使いたいときは時間を聞き、自分の予定を伝えてから代案を出すと調整しやすくなります。",
    "en": "Are you using the washer tonight? I can wait until tomorrow.",
    "ja": "今夜洗濯機使う？ 明日まで待てるよ。",
    "note": "今すぐ使いたい場合は Could I do one load first? と、一回分だけ先に使っていいか聞いてみましょう。",
    "group": 2,
    "kind": "topic",
    "check": [
      "洗濯機一回分を表すのは？",
      "one load",
      "one washer"
    ],
    "level": "標準"
  },
  {
    "slug": "recall",
    "title": "英単語を忘れた頃に思い出す復習法",
    "meaning": "朝の行動を三つ選び、日本語だけを見て英語を声に出します。訳を見る前に、思い出す時間を数秒取ります。",
    "en": "I got home and did the laundry.",
    "ja": "帰宅して洗濯した。",
    "note": "翌日は動作の順番を変えて再テスト。詰まった表現は短い文ごと保存し、LEXAの復習で再び答えてみましょう。",
    "group": 2,
    "kind": "guide",
    "check": [
      "思い出す練習で最初にすることは？",
      "訳を隠して答える",
      "正解を見ながら書き写す"
    ],
    "level": "標準"
  },
  {
    "slug": "split-the-bill",
    "title": "split the bill",
    "meaning": "会計を分ける",
    "en": "Can we split the bill three ways?",
    "ja": "会計を3人で分けられますか。",
    "note": "均等に分けたいなら equally、自分の注文分だけ払うなら pay for what we ordered と明示すると確実です。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "伝票をもらう",
      "全部おごる"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "price-range",
    "title": "price range",
    "meaning": "予算の範囲",
    "en": "That's a little outside my price range.",
    "ja": "それは少し予算オーバーです。",
    "note": "値段そのものを高いと評さず、自分の予算を理由に断れます。買い物や部屋探しに便利です。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "希望のサイズ",
      "値引き額"
    ],
    "register": "中立",
    "level": "標準"
  },
  {
    "slug": "live-up-to-the-hype",
    "title": "live up to the hype",
    "meaning": "前評判に応える",
    "en": "The ramen lived up to the hype.",
    "ja": "そのラーメンは評判どおりだった。",
    "note": "hype は大きな前評判。否定形にすれば、期待が高すぎて物足りなかったと伝わります。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "話題を作る",
      "値上がりする"
    ],
    "register": "会話",
    "level": "応用"
  },
  {
    "slug": "bucket-list",
    "title": "bucket list",
    "meaning": "生きているうちにやりたいことのリスト",
    "en": "Seeing the northern lights is on my bucket list.",
    "ja": "オーロラを見るのが人生でかなえたい夢の一つだ。",
    "note": "リストに載っていることは on で表します。週末の用事より、いつか実現したい夢に合います。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "持ち物リスト",
      "旅行の予定表"
    ],
    "register": "日常",
    "level": "標準"
  },
  {
    "slug": "add-in",
    "title": "add in",
    "meaning": "材料を加える",
    "en": "Add in the garlic and stir.",
    "ja": "にんにくを加えて混ぜてください。",
    "note": "調理の途中で材料を入れる指示。add だけでも通じます。代名詞なら add it in の順です。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "材料を取り除く",
      "細かく切る"
    ],
    "register": "料理",
    "level": "標準"
  },
  {
    "slug": "squeeze-out",
    "title": "squeeze out",
    "meaning": "絞り出す",
    "en": "Squeeze out the excess water.",
    "ja": "余分な水分を絞り出してください。",
    "note": "押す力を表す squeeze に、外へ出る方向の out を加えています。水気を切る動きに注目しましょう。",
    "group": 3,
    "kind": "phrase",
    "wrong": [
      "水を加える",
      "皮をむく"
    ],
    "register": "料理",
    "level": "標準"
  },
  {
    "slug": "separate-checks",
    "title": "割り勘と別会計の英語の違い",
    "meaning": "均等に割るなら split equally、自分の注文ごとに伝票を分けてもらうなら separate checks が明確です。",
    "en": "Could we get separate checks, please?",
    "ja": "別々の伝票にしていただけますか。",
    "note": "米国の飲食店で使える頼み方です。注文時に確認すると、お店が別会計に対応しているか早めに分かります。",
    "group": 3,
    "kind": "compare",
    "check": [
      "注文ごとに別伝票を頼むには？",
      "Separate checks, please.",
      "Let's split it equally."
    ],
    "level": "標準"
  },
  {
    "slug": "cut-chop-dice",
    "title": "cut up・chop・dice の切り方の違い",
    "meaning": "cut up は切り分ける、chop は刻む、dice はさいの目に切る動作です。",
    "en": "Chop the herbs and dice the potatoes.",
    "ja": "ハーブを刻み、じゃがいもをさいの目に切る。",
    "note": "形のそろった小さな立方体が必要なら dice。大きさも指定したい場合は finely chop のように副詞を加えます。",
    "group": 3,
    "kind": "compare",
    "check": [
      "さいの目に切る動詞は？",
      "dice",
      "peel"
    ],
    "level": "標準"
  },
  {
    "slug": "garlic",
    "title": "料理動画でにんにくの量を聞き取る",
    "meaning": "材料を加える場面です。garlic の前でどの語が繰り返されるか聞きましょう。",
    "en": "Add in lots of garlic.",
    "ja": "にんにくをたっぷり加えます。",
    "note": "lots and lots of と重ねて量の多さを強調しています。数字がなくても量のイメージをつかめます。",
    "group": 3,
    "kind": "video",
    "video": "I3LZtgZCU0I",
    "start": 869,
    "end": 874,
    "check": [
      "量の多さを強調するのは？",
      "lots and lots of",
      "a bit of"
    ],
    "level": "標準"
  },
  {
    "slug": "hot-dog",
    "title": "旅行Vlogで食べ物の感想を聞く",
    "meaning": "ホットドッグの評判を確かめる場面。期待に応えたのか、期待外れだったのかを判断します。",
    "en": "It definitely lived up to the hype.",
    "ja": "間違いなく前評判どおりだった。",
    "note": "肯定の評価です。definitely が確信を強めています。否定なら It didn't live up to the hype. と言えます。",
    "group": 3,
    "kind": "video",
    "video": "5pkGA_OrTwQ",
    "start": 476,
    "end": 480,
    "check": [
      "期待に応えた感想は？",
      "It lived up to the hype.",
      "It fell short."
    ],
    "level": "標準"
  },
  {
    "slug": "restaurant",
    "title": "海外レストランで注文から会計まで使う英語",
    "meaning": "まずおすすめを聞き、料理を決めたら一品注文し、最後に支払い方を伝えます。",
    "en": "What do you recommend? I'll have that. Can we split the bill?",
    "ja": "おすすめは何ですか。それをお願いします。割り勘にできますか。",
    "note": "that を the pasta に変えれば注文が明確になります。均等に割るなら最後に equally を添えてください。",
    "group": 3,
    "kind": "topic",
    "check": [
      "おすすめの料理を尋ねるなら？",
      "What do you recommend?",
      "What do I owe you?"
    ],
    "level": "基礎"
  },
  {
    "slug": "vlog-study",
    "title": "旅行Vlogを英語の教材にする方法",
    "meaning": "注文・支払い・感想のうち一場面だけ選び、映像を止めて次の一言を予想します。",
    "en": "It was worth the wait.",
    "ja": "待ったかいがあった。",
    "note": "行列の映像から感想を予想したら、実際の評価と比べます。次は wait を trip に変えて自分の旅行を説明します。",
    "group": 3,
    "kind": "guide",
    "check": [
      "待ったかいがあったと伝えるなら？",
      "It was worth the wait.",
      "I couldn't wait."
    ],
    "level": "標準"
  },
  {
    "slug": "come-on",
    "title": "Come on",
    "meaning": "勘弁してよ",
    "en": "Oh, come on! Not again!",
    "ja": "ちょっと、またなの？",
    "note": "ここでは不満。試合で名前を呼んで続けると応援にもなります。直後の言葉と声の調子が判断材料です。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "よくやった",
      "お先にどうぞ"
    ],
    "register": "親しい相手",
    "level": "標準"
  },
  {
    "slug": "make-it-up-to",
    "title": "make it up to someone",
    "meaning": "〜に埋め合わせをする",
    "en": "I'll make it up to you with dinner.",
    "ja": "夕食をごちそうして埋め合わせするよ。",
    "note": "迷惑をかけた相手を to の後に置きます。具体的に何をするか添えると約束が伝わります。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "〜と仲直りする",
      "〜に任せる"
    ],
    "register": "日常",
    "level": "応用"
  },
  {
    "slug": "what-the-hell",
    "title": "what the hell",
    "meaning": "一体何なんだ",
    "en": "What the hell is going on?",
    "ja": "一体何が起きてるんだ？",
    "note": "驚きや怒りを強める荒い言い方。職場で冷静に確認するなら What's going on? で十分です。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "どういたしまして",
      "何でもいいよ"
    ],
    "register": "強い表現",
    "level": "標準"
  },
  {
    "slug": "quick-question",
    "title": "Quick question",
    "meaning": "ちょっと聞いていい？",
    "en": "Quick question. Is this seat taken?",
    "ja": "ちょっといいですか。ここ、誰か座っていますか。",
    "note": "相手を短く呼び止める前置き。長い相談なら Do you have a few minutes? の方が親切です。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "急いで答えて",
      "質問は終わりです"
    ],
    "register": "会話",
    "level": "基礎"
  },
  {
    "slug": "thats-right",
    "title": "That's right",
    "meaning": "そのとおり",
    "en": "That's right. We met in May.",
    "ja": "そうそう、5月に会ったね。",
    "note": "相手が確認した内容を肯定します。意見に賛成する場面なら I agree. も自然です。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "右に曲がって",
      "それで大丈夫だよ"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "go-ahead",
    "title": "Go ahead",
    "meaning": "どうぞ、先にやって",
    "en": "Can I start? — Go ahead.",
    "ja": "始めていい？ どうぞ。",
    "note": "許可を求められたときの短い返事。話し始めが重なったときは相手に順番を譲れます。",
    "group": 4,
    "kind": "phrase",
    "wrong": [
      "そのまま待って",
      "もう終わったよ"
    ],
    "register": "日常",
    "level": "基礎"
  },
  {
    "slug": "make-up-difference",
    "title": "make up と make it up to の違い",
    "meaning": "けんかの後で仲直りするなら make up、迷惑をかけた埋め合わせをするなら make it up to someone です。",
    "en": "We made up. / I'll make it up to you.",
    "ja": "仲直りした。／埋め合わせするよ。",
    "note": "仲直りは二人を主語にできます。埋め合わせでは it を残して、相手を to の後に置きます。",
    "group": 4,
    "kind": "compare",
    "check": [
      "迷惑をかけた友人に埋め合わせを約束するなら？",
      "I'll make it up to you.",
      "We made up."
    ],
    "level": "応用"
  },
  {
    "slug": "come-on-vs-hurry-up",
    "title": "Come on と Hurry up の違い",
    "meaning": "急いでほしいときは Hurry up。Come on は応援や不満にも使えるため、場面から判断します。",
    "en": "Come on, you can win! / Hurry up, the door is closing!",
    "ja": "頑張れ、勝てるよ！／急いで、ドアが閉まるよ！",
    "note": "急かすと強く響く相手には、Could we leave soon? と一緒に行動する提案に変えられます。",
    "group": 4,
    "kind": "compare",
    "check": [
      "試合中の応援には？",
      "Come on, you can do it!",
      "Hurry up, we're late!"
    ],
    "level": "標準"
  },
  {
    "slug": "quick-opening",
    "title": "ドラマの英語で質問の切り出しを聞く",
    "meaning": "話し手が質問を切り出しかけて言い直します。どこで一度止まるかを探してください。",
    "en": "Quick question. Are you free later?",
    "ja": "ちょっといい？ 後で時間ある？",
    "note": "question の途中で切れ、もう一度 quick から始まります。聞き直すときは完成したまとまりだけを拾いましょう。",
    "group": 4,
    "kind": "video",
    "video": "D2R8nZn5ZAM",
    "start": 261,
    "end": 266,
    "check": [
      "短い質問を切り出すなら？",
      "Quick question.",
      "One last answer."
    ],
    "level": "標準"
  },
  {
    "slug": "agreement",
    "title": "That's right の相づちをリズムで覚える",
    "meaning": "短い肯定が続く場面。That's right の前に、相手の話を受け止める短い声がいくつ入るか聞いてみましょう。",
    "en": "Yeah, that's right.",
    "ja": "うん、そのとおり。",
    "note": "動画では yeah が二回続きます。自分で一回に減らして録音し、同意の強さやテンポを比べましょう。",
    "group": 4,
    "kind": "video",
    "video": "7i-6Y_1ByW0",
    "start": 623,
    "end": 628,
    "check": [
      "相手の確認を肯定するのは？",
      "That's right.",
      "Not quite."
    ],
    "level": "標準"
  },
  {
    "slug": "apology",
    "title": "友達との約束に遅れたときの英語",
    "meaning": "謝罪、相手を待たせたことへの言及、埋め合わせの提案の順で伝えてみましょう。",
    "en": "Sorry I'm late. Thanks for waiting. Coffee's on me.",
    "ja": "遅れてごめん。待ってくれてありがとう。コーヒーはおごるよ。",
    "note": "まだ到着していないなら、先に I'm ten minutes away. と到着の目安を伝えます。",
    "group": 4,
    "kind": "topic",
    "check": [
      "コーヒーをおごると伝えるなら？",
      "Coffee's on me.",
      "Let's go Dutch."
    ],
    "level": "標準"
  },
  {
    "slug": "tone",
    "title": "海外ドラマの強い英語を安全に言い換える練習",
    "meaning": "強い言葉を聞いたら、驚き・怒り・困惑のどれかを書き留めます。次に、職場で同じ状況を確認する一文を作ります。",
    "en": "What the hell happened? → What happened here?",
    "ja": "一体何があったんだ？ → ここで何があったんですか。",
    "note": "強調語を外しても用件は残ります。相手を責めたくないなら Is everything okay? から入る方法もあります。",
    "group": 4,
    "kind": "guide",
    "check": [
      "相手を気遣って尋ねるなら？",
      "Is everything okay?",
      "What the hell happened?"
    ],
    "level": "応用"
  }
];
export const lessons: Lesson[] = [...baseLessons, ...featureGuides, ...generated];
