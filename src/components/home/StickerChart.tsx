"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./StickerChart.module.css";

/**
 * The homepage hero: a working miniature of Pawlo's Today chart.
 *
 * Sam's and Alex's stickers drop in as the page loads (a partner's sticker
 * arriving). The visitor is "You": tap an empty slot to slap your sticker on,
 * tap your sticker to peel it off, and press and hold the pill slot, the way
 * the app guards medication against a stray tap. Reduce Motion skips all of
 * the movement.
 */

type Who = "sam" | "alex" | "you";

const PEOPLE: Record<Who, { name: string; initial: string; color: string }> = {
  sam: { name: "Sam", initial: "S", color: "var(--vinyl-tomato)" },
  alex: { name: "Alex", initial: "A", color: "var(--vinyl-cobalt)" },
  you: { name: "You", initial: "Y", color: "var(--vinyl-grass)" },
};

interface Task {
  id: string;
  label: string;
  at: string;
  medicine?: boolean;
}

const TASKS: Task[] = [
  { id: "breakfast", label: "Breakfast", at: "7:30 AM" },
  { id: "walk", label: "Morning walk", at: "8:00 AM" },
  { id: "pill", label: "Allergy pill", at: "12:00 PM", medicine: true },
  { id: "dinner", label: "Dinner", at: "6:00 PM" },
];

const TILT: Record<string, number> = { breakfast: -4.5, walk: 3.2, pill: -2.4, dinner: 4.1 };

interface Done {
  who: Who;
  time: string;
  motion: "drop" | "slap" | "none";
}

const HOLD_MS = 700;

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function sentence(done: Record<string, Done | undefined>) {
  const open = TASKS.filter((t) => !done[t.id]);
  const count = TASKS.length - open.length;
  if (open.length === 0) {
    return <>Everything&rsquo;s done for today. Sam, Alex and you shared it.</>;
  }
  const pillOpen = !done.pill;
  if (pillOpen && count >= 2) {
    return (
      <>
        Buddy&rsquo;s allergy pill <span className={styles.duePhrase}>is due now</span>. Sam and Alex
        handled the morning.
      </>
    );
  }
  if (pillOpen) {
    return <>Buddy&rsquo;s morning is still open.</>;
  }
  const next = open[0];
  return (
    <>
      {next.label} <span className={styles.duePhrase}>is up next</span> at {next.at}. {count} of{" "}
      {TASKS.length} done.
    </>
  );
}

