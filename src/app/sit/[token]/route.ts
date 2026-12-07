import { APP_STORE_URL } from "@/lib/site";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabasePublic";

/**
 * A pet sitter's view of a household's chart: getpawlo.app/sit/<token>.
 *
 * The token in the path is the sitter's whole credential, so this is a route
 * handler rather than a page: it skips the root layout and with it every
 * tracker the marketing site loads (Meta Pixel, Vercel Analytics, the
 * attribution script), none of which may ever see this URL. The response is
 * a self-contained document with a nonce-locked CSP, no referrer, and no
 * indexing. Data comes from two Supabase functions that take the token,
 * sitter_chart and sitter_mark (Pawlo repo, migration sitter_passes).
 */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const valid = /^[A-Za-z0-9_-]{32}$/.test(token);
  const nonce = crypto.randomUUID().replace(/-/g, "");

  return new Response(page(valid ? token : "", nonce), {
    status: valid ? 200 : 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": [
        "default-src 'none'",
        `script-src 'nonce-${nonce}'`,
        `style-src 'nonce-${nonce}'`,
        "img-src https: data:",
        `connect-src ${API_URL}`,
        "base-uri 'none'",
        "form-action 'none'",
        "frame-ancestors 'none'",
      ].join("; "),
    },
  });
}

// Local testing only: point at `supabase start` instead of production.
const API_URL = process.env.SITTER_SUPABASE_URL || SUPABASE_URL;
const API_KEY = process.env.SITTER_SUPABASE_KEY || SUPABASE_PUBLISHABLE_KEY;

