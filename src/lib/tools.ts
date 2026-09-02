/**
 * The free tools, in one place — used by the /tools hub, the homepage
 * section, the footer, and each tool's own cross-links.
 */
export type Tool = {
  href: string;
  icon: string;
  title: string;
  /** Card blurb. */
  text: string;
  /** What the tool hands you when you're done. */
  output: string;
};

export const tools: Tool[] = [
  {
    href: "/tools/puppy-schedule-generator",
    icon: "🐶",
    title: "Puppy schedule generator",
    text: "Your puppy's age and your wake-up time → a realistic day of meals, potty breaks, naps, and walks. Printable.",
    output: "a schedule for today",
  },
  {
    href: "/tools/dog-food-calculator",
    icon: "🥣",
    title: "Dog food portion calculator",
    text: "Weight, life stage, and the kcal-per-cup on your bag → daily calories, cups per day, and cups per meal.",
    output: "the right portion",
  },
  {
    href: "/tools/pet-sitter-sheet",
    icon: "✈️",
    title: "Pet sitter instructions sheet",
    text: "Fill in feeding, meds, walks, quirks, and vet details → a complete printable handover sheet for your sitter.",
    output: "a sitter handover sheet",
  },
  {
    href: "/tools/who-fed-the-dog-chart",
    icon: "📋",
    title: "“Who fed the dog?” fridge chart",
    text: "A printable weekly chart for feeds, walks, and meds, with a column per day and a spot for initials.",
    output: "a chart on the fridge",
  },
];

/**
 * The through-line for every tool page and the hub: a tool hands you a plan;
 * the app is what makes the plan actually happen across a household.
 * Each row maps to something the Pawlo App Store listing states.
 */
export const toolsVsApp: { paper: string; app: string }[] = [
  {
    paper: "A plan printed once, on one fridge",
    app: "The same plan live on every phone in the house",
  },
  {
    paper: "Someone has to remember the times",
    app: "Smart reminders at your real per-task times",
  },
  {
    paper: "You assume it got done",
    app: "A name and a time on every completed task",
  },
  {
    paper: "The dog can get fed — or dosed — twice",
    app: "A warning before a second meal or med goes in",
  },
  {
    paper: "Blank by Wednesday, gone by next week",
    app: "Care history you can look back on, per pet and per person",
  },
];
