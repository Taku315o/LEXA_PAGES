import type { Metadata } from "next";
import Script from "next/script";
import "../globals.css";

const analyticsToken = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lexa-learn.com"),
  title: "LEXA | 日本語・English",
  description: "LEXA公式サイトの表示言語を選択してください。Choose Japanese or English to explore LEXA for iPhone.",
  alternates: {
    canonical: "/",
    languages: {
      "x-default": "/",
      ja: "/ja/",
      en: "/en/",
    },
  },
  icons: {
    icon: "/assets/lexa-logo.png",
    apple: "/assets/lexa-logo.png"
  }
};

const themeBootScript = `
(() => {
  try {
    const saved = localStorage.getItem("lexa-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "light" || saved === "dark" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {analyticsToken ? (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
            strategy="afterInteractive"
          />
        ) : null}
        <Script src="/store-click.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
