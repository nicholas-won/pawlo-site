import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { getPostBySlug } from "@/lib/blog";
import styles from "./BlogStripSection.module.css";

/* The three posts that carry the most search intent — kept in sync with the
   footer "Guides" column. */
const FEATURED_SLUGS = [
  "best-shared-pet-care-apps-couples-2026",
  "puppy-schedule-by-age",
  "pawlo-vs-did-i-feed-the-dog-vs-who-fed-the-dog",
];

export default function BlogStripSection() {
  const posts = FEATURED_SLUGS.map((slug) => getPostBySlug(slug)).filter(
    (post): post is NonNullable<typeof post> => Boolean(post)
  );

  if (posts.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} id="guides">
      <div className="container">
        <AnimatedSection>
          <div className={styles.header}>
            <div>
              <span className="label-tag">From the blog</span>
              <h2 className={styles.heading}>Guides for households that share a pet</h2>
            </div>
            <Link href="/blog" className={styles.all}>
              All guides →
            </Link>
          </div>
        </AnimatedSection>
        <div className={styles.grid}>
          {posts.map((post, i) => (
            <AnimatedSection key={post.slug} delay={100 + i * 120}>
              <Link href={`/blog/${post.slug}`} className={styles.card}>
                <div className={styles.img}>
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.tag}>{post.category}</span>
                  <h3 className={styles.title}>{post.title}</h3>
                  <span className={styles.meta}>{post.readTime}</span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
