import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, SITE_URL } from "@/lib/site";
import ToolAppBridge from "../ToolAppBridge";
import PetSitterSheet from "./PetSitterSheet";
import styles from "../tools.module.css";

const url = `${SITE_URL}/tools/pet-sitter-sheet`;

export const metadata: Metadata = {
  title: "Pet Sitter Instructions Sheet — Free Printable Template",
  description:
    "Fill in feeding, medication, walks, quirks, vet details, and house notes, then print a complete pet sitter instructions sheet. Free, no signup.",
  keywords: [
    "pet sitter instructions template",
    "pet sitter instructions checklist",
    "dog sitter instructions printable",
    "pet sitting information sheet",
    "cat sitter instructions template",
  ],
  alternates: { canonical: url },
  openGraph: {
    title: "Pet Sitter Instructions Sheet (Free Printable)",
    description:
      "Everything your sitter will otherwise text you about at 9 PM — on one printable page.",
    url,
    siteName: APP_NAME,
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pet Sitter Instructions Sheet",
  url,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function PetSitterSheetPage() {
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
              Pet sitter <span className={styles.highlight}>instructions sheet</span>
            </h1>
            <p className={styles.sub}>
              Feeding, meds, walks, the quirks that matter, and who to call in an
              emergency — filled in once and printed. The placeholders show what a
              good answer looks like, so you can see what you&apos;ve forgotten.
            </p>
          </div>
        </section>
        <div className={styles.body}>
          <PetSitterSheet />
          <ToolAppBridge
            you="a sitter handover sheet"
            lead="A printed sheet answers the questions your sitter thinks to ask. It can't tell you whether the 6 PM feed actually happened while you're in another time zone — and it goes out of date the moment the routine changes."
          />
          <p className={`${styles.note} ${styles.noPrint}`}>
            The long version, with everything worth writing down:{" "}
            <Link href="/blog/pet-sitter-instructions-checklist">
              Pet sitter instructions checklist
            </Link>
            . More <Link href="/tools">free tools</Link>.
          </p>
        </div>
      </main>
      <div className={styles.noPrint}>
        <Footer />
      </div>
    </>
  );
}
