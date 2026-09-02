import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_NAME, SITE_URL } from "@/lib/site";
import ToolAppBridge from "../ToolAppBridge";
import DogFoodCalculator from "./DogFoodCalculator";
import styles from "../tools.module.css";

const url = `${SITE_URL}/tools/dog-food-calculator`;

export const metadata: Metadata = {
  title: "Dog Food Calculator — How Much to Feed Your Dog (Cups per Day & per Meal)",
  description:
    "Free dog food portion calculator: enter weight, life stage, and the kcal per cup on your bag to get daily calories, cups per day, and cups per meal.",
  keywords: [
    "dog food calculator",
    "how much to feed my dog calculator",
    "dog feeding calculator cups",
    "dog calorie calculator",
    "how many cups of dog food",
  ],
  alternates: { canonical: url },
  openGraph: {
    title: "Dog Food Portion Calculator (Free)",
    description:
      "Daily calories, cups per day, and cups per meal from your dog's weight, life stage, and the kcal per cup on the bag.",
    url,
    siteName: APP_NAME,
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Dog Food Portion Calculator",
  url,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function DogFoodCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className="label-tag">Free tool</span>
            <h1 className={styles.heading}>
              How much should you <span className={styles.highlight}>feed your dog?</span>
            </h1>
            <p className={styles.sub}>
              Cups are meaningless without the calories behind them. Enter your
              dog&apos;s weight, life stage, and the kcal-per-cup on the bag, and
              get a daily target in calories, cups, and cups per meal.
            </p>
          </div>
        </section>
        <div className={styles.body}>
          <DogFoodCalculator />
          <ToolAppBridge
            you="the right portion"
            lead="Getting the number right is the easy half. The reason dogs gain weight on a correct portion is the second breakfast — two people, one dog, and no shared record of who already fed him."
          />
          <p className={styles.note}>
            The long version, with the feeding chart by weight and the 10% treat
            rule: <Link href="/blog/how-much-to-feed-dog">How Much to Feed a Dog</Link>.
            Building a routine the whole house follows?{" "}
            <Link href="/blog/dog-feeding-schedule-whole-household">Dog feeding schedule for multi-person households</Link>.
            More <Link href="/tools">free tools</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
