"use client";

import FAQAccordion from "@/components/FAQAccordion";
import styles from "./support.module.css";
import { categories } from "./supportData";

export default function SupportContent() {
  return (
    <div className={styles.categories}>
      {categories.map((cat, i) => (
        <div key={i} className={styles.category}>
          <h2 className={styles.categoryTitle}>{cat.title}</h2>
          <FAQAccordion items={cat.items} />
        </div>
      ))}

      <div className={styles.contact}>
        <h2>Still need help?</h2>
        <p>
          Email us and a person will reply within 48 hours.
        </p>
        <a href="mailto:contact@getpawlo.app" className="btn btn--primary">
          Email support
        </a>
      </div>
    </div>
  );
}
