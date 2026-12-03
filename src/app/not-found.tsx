import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found — Pawlo",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.inner}>
          <div className={styles.row} aria-hidden="true">
            <span className={styles.rowTitle}>This page</span>
            <span className={styles.slot} />
          </div>

          <h1 className={styles.heading}>This page isn&rsquo;t on the chart</h1>

          <p className={styles.copy}>
            The link may be old or mistyped. Nothing&rsquo;s here, but everything else is where you
            left it.
          </p>

          <div className={styles.actions}>
            <Link href="/" className="btn btn--primary">
              Back to home
            </Link>
            <Link href="/blog" className="btn btn--secondary">
              Read the blog
            </Link>
          </div>

          <p className={styles.popular}>
            <Link href="/pet-care-app-for-couples">For couples</Link>
            {" · "}
            <Link href="/pet-care-app-for-roommates">For roommates</Link>
            {" · "}
            <Link href="/pet-care-app-for-families">For families</Link>
            {" · "}
            <Link href="/support">Support</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