export default function StickerChart() {
  const [done, setDone] = useState<Record<string, Done | undefined>>({});
  const [hold, setHold] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const holdStart = useRef<number | null>(null);
  const holdFrame = useRef<number | null>(null);
  const reduced = useRef(false);

  // Partners' stickers arrive after the page settles.
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = reduced.current ? "none" : "drop";
    const timers = [
      setTimeout(() => setDone((d) => ({ ...d, breakfast: { who: "sam", time: "7:42", motion } })), reduced.current ? 0 : 700),
      setTimeout(() => setDone((d) => ({ ...d, walk: { who: "alex", time: "8:15", motion } })), reduced.current ? 0 : 1300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const place = useCallback((id: string) => {
    setDone((d) => ({ ...d, [id]: { who: "you", time: nowTime(), motion: reduced.current ? "none" : "slap" } }));
    setHint(null);
  }, []);

  const peel = useCallback((id: string) => {
    setDone((d) => ({ ...d, [id]: undefined }));
  }, []);

  const startHold = useCallback(() => {
    if (holdStart.current !== null) return;
    holdStart.current = performance.now();
    const step = () => {
      if (holdStart.current === null) return;
      const p = Math.min(1, (performance.now() - holdStart.current) / HOLD_MS);
      setHold(p);
      if (p >= 1) {
        holdStart.current = null;
        setHold(0);
        place("pill");
        return;
      }
      holdFrame.current = requestAnimationFrame(step);
    };
    holdFrame.current = requestAnimationFrame(step);
  }, [place]);

  const endHold = useCallback(() => {
    if (holdStart.current === null) return;
    holdStart.current = null;
    if (holdFrame.current) cancelAnimationFrame(holdFrame.current);
    setHold(0);
    setHint("Keep holding to mark the pill as given.");
  }, []);

  const count = TASKS.filter((t) => done[t.id]).length;

  return (
    <div className={styles.chart}>
      <div className={styles.top}>
        <div>
          <p className={styles.title}>Today</p>
          <p className={styles.status} aria-live="polite">
            {sentence(done)}
          </p>
        </div>
        <div className={styles.faces} aria-hidden="true">
          {(["sam", "alex", "you"] as Who[]).map((w, i) => (
            <span
              key={w}
              className={styles.face}
              style={{ background: PEOPLE[w].color, transform: `rotate(${[-7, 6, -5][i]}deg)` }}
            >
              {PEOPLE[w].initial}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.sectionHead}>
        <span className={styles.sectionTitle}>Buddy</span>
        <span className={`${styles.sectionCount} tabular`}>
          {count} of {TASKS.length}
        </span>
      </div>

      <ul className={styles.list}>
        {TASKS.map((task) => {
          const d = done[task.id];
          const due = !d && task.medicine && count >= 2;
          return (
            <li key={task.id} className={styles.row}>
              <span className={styles.pet} aria-hidden="true">
                B
              </span>
              <span className={styles.rowText}>
                <span className={`${styles.rowTitle} ${d ? styles.rowTitleDone : ""}`}>
                  {task.label}
                  {task.medicine && (
                    <span className={styles.pillBadge} aria-label="medicine">
                      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                        <g transform="rotate(-40 8 8)">
                          <rect x="1" y="4.5" width="14" height="7" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M8 4.5h3.5a3.5 3.5 0 0 1 0 7H8z" fill="currentColor" />
                        </g>
                      </svg>
                    </span>
                  )}
                </span>
                <span className={`${styles.rowSub} tabular`}>Buddy · {task.at}</span>
              </span>

              {d ? (
                <button
                  type="button"
                  className={`${styles.sticker} ${d.motion === "slap" ? styles.slap : ""} ${d.motion === "drop" ? styles.drop : ""}`}
                  style={{ background: PEOPLE[d.who].color, ["--tilt" as string]: `${TILT[task.id]}deg` }}
                  onClick={() => (d.who === "you" ? peel(task.id) : setHint(`${PEOPLE[d.who].name} did this at ${d.time}.`))}
                  aria-label={
                    d.who === "you"
                      ? `${task.label}: done by you at ${d.time}. Activate to undo.`
                      : `${task.label}: done by ${PEOPLE[d.who].name} at ${d.time}.`
                  }
                >
                  <span className={styles.stickerFace} style={{ color: PEOPLE[d.who].color }} aria-hidden="true">
                    {PEOPLE[d.who].initial}
                  </span>
                  <span className="tabular">{d.time}</span>
                </button>
              ) : task.medicine ? (
                <button
                  type="button"
                  className={`${styles.slot} ${due ? styles.due : ""}`}
                  style={{ ["--hold" as string]: hold }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    startHold();
                  }}
                  onPointerUp={endHold}
                  onPointerCancel={endHold}
                  onKeyDown={(e) => {
                    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                      e.preventDefault();
                      startHold();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " " || e.key === "Enter") endHold();
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label={`${task.label}: not given yet. Press and hold to mark as given.`}
                >
                  <svg className={styles.ring} viewBox="0 0 104 44" preserveAspectRatio="none" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="101" height="41" rx="20.5" pathLength="1" />
                  </svg>
                  {due ? "Hold" : ""}
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.slot}
                  onClick={() => place(task.id)}
                  aria-label={`${task.label}: not done yet. Activate to mark done.`}
                />
              )}
            </li>
          );
        })}
      </ul>

      <p className={styles.hint} aria-live="polite">
        {hint ?? "Try it: tap Dinner, or press and hold the pill."}
      </p>
    </div>
  );
}
