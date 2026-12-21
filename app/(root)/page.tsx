import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5F7] px-6 py-16 text-[#111113] dark:bg-[#0B0B0D] dark:text-[#F5F5F7]">
      <div className="w-full max-w-xl rounded-[32px] border border-black/5 bg-white p-8 text-center dark:border-white/10 dark:bg-[#16161A] sm:p-12">
        <Image
          src="/assets/lexa-logo.png"
          alt=""
          width={64}
          height={64}
          className="mx-auto mb-6 h-16 w-16 rounded-[18px]"
          priority
        />
        <h1 className="text-4xl font-black tracking-tight text-[#111113] dark:text-[#F5F5F7] sm:text-5xl">
          LEXA
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#6E6E73] dark:text-[#9A9AA3]">
          <span lang="ja">
            語学学習アプリLEXAの公式サイトです。
            <br />
            表示言語を選んでください。
          </span>
          <br />
          Choose your website language.
        </p>

        <nav
          aria-label="Website language"
          className="mx-auto mt-8 grid max-w-xs grid-cols-2 gap-3"
        >
          <Link
            href="/ja/"
            hrefLang="ja"
            lang="ja"
            className="rounded-full bg-[#E62236] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#cc1c2e]"
          >
            日本語
          </Link>
          <Link
            href="/en/"
            hrefLang="en"
            className="rounded-full bg-[#111113] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#E62236] dark:bg-white dark:text-[#111113] dark:hover:bg-[#E62236] dark:hover:text-white"
          >
            English
          </Link>
        </nav>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-black/10 pt-6 text-sm font-semibold text-[#6E6E73] dark:border-white/10 dark:text-[#9A9AA3]">
          <a
            href="/phrases/en-ja"
            className="transition hover:text-[#111113] hover:underline underline-offset-4 dark:hover:text-[#F5F5F7]"
          >
            Video phrase dictionary (日本語で英語を学ぶ)
          </a>
          <Link
            href="/en/try/"
            className="transition hover:text-[#111113] hover:underline underline-offset-4 dark:hover:text-[#F5F5F7]"
          >
            Try 30-second interactive demo
          </Link>
          <a
            href="/decks"
            className="underline underline-offset-4 transition hover:text-[#111113] dark:hover:text-[#F5F5F7]"
          >
            Browse vocabulary decks
          </a>
        </div>
      </div>
    </main>
  );
}
