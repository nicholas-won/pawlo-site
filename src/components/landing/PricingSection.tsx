import AnimatedSection from "@/components/AnimatedSection";
import styles from "./PricingSection.module.css";

const APP_STORE_URL =
  "https://apps.apple.com/us/app/pawlo-pet-care-tracker/id6762538892";

const allFeatures = [
  "Unlimited pet profiles",
  "Unlimited household members",
  "Daily task tracking",
  "Conflict Detection",
  "Household streaks",
  "Home screen widgets",
  "Smart reminders",
  "Full care history",
  "Custom task types",
  "Priority support",
];

export default function PricingSection() {
  return (
    <section className={`section section--gray ${styles.pricing}`} id="pricing">
      <div className="container">
        <AnimatedSection>
          <div className="section-header">
            <h2>Free. All of it.</h2>
            <p>
              Every feature, every pet, every person in your household. No
              trial to remember, no plan to pick, nothing to cancel.
            </p>
          </div>
        </AnimatedSection>
        <div className={styles.cards}>
          <AnimatedSection delay={100}>
            <div className={`${styles.card} ${styles.cardHighlight}`}>
              <div className={styles.cardHeader}>
                <h3 className={styles.planName}>Pawlo</h3>
                <div className={styles.priceWrap}>
                  <span className={styles.price}>Free</span>
                </div>
              </div>
              <ul className={styles.featureList}>
                {allFeatures.map((f, i) => (
                  <li key={i}>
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
                Download on the App Store
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
