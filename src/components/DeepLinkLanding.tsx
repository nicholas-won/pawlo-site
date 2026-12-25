import type React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CopyCode from "./CopyCode";
import styles from "./DeepLinkLanding.module.css";

import { APP_STORE_URL } from "@/lib/site";

export { APP_STORE_URL };

/**
 * The web fallback for a deep link, shown only when the app is NOT installed.
 *
 * When it is installed, iOS intercepts the URL via the associated-domains file
 * before this page is ever requested — so everything here is written for someone
 * who is about to visit the App Store.
 *
 * The one rule this page exists to honour: **do not redirect straight to the App
 * Store.** The code is not carried through the install, so a bare 302 loses the
 * attribution silently — the partner never gets credited for a user they really
 * did send, and nobody finds out. Showing the code, and telling the visitor
 * where to type it, is the entire point of rendering a page at all.
 */
export default function DeepLinkLanding({
  title,
  intro,
  heading,
  cta,
  code,
  codeLabel,
  steps,
  footnote,
  preview,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Replaces the title and intro when they need the browser to fill them in. */
  heading?: React.ReactNode;
  /** Replaces the plain App Store button. */
  cta?: React.ReactNode;
  code?: string;
  codeLabel: string;
  steps: string[];
  footnote?: string;
  preview?: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={`container container--narrow ${styles.card}`}>
          {/* `eyebrow` is kept for callers but not rendered: the Sticker
              Chart world has no kicker labels above titles. */}
          {heading ?? (
            <>
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.intro}>{intro}</p>
            </>
          )}

          {preview}

          {code && (
            <div className={styles.codeBlock}>
              <p className={styles.codeLabel}>{codeLabel}</p>
              <CopyCode code={code} />
            </div>
          )}

          {cta ?? (
            <a className={styles.cta} href={APP_STORE_URL}>
              Get Pawlo
            </a>
          )}

          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          {footnote && <p className={styles.footnote}>{footnote}</p>}
        </div>
      </main>
      <Footer />
    </>
  );
}

/**
 * Codes are uppercase alphanumerics — `^[A-Z0-9]{3,16}$` for partner codes in
 * `affiliate_partners.code`, six characters for household invites.
 *
 * An unrecognised or malformed code renders the page *without* a code block
 * rather than 404ing. A typo in a link a creator posted should degrade to "here
 * is the app" rather than to a dead end, and this page cannot validate the code
 * anyway — the app does that at redemption time.
 */
export function normalizeCode(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const cleaned = decodeURIComponent(raw).trim().toUpperCase();
  return /^[A-Z0-9]{3,16}$/.test(cleaned) ? cleaned : undefined;
}
