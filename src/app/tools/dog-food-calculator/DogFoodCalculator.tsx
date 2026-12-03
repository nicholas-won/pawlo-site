"use client";

import { useMemo, useState } from "react";
import styles from "../tools.module.css";

/* Standard veterinary energy estimate:
   RER (kcal/day) = 70 × (kg ^ 0.75); MER = RER × life-stage factor. */
const STAGES = [
  { id: "puppy-young", label: "Puppy, under 4 months", factor: 3.0, meals: 4 },
  { id: "puppy-older", label: "Puppy, 4–12 months", factor: 2.0, meals: 3 },
  { id: "adult-neutered", label: "Adult, neutered, typical activity", factor: 1.6, meals: 2 },
  { id: "adult-intact", label: "Adult, intact, typical activity", factor: 1.8, meals: 2 },
  { id: "adult-inactive", label: "Adult, inactive or prone to weight gain", factor: 1.3, meals: 2 },
  { id: "adult-active", label: "Adult, very active or working", factor: 2.0, meals: 2 },
  { id: "senior", label: "Senior, typical activity", factor: 1.4, meals: 2 },
  { id: "weight-loss", label: "Weight loss (vet-supervised)", factor: 1.0, meals: 2 },
] as const;

type StageId = (typeof STAGES)[number]["id"];

export default function DogFoodCalculator() {
  const [weight, setWeight] = useState(45);
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [stage, setStage] = useState<StageId>("adult-neutered");
  const [kcalPerCup, setKcalPerCup] = useState(380);
  const [treatPct, setTreatPct] = useState(10);

  const result = useMemo(() => {
    const kg = unit === "lb" ? weight * 0.453592 : weight;
    if (!kg || kg <= 0 || !kcalPerCup || kcalPerCup <= 0) return null;
    const s = STAGES.find((x) => x.id === stage)!;
    const rer = 70 * Math.pow(kg, 0.75);
    const mer = rer * s.factor;
    const treats = mer * (treatPct / 100);
    const fromBowl = mer - treats;
    const cupsPerDay = fromBowl / kcalPerCup;
    return {
      kg,
      rer,
      mer,
      treats,
      fromBowl,
      cupsPerDay,
      cupsPerMeal: cupsPerDay / s.meals,
      meals: s.meals,
      factor: s.factor,
    };
  }, [weight, unit, stage, kcalPerCup, treatPct]);

  const round = (n: number, d = 1) => Math.round(n * 10 ** d) / 10 ** d;
  const cups = (n: number) => {
    // Show to the nearest 1/8 cup, as measuring cups are marked.
    const eighths = Math.round(n * 8);
    const whole = Math.floor(eighths / 8);
    const frac = eighths % 8;
    const FRACTIONS: Record<number, string> = { 0: "", 1: "⅛", 2: "¼", 3: "⅜", 4: "½", 5: "⅝", 6: "¾", 7: "⅞" };
    const fracText = FRACTIONS[frac] ?? "";
    if (whole === 0 && !fracText) return "0";
    return `${whole || ""}${whole && fracText ? " " : ""}${fracText}`.trim();
  };

  return (
    <div className={styles.panel}>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="dog-weight">Dog&apos;s weight</label>
          <div className={styles.unitRow}>
            <input
              id="dog-weight"
              type="number"
              min={1}
              max={400}
              step={0.5}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
            />
            <select aria-label="Weight unit" value={unit} onChange={(e) => setUnit(e.target.value as "lb" | "kg")}>
              <option value="lb">lb</option>
              <option value="kg">kg</option>
            </select>
          </div>
          <span className={styles.hint}>Use current weight, or target weight if your vet gave one.</span>
        </div>
        <div className={styles.field}>
          <label htmlFor="dog-stage">Life stage &amp; activity</label>
          <select id="dog-stage" value={stage} onChange={(e) => setStage(e.target.value as StageId)}>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="kcal-cup">kcal per cup (on the bag)</label>
          <input
            id="kcal-cup"
            type="number"
            min={100}
            max={800}
            value={kcalPerCup}
            onChange={(e) => setKcalPerCup(Number(e.target.value))}
          />
          <span className={styles.hint}>Usually printed near the ingredients. Kibble ranges roughly 300–500.</span>
        </div>
        <div className={styles.field}>
          <label htmlFor="treats">Calories from treats (%)</label>
          <input
            id="treats"
            type="number"
            min={0}
            max={30}
            value={treatPct}
            onChange={(e) => setTreatPct(Math.min(30, Math.max(0, Number(e.target.value))))}
          />
          <span className={styles.hint}>Keep treats under about 10% of the day.</span>
        </div>
      </div>

      {result && (
        <div className={styles.results}>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.k}>Daily calories</span>
              <span className={styles.v}>{Math.round(result.mer)}</span>
              <span className={styles.d}>kcal, including treats</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.k}>Cups per day</span>
              <span className={styles.v}>{cups(result.cupsPerDay)}</span>
              <span className={styles.d}>{round(result.cupsPerDay, 2)} cups from the bowl</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.k}>Per meal</span>
              <span className={styles.v}>{cups(result.cupsPerMeal)}</span>
              <span className={styles.d}>cups × {result.meals} meals</span>
            </div>
          </div>

          <div className={styles.scheduleWrap}>
            <table className={styles.schedule}>
              <tbody>
                <tr><td>Weight</td><td>{round(result.kg, 1)} kg ({round(result.kg / 0.453592, 1)} lb)</td></tr>
                <tr><td>Resting energy</td><td>{Math.round(result.rer)} kcal/day (70 × kg<sup>0.75</sup>)</td></tr>
                <tr><td>Life-stage factor</td><td>× {result.factor}</td></tr>
                <tr><td>Treat allowance</td><td>{Math.round(result.treats)} kcal/day ({treatPct}%)</td></tr>
                <tr><td>Food from the bowl</td><td>{Math.round(result.fromBowl)} kcal/day ÷ {kcalPerCup} kcal/cup</td></tr>
              </tbody>
            </table>
          </div>

          <p className={styles.note}>
            This is the standard starting estimate vets use, not a prescription.
            Individual dogs vary by 20–30% either way; check body condition
            monthly (ribs easy to feel, visible waist from above) and adjust by
            about 10% at a time. Puppies, pregnant or nursing dogs, and dogs
            with medical conditions need a vet&apos;s number.
          </p>
        </div>
      )}
    </div>
  );
}