function page(token: string, nonce: string): string {
  const config = JSON.stringify({ token, url: API_URL, key: API_KEY, appStore: APP_STORE_URL })
    .replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#edf1f6">
<title>Pet chart · Pawlo</title>
<style nonce="${nonce}">${CSS}</style>
</head>
<body>
<main id="app" aria-live="polite"><p class="quiet">Loading the chart…</p></main>
<footer><a id="get" rel="noopener">Kept with <b>Pawlo</b>, the shared pet care chart</a></footer>
<script nonce="${nonce}">const CONFIG = ${config};
${SCRIPT}</script>
</body>
</html>`;
}

const CSS = `
:root{--sheet:#edf1f6;--paper:#fff;--ink:#12141b;--ink2:#5c5f68;--ink3:#8a8e98;--hair:rgba(18,20,27,.08);--slot:rgba(18,20,27,.5);
--due:#6e3bff;--tomato:#d93a22;--cobalt:#2a4ff0;--grass:#1e8449;--sun:#b25e00;--bubblegum:#d02f7c;--teal:#0e7c86;
--shadow:0 1px 1px rgba(16,20,40,.14),0 4px 10px -2px rgba(16,20,40,.22);
--display:ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif;--text:-apple-system,system-ui,"Segoe UI",Roboto,sans-serif}
@media (prefers-color-scheme:dark){:root{--sheet:#0b0e15;--paper:#171b24;--ink:#f2f4f8;--ink2:#a6abb6;--ink3:#6f7480;--hair:rgba(255,255,255,.08);--slot:rgba(255,255,255,.45)}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--sheet);color:var(--ink);font:17px/1.4 var(--text);padding:max(20px,env(safe-area-inset-top)) 16px max(28px,env(safe-area-inset-bottom))}
main{max-width:560px;margin:0 auto}
h1{font:800 34px/1.1 var(--display);margin:8px 4px 6px;letter-spacing:-.01em}
.sub{color:var(--ink2);margin:0 4px 22px}
.quiet{color:var(--ink2);margin:24px 4px}
.notice{background:var(--paper);border-radius:18px;padding:14px 16px;margin:0 0 16px;font-weight:600;box-shadow:inset 0 0 0 2px var(--ink)}
.pet{margin:0 0 22px}
.pethead{display:flex;align-items:center;gap:12px;margin:0 4px 10px}
.pethead img,.pethead .ph{width:44px;height:44px;border-radius:14px;object-fit:cover;background:var(--hair);display:grid;place-items:center;font:800 20px var(--display);color:var(--ink2)}
.pethead h2{font:800 22px/1.2 var(--display);margin:0}
.list{background:var(--paper);border-radius:24px;overflow:hidden}
.row{display:flex;align-items:center;gap:12px;padding:12px 14px 12px 18px;min-height:68px}
.row+.row{border-top:1px solid var(--hair)}
.what{flex:1;min-width:0}
.label{font-weight:600}
.meta{color:var(--ink2);font-size:15px}
.med{display:inline-block;font:800 12px/1 var(--display);letter-spacing:.02em;border:1.5px solid currentColor;border-radius:99px;padding:3px 7px;margin-left:6px;vertical-align:2px}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.slot{flex:none;width:96px;height:48px;border-radius:99px;border:2px dashed var(--slot);background:none;color:var(--ink2);font:700 14px var(--display)}
.slot:active{transform:scale(.97)}
.slot:focus-visible,.sticker:focus-visible{outline:3px solid var(--due);outline-offset:3px}
.sticker{flex:none;min-width:96px;height:48px;border-radius:99px;border:3px solid #fff;color:#fff;font:800 15px/1 var(--display);padding:0 12px;box-shadow:var(--shadow);transform:rotate(-4deg);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}
.sticker small{font:700 11px var(--display);opacity:.9}
.sticker.pop{animation:slap .34s cubic-bezier(.2,1.4,.4,1)}
@keyframes slap{from{transform:rotate(-10deg) scale(1.35);opacity:0}to{transform:rotate(-4deg) scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.sticker.pop{animation:none}}
dialog{border:0;border-radius:24px;padding:22px;max-width:340px;background:var(--paper);color:var(--ink)}
dialog::backdrop{background:rgba(10,12,18,.45)}
dialog h3{font:800 21px/1.2 var(--display);margin:0 0 8px}
dialog p{margin:0 0 18px;color:var(--ink2)}
.btns{display:flex;gap:10px;justify-content:flex-end}
.btn{border:0;border-radius:99px;padding:12px 18px;font-weight:600;background:var(--hair)}
.btn.ink{background:var(--ink);color:var(--sheet)}
.note{color:var(--ink2);font-size:15px;margin-top:2px;white-space:pre-line}
.due .meta{color:var(--due);font-weight:700}
.due .slot{border-color:var(--due);color:var(--due)}
.card{background:var(--paper);border-radius:24px;padding:16px 18px;margin:0 0 22px}
.card h2{font:800 20px/1.2 var(--display);margin:0 0 10px}
.card dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px}
.card dt{color:var(--ink2)}
.card dd{margin:0;font-weight:600}
.card dd a{color:inherit}
.pup textarea{width:100%;min-height:72px;border:0;border-radius:14px;background:var(--sheet);color:var(--ink);font:inherit;padding:12px;resize:vertical}
.pup img{max-width:100%;border-radius:14px;margin:10px 0 0;display:block}
.pup img[hidden]{display:none}
.pup .btns{margin-top:12px}
.pup label.btn{display:inline-flex;align-items:center}
.pup input[type=file]{position:absolute;opacity:0;width:1px;height:1px}
.calrow{margin:0 0 22px}.calrow .quiet{margin:8px 0 0;font-size:14px}
a.calbtn{display:inline-flex;align-items:center;text-decoration:none;color:var(--ink)}
.appcard{background:var(--paper);border-radius:24px;padding:18px;margin:8px 0 0}
.appcard h2{font:800 20px/1.2 var(--display);margin:0 0 6px}
.appcard p{margin:0 0 14px;color:var(--ink2)}
.code{font:800 26px/1 ui-monospace,Menlo,monospace;letter-spacing:.2em;background:var(--sheet);border-radius:14px;padding:14px;text-align:center;margin:0 0 12px;user-select:all;-webkit-user-select:all}
.appcard a.btn{display:block;text-align:center;text-decoration:none}
footer{max-width:560px;margin:30px auto 0;text-align:center;font-size:14px}
footer a{color:var(--ink2);text-decoration:none}
`;

const SCRIPT = `
const app = document.getElementById("app");
const get = document.getElementById("get");
get.href = CONFIG.appStore;
const PALETTE = ["tomato","cobalt","grass","sun","bubblegum","teal"];
let state = null, busy = false;

function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function day(key){ const [y,m,d] = key.split("-").map(Number); return new Date(y, m-1, d).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"}); }
function clock(t){ if (!t) return ""; const [h,m] = t.split(":").map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return d.toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"}); }
function isDue(t){ if (!t.reminder_time || state.today !== localDay()) return false; const [h,m] = t.reminder_time.split(":").map(Number); const n = new Date(); return n.getHours()*60 + n.getMinutes() >= h*60 + m; }
function localDay(){ const n = new Date(); return n.getFullYear() + "-" + String(n.getMonth()+1).padStart(2,"0") + "-" + String(n.getDate()).padStart(2,"0"); }
function at(iso){ return iso ? new Date(iso).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"}) : ""; }
function list(n){ return n.length < 2 ? (n[0] || "the pets") : n.slice(0,-1).join(", ") + " and " + n[n.length-1]; }
function colorFor(name, given){ if (given && PALETTE.includes(given)) return "var(--" + given + ")"; let h = 0; for (const c of name || "") h = (h*31 + c.charCodeAt(0)) >>> 0; return "var(--" + PALETTE[h % 5] + ")"; }

async function rpc(fn, body){
  const r = await fetch(CONFIG.url + "/rest/v1/rpc/" + fn, { method: "POST", headers: { apikey: CONFIG.key, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}

function ask(title, body, yes){
  return new Promise((resolve) => {
    const d = el("dialog"); d.append(el("h3", null, title), el("p", null, body));
    const b = el("div","btns"), no = el("button","btn","Not yet"), ok = el("button","btn ink", yes);
    no.onclick = () => { d.close(); resolve(false); }; ok.onclick = () => { d.close(); resolve(true); };
    d.addEventListener("close", () => { d.remove(); resolve(false); });
    b.append(no, ok); d.append(b); document.body.append(d); d.showModal(); ok.focus();
  });
}

function notice(text){ const n = el("p","notice",text); n.setAttribute("role","alert"); app.prepend(n); setTimeout(() => n.remove(), 9000); }

function closed(s){
  app.replaceChildren();
  const words = {
    not_found: ["This link doesn’t work", "Check you have the whole link, or ask for a new one."],
    revoked: s.kind === "partner"
      ? ["This link was stopped", "Ask someone in the household for a new one."]
      : ["This pass was stopped", "Thanks for looking after them! Ask the household if you need it again."],
    ended: ["All done", "This pass ended " + (s.ends_on ? day(s.ends_on) : "") + ". Thanks for looking after them!"],
    upcoming: ["See you soon, " + (s.sitter_name || ""), "The chart opens here on " + (s.starts_on ? day(s.starts_on) : "the first day") + "."],
  }[s.status] || ["Something went wrong", "Try again in a minute."];
  app.append(el("h1", null, words[0]), el("p","sub", words[1]));
}

function render(){
  const s = state;
  if (s.status !== "active") return closed(s);
  const first = (s.sitter_name || "").split(" ")[0];
  app.replaceChildren();
  app.append(el("h1", null, "Hi " + first));
  if (s.kind === "partner") {
    const pets = list(s.pets.map(p => p.name));
    const lead = s.invited_by ? s.invited_by + " added you to " + pets + "’s chart. " : pets + "’s chart for today. ";
    app.append(el("p","sub", lead + "Tap a task when you’ve done it; everyone sees it straight away. Keep this link to yourself."));
  } else {
    const ends = s.ends_on === s.today ? "until tonight" : "until " + day(s.ends_on);
    app.append(el("p","sub", list(s.pets.map(p => p.name)) + "’s chart for today, " + ends + ". Tap a task when it’s done; the household sees it straight away."));
  }
  if (!s.tasks.length) app.append(el("p","quiet","Nothing on the chart today."));
  for (const pet of s.pets){
    const tasks = s.tasks.filter(t => t.pet_id === pet.id);
    if (!tasks.length) continue;
    const sec = el("section","pet"), head = el("div","pethead");
    if (pet.photo_url){ const img = el("img"); img.src = pet.photo_url; img.alt = ""; img.referrerPolicy = "no-referrer"; head.append(img); }
    else head.append(el("div","ph",(pet.name || "?")[0]));
    head.append(el("h2", null, pet.name)); sec.append(head);
    const box = el("div","list");
    for (const t of tasks) box.append(row(t, first));
    sec.append(box); app.append(sec);
  }
  if (s.kind === "sitter" && s.status === "active" && (s.tasks || []).some((t) => t.reminder_time)) {
    const cal = el("a","btn calbtn","Add reminders to my calendar");
    cal.href = "/sit/" + CONFIG.token + "/calendar";
    const box = el("div","calrow"); box.append(cal, el("p","quiet","An alert at each task’s time until " + day(s.ends_on) + "."));
    app.append(box);
  }
  if (s.pupdates) app.append(pupdateCard());
  if (s.care_card) app.append(careCard(s.care_card));
  if (s.kind === "partner" && s.invite_code) app.append(appCard(s));
}

// The household's vet and emergency contact, from the app.
function careCard(c){
  const box = el("section","card"); box.append(el("h2", null, "If something’s wrong"));
  const dl = el("dl");
  const add = (term, value, tel) => {
    if (!value) return;
    const dd = el("dd");
    if (tel){ const a = el("a", null, value); a.href = "tel:" + value.replace(/[^0-9+]/g, ""); dd.append(a); } else dd.textContent = value;
    dl.append(el("dt", null, term), dd);
  };
  add("Vet", c.vet_name); add("Vet phone", c.vet_phone, true); add("Address", c.vet_address);
  add("Emergency", c.emergency_name); add("Their phone", c.emergency_phone, true);
  box.append(dl);
  if (c.notes) box.append(el("p","note", c.notes));
  return box;
}

// Pro: a photo and a line for the household.
let pupPhoto = null;
function pupdateCard(){
  const box = el("section","card pup");
  box.append(el("h2", null, "Send a pupdate"));
  const text = el("textarea"); text.placeholder = "How’s it going? (optional)"; text.maxLength = 500; text.setAttribute("aria-label","Message");
  const preview = el("img"); preview.alt = "Photo to send"; preview.hidden = true;
  const file = el("input"); file.type = "file"; file.accept = "image/*"; file.id = "pupfile";
  const pick = el("label","btn","Add a photo"); pick.htmlFor = "pupfile";
  const send = el("button","btn ink","Send");
  file.onchange = async () => { const f = file.files && file.files[0]; if (!f) return; pupPhoto = await shrink(f); preview.src = pupPhoto; preview.hidden = !pupPhoto; };
  send.onclick = async () => {
    if (busy || (!pupPhoto && !text.value.trim())) return;
    busy = true; send.textContent = "Sending…";
    try {
      const r = await fetch(CONFIG.url + "/functions/v1/sitter-pupdate", { method: "POST",
        headers: { apikey: CONFIG.key, "Content-Type": "application/json" },
        body: JSON.stringify({ token: CONFIG.token, body: text.value, photo: pupPhoto }) });
      const res = await r.json().catch(() => ({}));
      if (res.status === "ok"){ text.value = ""; pupPhoto = null; preview.hidden = true; notice("Sent. The household has it."); }
      else if (res.status === "too_many") notice("That’s plenty for today. Thank you!");
      else notice("That didn’t send. Check your connection and try again.");
    } catch { notice("That didn’t send. Check your connection and try again."); }
    busy = false; send.textContent = "Send";
  };
  const btns = el("div","btns"); btns.append(pick, send);
  box.append(text, preview, file, btns);
  return box;
}

// Phone photos are big: send a 1600px JPEG.
function shrink(f){
  return new Promise((resolve) => {
    const img = new Image(), reader = new FileReader();
    reader.onload = () => { img.src = reader.result; };
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => resolve(null);
    reader.readAsDataURL(f);
  });
}

// The upgrade: the same household in the app, with reminders and the widget.
function appCard(s){
  const c = el("section","appcard");
  c.append(el("h2", null, "Rather have the app?"),
           el("p", null, "Reminders, the Home Screen widget and everyone’s stickers. Get Pawlo, tap “I have an invite code” and paste this:"));
  const code = el("div","code", s.invite_code); code.setAttribute("aria-label", "Invite code " + s.invite_code.split("").join(" "));
  const copy = el("button","btn","Copy code");
  copy.onclick = async () => { try { await navigator.clipboard.writeText(s.invite_code); copy.textContent = "Copied"; } catch {} };
  const store = el("a","btn ink","Get Pawlo"); store.href = CONFIG.appStore; store.rel = "noopener";
  const btns = el("div","btns"); btns.append(copy, store);
  c.append(code, btns);
  return c;
}

function row(t, first){
  const r = el("div","row"), what = el("div","what"), label = el("div","label", t.label);
  if (t.is_critical){ const m = el("span","med","MEDICINE"); m.setAttribute("aria-label","medicine"); label.append(m); }
  const due = !t.is_completed && isDue(t);
  if (due) r.classList.add("due");
  what.append(label, el("div","meta", due ? "Due now" : (t.reminder_time ? "Due " + clock(t.reminder_time) : "Any time today")));
  if (t.notes) what.append(el("div","note", t.notes));
  r.append(what);
  if (t.is_completed){
    const who = t.done_by_sitter ? first : (t.done_by || "Someone");
    const s = el("button","sticker" + (t.justDone ? " pop" : ""));
    s.style.background = t.done_by_sitter ? colorFor(who, state.vinyl || "teal") : colorFor(who, t.done_color);
    s.append(el("span", null, t.done_by_sitter ? "You" : who), el("small", null, at(t.completed_at)));
    s.setAttribute("aria-label", t.label + ", done by " + (t.done_by_sitter ? "you" : who) + " at " + at(t.completed_at));
    if (t.done_by_sitter) s.onclick = () => undo(t); else s.disabled = true;
    r.append(s);
  } else {
    const b = el("button","slot","Done?");
    b.setAttribute("aria-label", "Mark " + t.label + " done");
    b.onclick = () => mark(t);
    r.append(b);
  }
  return r;
}

async function mark(t){
  if (busy) return;
  if (t.is_critical && !(await ask("Give " + t.label + "?", "Only give it if nobody else has. Pawlo will tell the household you did.", "Given it"))) return;
  busy = true;
  try {
    const res = await rpc("sitter_mark", { p_token: CONFIG.token, p_log_id: t.id, p_done: true });
    if (res.status === "done"){ t.is_completed = true; t.done_by_sitter = true; t.completed_at = new Date().toISOString(); t.justDone = true; render(); t.justDone = false; }
    else if (res.status === "already"){ await load(); notice(res.done_by + " already did " + t.label + " at " + at(res.completed_at) + "." + (t.is_critical ? " Don’t give it again." : "")); }
    else await load();
  } catch { notice("That didn’t save. Check your connection and tap again."); }
  busy = false;
}

async function undo(t){
  if (busy || !(await ask("Take your sticker off?", t.label + " will show as not done.", "Take it off"))) return;
  busy = true;
  try { await rpc("sitter_mark", { p_token: CONFIG.token, p_log_id: t.id, p_done: false }); await load(); }
  catch { notice("That didn’t save. Check your connection and try again."); }
  busy = false;
}

async function load(){
  if (!CONFIG.token){ state = { status: "not_found" }; return render(); }
  try { state = await rpc("sitter_chart", { p_token: CONFIG.token }); render(); }
  catch { if (!state) closed({ status: "error" }); }
}

load();
const composing = () => { const t = document.querySelector(".pup textarea"); return pupPhoto || (t && (t.value || document.activeElement === t)); };
setInterval(() => { if (!busy && !composing() && document.visibilityState === "visible" && !document.querySelector("dialog")) load(); }, 30000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !busy) load(); });
`;
