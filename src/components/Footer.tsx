"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Footer.module.css";
import { APP_STORE_URL, SOCIAL, CONTACT_EMAIL } from "@/lib/site";
import { trackStandardEvent } from "@/lib/metaEvents";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
        trackStandardEvent("Lead", { content_name: "Newsletter" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>Pawlo</div>
          <p className={styles.tagline}>
            The shared pet checklist for multi-person households.
          </p>

          {/* Newsletter signup */}
          <div className={styles.newsletter}>
            <p className={styles.newsletterLabel}>
              📬 Get pet care tips &amp; app updates
            </p>
            {status === "success" ? (
              <p className={styles.newsletterSuccess}>
                🎉 You&apos;re subscribed!
              </p>
            ) : (
              <form onSubmit={handleSubmit} className={styles.newsletterForm}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={styles.newsletterInput}
                  disabled={status === "loading"}
                  id="footer-newsletter-email"
                />
                <button
                  type="submit"
                  className={styles.newsletterBtn}
                  disabled={status === "loading"}
                  id="footer-newsletter-submit"
                >
                  {status === "loading" ? "..." : "Subscribe"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className={styles.newsletterError}>
                Something went wrong. Please try again.
              </p>
            )}
          </div>

          <p className={styles.copyright}>© 2026 Pawlo. All rights reserved.</p>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.linkHeading}>Product</h4>
          <ul className={styles.linkList}>
            <li>
              <Link href="/#features">Features</Link>
            </li>
            <li>
              <Link href="/#pricing">Pricing</Link>
            </li>
            <li>
              <a
                href={APP_STORE_URL}
                id="footer-appstore-cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download for iOS
              </a>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/support">Support</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.linkHeading}>Who it&apos;s for</h4>
          <ul className={styles.linkList}>
            <li>
              <Link href="/pet-care-app-for-couples">For couples</Link>
            </li>
            <li>
              <Link href="/pet-care-app-for-roommates">For roommates</Link>
            </li>
            <li>
              <Link href="/pet-care-app-for-families">For families</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.linkHeading}>Guides &amp; tools</h4>
          <ul className={styles.linkList}>
            <li>
              <Link href="/blog/best-shared-pet-care-apps-couples-2026">Sync pet care with your partner</Link>
            </li>
            <li>
              <Link href="/blog/puppy-schedule-by-age">Puppy schedule by age</Link>
            </li>
            <li>
              <Link href="/blog/pawlo-vs-did-i-feed-the-dog-vs-who-fed-the-dog">Pawlo vs feeding trackers</Link>
            </li>
            <li>
              <Link href="/tools/puppy-schedule-generator">Puppy schedule generator</Link>
            </li>
            <li>
              <Link href="/tools">All free tools</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.linkHeading}>Company</h4>
          <ul className={styles.linkList}>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/android">Android waitlist</Link>
            </li>
            <li>
              <Link href="/creators">Creators</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Service</Link>
            </li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.linkHeading}>Connect</h4>
          <ul className={styles.linkList}>
            <li>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={SOCIAL.tiktok}
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </li>
            <li>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
