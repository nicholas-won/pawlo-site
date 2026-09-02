"use client";

import { useState } from "react";
import styles from "./join.module.css";

export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable or blocked — the code is still visible to copy by hand.
    }
  };

  return (
    <div className={styles.codeBlock}>
      <span className={styles.codeLabel}>Your invite code</span>
      <div className={styles.codeRow}>
        <span className={styles.code}>{code}</span>
        <button
          type="button"
          onClick={handleCopy}
          className={styles.copyBtn}
          aria-label="Copy invite code"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}
