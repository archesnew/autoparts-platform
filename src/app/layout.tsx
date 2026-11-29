import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { RouteLoadingProvider } from "@/components/brand/route-loading-provider";
import { CookieConsentBanner } from "@/components/ui/cookie-consent-banner";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const isStaging =
  process.env.NEXT_PUBLIC_APP_ENV === "staging" ||
  process.env.BETTER_AUTH_URL?.includes("staging") ||
  process.env.BETTER_AUTH_URL?.includes("netlify.app");

export const metadata: Metadata = {
  metadataBase: new URL(isStaging ? "https://zaptut-staging.netlify.app" : "https://zaptut.pro"),
  title: "ZAPTUT.PRO — Запчасти. Без границ.",
  description: "Единый поиск автозапчастей по VIN, OEM и названию в России, Беларуси и Польше. Новые детали и предложения авторазборок.",
  robots: isStaging ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    title: "ZAPTUT.PRO — Запчасти. Без границ.",
    description: "Единый поиск автозапчастей в России, Беларуси и Польше.",
    url: "https://zaptut.pro",
    siteName: "ZAPTUT.PRO",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/brake-hero.webp", width: 1200, height: 630, alt: "ZAPTUT.PRO — поиск автозапчастей" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAPTUT.PRO — Запчасти. Без границ.",
    description: "Единый поиск автозапчастей в России, Беларуси и Польше.",
    images: ["/brake-hero.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://zaptut.pro/#organization",
      name: "ZAPTUT.PRO",
      url: "https://zaptut.pro",
      logo: "https://zaptut.pro/zaptut-logo.webp",
      areaServed: ["RU", "BY", "PL"],
      contactPoint: {
        "@type": "ContactPoint",
        email: "privacy@zaptut.pro",
        contactType: "customer service",
        availableLanguage: "Russian",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://zaptut.pro/#website",
      url: "https://zaptut.pro",
      name: "ZAPTUT.PRO",
      inLanguage: "ru-RU",
      publisher: { "@id": "https://zaptut.pro/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://zaptut.pro/catalog?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={onest.className}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <RouteLoadingProvider>{children}</RouteLoadingProvider>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
