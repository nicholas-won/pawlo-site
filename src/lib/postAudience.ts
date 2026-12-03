/**
 * Maps each blog post to the audience landing page it should link to, and
 * renders that link as a short callout inserted before the post's first H2 —
 * so every post carries one contextual internal link to its use-case page.
 */
export type AudienceKey = "couples" | "roommates" | "families";

export const audienceCallouts: Record<
  AudienceKey,
  { href: string; eyebrow: string; title: string; text: string }
> = {
  couples: {
    href: "/pet-care-app-for-couples",
    eyebrow: "For couples",
    title: "Sharing a pet with your partner?",
    text: "Pawlo is the free shared pet care app for couples — one checklist on both phones, every task stamped with who did it.",
  },
  roommates: {
    href: "/pet-care-app-for-roommates",
    eyebrow: "For roommates",
    title: "Sharing a pet with roommates?",
    text: "Pawlo is the free shared pet care app for roommates — one synced list for the whole apartment, receipts on every task.",
  },
  families: {
    href: "/pet-care-app-for-families",
    eyebrow: "For families",
    title: "Whole family pitching in?",
    text: "Pawlo is the free family pet care app — kids check off their tasks, parents see it happen, nothing gets done twice.",
  },
};

const postAudience: Record<string, AudienceKey> = {
  "how-much-to-feed-dog": "families",
  "how-long-leave-dog-alone": "couples",
  "new-kitten-checklist": "couples",
  "why-is-my-dog-not-eating": "families",
  "pawlo-vs-did-i-feed-the-dog-vs-who-fed-the-dog": "families",
  "did-someone-feed-the-dog-app": "couples",
  "best-shared-pet-care-apps-couples-2026": "couples",
  "coordinate-pet-care-with-roommate": "roommates",
  "dog-feeding-schedule-whole-household": "families",
  "pet-medication-tracker-never-miss-dose": "couples",
  "new-pet-tips-couples-roommates": "couples",
  "who-walked-the-dog-app": "roommates",
  "pet-care-invisible-labor-households": "couples",
  "puppy-schedule-by-age": "families",
  "first-week-puppy-schedule": "couples",
  "pet-sitter-instructions-checklist": "families",
  "feed-multiple-pets-without-chaos": "roommates",
  "how-often-walk-your-dog": "roommates",
  "dog-cat-feeding-schedule-shared-home": "roommates",
  "missed-pet-medication-dose": "couples",
  "split-pet-care-fairly-partner-roommate": "roommates",
};

export function getAudienceForPost(slug: string): AudienceKey {
  return postAudience[slug] ?? "couples";
}

/**
 * Splits post HTML at its first <h2> so a callout can be placed after the
 * intro. Falls back to [content, ""] when there is no H2.
 */
export function splitAtFirstH2(html: string): [string, string] {
  const index = html.search(/<h2[\s>]/i);
  if (index <= 0) return [html, ""];
  return [html.slice(0, index), html.slice(index)];
}
