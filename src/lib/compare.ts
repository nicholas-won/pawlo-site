/**
 * Competitor comparison pages (/compare/[slug]).
 *
 * Standing rule: every claim about another app comes from its public App
 * Store listing, checked on `verifiedOn`. "Not listed" means the listing
 * doesn't mention it — not that the app can't do it. Pawlo's column mirrors
 * the Pawlo App Store listing.
 */
export type CompareRow = { feature: string; them: string; pawlo: string };

export type Competitor = {
  slug: string;
  name: string;
  seller: string;
  appStoreUrl: string;
  price: string;
  platform: string;
  /** One-paragraph summary of what their listing says the app is. */
  summary: string;
  /** Where the other app is genuinely the better fit. */
  pickThemIf: string[];
  /** Where Pawlo is the better fit — listing-level facts only. */
  pickPawloIf: string[];
  rows: CompareRow[];
  faqs: { question: string; answer: string }[];
  keywords: string[];
};

export const verifiedOn = "2 September 2026";

const pawloRows = {
  price: "Free — no trial, no subscription, no locked features",
  platform: "iPhone, iOS 17 or later",
  sharedList: "Yes — one live list for the whole household",
  attribution: "Yes — every task shows who did it and when",
  doubleDose: "Yes — warns before a second med is given",
  reminders: "Yes — per-task times",
  streaks: "Yes — household streaks + home screen widgets",
  history: "Yes — per pet and per person",
  pets: "Unlimited — dogs, cats, everything else",
  members: "Unlimited — partners, family, roommates, sitters",
};

