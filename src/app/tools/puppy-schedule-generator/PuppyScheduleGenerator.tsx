"use client";

import { useMemo, useState } from "react";
import styles from "../tools.module.css";

type Kind = "potty" | "meal" | "play" | "nap" | "walk" | "bed";
type Slot = { minutes: number; kind: Kind; what: string };

/* Age-driven rules of thumb (healthy puppies; confirm with your vet). */
function rulesFor(weeks: number) {
  const meals = weeks < 12 ? 4 : weeks < 24 ? 3 : 2;
  // Daytime potty interval while awake. "Months + 1 hours" is the common
  // maximum; we schedule more often than the maximum.
  const pottyMin = weeks < 10 ? 60 : weeks < 12 ? 90 : weeks < 16 ? 120 : weeks < 24 ? 150 : 180;
  // Awake window before a nap is due.
  const awakeMin = weeks < 12 ? 50 : weeks < 16 ? 65 : weeks < 24 ? 80 : 100;
  const napMin = weeks < 12 ? 100 : weeks < 16 ? 90 : 75;
  // "5 minutes per month of age, up to twice a day" (formal exercise/walks).
  const months = Math.max(2, Math.round(weeks / 4.33));
  const walkMin = 5 * months;
  const overnightPotty = weeks < 14;
  return { meals, pottyMin, awakeMin, napMin, walkMin, overnightPotty, months };
}

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fmt(minutes: number) {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

function buildSchedule(weeks: number, wake: string, bed: string): Slot[] {
  const r = rulesFor(weeks);
  const start = toMinutes(wake);
  let end = toMinutes(bed);
  if (end <= start) end += 24 * 60;

  const slots: Slot[] = [];
  const push = (minutes: number, kind: Kind, what: string) => slots.push({ minutes, kind, what });

  // Meals spread across the day; last meal ≥ 3h before bed so the final
  // potty trip works.
  const lastMealLatest = end - 180;
  // Breakfast comes right after the wake-up potty, not after the first nap.
  const firstMeal = start + 5;
  const mealTimes: number[] = [];
  for (let i = 0; i < r.meals; i++) {
    const t =
      r.meals === 1
        ? firstMeal
        : firstMeal + Math.round(((lastMealLatest - firstMeal) * i) / (r.meals - 1));
    mealTimes.push(t);
  }

  push(start, "potty", "Straight outside — first potty of the day, before anything else.");

  let t = start + 5;
  let mealIdx = 0;
  let lastPotty = start;
  let walksDone = 0;

  while (t < end - 30) {
    // Meal due?
    if (mealIdx < mealTimes.length && t >= mealTimes[mealIdx] - 5) {
      push(t, "meal", `Meal ${mealIdx + 1} of ${r.meals}. Then out to potty within 15 minutes.`);
      push(t + 15, "potty", "Post-meal potty trip.");
      lastPotty = t + 15;
      mealIdx++;
      t += 25;
      continue;
    }

    // Awake block: play / training / walk
    const walkNow = walksDone < 2 && r.months >= 3 && (walksDone === 0 ? t > start + 120 : t > start + 420);
    if (walkNow) {
      push(t, "walk", `Short walk, about ${r.walkMin} minutes (5 min per month of age). Skip public ground until your vet clears vaccinations.`);
      walksDone++;
    } else if (slots[slots.length - 1]?.kind !== "play") {
      // Skip a second identical awake block when no nap fit between them.
      push(t, "play", `Awake time: ${r.awakeMin} minutes of play, a 2–3 minute training rep, and gentle handling.`);
    }
    t += r.awakeMin;

    // Potty if interval passed
    if (t - lastPotty >= r.pottyMin - 10) {
      push(t, "potty", "Potty break — always after play, before a nap.");
      lastPotty = t;
      t += 5;
    }

    // Nap — shortened if it would sleep through the next scheduled meal.
    const nextMeal = mealIdx < mealTimes.length ? mealTimes[mealIdx] : Infinity;
    const napLen = Math.min(r.napMin, Math.max(30, nextMeal - t - 10));
    if (t + napLen < end - 45) {
      push(t, "nap", `Nap in crate or pen, about ${napLen} minutes. Puppies this age sleep 18–20 hours a day.`);
      t += napLen;
      push(t, "potty", "Out immediately on waking.");
      lastPotty = t;
      t += 5;
    } else {
      t += 30;
    }
  }

  // Any meals not yet placed (long days / late wake)
  while (mealIdx < mealTimes.length) {
    const mt = Math.min(mealTimes[mealIdx], end - 180);
    push(mt, "meal", `Meal ${mealIdx + 1} of ${r.meals}. Then out to potty within 15 minutes.`);
    push(mt + 15, "potty", "Post-meal potty trip.");
    mealIdx++;
  }

  // Wind-down, unless something is already scheduled right there.
  const windDown = end - 30;
  if (!slots.some((s) => Math.abs(s.minutes - windDown) < 20)) {
    push(windDown, "play", "Wind-down: calm play only, water away 1–2 hours before bed for young puppies.");
  }
  push(end - 5, "potty", "Last potty of the night.");
  push(end, "bed", r.overnightPotty ? "Bed. Expect one overnight potty trip — set an alarm rather than waiting for crying." : "Bed. Most puppies this age sleep through; if they wake, a silent potty trip and straight back.");

  return slots.sort((a, b) => a.minutes - b.minutes);
}

const KIND_LABEL: Record<Kind, string> = {
  potty: "Potty",
  meal: "Meal",
  play: "Awake",
  nap: "Nap",
  walk: "Walk",
  bed: "Bed",
};

export default function PuppyScheduleGenerator() {
  const [weeks, setWeeks] = useState(10);
  const [wake, setWake] = useState("07:00");
  const [bed, setBed] = useState("22:00");
  const [copied, setCopied] = useState(false);

  const schedule = useMemo(() => buildSchedule(weeks, wake, bed), [weeks, wake, bed]);
  const rules = rulesFor(weeks);

  const asText = () =>
    [
      `Puppy schedule — ${weeks} weeks old (wake ${fmt(toMinutes(wake))}, bed ${fmt(toMinutes(bed))})`,
      `${rules.meals} meals · potty every ~${Math.round(rules.pottyMin / 60 * 10) / 10}h awake · naps ~${rules.napMin} min`,
      "",
      ...schedule.map((s) => `${fmt(s.minutes)}  ${KIND_LABEL[s.kind]} — ${s.what}`),
      "",
      "Generated with the free Pawlo puppy schedule generator: getpawlo.app/tools/puppy-schedule-generator",
    ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the schedule is still on screen */
    }
  };

  return (
    <div className={styles.panel}>
      <div className={`${styles.fields} ${styles.noPrint}`}>
        <div className={styles.field}>
          <label htmlFor="puppy-age">Puppy&apos;s age (weeks)</label>
          <input
            id="puppy-age"
            type="number"
            min={8}
            max={30}
            value={weeks}
            onChange={(e) => setWeeks(Math.min(30, Math.max(8, Number(e.target.value) || 8)))}
          />
          <span className={styles.hint}>8–30 weeks. About {rules.months} months.</span>
        </div>
        <div className={styles.field}>
          <label htmlFor="puppy-wake">Your wake-up time</label>
          <input id="puppy-wake" type="time" value={wake} onChange={(e) => setWake(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="puppy-bed">Puppy&apos;s bedtime</label>
          <input id="puppy-bed" type="time" value={bed} onChange={(e) => setBed(e.target.value)} />
        </div>
      </div>

      <div className={styles.results}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.k}>Meals</span>
            <span className={styles.v}>{rules.meals}</span>
            <span className={styles.d}>per day at {weeks} weeks</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.k}>Potty</span>
            <span className={styles.v}>{rules.pottyMin >= 60 ? `${Math.round((rules.pottyMin / 60) * 10) / 10}h` : `${rules.pottyMin}m`}</span>
            <span className={styles.d}>max between trips while awake</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.k}>Walks</span>
            <span className={styles.v}>{rules.months >= 3 ? `${rules.walkMin}m` : "—"}</span>
            <span className={styles.d}>{rules.months >= 3 ? "up to twice a day" : "garden only until vaccinated"}</span>
          </div>
        </div>

        <div className={styles.scheduleWrap}>
          <table className={styles.schedule}>
            <thead>
              <tr>
                <th>Time</th>
                <th>What happens</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((s, i) => (
                <tr key={`${s.minutes}-${i}`}>
                  <td>{fmt(s.minutes)}</td>
                  <td>
                    <span className={`${styles.kind} ${styles[s.kind] ?? ""}`}>{KIND_LABEL[s.kind]}</span>
                    {s.what}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`${styles.actions} ${styles.noPrint}`}>
          <button type="button" className="btn btn--primary" onClick={() => window.print()}>
            Print this schedule
          </button>
          <button type="button" className={styles.ghost} onClick={copy}>
            {copied ? "Copied!" : "Copy as text"}
          </button>
        </div>

        <p className={styles.note}>
          Rules of thumb for a healthy puppy: 3–4 meals a day until about 12
          weeks, then 3 until about 6 months; potty trips after every meal, nap,
          and play session; 18–20 hours of sleep a day; formal exercise around 5
          minutes per month of age, up to twice daily. Your vet and your breed
          may adjust any of these.
        </p>
      </div>
    </div>
  );
}
