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

/** Feature list as the App Store listing states it (Pawlo 2.0). */
export const APP_FEATURES = [
  "One shared chart: everyone sees the same tasks, live",
  "A sticker on every task in the color of whoever did it, with the time",
  "Double-dose protection: Pawlo says who already did it, and meds take a press and hold",
  "Quiet partner notifications when someone else finishes a task",
  "Reminders at the times that fit your routine",
  "Home Screen and Lock Screen widgets",
  "A Week view of who did what, per pet and per person",
  "One-tap pee, poop and accident logs for puppies",
  "Every pet: dogs, cats and everything else",
];
