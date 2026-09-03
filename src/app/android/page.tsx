import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, APP_STORE_URL, SITE_URL } from "@/lib/site";
import AndroidWaitlist from "./AndroidWaitlist";
import styles from "./android.module.css";

export const metadata: Metadata = {
  title: "Pawlo for Android — Join the Waitlist",
  description:
    "Pawlo, the free shared pet care app, is iPhone-only today. Android is on the roadmap — leave your email and we'll tell you the day it ships.",
  alternates: { canonical: `${SITE_URL}/android` },
  openGraph: {
    title: "Pawlo for Android — Join the Waitlist",
    description:
      "The free shared pet care app for households is coming to Android. Get notified the day it ships.",
    url: `${SITE_URL}/android`,
    siteName: APP_NAME,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Pawlo available on Android?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not yet. Pawlo is currently iOS-only (iPhone, iOS 17 or later). Android is on the roadmap; join the waitlist at getpawlo.app/android to be emailed when it ships.",
      },
    },
    {
      "@type": "Question",
      name: "Will Pawlo for Android be free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pawlo on iOS is completely free — no trial, no subscription, no locked features — and that's the plan for every platform.",
      },
    },
  ],
};

export default function AndroidPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <div className={styles.blob} />
        <div className={styles.inner}>
          <div className={styles.icon} aria-hidden="true">🤖🐾</div>
          <span className="label-tag">Android waitlist</span>
          <h1 className={styles.heading}>
            Pawlo for Android is <span className={styles.highlight}>on the way.</span>
          </h1>
          <p className={styles.copy}>
            Pawlo is the free shared pet care app for households — one live
            checklist for feeds, walks, and meds, with a name and time on every
            task. Today it&apos;s iPhone-only. Leave your email and we&apos;ll tell
            you the day the Android app ships. Nothing else, no newsletter unless
            you ask.
          </p>

          <AndroidWaitlist />

          <p className={styles.meanwhile}>
            Meanwhile, anyone in your household with an iPhone can use Pawlo
            today —{" "}
            <a href={APP_STORE_URL} id="android-ios-cta" target="_blank" rel="noopener noreferrer">
              get it free on the App Store
            </a>
            . Curious how it works? See how it fits{" "}
            <Link href="/pet-care-app-for-couples">couples</Link>,{" "}
            <Link href="/pet-care-app-for-families">families</Link>, and{" "}
            <Link href="/pet-care-app-for-roommates">roommates</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
