import AnimatedSection from "@/components/AnimatedSection";
import { APP_STORE_URL } from "@/lib/site";
import styles from "./PricingSection.module.css";

/* Mirrors the "WHY HOUSEHOLDS PICK PAWLO" list on the App Store listing. */
const allFeatures = [
  "One shared list, live for everyone",
  "Who did what, and when — on every task",
  "Double-dose protection for meds",
  "Smart reminders with per-task times",
  "Household streaks",
  "Home screen widgets",
  "Full care history, per pet and per person",
  "Unlimited pets — dogs, cats, everything else",
  "Custom tasks",
];

export default function PricingSection() {
  return (
    <section className={`section section--gray ${styles.pricing}`} id="pricing">
      <div className="container">
        <AnimatedSection>
          <div className="section-header">
            <h2>Free. The whole app.</h2>
            <p>
              No trial, no subscription, no locked features. Every pet, every
              household member, everything included.
            </p>
          </div>
        </AnimatedSection>
        <div className={`${styles.cards} ${styles.single}`}>
          <AnimatedSection delay={100}>
            <div className={`${styles.card} ${styles.cardHighlight}`}>
              <div className={styles.popularBadge}>Everything included</div>
              <div className={styles.cardHeader}>
                <h3 className={styles.planName}>Pawlo</h3>
                <div className={styles.priceWrap}>
                  <span className={styles.price}>$0</span>
                  <span className={styles.period}>forever</span>
                </div>
                <p className={styles.planNote}>
                  Unlimited pets · Unlimited members · No ads
                </p>
              </div>
              <ul className={styles.featureList}>
                {allFeatures.map((f) => (
                  <li key={f}>
                    <span className={styles.check}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={APP_STORE_URL}
                className={`btn btn--primary ${styles.planCta}`}
                id="pricing-free-cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Pawlo Free
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
