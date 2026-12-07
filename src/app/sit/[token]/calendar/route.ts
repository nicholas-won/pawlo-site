import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabasePublic";

/**
 * The sitter's reminders as a calendar file: getpawlo.app/sit/<token>/calendar.
 *
 * Phones open an .ics as "Add all events", so each timed task becomes an
 * event with an alert at its time, every day until the pass ends. No app,
 * no account, no SMS, and it keeps working with the page closed (roadmap
 * 2.4.1). Built from today's chart; tasks are daily.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{32}$/.test(token)) return new Response("Not found", { status: 404 });

  const r = await fetch(`${API_URL}/rest/v1/rpc/sitter_chart`, {
    method: "POST",
    headers: { apikey: API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p_token: token }),
    cache: "no-store",
  });
  const chart = r.ok ? await r.json() : null;
  if (!chart || chart.status !== "active") return new Response("This link isn’t active.", { status: 404 });

  return new Response(calendar(chart, token), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pawlo-reminders.ics"',
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

const API_URL = process.env.SITTER_SUPABASE_URL || SUPABASE_URL;
const API_KEY = process.env.SITTER_SUPABASE_KEY || SUPABASE_PUBLISHABLE_KEY;

interface Chart {
  today: string;
  starts_on: string;
  ends_on: string;
  timezone?: string;
  pets: { id: string; name: string }[];
  tasks: { id: string; pet_id: string; label: string; reminder_time: string | null; notes?: string | null; is_critical: boolean }[];
}

/** RFC 5545 text: escape, then fold at 75 octets. */
const text = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
function fold(line: string): string {
  const out: string[] = [];
  let rest = line;
  while (new TextEncoder().encode(rest).length > 75) {
    let cut = 74;
    while (new TextEncoder().encode(rest.slice(0, cut)).length > 74) cut--;
    out.push(rest.slice(0, cut));
    rest = " " + rest.slice(cut);
  }
  out.push(rest);
  return out.join("\r\n");
}

function days(from: string, to: string): string[] {
  const out: string[] = [];
  const d = new Date(from + "T12:00:00Z");
  const end = new Date(to + "T12:00:00Z");
  while (d <= end && out.length < 60) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

export function calendar(chart: Chart, token: string): string {
  const tz = chart.timezone || "UTC";
  const petName = new Map(chart.pets.map((p) => [p.id, p.name]));
  const timed = chart.tasks.filter((t) => t.reminder_time);
  const link = `https://getpawlo.app/sit/${token}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const first = chart.today > chart.starts_on ? chart.today : chart.starts_on;

  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Pawlo//Sitter reminders//EN", "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH", "X-WR-CALNAME:Pet care (Pawlo)"];
  for (const day of days(first, chart.ends_on)) {
    for (const t of timed) {
      const [h, m] = (t.reminder_time as string).split(":");
      const start = `${day.replace(/-/g, "")}T${h.padStart(2, "0")}${m.padStart(2, "0")}00`;
      const pet = petName.get(t.pet_id) ?? "";
      const summary = pet ? `${pet}: ${t.label}` : t.label;
      const note = [t.notes, t.is_critical ? "Medicine: mark it on the chart when it’s given." : null,
        `Mark it done: ${link}`].filter(Boolean).join("\n");
      // Stable across days and re-adds: pet, task and time, not today's log id.
      const key = `${t.pet_id.slice(0, 8)}-${t.label.toLowerCase().replace(/[^a-z0-9]+/g, "")}-${day}-${h}${m}`;
      lines.push("BEGIN:VEVENT", `UID:${key}@getpawlo.app`, `DTSTAMP:${stamp}`,
        tz === "UTC" ? `DTSTART:${start}Z` : `DTSTART;TZID=${tz}:${start}`, "DURATION:PT15M", `SUMMARY:${text(summary)}`, `DESCRIPTION:${text(note)}`,
        `URL:${link}`, "TRANSP:TRANSPARENT",
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${text(summary)}`, "TRIGGER:PT0M", "END:VALARM",
        "END:VEVENT");
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
