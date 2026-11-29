import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "../components/LandingPage";
import { content, isLocale, site, type Locale } from "../lib/content";

export function generateStaticParams() {
  return [
    { locale: "ja" },
    { locale: "en" }
  ];
}

function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "ja";
  const t = content[locale];
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `${site.domain}/${locale}/`,
      languages: {
        "x-default": `${site.domain}/`,
        ja: `${site.domain}/ja/`,
        en: `${site.domain}/en/`
      }
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: `${site.domain}/${locale}/`,
      siteName: "LEXA",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      type: "website"
    }
  };
}

export default async function LocaleHomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale as Locale;
  const t = content[locale];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "LEXA",
      operatingSystem: "iOS",
      applicationCategory: "EducationalApplication",
      description: t.meta.description,
      url: `${site.domain}/${locale}/`,
      downloadUrl: site.appStoreUrl,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: locale === "ja" ? "JPY" : "USD"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "LEXA",
      url: site.domain,
      potentialAction: {
        "@type": "SearchAction",
        target: `${site.domain}/decks?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqSection.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  ];

  return (
    <>
      {jsonLd.map((entry, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(entry) }}
        />
      ))}
      <LandingPage locale={locale} />
    </>
  );
}
