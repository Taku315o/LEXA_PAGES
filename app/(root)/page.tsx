import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffafa] px-6 py-16 text-lexa-ink dark:bg-[#110d0f] dark:text-white">
      <div className="w-full max-w-lg text-center">
        <Image
          src="/assets/lexa-logo.png"
          alt=""
          width={64}
          height={64}
          className="mx-auto mb-6 h-16 w-16 rounded-[18px]"
        />
        <h1 className="text-3xl font-bold tracking-normal sm:text-4xl">Learn languages with LEXA</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-lexa-muted dark:text-white/70">
          LEXA is a language learning app for iPhone. Learn words in context with short
          videos, save useful phrases, and practice them with spaced repetition.
        </p>
        <nav aria-label="Website language" className="mx-auto mt-8 grid max-w-xs grid-cols-2 gap-3">
          <Link
            href="/ja/"
            hrefLang="ja"
            lang="ja"
            className="rounded-full border border-lexa-line px-5 py-3 text-sm font-bold transition hover:border-lexa-coral dark:border-white/20"
          >
            日本語
          </Link>
          <Link
            href="/en/"
            hrefLang="en"
            className="rounded-full border border-lexa-line px-5 py-3 text-sm font-bold transition hover:border-lexa-coral dark:border-white/20"
          >
            English
          </Link>
        </nav>
        <p className="mt-7">
          <a href="/decks" className="text-sm font-semibold underline underline-offset-4">
            Browse vocabulary decks
          </a>
        </p>
      </div>
    </main>
  );
}