export const competitors: Competitor[] = [
  {
    slug: "did-i-feed-the-dog",
    name: "Did I Feed the Dog?",
    seller: "Delon Sampaio",
    appStoreUrl: "https://apps.apple.com/us/app/did-i-feed-the-dog/id6764600152",
    price: "Free for one dog; Pro is a one-time $0.99 for unlimited dogs (per listing)",
    platform: "iPhone, iOS 26.4 or later (per listing)",
    summary:
      "A dog feeding tracker for busy households. Its listing describes the whole idea in one line: open the app, see who needs a meal, and log it with a single tap — even half-awake. It is built around one question, and it answers that question very simply.",
    pickThemIf: [
      "Feeding is genuinely the only thing your household shares, and you want the fewest possible taps.",
      "You like the idea of a one-time $0.99 unlock instead of any account or setup.",
      "Everyone in the house is on a current iPhone — the listing requires iOS 26.4 or later.",
    ],
    pickPawloIf: [
      "You also share walks, meds, litter, or sitter handoffs — Pawlo tracks the whole routine, not just meals.",
      "You want a name and time on every task, so \"did you feed him?\" and \"who does more?\" both have an answer.",
      "Someone in the household is on an older iPhone (Pawlo runs on iOS 17+).",
      "You want double-dose protection, streaks, widgets, and care history included free.",
    ],
    rows: [
      { feature: "Price", them: "Free (1 dog); $0.99 one-time Pro for unlimited dogs", pawlo: pawloRows.price },
      { feature: "Shared feeding log", them: "Yes — its entire purpose", pawlo: pawloRows.sharedList },
      { feature: "Walks, litter, custom tasks", them: "Not listed — feeding-focused", pawlo: "Yes — feeds, walks, meds, and custom tasks" },
      { feature: "Who did it, and when", them: "Not listed", pawlo: pawloRows.attribution },
      { feature: "Medication with double-dose warning", them: "Not listed", pawlo: pawloRows.doubleDose },
      { feature: "Reminders", them: "Not listed", pawlo: pawloRows.reminders },
      { feature: "Streaks & widgets", them: "Not listed", pawlo: pawloRows.streaks },
      { feature: "Care history", them: "Not listed", pawlo: pawloRows.history },
      { feature: "Multiple pets", them: "With the Pro unlock", pawlo: pawloRows.pets },
      { feature: "Minimum iOS", them: "iOS 26.4", pawlo: pawloRows.platform },
    ],
    faqs: [
      {
        question: "Is Pawlo a good alternative to Did I Feed the Dog?",
        answer:
          "If you only need to know whether the dog ate, Did I Feed the Dog? is a fine, minimal choice. If your household also shares walks, medication, or more than one pet — or you want to see who did each task — Pawlo covers the whole routine and is free with nothing locked.",
      },
      {
        question: "Does Pawlo work on older iPhones?",
        answer:
          "Pawlo requires iOS 17 or later. Did I Feed the Dog? lists iOS 26.4 or later as its minimum, so households with an older phone may find Pawlo is the one everyone can install.",
      },
      {
        question: "Is Pawlo free?",
        answer:
          "Yes — completely. No trial, no subscription, no locked features, unlimited pets and unlimited household members.",
      },
    ],
    keywords: [
      "did i feed the dog alternative",
      "did i feed the dog app",
      "pawlo vs did i feed the dog",
      "dog feeding tracker app",
      "shared dog feeding app",
    ],
  },
  {
    slug: "who-fed-the-dog",
    name: "Who Fed the Dog?",
    seller: "Ann-Marie Docksey",
    appStoreUrl: "https://apps.apple.com/us/app/who-fed-the-dog/id6758002490",
    price: "Free to download (check the listing for in-app purchases)",
    platform: "iPhone, iOS 15.1 or later (per listing)",
    summary:
      "Per its listing, Who Fed the Dog? helps families, pet sitters and dog walkers keep track of feeding, medication, walks, water and daily pet care, so a pet is never double-fed or accidentally missed. It is broader than its name — it covers more than meals — and it runs on iPhones back to iOS 15.1.",
    pickThemIf: [
      "You need something that installs on an older iPhone — the listing supports iOS 15.1 and up.",
      "Water tracking matters to you; it's a first-class item in its listing.",
      "You want a lightweight tracker and don't need streaks, widgets, or per-person history.",
    ],
    pickPawloIf: [
      "You want an explicit name and time on every completed task, not just a shared status.",
      "Medication safety matters: Pawlo warns before a second dose is given.",
      "You want household streaks, home screen widgets, and a care history you can look back through per pet and per person.",
      "You want unlimited pets and members with nothing to buy.",
    ],
    rows: [
      { feature: "Price", them: "Free to download", pawlo: pawloRows.price },
      { feature: "Shared log for feeding, meds, walks", them: "Yes — feeding, medication, walks, water (per listing)", pawlo: pawloRows.sharedList },
      { feature: "Who did it, and when", them: "Listed generally (\"everyone knows what has been done\")", pawlo: pawloRows.attribution },
      { feature: "Medication with double-dose warning", them: "Medication tracking listed; a double-dose warning is not", pawlo: pawloRows.doubleDose },
      { feature: "Reminders", them: "Not listed", pawlo: pawloRows.reminders },
      { feature: "Streaks & widgets", them: "Not listed", pawlo: pawloRows.streaks },
      { feature: "Care history per pet and person", them: "Not listed", pawlo: pawloRows.history },
      { feature: "Multiple pets", them: "Not listed", pawlo: pawloRows.pets },
      { feature: "Minimum iOS", them: "iOS 15.1", pawlo: pawloRows.platform },
    ],
    faqs: [
      {
        question: "What's the difference between Pawlo and Who Fed the Dog?",
        answer:
          "Both are shared trackers for feeding, walks and medication. Pawlo adds attribution on every task (who and when), a warning before a second med is given, household streaks, home screen widgets, and a per-pet, per-person care history — all free. Who Fed the Dog? supports older iPhones (iOS 15.1+) and lists water tracking.",
      },
      {
        question: "Is Pawlo a free alternative to Who Fed the Dog?",
        answer:
          "Yes. Pawlo is free with no trial, no subscription and no locked features, for unlimited pets and household members.",
      },
    ],
    keywords: [
      "who fed the dog alternative",
      "who fed the dog app",
      "pawlo vs who fed the dog",
      "shared pet care app",
      "app to track who fed the dog",
    ],
  },
  {
    slug: "doglog",
    name: "DogLog",
    seller: "RSLL Ventures",
    appStoreUrl: "https://apps.apple.com/us/app/doglog-track-your-dogs-life/id1229529595",
    price: "Free to download; a premium tier is offered in-app (see listing)",
    platform: "iPhone, iOS 13 or later (per listing)",
    summary:
      "DogLog describes itself as an easy-to-use pet care app that tracks a dog's health and coordinates daily pet-related tasks, for single owners and families. Its listing highlights puppy training and potty-schedule tracking, reminders, and a user base of more than 100,000 owners with a 4.8-star rating from over 1,300 reviews. It is the most established app in this comparison.",
    pickThemIf: [
      "You have a puppy and want training and potty-schedule tracking built in.",
      "You want health tracking alongside daily chores.",
      "You value a mature app with a large user base and a long review history.",
    ],
    pickPawloIf: [
      "Your household has cats or other pets too — DogLog is dog-focused by name and design; Pawlo covers any pet.",
      "You want everything free with nothing behind a premium tier.",
      "Attribution matters: Pawlo stamps who did each task and when, and warns before a second med is given.",
      "You want household streaks and home screen widgets that show progress, next task, and streak at a glance.",
    ],
    rows: [
      { feature: "Price", them: "Free to download; premium tier in-app", pawlo: pawloRows.price },
      { feature: "Shared daily tasks", them: "Yes — coordinates daily tasks for families", pawlo: pawloRows.sharedList },
      { feature: "Cats and other pets", them: "Dog-focused", pawlo: pawloRows.pets },
      { feature: "Puppy training & potty tracking", them: "Yes — highlighted in the listing", pawlo: "Potty trips and any routine as tasks; no training module" },
      { feature: "Health tracking", them: "Yes", pawlo: "Care history (what was done, when, by whom) — not medical records" },
      { feature: "Who did it, and when", them: "Not listed", pawlo: pawloRows.attribution },
      { feature: "Medication with double-dose warning", them: "Not listed", pawlo: pawloRows.doubleDose },
      { feature: "Streaks & widgets", them: "Not listed", pawlo: pawloRows.streaks },
      { feature: "Ratings (US store)", them: "4.8 from 1,300+ ratings", pawlo: "New — 4.0 from a handful of ratings" },
      { feature: "Minimum iOS", them: "iOS 13", pawlo: pawloRows.platform },
    ],
    faqs: [
      {
        question: "Is Pawlo a good DogLog alternative?",
        answer:
          "For a dog-only household that wants training and health tracking, DogLog is a strong, established choice. For a household that shares care of any pet and wants attribution on every task, double-dose protection, streaks, widgets, and nothing behind a paywall, Pawlo is built for exactly that.",
      },
      {
        question: "Does Pawlo work for cats?",
        answer:
          "Yes. Pawlo supports unlimited pets of any kind — dogs, cats, and everything else — each with their own plan.",
      },
      {
        question: "Is Pawlo free?",
        answer:
          "Yes — completely. No trial, no subscription, no locked features.",
      },
    ],
    keywords: [
      "doglog alternative",
      "doglog app",
      "pawlo vs doglog",
      "dog care app for families",
      "shared dog care app",
    ],
  },
  {
    slug: "team-pet",
    name: "Team Pet",
    seller: "Imad Abdulelah",
    appStoreUrl: "https://apps.apple.com/us/app/team-pet/id6748054522",
    price: "Free to download (check the listing for in-app purchases)",
    platform: "iPhone, iOS 13 or later (per listing)",
    summary:
      "Team Pet calls itself \"shared pet care made simple\": families share and assign pet care tasks — feeding, walks, grooming, medicine and vet visits — with reminders and notifications, plus health and activity tracking, for dogs, cats and more. Of the apps here it is the closest to Pawlo in intent.",
    pickThemIf: [
      "You want to assign a task to a specific person rather than let anyone in the household complete it.",
      "Grooming and vet visits as first-class task types matter to you.",
      "You want health and activity tracking in the same app.",
    ],
    pickPawloIf: [
      "You want a name and time stamped on every completed task automatically — not just an assignment.",
      "Medication safety: Pawlo warns before a second dose is given.",
      "You want household streaks and home screen widgets to keep the habit visible.",
      "You want a per-pet, per-person care history and nothing to buy, ever.",
    ],
    rows: [
      { feature: "Price", them: "Free to download", pawlo: pawloRows.price },
      { feature: "Shared task list", them: "Yes — share tasks across the family", pawlo: pawloRows.sharedList },
      { feature: "Assign a task to one person", them: "Yes (per listing)", pawlo: "Anyone can complete any task; every completion is attributed" },
      { feature: "Who did it, and when", them: "Not listed", pawlo: pawloRows.attribution },
      { feature: "Reminders", them: "Yes — reminders & notifications", pawlo: pawloRows.reminders },
      { feature: "Medication with double-dose warning", them: "Medicine tasks listed; a double-dose warning is not", pawlo: pawloRows.doubleDose },
      { feature: "Grooming & vet visits", them: "Yes — listed task types", pawlo: "As custom tasks" },
      { feature: "Streaks & widgets", them: "Not listed", pawlo: pawloRows.streaks },
      { feature: "Care history per pet and person", them: "Health & activity tracking", pawlo: pawloRows.history },
      { feature: "Multiple pets", them: "Yes — dogs, cats and more", pawlo: pawloRows.pets },
      { feature: "Minimum iOS", them: "iOS 13", pawlo: pawloRows.platform },
    ],
    faqs: [
      {
        question: "Pawlo vs Team Pet — which is better for a family?",
        answer:
          "They aim at the same problem. Team Pet leans on assigning tasks to people and includes grooming and vet visits as task types. Pawlo leans on attribution — every completed task shows who and when — plus double-dose protection, streaks, widgets, and care history, all free. If accountability without assigning chores is what your household needs, Pawlo fits; if you want to hand specific tasks to specific people, try Team Pet.",
      },
      {
        question: "Is Pawlo free?",
        answer:
          "Yes — completely. No trial, no subscription, no locked features, unlimited pets and household members.",
      },
    ],
    keywords: [
      "team pet alternative",
      "team pet app",
      "pawlo vs team pet",
      "shared pet care app for families",
      "pet care task app",
    ],
  },
];

export function getCompetitor(slug: string): Competitor | undefined {
  return competitors.find((c) => c.slug === slug);
}
