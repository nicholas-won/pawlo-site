"use client";

import { useState } from "react";
import styles from "./DeepLinkLanding.module.css";

/**
 * The code plus a Copy button. The code doesn't survive an App Store install,
 * so copying it first saves retyping it inside the app.
 */
export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable or blocked: the code is still on screen to copy by hand.
    }
  };

  return (
    <div className={styles.codeRow}>
      <p className={`${styles.code} tabular`}>{code}</p>
      <button type="button" onClick={handleCopy} className={styles.copyBtn} aria-label="Copy invite code">
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
