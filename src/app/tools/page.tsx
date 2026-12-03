import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, APP_STORE_URL, SITE_URL } from "@/lib/site";
import { tools, toolsVsApp } from "@/lib/tools";
import styles from "./tools.module.css";

export const metadata: Metadata = {
  title: "Free Pet Care Tools — Puppy Schedule, Dog Food Calculator, Sitter Sheet",
  description:
    "Four free pet care tools, no signup: a puppy schedule generator by age, a dog food portion calculator, a printable pet sitter instructions sheet, and a 'who fed the dog' fridge chart.",
  keywords: [
    "free pet care tools",
    "puppy schedule generator",
    "dog food calculator",
    "pet sitter instructions template",
    "printable dog feeding chart",
  ],
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: "Free Pet Care Tools from Pawlo",
    description:
      "Puppy schedule generator, dog food portion calculator, printable sitter sheet, and a who-fed-the-dog chart. Free, no signup.",
    url: `${SITE_URL}/tools`,
    siteName: APP_NAME,
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free pet care tools from Pawlo",
  itemListElement: tools.map((tool, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: tool.title,
    url: `${SITE_URL}${tool.href}`,
  })),
};

export default function ToolsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className="label-tag">Free tools · no signup</span>
            <h1 className={styles.heading}>
              Free pet care tools for households that{" "}
              <span className={styles.highlight}>share the work.</span>
            </h1>
            <p className={styles.sub}>
              Four tools that answer the questions every pet household actually
              asks: what should today look like, how much food, what does the
              sitter need to know, and who did what. No email wall, no account —
              use them and go.
            </p>
          </div>
        </section>

        <div className={styles.body}>
          <div className={styles.grid}>
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className={styles.toolCard}>
                <span className={styles.toolIcon} aria-hidden="true">{tool.icon}</span>
                <strong>{tool.title}</strong>
                <span>{tool.text}</span>
              </Link>
            ))}
          </div>

          <section className={styles.vsSection} aria-labelledby="vs-heading">
            <span className="label-tag">The catch (there isn&apos;t one)</span>
            <h2 id="vs-heading">
              These tools give you a plan.{" "}
              <span className={styles.highlight}>Pawlo makes it happen.</span>
            </h2>
            <p>
              Every one of these tools ends the same way: you print something, or
              copy it into a group chat, and then a real week happens to it. The
              schedule is on one fridge. The portion is in one person&apos;s head.
              The chart is blank by Wednesday.
            </p>
            <p>
              Pawlo is the same plan, running by itself across everyone&apos;s
              phone — and it&apos;s free too, with no trial and nothing locked.
            </p>

            <div className={styles.vsGrid}>
              <div className={styles.vsCol}>
                <h3>What a printout does</h3>
                <ul>
                  {toolsVsApp.map((row) => (
                    <li key={row.paper}>{row.paper}</li>
                  ))}
                </ul>
              </div>
              <div className={`${styles.vsCol} ${styles.vsColApp}`}>
                <h3>What Pawlo does</h3>
                <ul>
                  {toolsVsApp.map((row) => (
                    <li key={row.app}>{row.app}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.vsActions}>
              <a
                href={APP_STORE_URL}
                className="btn btn--primary"
                target="_blank"
                rel="noopener noreferrer"
                id="tools-hub-cta"
              >
                Get Pawlo free
              </a>
              <span className={styles.vsNote}>
                iPhone · unlimited pets and members · no subscription
              </span>
            </div>
          </section>

          <p className={styles.note}>
            The health-related tools give general rules of thumb for healthy
            pets. Your vet knows your animal; when in doubt, ask them. More
            reading on the <Link href="/blog">blog</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
