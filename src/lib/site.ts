/**
 * Single source of truth for site-wide identity. Mirrors the App Store listing
 * (App Store Connect is canonical for name, URL, and feature claims).
 */
export const SITE_URL = "https://getpawlo.app";

/** Exact App Store product name. Use everywhere the app is named formally. */
export const APP_NAME = "Pawlo: Shared Pet Care";
export const BRAND = "Pawlo";

export const APP_STORE_ID = "6762538892";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/pawlo-shared-pet-care/id6762538892";

export const CONTACT_EMAIL = "contact@getpawlo.app";

export const SOCIAL = {
  instagram: "https://www.instagram.com/pawlohq",
  tiktok: "https://www.tiktok.com/@pawlohq",
  facebook: "https://www.facebook.com/pawlohq",
};

/** Byline used on blog posts and in Article schema. */
export const AUTHOR = {
  name: "Nick Won",
  role: "Founder, Pawlo",
  url: `${SITE_URL}/about`,
};

/** Feature list exactly as the App Store listing states it. */
export const APP_FEATURES = [
  "One shared list — everyone sees the same tasks, live",
  "Attribution on every task — who did what, and when",
  "Double-dose protection — a warning before a second med gets given",
  "Smart reminders — per-task times that fit your real routine",
  "Household streaks — build the care habit together",
  "Home screen widgets — progress, next task, and streak at a glance",
  "Care history — look back at any day, per pet and per person",
  "Multiple pets — dogs, cats, and everything else, each with their own plan",
];
