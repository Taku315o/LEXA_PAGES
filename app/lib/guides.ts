import type { Locale } from "./content";

export type GuideText = {
  category: string;
  level: string;
  title: string;
  summary: string;
  steps?: readonly string[];
  exampleEn: string;
  exampleJa: string;
  note: string;
  downloadCsv?: boolean;
};

export type GuideEntry = {
  slug: string;
  kind: "feature" | "method";
  relatedDeckId: string;
  ja: GuideText;
  en: GuideText;
};

export const GUIDES: readonly GuideEntry[] = [
  {
    slug: "youtube-captions-iphone",
    kind: "feature",
    relatedDeckId: "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4",
    ja: {
      category: "iPhone設定・機能",
      level: "基礎",
      title: "iPhoneでYouTubeの字幕から英単語をシーンごと保存する方法",
      summary:
        "LEXA内でYouTubeを開くと、字幕の一部を選んで発話の再生位置と一緒に復習できます。まず字幕がある短い英語動画で試しましょう。",
      steps: [
        "英語を学ぶプロフィールを選び、動画タブからアプリ内のYouTubeブラウザを開きます。",
        "見たい動画の再生ページで「LEXAで学習」をタップ。映像の下に字幕が表示されるのを待ちます。",
        "字幕の単語を選択します。句動詞なら動詞と前置詞をまとめて選ぶと、まとまりの意味を残せます。",
        "意味が入っていれば保存後の通知から内容を確認します。確認画面が開いたら、日本語の意味と保存先を確かめて保存します。",
      ],
      exampleEn: "We ended up walking home.",
      exampleJa: "結局、歩いて帰ることになった。",
      note: "ended だけを抜き出すと「終えた」と覚えてしまいます。ended up walking をまとめて聞き直しましょう。字幕が出ないときは、動画に英語字幕があるか確認してください。",
    },
    en: {
      category: "iPhone Setup",
      level: "Basics",
      title: "How to save YouTube caption words with video scenes on iPhone",
      summary:
        "Open YouTube inside LEXA to highlight any phrase from captions and review it with its exact timestamped scene.",
      steps: [
        "Select your target learning profile and open the in-app YouTube browser from the Video tab.",
        "On a video with captions, tap Study with LEXA and wait for interactive subtitles to appear below the player.",
        "Tap any word or select a full phrasal verb together so the natural chunk stays intact.",
        "Confirm the contextual meaning and destination deck, then save the word linked to that exact moment.",
      ],
      exampleEn: "We ended up walking home.",
      exampleJa: "結局、歩いて帰ることになった。",
      note: "Saving only 'ended' loses the idiom. Select 'ended up walking' together so you recall the real nuance when replaying the scene.",
    },
  },
  {
    slug: "csv-flashcards-iphone",
    kind: "feature",
    relatedDeckId: "298668f5-7cac-4e43-bbb4-51f508394e52",
    ja: {
      category: "iPhone設定・機能",
      level: "基礎",
      title: "iPhoneの英単語帳に例文付きCSVを取り込む方法",
      summary:
        "LEXAの自作単語帳には、英語と意味に例文・例文訳を添えたUTF-8のCSVを取り込めます。最初は1枚で列の順番を確認しましょう。",
      steps: [
        "表計算アプリで1行目に term, meaning, example, example_translation の4列を作ります。",
        "2行目に表現、日本語の意味、英語の例文、日本語の例文訳を入れます。例文を省く場合は例文訳も空にします。",
        "UTF-8のCSVとして書き出し、iPhoneの「ファイル」から開ける場所に保存します。",
        "LEXAで英語の自作単語帳を選び、CSVの取り込み画面でファイルを指定。列の対応と先頭のカードを確認してインポートします。",
      ],
      exampleEn: "I applied for a job in Kyoto.",
      exampleJa: "京都の仕事に応募した。",
      note: "この例なら最初の2列は apply for と「〜に応募する」です。カンマを含む例文が途中で分かれた場合は、表計算アプリからUTF-8 CSVとして書き出し直します。",
      downloadCsv: true,
    },
    en: {
      category: "iPhone Setup",
      level: "Basics",
      title: "How to import flashcards with examples from CSV on iPhone",
      summary:
        "Import UTF-8 CSV files with terms, meanings, example sentences, and translations directly into your custom LEXA decks.",
      steps: [
        "Create four header columns in row 1: term, meaning, example, example_translation.",
        "Fill row 2 with the target expression, translation, example sentence, and example translation.",
        "Export as UTF-8 CSV and save it somewhere accessible from the iPhone Files app.",
        "Open a custom deck in LEXA, choose CSV import, verify column mapping on the preview card, and import.",
      ],
      exampleEn: "I applied for a job in Kyoto.",
      exampleJa: "京都の仕事に応募した。",
      note: "Use the sample CSV below to test your first import before bringing over a larger spreadsheet.",
      downloadCsv: true,
    },
  },
  {
    slug: "study-before-social-media",
    kind: "feature",
    relatedDeckId: "f742da73-a78b-49d0-ab80-deeda22844ba",
    ja: {
      category: "習慣・ブロッカー",
      level: "基礎",
      title: "SNSを開く前に英単語を復習するiPhoneの設定方法",
      summary:
        "LEXAのアプリ制限では、選択したSNSの一時解除と英語の復習を組み合わせられます。最初はよく開くアプリを1つだけ選んで試しましょう。",
      steps: [
        "先に学習する単語帳を用意します。動画で覚えたい語を見つけたら、その場面も保存しておきましょう。",
        "LEXAでアプリ制限の設定を開き、iPhoneのスクリーンタイムの許可を確認します。",
        "対象のSNSを選び、問題数モードまたは5分モードを選択。動画の語を練習するなら解除学習の出題元も確認します。",
        "対象のSNSを開いて制限画面を確認し、LEXAで解除学習を完了して一時解除されることを試します。",
      ],
      exampleEn: "I check my phone before breakfast.",
      exampleJa: "朝食前にスマホをチェックする。",
      note: "まずは朝や夜につい開いてしまう1アプリだけに絞ると続けやすくなります。一時解除は設定した使用枠（デフォルト15分）に達すると再シールドされます。",
    },
    en: {
      category: "Habits & Blocker",
      level: "Basics",
      title: "How to review vocabulary before opening social media on iPhone",
      summary:
        "Pair Apple Screen Time shields with quick 5-card FSRS reviews so every scroll impulse turns into spaced repetition.",
      steps: [
        "Pick the deck or video-saved vocabulary you want to review first.",
        "Open App Blocker settings in LEXA and approve Apple Screen Time (Family Controls) permission.",
        "Select one distracting app to start, choose question-count or 5-minute mode, and confirm your review source.",
        "Open the blocked app, tap through the shield to finish 5 quick cards in LEXA, and enjoy a timed unlock.",
      ],
      exampleEn: "I check my phone before breakfast.",
      exampleJa: "朝食前にスマホをチェックする。",
      note: "Starting with a single high-frequency app builds momentum without friction. Re-shielding kicks in automatically when your unlock allowance is used up.",
    },
  },
  {
    slug: "video-vocabulary-review",
    kind: "feature",
    relatedDeckId: "bf3844de-9bf6-4e26-8597-dfc895ca886f",
    ja: {
      category: "動画学習",
      level: "基礎",
      title: "動画付き英単語帳の作り方｜字幕をタップして同じ場面で復習",
      summary:
        "旅行動画や日常Vlogに出てきた表現は、意味と一緒に「何を見て言ったのか」を残しておくと、状況から言葉を思い出す練習ができます。",
      steps: [
        "LEXAの動画フィードで興味のある場面を探し、話者が何を言おうとしているか映像から予想します。",
        "気になった字幕の単語をタップして意味・ニュアンスを確かめ、そのまま保存します。",
        "復習カードでは先に英語だけを見て場面と意味を思い出し、答え合わせで元のシーンを再生します。",
        "名詞や場所を1つだけ置き換えて、自分の体験として声に出して言い直します。",
      ],
      exampleEn: "The soup tastes like lemon.",
      exampleJa: "そのスープはレモンのような味がする。",
      note: "lemon を ginger に変えるだけで、別の料理にもすぐ応用できます。映像記憶と音のリズムを紐づけると忘れにくくなります。",
    },
    en: {
      category: "Video Learning",
      level: "Basics",
      title: "Build a video vocabulary deck by tapping live subtitles",
      summary:
        "Remembering the exact visual moment a phrase was spoken makes recall far stronger than studying isolated translations.",
      steps: [
        "Browse the LEXA video feed and pick a short clip in a topic you genuinely enjoy.",
        "Tap any unfamiliar word in the synced dual subtitles to check contextual nuance and save it in one tap.",
        "During review, recall the scene before flipping the card, then replay the clip to catch stress and rhythm.",
        "Swap one noun or detail to make a personal sentence you would actually say.",
      ],
      exampleEn: "The soup tastes like lemon.",
      exampleJa: "そのスープはレモンのような味がする。",
      note: "Swap 'lemon' for 'ginger' or 'garlic' to multiply one video clip into dozens of usable sentences.",
    },
  },
  {
    slug: "fsrs-flashcard-schedule",
    kind: "feature",
    relatedDeckId: "8c2a2c47-2174-4b60-b689-6c21795315ce",
    ja: {
      category: "記憶アルゴリズム",
      level: "標準",
      title: "FSRSの英単語復習はいつやる？ 間隔を自動調整する考え方",
      summary:
        "LEXAでは端末内Rust FSRSエンジンがカードごとの学習履歴から次回の復習日を決めます。一律のスケジュールを手で作る必要はありません。",
      steps: [
        "最初は会話で使いたい表現を数枚だけ選び、答えを見る前に自分の言葉で思い出せるか試します。",
        "答えを見たら「自力で思い出せたか」に合わせて Again / Hard / Good / Easy で評価します。",
        "次回LEXAを開いたら、期限が来たカードから順に取り組みます。同じ日に覚えた語でも予定日は変わります。",
        "復習がたまった日は新規カードの上限を下げ、何度も迷うカードの元動画シーンだけを見直します。",
      ],
      exampleEn: "That makes sense now.",
      exampleJa: "これで納得できた。",
      note: "「見れば分かった」と「自力で言えた」を分けて評価すると、FSRSの予測精度がぐっと高まります。",
    },
    en: {
      category: "Memory Science",
      level: "Intermediate",
      title: "How FSRS spaced repetition schedules your vocabulary reviews",
      summary:
        "LEXA's on-device Rust FSRS engine predicts when you are about to forget each card—no manual review calendar required.",
      steps: [
        "Start with a small batch of expressions you actually want to use and try recalling before flipping.",
        "Grade honestly with Again, Hard, Good, or Easy based on unassisted recall—not recognition after seeing the answer.",
        "Work through due cards whenever you open LEXA or unlock a shielded app.",
        "If a backlog grows, lower your daily new-card cap and replay the video scene for stubborn cards.",
      ],
      exampleEn: "That makes sense now.",
      exampleJa: "これで納得できた。",
      note: "Honest self-grading lets FSRS push easy cards far into the future while rescuing fragile memories right on time.",
    },
  },
  {
    slug: "shadowing",
    kind: "method",
    relatedDeckId: "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4",
    ja: {
      category: "練習法",
      level: "標準",
      title: "短い動画でシャドーイングする手順",
      summary:
        "最初は字幕を見ずに音だけを聞き、2周目で弱く発音される語を確認。3周目で半拍遅れて声を重ねる3ステップが最短ルートです。",
      exampleEn: "I mean, we could try.",
      exampleJa: "つまり、やってみてもいいよね。",
      note: "長尺動画は不要です。3〜6秒のフレーズをループ再生し、最後に try を wait に変えるなど自分の文に言い換えてみましょう。",
    },
    en: {
      category: "Study Method",
      level: "Intermediate",
      title: "A simple 3-loop shadowing routine with short video clips",
      summary:
        "Looping a 3–6 second clip beats marathon shadowing sessions: listen blind, spot reductions, then shadow half a beat behind.",
      exampleEn: "I mean, we could try.",
      exampleJa: "つまり、やってみてもいいよね。",
      note: "Once your mouth matches the rhythm, swap one verb (try → wait) to lock in the pattern for real conversation.",
    },
  },
  {
    slug: "interview-practice",
    kind: "method",
    relatedDeckId: "298668f5-7cac-4e43-bbb4-51f508394e52",
    ja: {
      category: "練習法",
      level: "応用",
      title: "英語面接の答えを丸暗記せずに練習する方法",
      summary:
        "全文を暗記する代わりに「導入・具体例・学び」の3パーツに分けて、それぞれの繋ぎ表現だけを声に出して入れ替え練習します。",
      exampleEn: "I adapted quickly and met the deadline.",
      exampleJa: "素早く適応し、締め切りに間に合わせました。",
      note: "質問の言い回しが変わっても焦らなくなるよう、同じトピックを30秒版と60秒版の2パターンで話せるようにするのがおすすめです。",
    },
    en: {
      category: "Study Method",
      level: "Advanced",
      title: "Practice English job interviews without memorizing scripts",
      summary:
        "Anchor your answer in three reusable beats—context, action, and result—and drill connector phrases instead of reciting paragraphs.",
      exampleEn: "I adapted quickly and met the deadline.",
      exampleJa: "素早く適応し、締め切りに間に合わせました。",
      note: "Rehearse both a crisp 30-second version and a 60-second version so follow-up questions never throw you off.",
    },
  },
  {
    slug: "recall",
    kind: "method",
    relatedDeckId: "cb24fbdd-d8be-4173-8665-a8b858ff2de2",
    ja: {
      category: "練習法",
      level: "基礎",
      title: "英単語を忘れた頃に思い出す復習法",
      summary:
        "一度に10回読むより、答えを隠して「うーん」と1回思い出すほうが記憶は強くなります。少し迷うタイミングこそ復習のチャンスです。",
      exampleEn: "Give me a moment to think.",
      exampleJa: "少し考える時間をください。",
      note: "答えを見た後に「あ、それか」で終わらせず、一度目を閉じて自分でもう一度発音すると次の定着率が変わります。",
    },
    en: {
      category: "Study Method",
      level: "Basics",
      title: "Why active recall beats rereading vocabulary lists",
      summary:
        "One honest attempt to pull a phrase from memory beats ten passive rereads—especially right before you are about to forget it.",
      exampleEn: "Give me a moment to think.",
      exampleJa: "少し考える時間をください。",
      note: "When you miss a card, close your eyes and say the phrase once in context before moving on.",
    },
  },
  {
    slug: "vlog-study",
    kind: "method",
    relatedDeckId: "bf3844de-9bf6-4e26-8597-dfc895ca886f",
    ja: {
      category: "練習法",
      level: "標準",
      title: "旅行Vlogを英語の教材にする方法",
      summary:
        "「見たものを説明する表現」と「感情を返すひとこと」の2つに絞って拾うと、Vlogの視聴時間がそのまま会話ストックになります。",
      exampleEn: "It's a bit pricey, though.",
      exampleJa: "まあ、ちょっと高いけどね。",
      note: "全部を止めながら観ると疲れます。1本あたり3表現だけ保存して、翌日のスキマ時間に動画付きで復習しましょう。",
    },
    en: {
      category: "Study Method",
      level: "Intermediate",
      title: "How to turn travel vlogs into real speaking practice",
      summary:
        "Don't stop for every unknown word. Collect just three high-value phrases per vlog: one for describing places, one for reactions, and one connector.",
      exampleEn: "It's a bit pricey, though.",
      exampleJa: "まあ、ちょっと高いけどね。",
      note: "Saving three scenes per video keeps watching fun while steadily building a personal deck of natural expressions.",
    },
  },
  {
    slug: "tone",
    kind: "method",
    relatedDeckId: "51ba8c71-7052-44f8-a168-7ca3cd3a3037",
    ja: {
      category: "練習法",
      level: "応用",
      title: "海外ドラマの強い英語を安全に言い換える練習",
      summary:
        "ドラマのスラングや強い表現は「聞いて分かる」と「自分で使う」を切り分けて覚えると安心です。職場で使える中立表現とペアで整理しましょう。",
      exampleEn: "What the hell happened? → What happened here?",
      exampleJa: "一体何があったんだ？ → ここで何があったんですか。",
      note: "感情の強さを外しても用件は残ります。相手を気遣いたい場面では Is everything okay? から入るのが自然です。",
    },
    en: {
      category: "Study Method",
      level: "Advanced",
      title: "Understand spicy drama English—and know safe alternatives",
      summary:
        "Separate phrases you need to recognize from phrases you want to say. Pair every sharp line with a calm, workplace-safe paraphrase.",
      exampleEn: "What the hell happened? → What happened here?",
      exampleJa: "一体何があったんだ？ → ここで何があったんですか。",
      note: "Keeping both registers side by side protects you from sounding harsh while keeping your listening comprehension sharp.",
    },
  },
];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guideTextForLocale(guide: GuideEntry, locale: Locale): GuideText {
  return guide[locale];
}
