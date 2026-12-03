import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyDownloadBar from "@/components/StickyDownloadBar";
import AnimatedSection from "@/components/AnimatedSection";
import FAQAccordion from "@/components/FAQAccordion";
import { APP_STORE_URL, FinalCTA, Free, HowItWorks } from "@/components/home/Home";
import type { AudienceConfig } from "./audienceData";
import styles from "./AudiencePage.module.css";

/**
 * Shared template for the audience SEO landing pages
 * (/pet-care-app-for-couples, -roommates, -families). Route pages own the
 * metadata and JSON-LD; this component renders the sections from config.
 */
export default function AudiencePage({ config }: { config: AudienceConfig }) {
  return (
    <>
      <Header />
      <main>
        <section className={styles.hero} id="hero">
          <div className={`container ${styles.heroInner}`}>
            <div>
              <h1 className={styles.headline}>
                {config.h1Lead} {config.h1Highlight}
              </h1>
              <p className={styles.subheadline}>{config.subheadline}</p>
              <div className={styles.ctaRow}>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.appStoreBadge}
                  id={`${config.slug}-hero-cta`}
                >
                  <Image src="/appstore-badge-black.svg" alt="Download on the App Store" width={160} height={53} />
                </a>
                <span className={styles.ctaNote}>Free for the whole household · iPhone</span>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.phone}>
                <Image
                  src={config.screenshot.src}
                  alt={config.screenshot.alt}
                  width={644}
                  height={1400}
                  priority
                  sizes="(max-width: 900px) 70vw, 320px"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <AnimatedSection>
              <h2 className={styles.h2}>{config.painsHeading}</h2>
              <p className={styles.lead}>{config.painsIntro}</p>
            </AnimatedSection>
            <div className={styles.grid3}>
              {config.pains.map((pain, i) => (
                <AnimatedSection key={pain.title} delay={i * 90} className={styles.card}>
                  <h3 className={styles.h3}>{pain.title}</h3>
                  <p className={styles.cardText}>{pain.text}</p>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <AnimatedSection>
              <h2 className={styles.h2}>{config.featuresHeading}</h2>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <ul className={styles.list}>
                {config.features.map((feature) => (
                  <li key={feature.title}>
                    <h3 className={styles.listTitle}>{feature.title}</h3>
                    <p className={styles.cardText}>{feature.text}</p>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </section>

        <HowItWorks />
        <Free />

        <section className={styles.section}>
          <div className="container container--narrow">
            <AnimatedSection>
              <h2 className={styles.h2}>Questions {config.badge.toLowerCase().replace("for ", "")} ask us</h2>
            </AnimatedSection>
            <AnimatedSection delay={100} className={styles.faq}>
              <FAQAccordion items={config.faqs} />
            </AnimatedSection>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container container--narrow">
            <AnimatedSection>
              <h2 className={styles.h2}>Keep reading</h2>
              <ul className={styles.related}>
                {config.relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </li>
                ))}
              </ul>
              <div className={styles.crossLinks}>
                {config.crossLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={styles.crossLink}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        <FinalCTA />
      </main>
      <StickyDownloadBar />
      <Footer />
    </>
  );
}
