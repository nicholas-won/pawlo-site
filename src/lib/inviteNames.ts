/**
 * Who sent a household invite, and for which pet.
 *
 * The app puts both in the link's fragment: `/join?code=ABC123#from=Dana&pet=Biscuit`
 * (`Config.inviteURL` in the iOS app). A fragment never reaches a server, but
 * scripts on the page can read it, and the root layout loads the Meta Pixel,
 * Vercel Analytics and an attribution script. So `STASH_INVITE_NAMES` runs
 * first, inline in <head>: it moves the names into a variable and takes them
 * out of the address bar before any of those scripts exist.
 */
export type InviteNames = { from?: string; pet?: string };

declare global {
  interface Window {
    __pawloInviteNames?: string;
  }
}

export const STASH_INVITE_NAMES = `(function(){try{
if(!/^\\/join(\\/|$)/.test(location.pathname)||!location.hash)return;
window.__pawloInviteNames=location.hash.slice(1);
history.replaceState(history.state,"",location.pathname+location.search);
}catch(e){}})();`;

/**
 * Anyone can edit a link, so only something shaped like a name is shown: up to
 * 20 letters, digits, spaces and name punctuation. That leaves no room for a
 * sentence, a URL or markup.
 */
function cleanName(raw: string | null): string | undefined {
  const name = raw?.trim();
  return name && /^[\p{L}\p{M}\p{N} '’.-]{1,20}$/u.test(name) ? name : undefined;
}

export function parseInviteNames(fragment: string | undefined): InviteNames {
  const params = new URLSearchParams(fragment ?? "");
  return { from: cleanName(params.get("from")), pet: cleanName(params.get("pet")) };
}

export function inviteTitle({ from, pet }: InviteNames): string {
  if (from && pet) return `${from} invited you to help look after ${pet}`;
  if (from) return `${from} invited you to share pet care`;
  if (pet) return `You've been invited to help look after ${pet}`;
  return "You've been invited to share pet care";
}

export function inviteIntro({ from, pet }: InviteNames): string {
  const who = from ?? "Someone";
  const chart = pet ? `on ${pet}'s chart` : "on their Pawlo household's chart";
  return `${who} wants you ${chart}. Every task gets a sticker in the color of whoever did it, so nobody has to ask whether ${pet ?? "the dog"}'s been fed.`;
}
