import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appStoreCampaignUrl, isLocale, locales, site, type Locale } from "../../lib/content";
import { GUIDES } from "../../lib/guides";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ja";
  const ja = locale === "ja";
  const title = ja ? "使い方・学習法ガイド" : "Guides & Study Methods";
  const description = ja
    ? "YouTube字幕の保存、CSV取り込み、SNSブロッカー設定、FSRS復習・シャドーイング手順までをまとめました。"
    : "Step-by-step iPhone setup guides for YouTube caption saving, CSV imports, Screen Time blocking, and FSRS video study.";

  return {
    title,
    description,
    alternates: {
      canonical: `${site.domain}/${locale}/guides/`,
      languages: {
        ja: `${site.domain}/ja/guides/`,
        en: `${site.domain}/en/guides/`,
      },
    },
  };
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const ja = locale === "ja";

  const featureGuides = GUIDES.filter((g) => g.kind === "feature");
  const methodGuides = GUIDES.filter((g) => g.kind === "method");

  return (
    <main className="px-6 py-16 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-[#E62236]">
            {ja ? "LEXA GUIDES" : "LEXA GUIDES"}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-[#111113] dark:text-[#F5F5F7] sm:text-5xl">
            {ja ? "使い方・学習法ガイド" : "Guides & Study Methods"}
          </h1>
          <p className="mt-4 text-base leading-7 text-[#6E6E73] dark:text-[#9A9AA3] sm:text-lg">
            {ja
              ? "iPhone版LEXAの設定手順と、動画・FSRSを使った効果的な学習法をまとめました。英語フレーズや動画シーンは「動画フレーズ辞書」から探せます。"
              : "Practical iPhone setup tutorials and science-backed routines for video vocabulary and spaced repetition."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/phrases/en-ja"
              className="rounded-full bg-[#111113] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#E62236] dark:bg-white dark:text-[#111113] dark:hover:bg-[#E62236] dark:hover:text-white"
            >
              {ja ? "動画フレーズ辞書を見る →" : "Explore video phrase dictionary →"}
            </a>
            <Link
              href={`/${locale}/try/`}
              className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-bold text-[#111113] transition hover:border-[#E62236] hover:text-[#E62236] dark:border-white/20 dark:text-[#F5F5F7]"
            >
              {ja ? "30秒で体験する" : "Try 30-second demo"}
            </Link>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-black tracking-tight text-[#111113] dark:text-[#F5F5F7]">
            {ja ? "iPhone設定・機能の使い方" : "iPhone Setup & Features"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {featureGuides.map((g) => {
              const t = g[locale];
              return (
                <Link
                  key={g.slug}
                  href={`/${locale}/guides/${g.slug}/`}
                  className="flex flex-col justify-between rounded-[24px] border border-black/5 bg-white p-6 transition hover:border-[#E62236] dark:border-white/10 dark:bg-[#16161A]"
                >
                  <div>
                    <span className="text-xs font-bold text-[#E62236]">
                      {t.category} · {t.level}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#111113] dark:text-[#F5F5F7]">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#6E6E73] dark:text-[#9A9AA3]">
                      {t.summary}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#111113] dark:text-[#F5F5F7]">
                    {ja ? "手順を見る →" : "Read guide →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-black tracking-tight text-[#111113] dark:text-[#F5F5F7]">
            {ja ? "動画×記憶の学習メソッド" : "Video & Memory Study Methods"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {methodGuides.map((g) => {
              const t = g[locale];
              return (
                <Link
                  key={g.slug}
                  href={`/${locale}/guides/${g.slug}/`}
                  className="flex flex-col justify-between rounded-[24px] border border-black/5 bg-white p-6 transition hover:border-[#E62236] dark:border-white/10 dark:bg-[#16161A]"
                >
                  <div>
                    <span className="text-xs font-bold text-[#6E6E73] dark:text-[#9A9AA3]">
                      {t.category} · {t.level}
                    </span>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#111113] dark:text-[#F5F5F7]">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#6E6E73] dark:text-[#9A9AA3]">
                      {t.summary}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#111113] dark:text-[#F5F5F7]">
                    {ja ? "読む →" : "Read →"}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-16 rounded-[32px] bg-[#111113] px-8 py-12 text-center text-white dark:bg-[#16161A]">
          <h2 className="text-2xl font-black sm:text-3xl">
            {ja
              ? "SNSを開く衝動を、毎日の復習習慣に。"
              : "Turn every scroll impulse into effortless review."}
          </h2>
          <a
            href={appStoreCampaignUrl(`web_guides_index_${locale}`)}
            className="mt-6 inline-flex rounded-full bg-[#E62236] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#cc1c2e]"
          >
            {ja ? "App Storeで無料ダウンロード" : "Download Free on App Store"}
          </a>
        </div>
      </div>
    </main>
  );
}
