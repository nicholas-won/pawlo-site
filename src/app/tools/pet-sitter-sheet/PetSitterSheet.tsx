"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import styles from "../tools.module.css";

const STORAGE_KEY = "pawlo-sitter-sheet";

type Fields = Record<string, string>;

/* The draft lives in localStorage so a refresh doesn't lose a long form.
   useSyncExternalStore reads it without a hydration mismatch: the server
   snapshot is null, and the real value arrives after hydration. */
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parseFields(raw: string | null): Fields {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Fields) : {};
  } catch {
    return {};
  }
}

const SHORT: { id: string; label: string; placeholder: string }[] = [
  { id: "pet", label: "Pet(s)", placeholder: "Max — 4yo golden retriever" },
  { id: "dates", label: "Dates away", placeholder: "Fri 12th – Tue 16th" },
  { id: "owner", label: "Your name & mobile", placeholder: "Sarah — 555 0134" },
  { id: "backup", label: "Local backup contact", placeholder: "Jamie — 555 0199" },
];

const SECTIONS: {
  id: string;
  label: string;
  placeholder: string;
  rows: number;
}[] = [
  {
    id: "feeding",
    label: "Feeding",
    rows: 4,
    placeholder:
      "7:00 AM and 6:00 PM — 1½ cups each meal, measured with the blue scoop.\nFood is in the bin by the back door. Water bowl refilled morning and night.\nTreats: max 2 a day. No table scraps, no rawhide.",
  },
  {
    id: "meds",
    label: "Medication",
    rows: 4,
    placeholder:
      "Apoquel, 1 tablet, 8:00 AM with breakfast — hide it in a pill pocket.\nWhat it's for: itching. If a dose is missed, give it when you remember, never two at once.\nKept in the fridge door.",
  },
  {
    id: "walks",
    label: "Walks & exercise",
    rows: 4,
    placeholder:
      "Two walks: ~8:00 AM (30 min) and ~6:30 PM (20 min), plus a quick garden trip before bed.\nHarness hangs by the front door. He pulls toward other dogs — keep him short on the lead.\nCircles and sniffs the mat when he needs to go out.",
  },
  {
    id: "behavior",
    label: "Quirks & behaviour",
    rows: 4,
    placeholder:
      "Scared of thunder — crate with a blanket over it settles him.\nDon't take food or chews out of his mouth; swap for a treat instead.\nSleeps in the crate, door open. Not allowed on the sofa (he will try).",
  },
  {
    id: "vet",
    label: "Vet & emergencies",
    rows: 4,
    placeholder:
      "Vet: Elm Street Animal Clinic, 555 0111, 24 Elm St.\nAfter hours: City Emergency Vet, 555 0122, 90 Riverside.\nKnown issues: mild hip dysplasia. No known drug allergies.\nYou are authorised to approve emergency treatment up to $500 without reaching me.",
  },
  {
    id: "house",
    label: "House notes",
    rows: 3,
    placeholder:
      "Wi-Fi: Hollis-2G / password on the fridge.\nAlarm: 4821, 30 seconds from the front door.\nBin out Tuesday night. Spare leads and towels in the hall cupboard.",
  },
];

export default function PetSitterSheet() {
  const stored = useSyncExternalStore(subscribe, readStored, () => null);
  const [edited, setEdited] = useState<Fields | null>(null);

  // Local edits win once the user starts typing; before that, show the draft.
  const fields = useMemo(
    () => edited ?? parseFields(stored),
    [edited, stored]
  );

  const write = (next: Fields) => {
    setEdited(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable — the sheet still works, it just won't persist */
    }
  };

  const set = (id: string, value: string) => write({ ...fields, [id]: value });

  const clear = () => {
    setEdited({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.sheetHead}>
        <div className={styles.chartTitle}>Pet sitter instructions</div>
        <div className={styles.chartSub}>
          Fill this in, print it, and leave it on the counter. Everything your
          sitter will otherwise text you about at 9 PM.
        </div>
      </div>

      <div className={styles.sheetTop}>
        {SHORT.map((f) => (
          <div key={f.id} className={styles.field}>
            <label htmlFor={`sitter-${f.id}`}>{f.label}</label>
            <input
              id={`sitter-${f.id}`}
              type="text"
              value={fields[f.id] ?? ""}
              placeholder={f.placeholder}
              onChange={(e) => set(f.id, e.target.value)}
              className={styles.noPrint}
            />
            <div className={styles.printOnly}>
              <span className={styles.printValue}>{fields[f.id] || "—"}</span>
            </div>
          </div>
        ))}
      </div>

      {SECTIONS.map((s) => (
        <section key={s.id} className={styles.sheetSection}>
          <h3 className={styles.sheetLabel}>{s.label}</h3>
          <textarea
            id={`sitter-${s.id}`}
            aria-label={s.label}
            rows={s.rows}
            value={fields[s.id] ?? ""}
            placeholder={s.placeholder}
            onChange={(e) => set(s.id, e.target.value)}
            className={`${styles.textarea} ${styles.noPrint}`}
          />
          {/* Printed separately: a textarea clips its scrolled content on paper. */}
          <div className={styles.printOnly}>
            <p className={styles.printBlock}>{fields[s.id] || "—"}</p>
          </div>
        </section>
      ))}

      <div className={`${styles.actions} ${styles.noPrint}`}>
        <button type="button" className="btn btn--primary" onClick={() => window.print()}>
          Print the sheet
        </button>
        <button type="button" className={styles.ghost} onClick={clear}>
          Clear
        </button>
      </div>
      <p className={`${styles.note} ${styles.noPrint}`}>
        What you type stays in this browser — it is saved on this device only, and
        never sent to us.
      </p>
    </div>
  );
}
