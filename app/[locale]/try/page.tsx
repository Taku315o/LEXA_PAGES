import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TryExperience } from "../../components/TryExperience";
import { appStoreCampaignUrl, isLocale, locales, site, type Locale } from "../../lib/content";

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
  return {
    title: ja ? "30秒で体験｜動画ループ＆解除クイズ" : "Try LEXA in 30 Seconds | Video Loop & Unlock Quiz",
    description: ja
      ? "アプリをインストールする前に、リアル動画のフレーズループ・字幕タップ辞書・SNS解除クイズをブラウザで体験。"
      : "Experience LEXA's phrase-looping videos, tappable contextual subtitles, and pre-scroll unlock quiz right in your browser.",
    alternates: {
      canonical: `${site.domain}/${locale}/try/`,
      languages: {
        ja: `${site.domain}/ja/try/`,
        en: `${site.domain}/en/try/`,
      },
    },
  };
}

export default async function TryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const ja = locale === "ja";

  return (
    <main className="px-6 py-14 lg:px-10 lg:py-20">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-bold tracking-widest text-[#E62236]">
          {ja ? "INTERACTIVE DEMO" : "INTERACTIVE DEMO"}
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-[#111113] dark:text-[#F5F5F7] sm:text-5xl">
          {ja ? "30秒で、LEXAを体験。" : "Try LEXA in 30 seconds."}
        </h1>
        <p className="mt-4 text-base leading-7 text-[#6E6E73] dark:text-[#9A9AA3]">
          {ja
            ? "動画のフレーズループ → 字幕タップで意味確認 → SNSを開く前の3択クイズまで、このページだけで試せます。"
            : "Loop real clips, tap any word for context, and preview the pre-scroll unlock quiz before installing."}
        </p>
      </div>
      <TryExperience
        locale={locale}
        appStoreUrl={appStoreCampaignUrl(`web_try_${locale}`)}
      />
    </main>
  );
}
