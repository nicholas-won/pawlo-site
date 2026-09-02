import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { APP_STORE_URL } from "@/lib/site";
import CopyCode from "./CopyCode";
import styles from "./join.module.css";

const CODE_PATTERN = /^[A-Z0-9]{4,12}$/;
/** A first name or short pet name — letters, spaces, apostrophes, hyphens. */
const NAME_PATTERN = /^[A-Za-z][A-Za-z' -]{0,29}$/;

export const metadata: Metadata = {
  title: "Join your household — Pawlo",
  description:
    "You've been invited to a household on Pawlo. Get the free app and join in a couple of taps.",
  robots: { index: false, follow: false },
};

type Param = string | string[] | undefined;

function first(raw: Param): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value ? value.trim() : null;
}

function normalizeCode(raw: Param): string | null {
  const value = first(raw);
  if (!value) return null;
  const code = value.toUpperCase();
  return CODE_PATTERN.test(code) ? code : null;
}

function normalizeName(raw: Param): string | null {
  const value = first(raw);
  return value && NAME_PATTERN.test(value) ? value : null;
}

export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: Param; by?: Param; pet?: Param }>;
}) {
  const params = await searchParams;
  const code = normalizeCode(params.code);
  // Optional personalisation the app can append: ?by=Sarah&pet=Max
  const inviter = normalizeName(params.by);
  const pet = normalizeName(params.pet);

  const householdLabel = pet ? `${pet}'s household` : "a household";

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <span className={styles.paw1} aria-hidden="true">🐾</span>
        <span className={styles.paw2} aria-hidden="true">🐾</span>
        <span className={styles.paw3} aria-hidden="true">🐾</span>

        <div className={styles.inner}>
          <div className={styles.icon} aria-hidden="true">🏠</div>
          <span className="label-tag">Household invite</span>

          {code ? (
            <>
              <h1 className={styles.heading}>
                {inviter ? (
                  <>
                    {inviter} invited you to {pet ? <><span className={styles.highlight}>{pet}&apos;s</span> household</> : <>a <span className={styles.highlight}>household</span></>} on Pawlo.
                  </>
                ) : (
                  <>
                    You&apos;re invited to {pet ? <><span className={styles.highlight}>{pet}&apos;s</span> household</> : <>a <span className={styles.highlight}>household</span></>} on Pawlo.
                  </>
                )}
              </h1>
              <p className={styles.copy}>
                Pawlo is free. Copy your code below, get the app, then paste it on the &quot;Join a household&quot; screen to join {householdLabel}.
              </p>
              <CopyCode code={code} />
            </>
          ) : (
            <>
              <h1 className={styles.heading}>
                Join your household on <span className={styles.highlight}>Pawlo.</span>
              </h1>
              <p className={styles.copy}>
                This link is missing its invite code. Ask whoever invited you to resend it, or open Pawlo and enter the code by hand from Settings → Household → Join.
              </p>
            </>
          )}

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.appStoreBadge}
            id="join-appstore-cta"
          >
            <Image
              src="/appstore-badge-black.svg"
              alt="Download on the App Store"
              width={168}
              height={56}
              className={styles.appStoreImg}
            />
          </a>

          <ol className={styles.steps}>
            <li>{code ? "Tap Copy above to save your code." : "Get Pawlo from the App Store — it's free."}</li>
            <li>{code ? "Get Pawlo from the App Store (free) and create your account." : "Create your account."}</li>
            <li>
              On &quot;Join a household,&quot; {code ? "paste your code." : "enter the code your household admin sent you."}
            </li>
          </ol>

          <p className={styles.popular}>
            Already have the app? Open the link again from your phone and Pawlo will open directly.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
