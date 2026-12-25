"use client";

import { useSyncExternalStore } from "react";
import { inviteIntro, inviteTitle, parseInviteNames } from "@/lib/inviteNames";
import styles from "./DeepLinkLanding.module.css";

const subscribe = () => () => {};

/**
 * The invite's title and first line, with the sender and pet named when the
 * link says who they are. The server never sees the names, so it renders the
 * general wording and the browser swaps the real one in.
 */
export default function InviteHeading() {
  const fragment = useSyncExternalStore(
    subscribe,
    () => window.__pawloInviteNames,
    () => undefined,
  );
  const names = parseInviteNames(fragment);

  return (
    <>
      <h1 className={styles.title}>{inviteTitle(names)}</h1>
      <p className={styles.intro}>{inviteIntro(names)}</p>
    </>
  );
}
