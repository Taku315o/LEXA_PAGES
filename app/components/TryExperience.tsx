"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "../lib/content";

type DemoWord = {
  t: string;
  glossJa: string;
  glossEn: string;
  pos: string;
  target?: boolean;
};

type DemoScene = {
  slug: string;
  phrase: string;
  meaningJa: string;
  meaningEn: string;
  videoId: string;
  start: number;
  end: number;
  channel: string;
  en: string;
  ja: string;
  noteJa: string;
  noteEn: string;
  words: DemoWord[];
  quizOptionsJa: [string, string, string];
  quizOptionsEn: [string, string, string];
  correctIdx: number;
};

const DEMO_SCENES: DemoScene[] = [
  {
    slug: "pretty-much",
    phrase: "pretty much",
    meaningJa: "だいたい・要するに・ほぼ",
    meaningEn: "basically / mostly / almost completely",
    videoId: "TFx9KF2WChY",
    start: 291,
    end: 295,
    channel: "YouTube",
    en: "That's pretty much it.",
    ja: "だいたいそんなところです。",
    noteJa: "説明を締めるときの超定番フレーズ。pretty の「かわいい」は忘れ、pretty much を一息で聞き取ります。",
    noteEn: "A go-to phrase for wrapping up an explanation—heard as one smooth chunk.",
    words: [
      { t: "That's", glossJa: "それは", glossEn: "that is", pos: "PRON" },
      { t: "pretty", glossJa: "かなり・だいたい", glossEn: "fairly / mostly", pos: "ADV", target: true },
      { t: "much", glossJa: "ほとんど（pretty muchで「だいたい」）", glossEn: "nearly (part of 'pretty much')", pos: "ADV", target: true },
      { t: "it.", glossJa: "それだけ・以上", glossEn: "all of it", pos: "PRON" },
    ],
    quizOptionsJa: ["だいたいそんなところです。", "まだ半分しか終わっていない。", "かなり見た目がきれいだ。"],
    quizOptionsEn: ["That's basically it.", "We haven't even started yet.", "It looks very cute."],
    correctIdx: 0,
  },
  {
    slug: "make-sense",
    phrase: "make sense",
    meaningJa: "納得がいく・筋が通る",
    meaningEn: "be logical / be easy to understand",
    videoId: "ld1Uro6Y0n8",
    start: 391,
    end: 395,
    channel: "YouTube",
    en: "That makes sense now.",
    ja: "これで納得できた。",
    noteJa: "ネイティブの相槌でトップクラスに頻出。相手の説明が腑に落ちた瞬間の決まり文句です。",
    noteEn: "One of the most natural reactions when an explanation finally clicks.",
    words: [
      { t: "That", glossJa: "その話は", glossEn: "what you just said", pos: "PRON" },
      { t: "makes", glossJa: "（意味を）なす", glossEn: "forms / produces", pos: "VERB", target: true },
      { t: "sense", glossJa: "道理・筋（make senseで「納得する」）", glossEn: "logic (idiom: be clear)", pos: "NOUN", target: true },
      { t: "now.", glossJa: "今・これで", glossEn: "at this point", pos: "ADV" },
    ],
    quizOptionsJa: ["まったく意味が分からない。", "これで納得できた。", "もう一度やり直そう。"],
    quizOptionsEn: ["That doesn't help at all.", "Now I understand / that's logical.", "Let's start over tomorrow."],
    correctIdx: 1,
  },
  {
    slug: "are-you-kidding-me",
    phrase: "Are you kidding me?",
    meaningJa: "うそでしょ？・冗談でしょ？",
    meaningEn: "You can't be serious! / No way!",
    videoId: "nWZHqRaoz5E",
    start: 1,
    end: 6,
    channel: "YouTube",
    en: "Are you kidding me? We won?",
    ja: "うそでしょ？ 私たち勝ったの？",
    noteJa: "声のトーン次第で「嬉しい驚き」にも「抗議」にもなる万能リアクション。実動画の表情と一緒に覚えます。",
    noteEn: "Tone shifts this from joyful disbelief to frustration—video context makes the difference unmistakable.",
    words: [
      { t: "Are", glossJa: "（疑問文）", glossEn: "are", pos: "AUX", target: true },
      { t: "you", glossJa: "あなた", glossEn: "you", pos: "PRON", target: true },
      { t: "kidding", glossJa: "冗談を言っている", glossEn: "joking", pos: "VERB", target: true },
      { t: "me?", glossJa: "私に", glossEn: "to me", pos: "PRON", target: true },
      { t: "We", glossJa: "私たち", glossEn: "we", pos: "PRON" },
      { t: "won?", glossJa: "勝ったの？", glossEn: "achieved victory?", pos: "VERB" },
    ],
    quizOptionsJa: ["勝敗を最初から知っていた。", "先に帰ってもいい？", "うそでしょ？ 冗談でしょ？"],
    quizOptionsEn: ["I already knew the result.", "Can I head home early?", "No way—are you serious?"],
    correctIdx: 2,
  },
];

