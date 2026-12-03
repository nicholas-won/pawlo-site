import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, SITE_URL } from "@/lib/site";
import ToolAppBridge from "../ToolAppBridge";
import PuppyScheduleGenerator from "./PuppyScheduleGenerator";
import styles from "../tools.module.css";

const url = `${SITE_URL}/tools/puppy-schedule-generator`;

export const metadata: Metadata = {
  title: "Puppy Schedule Generator — Daily Routine by Age (Free, Printable)",
  description:
    "Enter your puppy's age in weeks and your wake-up time to get a realistic daily schedule: meals, potty breaks, naps, play, and walks. Free and printable.",
  keywords: [
    "puppy schedule generator",
    "puppy daily schedule",
    "puppy routine by age",
    "8 week old puppy schedule",
    "12 week old puppy schedule",
    "puppy potty schedule",
  ],
  alternates: { canonical: url },
  openGraph: {
    title: "Puppy Schedule Generator (Free, Printable)",
    description:
      "A realistic day for your puppy — meals, potty, naps, play — generated from their age and your wake-up time.",
    url,
    siteName: APP_NAME,
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Puppy Schedule Generator",
  url,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function PuppyScheduleGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <section className={`${styles.hero} ${styles.noPrint}`}>
          <div className={styles.heroInner}>
            <span className="label-tag">Free tool</span>
            <h1 className={styles.heading}>
              Puppy schedule <span className={styles.highlight}>generator</span>
            </h1>
            <p className={styles.sub}>
              A realistic day for your puppy, built from their age and your
              wake-up time — meals, potty breaks, naps, play, and walks. Print
              it, stick it on the fridge, or copy it into your household chat.
            </p>
          </div>
        </section>
        <div className={styles.body}>
          <PuppyScheduleGenerator />
          <ToolAppBridge
            you="a schedule for today"
            lead="A puppy day has thirty-odd events in it, and half of them happen while the other person in the house isn't looking. Printed, this schedule tells you what should happen. It can't tell you whether the 2 PM potty trip actually did."
          />
          <p className={`${styles.note} ${styles.noPrint}`}>
            Want the reasoning behind each age band? Read{" "}
            <Link href="/blog/puppy-schedule-by-age">Puppy Schedule by Age: 8 Weeks to 6 Months</Link>{" "}
            and the hour-by-hour{" "}
            <Link href="/blog/first-week-puppy-schedule">first-week puppy schedule</Link>.
            More <Link href="/tools">free tools</Link>.
          </p>
        </div>
      </main>
      <div className={styles.noPrint}>
        <Footer />
      </div>
    </>
  );
}
