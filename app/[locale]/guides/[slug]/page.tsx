import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appStoreCampaignUrl, isLocale, locales, site, type Locale } from "../../../lib/content";
import { GUIDES, getGuideBySlug } from "../../../lib/guides";

export function generateStaticParams() {
  return locales.flatMap((locale) => GUIDES.map((g) => ({ locale, slug: g.slug })));
}

function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ja";
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  const t = guide[locale];
  return {
    title: t.title,
    description: t.summary,
    alternates: {
      canonical: `${site.domain}/${locale}/guides/${guide.slug}/`,
      languages: {
        ja: `${site.domain}/ja/guides/${guide.slug}/`,
        en: `${site.domain}/en/guides/${guide.slug}/`,
      },
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const ja = locale === "ja";
  const t = guide[locale];
  const others = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);
  const canonicalUrl = `${site.domain}/${locale}/guides/${guide.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${site.domain}/${locale}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: ja ? "使い方ガイド" : "Guides",
          item: `${site.domain}/${locale}/guides/`,
        },
        { "@type": "ListItem", position: 3, name: t.title, item: canonicalUrl },
      ],
    },
    t.steps
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: t.title,
          description: t.summary,
          step: t.steps.map((text, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            text,
          })),
        }
      : {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: t.title,
          description: t.summary,
          inLanguage: locale,
          author: { "@type": "Organization", name: "LEXA" },
          url: canonicalUrl,
        },
  ];

  return (
    <main className="px-6 py-12 lg:px-10 lg:py-20">
      {jsonLd.map((entry, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(entry) }}
        />
      ))}
      <article className="mx-auto max-w-3xl">
        <nav className="mb-6 text-sm font-semibold text-[#6E6E73] dark:text-[#9A9AA3]">
          <Link href={`/${locale}/guides/`} className="hover:text-[#111113] dark:hover:text-white">
            ← {ja ? "ガイド一覧" : "All guides"}
          </Link>
        </nav>

        <section className="rounded-[32px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-[#16161A] sm:p-10">
          <span className="text-xs font-bold tracking-wider text-[#E62236]">
            {t.category} · {t.level}
          </span>
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#111113] dark:text-[#F5F5F7] sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-[#6E6E73] dark:text-[#9A9AA3] sm:text-lg">
            {t.summary}
          </p>
        </section>

        {t.steps && (
          <section className="mt-6 rounded-[28px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-[#16161A] sm:p-9">
            <h2 className="text-xl font-black text-[#111113] dark:text-[#F5F5F7]">
              {ja ? "LEXAで試す手順" : "Step-by-step instructions"}
            </h2>
            <ol className="mt-5 space-y-4">
              {t.steps.map((step, i) => (
                <li key={i} className="flex gap-4 text-base leading-7 text-[#111113] dark:text-[#F5F5F7]">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E62236]/10 text-xs font-black text-[#E62236]">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            {t.downloadCsv && (
              <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10">
                <a
                  href="/lexa-example.csv"
                  download
                  className="inline-flex items-center rounded-full border border-black/15 px-5 py-2.5 text-sm font-bold text-[#111113] transition hover:border-[#E62236] hover:text-[#E62236] dark:border-white/20 dark:text-[#F5F5F7]"
                >
                  {ja ? "例文付きCSVサンプルをダウンロード ↓" : "Download sample CSV ↓"}
                </a>
              </div>
            )}
          </section>
        )}

        <section className="mt-6 rounded-[28px] border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-[#16161A] sm:p-9">
          <span className="text-xs font-bold tracking-wider text-[#6E6E73] dark:text-[#9A9AA3]">
            {ja ? "例文" : "EXAMPLE"}
          </span>
          <p lang="en" className="mt-2 text-2xl font-bold leading-snug text-[#111113] dark:text-[#F5F5F7]">
            {t.exampleEn}
          </p>
          <p className="mt-2 text-base text-[#6E6E73] dark:text-[#9A9AA3]">{t.exampleJa}</p>
          <p className="mt-5 border-t border-black/10 pt-4 text-sm leading-7 text-[#6E6E73] dark:border-white/10 dark:text-[#9A9AA3]">
            {t.note}
          </p>
        </section>

        <aside className="mt-8 rounded-[32px] bg-[#111113] p-8 text-white dark:bg-[#16161A] dark:border dark:border-white/10">
          <h2 className="text-2xl font-black">
            {ja ? "動画で出会った言葉を、忘れる前に復習。" : "Review every phrase with its real video scene."}
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/70">
            {ja
              ? "アカウント登録不要・無料で開始。関連デッキをそのままLEXAで開けます。"
              : "Free to start on iPhone with no account required. Open the related deck directly in LEXA."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={appStoreCampaignUrl(`web_guide_${guide.slug}`)}
              className="rounded-full bg-[#E62236] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#cc1c2e]"
            >
              {ja ? "App Storeで入手" : "Get on App Store"}
            </a>
            <a
              href={`lexa://d/${guide.relatedDeckId}`}
              className="rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              {ja ? "関連デッキをアプリで開く" : "Open deck in LEXA"}
            </a>
            <a
              href="/phrases/en-ja"
              className="rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              {ja ? "動画フレーズ辞書 →" : "Video phrase dictionary →"}
            </a>
          </div>
        </aside>

        <section className="mt-12">
          <h2 className="text-xl font-black text-[#111113] dark:text-[#F5F5F7]">
            {ja ? "あわせて読みたいガイド" : "More guides"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/${locale}/guides/${o.slug}/`}
                className="rounded-2xl border border-black/5 bg-white p-5 transition hover:border-[#E62236] dark:border-white/10 dark:bg-[#16161A]"
              >
                <span className="text-xs font-bold text-[#E62236]">{o[locale].category}</span>
                <p className="mt-1 text-sm font-bold text-[#111113] dark:text-[#F5F5F7]">
                  {o[locale].title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
