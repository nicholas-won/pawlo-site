import Link from "next/link";
import { APP_STORE_URL } from "@/lib/site";
import { toolsVsApp } from "@/lib/tools";
import styles from "./tools.module.css";

/**
 * Closing block on every tool page: the tool gives you the plan, Pawlo runs it
 * across the household. `you` names what this specific tool just produced.
 */
export default function ToolAppBridge({
  you,
  lead,
}: {
  you: string;
  lead: string;
}) {
  return (
    <section className={`${styles.bridge} ${styles.noPrint}`} aria-labelledby="bridge-heading">
      <span className="label-tag">Now make it happen</span>
      <h2 id="bridge-heading" className={styles.bridgeHeading}>
        You have {you}. <span className={styles.highlight}>Pawlo runs it.</span>
      </h2>
      <p className={styles.bridgeLead}>{lead}</p>

      <div className={styles.bridgeGrid}>
        <div className={styles.bridgeCol}>
          <h3>On paper</h3>
          <ul>
            {toolsVsApp.map((row) => (
              <li key={row.paper}>{row.paper}</li>
            ))}
          </ul>
        </div>
        <div className={`${styles.bridgeCol} ${styles.bridgeColApp}`}>
          <h3>In Pawlo — free</h3>
          <ul>
            {toolsVsApp.map((row) => (
              <li key={row.app}>{row.app}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bridgeActions}>
        <a
          href={APP_STORE_URL}
          className="btn btn--primary"
          target="_blank"
          rel="noopener noreferrer"
          id="tool-bridge-cta"
        >
          Get Pawlo free
        </a>
        <Link href="/tools" className={styles.ghostLink}>
          All free tools →
        </Link>
      </div>
      <p className={styles.bridgeNote}>
        No trial, no subscription, no locked features. Unlimited pets and
        unlimited household members, on iPhone.
      </p>
    </section>
  );
}
