"use client";

import { useState } from "react";
import styles from "./android.module.css";
import { trackStandardEvent } from "@/lib/metaEvents";

export default function AndroidWaitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "android-waitlist" }),
      });
      if (res.ok) {
        setStatus("success");
        trackStandardEvent("Lead", { content_name: "Android waitlist" });
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <p className={styles.success} role="status">
        🎉 You&apos;re on the list. We&apos;ll email you the day Pawlo lands on Android.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="android-waitlist-email" className={styles.srOnly}>
        Email address
      </label>
      <input
        id="android-waitlist-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className={styles.input}
        disabled={status === "loading"}
        autoComplete="email"
      />
      <button
        type="submit"
        className={`btn btn--primary ${styles.button}`}
        disabled={status === "loading"}
        id="android-waitlist-submit"
      >
        {status === "loading" ? "Joining…" : "Join the waitlist"}
      </button>
      {status === "error" && (
        <p className={styles.error} role="alert">
          That didn&apos;t go through. Check the address and try again.
        </p>
      )}
    </form>
  );
}