declare global {
  interface Window {
    YT?: {
      Player: new (el: HTMLElement, opts: Record<string, unknown>) => {
        getCurrentTime: () => number;
        seekTo: (s: number, allow: boolean) => void;
        playVideo: () => void;
        pauseVideo: () => void;
        setPlaybackRate: (r: number) => void;
        loadVideoById: (opts: { videoId: string; startSeconds: number }) => void;
        destroy: () => void;
      };
      PlayerState?: { PLAYING: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function TryExperience({
  locale,
  appStoreUrl,
}: {
  locale: Locale;
  appStoreUrl: string;
}) {
  const ja = locale === "ja";
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"watch" | "quiz" | "done">("watch");
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedWord, setSelectedWord] = useState<DemoWord | null>(null);
  const [loopOn, setLoopOn] = useState(true);
  const [slowOn, setSlowOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<InstanceType<NonNullable<Window["YT"]>["Player"]> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const loopOnRef = useRef(loopOn);
  const sceneRef = useRef(DEMO_SCENES[idx]);
  loopOnRef.current = loopOn;
  sceneRef.current = DEMO_SCENES[idx];

  const scene = DEMO_SCENES[idx];

  function destroyPlayer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      playerRef.current?.destroy();
    } catch {}
    playerRef.current = null;
    mountRef.current?.replaceChildren();
  }

  useEffect(() => {
    return () => {
      destroyPlayer();
    };
  }, []);

  function startPoll() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      let t = 0;
      try {
        t = p.getCurrentTime();
      } catch {
        return;
      }
      const s = sceneRef.current;
      if (t >= s.end - 0.12) {
        if (loopOnRef.current) p.seekTo(s.start, true);
        else {
          p.pauseVideo();
          setPlaying(false);
        }
      }
    }, 60);
  }

  function loadApi(): Promise<NonNullable<Window["YT"]>> {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    return new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        if (window.YT) resolve(window.YT);
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => reject(new Error("YT failed"));
      document.head.append(tag);
    });
  }

  async function playScene(targetScene = scene) {
    setPlaying(true);
    setSelectedWord(null);
    if (playerRef.current && mountRef.current && mountRef.current.childElementCount > 0) {
      playerRef.current.loadVideoById({ videoId: targetScene.videoId, startSeconds: targetScene.start });
      try {
        playerRef.current.setPlaybackRate(slowOn ? 0.75 : 1);
      } catch {}
      startPoll();
      return;
    }
    destroyPlayer();
    if (!mountRef.current) return;
    const hostEl = document.createElement("div");
    mountRef.current.replaceChildren(hostEl);
    try {
      const YT = await loadApi();
      playerRef.current = new YT.Player(hostEl, {
        host: "https://www.youtube-nocookie.com",
        videoId: targetScene.videoId,
        playerVars: {
          autoplay: 1,
          controls: 1,
          rel: 0,
          playsinline: 1,
          start: Math.floor(targetScene.start),
        },
        events: {
          onReady(ev: { target: { setPlaybackRate: (r: number) => void; seekTo: (s: number, a: boolean) => void; playVideo: () => void } }) {
            ev.target.setPlaybackRate(slowOn ? 0.75 : 1);
            ev.target.seekTo(targetScene.start, true);
            ev.target.playVideo();
            startPoll();
          },
        },
      });
    } catch {
      setPlaying(false);
    }
  }

  function handleSaveCurrent() {
    setSaved((prev) => (prev.includes(scene.slug) ? prev : [...prev, scene.slug]));
  }

  function nextScene() {
    setSelectedWord(null);
    if (idx + 1 < DEMO_SCENES.length) {
      const next = idx + 1;
      setIdx(next);
      if (playerRef.current) {
        playScene(DEMO_SCENES[next]);
      } else {
        setPlaying(false);
      }
    } else {
      destroyPlayer();
      setPlaying(false);
      setPhase("quiz");
      setQuizIdx(0);
      setQuizPicked(null);
    }
  }

  function toggleSlow() {
    const next = !slowOn;
    setSlowOn(next);
    try {
      playerRef.current?.setPlaybackRate(next ? 0.75 : 1);
    } catch {}
  }

  const activeQuiz = DEMO_SCENES[quizIdx];
  const quizOptions = ja ? activeQuiz.quizOptionsJa : activeQuiz.quizOptionsEn;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-6 flex items-center justify-between text-xs font-bold tracking-wider text-[#6E6E73] dark:text-[#9A9AA3]">
        <span>
          {phase === "watch"
            ? ja
              ? `STEP 1 · 動画体験 (${idx + 1}/${DEMO_SCENES.length})`
              : `STEP 1 · WATCH & TAP (${idx + 1}/${DEMO_SCENES.length})`
            : phase === "quiz"
              ? ja
                ? `STEP 2 · SNS解除クイズ体験 (${quizIdx + 1}/${DEMO_SCENES.length})`
                : `STEP 2 · UNLOCK QUIZ (${quizIdx + 1}/${DEMO_SCENES.length})`
              : ja
                ? "体験完了"
                : "DEMO COMPLETE"}
        </span>
        <span className="text-[#E62236]">
          {ja ? `保存済み ${saved.length}語` : `${saved.length} saved`}
        </span>
      </div>

      {phase === "watch" && (
        <div className="overflow-hidden rounded-[32px] border border-black/5 bg-white dark:border-white/10 dark:bg-[#16161A]">
          {/* Video stage */}
          <div className="relative aspect-video w-full bg-[#0B0B0D]">
            <div ref={mountRef} className="absolute inset-0 h-full w-full [&_iframe]:h-full [&_iframe]:w-full" />
            {!playing && (
              <button
                type="button"
                onClick={() => playScene(scene)}
                className="group absolute inset-0 flex items-center justify-center bg-black/50"
                aria-label={ja ? "動画をループ再生" : "Play looping clip"}
              >
                <img
                  src={`https://i.ytimg.com/vi/${scene.videoId}/hqdefault.jpg`}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-75 transition group-hover:opacity-90"
                />
                <span className="relative z-10 rounded-full bg-[#E62236] px-7 py-3.5 text-sm font-extrabold text-white shadow-xl">
                  ▶ {ja ? "フレーズをループ再生" : "Loop this phrase"}
                </span>
              </button>
            )}
          </div>

          {/* Interactive subtitles */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-lg font-extrabold leading-relaxed text-[#111113] dark:text-[#F5F5F7] sm:text-2xl">
              {scene.words.map((w, wi) => (
                <button
                  key={`${scene.slug}-${wi}`}
                  type="button"
                  onClick={() => setSelectedWord(w)}
                  className={`rounded-lg px-2 py-0.5 transition hover:bg-[#E62236]/15 ${
                    w.target
                      ? "underline decoration-[#E62236]/60 decoration-2 underline-offset-4"
                      : ""
                  }`}
                >
                  {w.t}
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#9A9AA3] sm:text-base">
              {ja ? scene.ja : scene.meaningEn}
            </p>
            <p className="mt-2 text-xs font-medium text-[#8E8E93]">
              {ja ? "↑ どの単語でもタップすると文脈上の意味が開きます" : "↑ Tap any word above to inspect its meaning in context"}
            </p>

            {selectedWord && (
              <div className="mt-4 rounded-2xl bg-[#F5F5F7] p-4 dark:bg-[#1E1E24]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-lg font-black text-[#111113] dark:text-[#F5F5F7]">
                      {selectedWord.t}
                    </strong>
                    <span className="ml-2 text-xs font-bold text-[#E62236]">
                      {selectedWord.pos}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleSaveCurrent();
                      setSelectedWord(null);
                    }}
                    className="rounded-full bg-[#E62236] px-4 py-1.5 text-xs font-bold text-white"
                  >
                    {saved.includes(scene.slug)
                      ? ja
                        ? "★ 保存済"
                        : "★ Saved"
                      : ja
                        ? "＋ 保存する"
                        : "+ Save"}
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#111113] dark:text-[#F5F5F7]">
                  {ja ? selectedWord.glossJa : selectedWord.glossEn}
                </p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLoopOn((v) => !v)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  loopOn
                    ? "bg-[#E62236]/10 text-[#E62236]"
                    : "bg-[#F5F5F7] text-[#6E6E73] dark:bg-[#1E1E24] dark:text-[#9A9AA3]"
                }`}
              >
                {loopOn ? (ja ? "🔁 ループ ON" : "🔁 Loop ON") : ja ? "🔁 ループ OFF" : "🔁 Loop OFF"}
              </button>
              <button
                type="button"
                onClick={toggleSlow}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  slowOn
                    ? "bg-[#E62236]/10 text-[#E62236]"
                    : "bg-[#F5F5F7] text-[#6E6E73] dark:bg-[#1E1E24] dark:text-[#9A9AA3]"
                }`}
              >
                {slowOn ? "🐢 0.75x" : "1.0x"}
              </button>
              <button
                type="button"
                onClick={handleSaveCurrent}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  saved.includes(scene.slug)
                    ? "bg-[#111113] text-white dark:bg-white dark:text-[#111113]"
                    : "bg-[#F5F5F7] text-[#111113] dark:bg-[#1E1E24] dark:text-[#F5F5F7]"
                }`}
              >
                {saved.includes(scene.slug)
                  ? ja
                    ? "★ 保存済み"
                    : "★ Saved"
                  : ja
                    ? "＋ この表現を保存"
                    : "+ Save phrase"}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 dark:border-white/10">
              <p className="text-xs text-[#6E6E73] dark:text-[#9A9AA3]">
                {ja ? scene.noteJa : scene.noteEn}
              </p>
              <button
                type="button"
                onClick={nextScene}
                className="ml-4 shrink-0 rounded-full bg-[#E62236] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#cc1c2e]"
              >
                {idx + 1 < DEMO_SCENES.length
                  ? ja
                    ? "次の動画 →"
                    : "Next clip →"
                  : ja
                    ? "解除クイズへ →"
                    : "Try unlock quiz →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === "quiz" && (
        <div className="rounded-[32px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-[#16161A] sm:p-10">
          <p className="text-xs font-bold tracking-wider text-[#E62236]">
            {ja ? "SNSを開く前の3択クイズ（体験）" : "Pre-scroll unlock quiz preview"}
          </p>
          <h2 lang="en" className="mt-3 text-3xl font-black text-[#111113] dark:text-[#F5F5F7]">
            {activeQuiz.phrase}
          </h2>
          <p lang="en" className="mt-2 text-base text-[#6E6E73] dark:text-[#9A9AA3]">
            “{activeQuiz.en}”
          </p>

          <div className="mt-6 space-y-2.5">
            {quizOptions.map((opt, oi) => {
              const picked = quizPicked !== null;
              const isCorrect = oi === activeQuiz.correctIdx;
              const isChosen = quizPicked === oi;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked}
                  onClick={() => {
                    setQuizPicked(oi);
                    if (isCorrect) setCorrectCount((c) => c + 1);
                  }}
                  className={`w-full rounded-2xl border px-5 py-3.5 text-left text-sm font-bold transition ${
                    !picked
                      ? "border-black/10 bg-[#F5F5F7] text-[#111113] hover:border-[#E62236] dark:border-white/10 dark:bg-[#1E1E24] dark:text-[#F5F5F7]"
                      : isCorrect
                        ? "border-emerald-500 bg-emerald-500/10 text-[#111113] dark:text-[#F5F5F7]"
                        : isChosen
                          ? "border-[#E62236] bg-[#E62236]/10 text-[#111113] dark:text-[#F5F5F7]"
                          : "border-black/5 opacity-55 dark:border-white/10"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {quizPicked !== null && (
            <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 dark:border-white/10">
              <p className="text-sm font-bold text-[#111113] dark:text-[#F5F5F7]">
                {quizPicked === activeQuiz.correctIdx
                  ? ja
                    ? "正解！"
                    : "Correct!"
                  : ja
                    ? "次で覚えられます！"
                    : "Got it for next time!"}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (quizIdx + 1 < DEMO_SCENES.length) {
                    setQuizIdx((q) => q + 1);
                    setQuizPicked(null);
                  } else {
                    setPhase("done");
                  }
                }}
                className="rounded-full bg-[#E62236] px-6 py-3 text-sm font-bold text-white"
              >
                {quizIdx + 1 < DEMO_SCENES.length
                  ? ja
                    ? "次の問題 →"
                    : "Next question →"
                  : ja
                    ? "結果を見る"
                    : "See results"}
              </button>
            </div>
          )}
        </div>
      )}

      {phase === "done" && (
        <div className="rounded-[32px] bg-[#111113] p-8 text-center text-white dark:border dark:border-white/10 dark:bg-[#16161A] sm:p-12">
          <p className="text-xs font-bold tracking-widest text-[#E62236]">
            {ja ? `SCORE ${correctCount} / ${DEMO_SCENES.length}` : `SCORE ${correctCount} / ${DEMO_SCENES.length}`}
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            {ja
              ? "今チェックした3表現、明日には忘れかけます。"
              : "Lock these 3 phrases into long-term memory."}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/75 sm:text-base">
            {ja
              ? "iPhone版LEXAなら、出会った動画シーンごと忘却曲線（FSRS）が最適なタイミングで出題。さらにSNSを開く衝動を5問クイズに変えて継続できます。"
              : "In the LEXA iPhone app, on-device FSRS schedules each word with its real video scene—and Screen Time turns scrolling impulses into quick 5-card reviews."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={appStoreUrl}
              className="rounded-full bg-[#E62236] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#cc1c2e]"
            >
              {ja ? "App Storeで無料ダウンロード →" : "Download Free on App Store →"}
            </a>
            <a
              href="/phrases/en-ja"
              className="rounded-full bg-white/10 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              {ja ? "もっと動画フレーズを見る" : "Explore more video phrases"}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              destroyPlayer();
              setIdx(0);
              setQuizIdx(0);
              setQuizPicked(null);
              setCorrectCount(0);
              setPhase("watch");
              setPlaying(false);
            }}
            className="mt-6 text-xs font-semibold text-white/60 underline underline-offset-4 hover:text-white"
          >
            {ja ? "もう一度体験する" : "Replay demo"}
          </button>
        </div>
      )}
    </div>
  );
}
