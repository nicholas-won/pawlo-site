import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  APP_FEATURES,
  APP_NAME,
  APP_STORE_URL,
  AUTHOR,
  CONTACT_EMAIL,
  SITE_URL,
  SOCIAL,
} from "@/lib/site";
import styles from "../privacy/privacy.module.css";

export const metadata: Metadata = {
  title: "About Pawlo — the free shared pet care app",
  description:
    "Pawlo is an independent, free shared pet care app built in California by two developers who kept double-feeding their dog. Here's the story, what it does, and how to reach us.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Pawlo",
    description:
      "The story behind Pawlo, the free shared pet care app for couples, families, and roommates.",
    url: `${SITE_URL}/about`,
    siteName: APP_NAME,
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Pawlo",
  url: `${SITE_URL}/about`,
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/about#founder`,
  name: AUTHOR.name,
  jobTitle: "Founder",
  url: AUTHOR.url,
  worksFor: { "@id": `${SITE_URL}/#organization` },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <div className={`container container--narrow ${styles.content}`}>
          <h1>About Pawlo</h1>
          <p className={styles.updated}>
            Independent · Made in California · Free on iOS
          </p>

          <section>
            <h2>Why Pawlo exists</h2>
            <p>
              Pawlo started for an embarrassingly specific reason: we kept
              arguing about whether the dog had been fed. He had gotten very good
              at pretending he hadn&apos;t been. Two breakfasts, most days.
            </p>
            <p>
              Every &quot;solution&quot; failed us. The group chat scrolls away.
              The whiteboard lies. Reminder apps fire whether or not anyone
              actually did the thing. What we needed was a shared record — what&apos;s
              done, what&apos;s next, and <strong>who did it</strong>.
            </p>
            <p>
              So that&apos;s what Pawlo is: one checklist for your whole
              household. Feeding, walks, meds — every check-off syncs instantly to
              everyone&apos;s phone with a name and a time on it. It warns before a
              second dose, builds a streak your household protects together, and
              keeps a history you can actually look back at.
            </p>
          </section>

          <section>
            <h2>What Pawlo does</h2>
            <p>
              The same list you&apos;ll find on the{" "}
              <a href={APP_STORE_URL} id="about-inline-cta" target="_blank" rel="noopener noreferrer">
                App Store listing
              </a>
              , because the app and this site should always say the same thing:
            </p>
            <ul>
              {APP_FEATURES.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p>
              Built for real households — partners, families, roommates, pet
              sitters. Invite them in seconds with a link; everyone marks tasks
              from their own phone.
            </p>
          </section>

          <section>
            <h2>Free, and privacy first</h2>
            <p>
              Pawlo is free. No trial, no subscription, no locked features —
              unlimited pets, unlimited household members, widgets, streaks, and
              full care history, for everyone. There are no ads and we don&apos;t
              sell data. Your household&apos;s data stays yours. See the{" "}
              <Link href="/privacy">privacy policy</Link> for the details.
            </p>
          </section>

          <section>
            <h2>Who makes it</h2>
            <p>
              Pawlo is an independent, two-developer project led by{" "}
              <strong>{AUTHOR.name}</strong>, based in California. The guides on
              the <Link href="/blog">blog</Link> are written from the same
              household-coordination angle the app was built for; anything
              health-related links to veterinary sources and is not a substitute
              for your vet.
            </p>
            <p>
              Not on iPhone? Android is on the roadmap —{" "}
              <Link href="/android">join the waitlist</Link>.
            </p>
          </section>

          <section>
            <h2>Press &amp; contact</h2>
            <ul>
              <li>
                <strong>What:</strong> {APP_NAME} — a shared pet-care checklist
                for couples, families &amp; roommates (iOS, free)
              </li>
              <li>
                <strong>Problem:</strong> in multi-person households nobody knows
                if the dog was fed, walked, or medicated — pets get double-fed
                and doses get missed
              </li>
              <li>
                <strong>How:</strong> one synced checklist; every task stamped
                with who did it and when; double-dose warnings; household
                streaks; home-screen widget
              </li>
              <li>
                <strong>Links:</strong>{" "}
                <a href={APP_STORE_URL} id="about-closing-cta" target="_blank" rel="noopener noreferrer">
                  App Store
                </a>{" "}
                ·{" "}
                <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>{" "}
                ·{" "}
                <a href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer">
                  TikTok
                </a>
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> — we
                read everything
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
