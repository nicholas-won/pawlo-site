import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import MetaPixel from "@/components/MetaPixel";
import {
  APP_NAME,
  APP_STORE_URL,
  BRAND,
  CONTACT_EMAIL,
  SITE_URL,
  SOCIAL,
} from "@/lib/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

function stringifyJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const metadata: Metadata = {
  metadataBase: new URL("https://getpawlo.app"),
  title: "Pawlo: Shared Pet Care App — Free for Couples, Families & Roommates",
  description:
    "Pawlo is the shared pet care app that keeps your whole household in sync. Track feeding, walks, and medication together — so your pet is never double-fed or missed. Perfect for couples, families, and roommates. Free on iOS — no subscription.",
  keywords: [
    "shared pet care app",
    "pet care tracker for couples",
    "pet care app for roommates",
    "dog feeding tracker",
    "did someone feed the dog app",
    "who fed the dog app",
    "household pet schedule app",
    "pet medication tracker",
    "family pet care app",
    "shared dog care app",
    "pet chore tracker",
    "pet routine tracker",
    "coordinate pet care with partner",
    "dog walking tracker multiple people",
    "pet care coordination app",
  ],
  itunes: {
    appId: "6762538892",
  },
  openGraph: {
    title: "Pawlo: Shared Pet Care App — Free for Couples, Families & Roommates",
    description:
      "Never wonder if someone fed the pet again. Pawlo keeps your whole household in sync on feeding, walks, and meds — in real time. Free on iOS.",
    url: "https://getpawlo.app",
    siteName: APP_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pawlo: Shared Pet Care App — Free for Couples, Families & Roommates",
    description:
      "Never wonder if someone fed the pet again. Pawlo keeps your whole household in sync on feeding, walks, and meds — in real time. Free on iOS.",
    site: "@pawlohq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  verification: {
    // Proves domain ownership to Meta, which gates Aggregated Event
    // Measurement — the iOS event priority ranking. Must stay on every page.
    other: {
      "facebook-domain-verification": "zw19z5iowfvmoed6pfz6kddwsigtaa",
    },
  },
};

const organizationId = `${SITE_URL}/#organization`;

const schemaOrg = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: BRAND,
    legalName: BRAND,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
    },
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
    },
    sameAs: [APP_STORE_URL, SOCIAL.instagram, SOCIAL.tiktok, SOCIAL.facebook],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND,
    alternateName: APP_NAME,
    url: SITE_URL,
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#app`,
    name: APP_NAME,
    alternateName: BRAND,
    description:
      "Pawlo is the shared pet care app for households — one live checklist for feeds, walks, meds, and more, synced in real time to everyone who looks after your pet. Free, with no subscription and no locked features.",
    applicationCategory: "LifestyleApplication",
    applicationSubCategory: "Pet care",
    operatingSystem: "iOS 17.0 or later",
    url: SITE_URL,
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    isAccessibleForFree: true,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free. No subscription or in-app purchase required.",
    },
    featureList: [
      "One shared list — everyone sees the same tasks, live",
      "Attribution on every task — who did what, and when",
      "Double-dose protection — a warning before a second med gets given",
      "Smart reminders — per-task times that fit your real routine",
      "Household streaks",
      "Home screen widgets",
      "Care history — per pet and per person",
      "Multiple pets — dogs, cats, and everything else",
    ],
    screenshot: `${SITE_URL}/screenshots/home.png`,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        {schemaOrg.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }}
          />
        ))}
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
        <MetaPixel />
        <Script
          src="https://aromatic-caribou-889.convex.site/api/a/am_g7RQKc_UFDyaufnU"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
