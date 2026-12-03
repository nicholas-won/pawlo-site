import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportContent from "./SupportContent";
import styles from "./support.module.css";
import { categories } from "./supportData";

export const metadata: Metadata = {
  title: "Support & FAQ — Pawlo Shared Pet Care App",
  description:
    "Get help with Pawlo, the shared pet care chart for couples, families and roommates: setting up, inviting your household, how stickers work, Pawlo Pro, and troubleshooting.",
  alternates: {
    canonical: "https://getpawlo.app/support",
  },
  openGraph: {
    title: "Support & FAQ — Pawlo Shared Pet Care App",
    description:
      "Answers to common questions about Pawlo, the shared pet care chart for households.",
    url: "https://getpawlo.app/support",
    siteName: "Pawlo",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: categories.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  ),
};

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <h1>Support & FAQ</h1>
            <p>Can&rsquo;t find it here? Email <a href="mailto:contact@getpawlo.app">contact@getpawlo.app</a>.</p>
          </div>
          <SupportContent />
        </div>
      </main>
      <Footer />
    </>
  );
}
