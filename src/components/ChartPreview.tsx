import styles from "./ChartPreview.module.css";

/**
 * An illustration of a household's day on Pawlo, shown on the invite page so
 * the invitee sees what they're joining before installing.
 *
 * Deliberately not the real household: fetching that by invite code would put
 * pet and member names behind a guessable six-character key on a public URL.
 * Titled as an example because the heading above it can name the real pet.
 */
export default function ChartPreview() {
  const rows: { task: string; sticker?: { who: string; time: string; color: string; tilt: number }; due?: boolean }[] = [
    { task: "Breakfast", sticker: { who: "Sam", time: "7:42", color: "var(--vinyl-tomato)", tilt: -4 } },
    { task: "Morning walk", sticker: { who: "Alex", time: "8:15", color: "var(--vinyl-cobalt)", tilt: 3 } },
    { task: "Heartworm pill", due: true },
    { task: "Dinner" },
  ];
  return (
    <figure className={styles.sheet} aria-label="Example of a pet's chart for today">
      <div className={styles.header}>
        <span className={styles.title}>Example chart</span>
        <span className={styles.count}>2 of 4 done</span>
      </div>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.task} className={styles.row}>
            <span className={styles.task}>{row.task}</span>
            {row.sticker ? (
              <span
                className={styles.sticker}
                style={{ background: row.sticker.color, transform: `rotate(${row.sticker.tilt}deg)` }}
              >
                {row.sticker.who} · {row.sticker.time}
              </span>
            ) : (
              <span className={row.due ? `${styles.slot} ${styles.due}` : styles.slot}>
                {row.due ? "Due now" : "6:00 PM"}
              </span>
            )}
          </li>
        ))}
      </ul>
      <figcaption className={styles.caption}>
        Everyone gets their own sticker color, so the whole household can see who did what.
      </figcaption>
    </figure>
  );
}
