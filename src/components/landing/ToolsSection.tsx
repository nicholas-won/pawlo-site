import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { tools } from "@/lib/tools";
import styles from "./ToolsSection.module.css";

export default function ToolsSection() {
  return (
    <section className={`section ${styles.section}`} id="tools">
      <div className="container">
        <AnimatedSection>
          <div className={styles.header}>
            <div>
              <span className="label-tag">Free tools · no signup</span>
              <h2 className={styles.heading}>
                Use our tools free. Keep the app free too.
              </h2>
              <p className={styles.sub}>
                Work out the puppy schedule, the right portion, or the sitter
                handover in a couple of minutes — no email required. Then let
                Pawlo run the plan across your household, also free.
              </p>
            </div>
            <Link href="/tools" className={styles.all}>
              All tools →
            </Link>
          </div>
        </AnimatedSection>

        <div className={styles.grid}>
          {tools.map((tool, i) => (
            <AnimatedSection key={tool.href} delay={80 + i * 80}>
              <Link href={tool.href} className={styles.card}>
                <span className={styles.icon} aria-hidden="true">{tool.icon}</span>
                <strong className={styles.title}>{tool.title}</strong>
                <span className={styles.text}>{tool.text}</span>
                <span className={styles.cta}>Open the tool →</span>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
