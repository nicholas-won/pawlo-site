import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, SITE_URL } from "@/lib/site";
import ToolAppBridge from "../ToolAppBridge";
import PrintButton from "./PrintButton";
import styles from "../tools.module.css";

const url = `${SITE_URL}/tools/who-fed-the-dog-chart`;

export const metadata: Metadata = {
  title: "Printable \"Who Fed the Dog?\" Chart — Free Weekly Pet Care Checklist",
  description:
    "A free printable weekly chart for feeding, walks, and meds with a spot for initials — so a household always knows who did what. The paper version of Pawlo.",
  keywords: [
    "who fed the dog chart",
    "printable dog feeding chart",
    "pet care chart printable",
    "dog feeding schedule template",
    "pet chore chart",
  ],
  alternates: { canonical: url },
  openGraph: {
    title: "Printable \"Who Fed the Dog?\" Chart",
    description:
      "Free weekly pet care chart for the fridge — feeds, walks, meds, initials.",
    url,
    siteName: APP_NAME,
  },
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ROWS = [
  "Breakfast",
  "Dinner",
  "Morning walk",
  "Evening walk",
  "Medication",
  "Litter / yard",
  "Water refreshed",
];

export default function FridgeChartPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={`${styles.hero} ${styles.noPrint}`}>
          <div className={styles.heroInner}>
            <span className="label-tag">Free printable</span>
            <h1 className={styles.heading}>
              The <span className={styles.highlight}>“who fed the dog?”</span> fridge chart
            </h1>
            <p className={styles.sub}>
              The paper version of Pawlo. Print it, stick it on the fridge, and
              have everyone write their initials and the time when they do a
              task. It works exactly as well as everyone remembers to use it —
              which is the reason we built the app.
            </p>
            <div className={styles.actions}>
              <PrintButton />
            </div>
          </div>
        </section>

        <div className={styles.body}>
          <div className={styles.panel}>
            <div className={styles.chartTitle}>Who fed the dog?</div>
            <div className={styles.chartSub}>
              Write your initials and the time. Blank means it hasn&apos;t happened. Two sets of initials means it happened twice — talk about it.
            </div>

            <div className={styles.chartMeta}>
              <span className={styles.metaItem}>
                Week of <span className={styles.blank} />
              </span>
              <span className={styles.metaItem}>
                Pet <span className={styles.blank} />
              </span>
            </div>

            {/* Eight columns never fit a phone; scroll rather than clip. */}
            <div className={styles.chartWrap}>
              <table className={styles.chart}>
                <thead>
                  <tr>
                    <th>Task</th>
                    {DAYS.map((d) => (
                      <th key={d}>{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row}>
                      <td>{row}</td>
                      {DAYS.map((d) => (
                        <td key={`${row}-${d}`} aria-label={`${row}, ${d}`} />
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <span className={styles.blank} aria-label="Your own task" />
                    </td>
                    {DAYS.map((d) => (
                      <td key={`custom-${d}`} />
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={`${styles.scrollHint} ${styles.noPrint}`}>
              Swipe the chart sideways to see the whole week — it prints on one page.
            </p>

            <div className={styles.chartFoot}>
              <span className={styles.metaItem}>
                Meds &amp; dose <span className={styles.blank} />
              </span>
              <span className={styles.footNote}>Free at getpawlo.app/tools</span>
            </div>
          </div>

          <ToolAppBridge
            you="a chart on the fridge"
            lead="This chart works exactly as well as everyone remembers to use it — which is the reason we built the app. It's blank by Wednesday in most houses, and a half-filled chart is worse than none: it tells you the dog wasn't fed when he was."
          />

          <p className={`${styles.note} ${styles.noPrint}`}>
            Building the routine itself? See the{" "}
            <Link href="/blog/dog-feeding-schedule-whole-household">dog feeding schedule for multi-person households</Link>{" "}
            and <Link href="/blog/split-pet-care-fairly-partner-roommate">how to split pet care fairly</Link>.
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
