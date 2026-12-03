import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import StickerChart from "./StickerChart";
import styles from "./home.module.css";

export const APP_STORE_URL = "https://apps.apple.com/us/app/pawlo-pet-care-tracker/id6762538892";

function AppStoreBadge({ light = false }: { light?: boolean }) {
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={styles.badge}>
      <Image
        src={light ? "/appstore-badge-white.svg" : "/appstore-badge-black.svg"}
        alt="Download on the App Store"
        width={160}
        height={53}
        priority
      />
    </a>
  );
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.phone}>
      <Image src={src} alt={alt} width={644} height={1400} sizes="(max-width: 768px) 70vw, 320px" />
    </div>
  );
}

function Sticker({ who, time, color, tilt = 0 }: { who: string; time: string; color: string; tilt?: number }) {
  return (
    <span className={styles.sticker} style={{ background: color, transform: `rotate(${tilt}deg)` }}>
      <span className={styles.stickerFace} style={{ color }}>
        {who[0]}
      </span>
      <span className="tabular">{time}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1 className={styles.heroTitle}>Did anyone feed the dog?</h1>
          <p className={styles.heroLead}>
            Pawlo is one chart for everyone who looks after your pet. Every task gets a sticker in the
            color of whoever did it, with the time, so the answer is always right there.
          </p>
          <div className={styles.heroActions}>
            <AppStoreBadge />
            <span className={styles.heroNote}>Free for the whole household · iPhone</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <StickerChart />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const items = [
    {
      title: "Your sticker",
      body: "Tap a task when it’s done and your sticker slaps on, with your face and the time.",
      art: <Sticker who="You" time="7:42 AM" color="var(--vinyl-grass)" tilt={-4} />,
    },
    {
      title: "Everyone else’s",
      body: "When someone else does a task, their sticker drops onto your chart too. No texts, no guessing.",
      art: <Sticker who="Sam" time="8:15 AM" color="var(--vinyl-tomato)" tilt={3} />,
    },
    {
      title: "What’s still open",
      body: "Open tasks wait in a dashed slot, and the one due now glows violet. Medication takes a press and hold, so a stray tap never marks a pill as given.",
      art: <span className={`${styles.slot} ${styles.slotDue}`}>Hold</span>,
    },
  ];
  return (
    <section className={styles.section} id="how-it-works">
      <div className="container">
        <AnimatedSection>
          <h2 className={styles.h2}>How the chart works</h2>
          <p className={styles.lead}>
            Color means a person. Each member of the household gets their own, so you can read the day
            from across the kitchen.
          </p>
        </AnimatedSection>
        <div className={styles.threeUp}>
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 90} className={styles.card}>
              <div className={styles.cardArt}>{item.art}</div>
              <h3 className={styles.h3}>{item.title}</h3>
              <p className={styles.cardBody}>{item.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({
  title,
  body,
  visual,
  flip = false,
  id,
}: {
  title: string;
  body: React.ReactNode;
  visual: React.ReactNode;
  flip?: boolean;
  id?: string;
}) {
  return (
    <div className={`${styles.feature} ${flip ? styles.featureFlip : ""}`} id={id}>
      <AnimatedSection className={styles.featureCopy}>
        <h2 className={styles.h2}>{title}</h2>
        <div className={styles.featureBody}>{body}</div>
      </AnimatedSection>
      <AnimatedSection delay={120} className={styles.featureVisual}>
        {visual}
      </AnimatedSection>
    </div>
  );
}

export function Features() {
  return (
    <section className={styles.section} id="features">
      <div className="container">
        <Feature
          title="Never double‑feed again"
          body={
            <>
              <p>
                When someone takes care of something, everyone else gets a quiet line on their Lock
                Screen: “Alex walked Buddy.” Pawlo keeps these to one every couple of hours and stays
                quiet overnight. Medication is the exception: it always comes through, so nobody
                gives a second dose.
              </p>
              <p>
                Tap a task someone already did and Pawlo tells you who beat you to it, and when,
                before you feed anyone twice.
              </p>
            </>
          }
          visual={<Phone src="/screenshots/chart-push.png" alt="Lock Screen with Pawlo notifications: Sam gave Buddy allergy meds, Alex walked Buddy" />}
        />
        <Feature
          flip
          title="A week of who did what"
          body={
            <>
              <p>
                Seven days in one grid, a sticker for each task in the color of whoever did it. One
                plain sentence on top tells you how the week went, like “Every pill given so far.”
              </p>
              <p>No scores and no nagging. Just a fair picture of who’s been carrying what.</p>
            </>
          }
          visual={<Phone src="/screenshots/chart-week.png" alt="Pawlo's Week view: a grid of colored stickers per task and day, with counts for You, Alex and Sam" />}
        />
        <Feature
          title="Today’s chart, without opening the app"
          body={
            <p>
              Home Screen and Lock Screen widgets show what’s done, what’s next and who did it, and
              they update through the day as reminders come due.
            </p>
          }
          visual={<Phone src="/screenshots/chart-widget.png" alt="Pawlo widgets on the Home Screen showing 5 of 8 tasks done as colored stickers" />}
        />
        <Feature
          flip
          id="puppy"
          title="Raising a puppy?"
          body={
            <>
              <p>
                Log every pee, poop and accident in one tap. Whoever’s home can see when the last trip
                outside was, and who took them.
              </p>
              <p>These quick logs never count against the day or ping the rest of the household.</p>
            </>
          }
          visual={
            <div className={styles.potty}>
              <p className={styles.pottyTitle}>Quick log</p>
              <div className={styles.pottyChips}>
                <span className={styles.chip}>Pee <b className="tabular">3</b></span>
                <span className={styles.chip}>Poop <b className="tabular">1</b></span>
                <span className={styles.chip}>Accident <b className="tabular">0</b></span>
              </div>
              <p className={styles.pottyLast}>
                Last outside: <Sticker who="Alex" time="2:10 PM" color="var(--vinyl-cobalt)" tilt={-3} />
              </p>
            </div>
          }
        />
      </div>
    </section>
  );
}

export function Households() {
  const cards = [
    {
      title: "Couples",
      scenario: "“Did you feed her?” asked from two rooms away, every night.",
      solution: "Two colors on one chart. When one of you does dinner, the other can see it, no texting required.",
      faces: ["var(--vinyl-tomato)", "var(--vinyl-cobalt)"],
    },
    {
      title: "Roommates",
      scenario: "Three people, one dog, and nobody sure whose turn it is.",
      solution: "Every walk and meal is marked with a name and a time, so the whole apartment sees who’s been doing what.",
      faces: ["var(--vinyl-tomato)", "var(--vinyl-cobalt)", "var(--vinyl-grass)"],
    },
    {
      title: "Families",
      scenario: "The kids swear they fed the cat. The cat disagrees.",
      solution: "Simple enough for kids to tap, clear enough for parents to trust. Meds need a press and hold, so nothing critical gets marked by accident.",
      faces: ["var(--vinyl-tomato)", "var(--vinyl-cobalt)", "var(--vinyl-grass)", "var(--vinyl-bubblegum)"],
    },
  ];
  return (
    <section className={styles.section} id="households">
      <div className="container">
        <AnimatedSection>
          <h2 className={styles.h2}>For every kind of household</h2>
          <p className={styles.lead}>Anyone who helps with your pet can join, and each gets their own color.</p>
        </AnimatedSection>
        <div className={styles.threeUp}>
          {cards.map((c, i) => (
            <AnimatedSection key={c.title} delay={i * 90} className={styles.card}>
              <div className={styles.faces} aria-hidden="true">
                {c.faces.map((color, j) => (
                  <span key={j} className={styles.face} style={{ background: color, transform: `rotate(${[-7, 6, -4, 5][j]}deg)` }} />
                ))}
              </div>
              <h3 className={styles.h3}>{c.title}</h3>
              <p className={styles.scenario}>{c.scenario}</p>
              <p className={styles.cardBody}>{c.solution}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Free() {
  const items = [
    "Every member of the household",
    "Every pet, dog or cat",
    "Custom tasks and reminders",
    "Home Screen and Lock Screen widgets",
    "Your whole history",
  ];
  return (
    <section className={styles.section} id="pricing">
      <div className={`container ${styles.free}`}>
        <AnimatedSection>
          <h2 className={styles.h2}>Free for your whole household</h2>
          <p className={styles.lead}>
            Sharing care shouldn’t cost the people helping you. Everything you need to run the chart
            together is free.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={100}>
          <ul className={styles.freeList}>
            {items.map((item) => (
              <li key={item}>
                <span className={styles.check} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className={`${styles.section} ${styles.final}`}>
      <div className="container">
        <AnimatedSection className={styles.finalInner}>
          <h2 className={styles.finalTitle}>Start your household’s chart</h2>
          <p className={styles.lead}>Set up your pet, then send one link to everyone who helps.</p>
          <AppStoreBadge />
        </AnimatedSection>
      </div>
    </section>
  );
}
