"use client";

import { useState } from "react";
import { APP_STORE_URL, SITE_URL } from "@/lib/site";
import styles from "./DeepLinkLanding.module.css";

/**
 * The App Store button on an invite. iOS drops the invite during an install,
 * so this puts it on the clipboard on the way out: one paste in the app and
 * they're in.
 *
 * It copies the link rather than the bare code because the app can tell there
 * is a link on the clipboard without reading it, and offers Paste on its first
 * screen when there is. Every version's code field accepts either.
 *
 * The copy has to finish inside the tap. `navigator.clipboard.writeText` is
 * asynchronous, and leaving for the App Store cancels it (checked in Chromium:
 * the clipboard came back empty), so the older synchronous copy goes first.
 * Holding the link back instead would risk the App Store not opening.
 */
function copyNow(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true; // no keyboard flashing up on a phone
  field.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // Not allowed here: fall through to the clipboard API.
  }
  field.remove();
  return copied;
}

export default function GetPawloWithInvite({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = () => {
    const invite = `${SITE_URL}/join?code=${code}`;
    if (copyNow(invite)) {
      setCopied(true);
      return;
    }
    navigator.clipboard
      ?.writeText(invite)
      .then(() => setCopied(true))
      .catch(() => {
        // Blocked: the code is still on screen with its own Copy button.
      });
  };

  return (
    <>
      <a id="invite-appstore-cta" className={styles.cta} href={APP_STORE_URL} onClick={handleClick}>
        Get Pawlo
      </a>
      <p className={styles.ctaNote} aria-live="polite">
        {copied ? "Invite copied. Paste it when you open Pawlo." : "This also copies your invite, ready to paste in the app."}
      </p>
    </>
  );
}
