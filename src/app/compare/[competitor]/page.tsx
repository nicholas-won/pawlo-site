import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { competitors, getCompetitor } from "@/lib/compare";
import { APP_NAME, APP_STORE_URL, SITE_URL } from "@/lib/site";
import styles from "../compare.module.css";

type Props = { params: Promise<{ competitor: string }> };

function stringifyJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export async function generateStaticParams() {
  return competitors.map((c) => ({ competitor: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { competitor } = await params;
  const c = getCompetitor(competitor);
  if (!c) return {};
  const url = `${SITE_URL}/compare/${c.slug}`;
  const title = `Pawlo vs ${c.name} — Honest Comparison & Free Alternative (2026)`;
  const description = `${c.name} vs Pawlo, compared feature by feature from their App Store listings: shared tasks, who-did-it attribution, medication safety, price, and minimum iOS. Pawlo is free with nothing locked.`;
  return {
    title,
    description,
    keywords: c.keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: APP_NAME, type: "article" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ComparePage({ params }: Props) {
  const { competitor } = await params;
  const c = getCompetitor(competitor);
  if (!c) notFound();

  const url = `${SITE_URL}/compare/${c.slug}`;
  const others = competitors.filter((o) => o.slug !== c.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Pawlo", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: `Pawlo vs ${c.name}`, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className="label-tag">Comparison</span>
            <h1 className={styles.heading}>
              Pawlo vs <span className={styles.highlight}>{c.name}</span>
            </h1>
            <p className={styles.summary}>{c.summary}</p>
          </div>
        </section>

        <div className={styles.body}>
          <h2>Side by side</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>What you need</th>
                  <th>{c.name}</th>
                  <th className={styles.pawloCol}>Pawlo</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.them}</td>
                    <td className={styles.pawloCol}>{row.pawlo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>Which one should you pick?</h2>
          <div className={styles.columns}>
            <div className={styles.pick}>
              <h3>Pick {c.name} if…</h3>
              <ul>
                {c.pickThemIf.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={`${styles.pick} ${styles.pawlo}`}>
              <h3>Pick Pawlo if…</h3>
              <ul>
                {c.pickPawloIf.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p>
            <strong>Price and platform, plainly:</strong>{" "}
            <a href={c.appStoreUrl} target="_blank" rel="noopener noreferrer nofollow">
              {c.name}
            </a>{" "}
            — {c.price}; {c.platform}. Pawlo — free, no trial, no subscription,
            no locked features; iPhone, iOS 17 or later.
          </p>

          <h2>Frequently asked</h2>
          {c.faqs.map((faq) => (
            <div key={faq.question} className={styles.faqItem}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <div className={styles.cta}>
            <div>
              <strong>Try Pawlo — it&apos;s free.</strong>
              <span>No trial, no subscription, nothing locked. Unlimited pets and members.</span>
            </div>
            <a
              href={APP_STORE_URL}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
              id={`compare-${c.slug}-cta`}
            >
              Get Pawlo on the App Store
            </a>
          </div>

          <p className={styles.others}>
            More comparisons:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/compare/${o.slug}`}>Pawlo vs {o.name}</Link>
                {i < others.length - 1 ? " · " : ""}
              </span>
            ))}
            {" · "}
            <Link href="/blog/best-shared-pet-care-apps-couples-2026">
              All shared pet care apps compared
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
