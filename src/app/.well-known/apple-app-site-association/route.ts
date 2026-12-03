import { NextResponse } from "next/server";

export async function GET() {
  const aasa = {
    applinks: {
      details: [
        {
          appIDs: ["B3NS238NQB.com.pawlo.app"],
          components: [
            // --- Excluded web-only pages ---
            // These paths should open in the browser, not the app
            { "/": "/", exclude: true, comment: "Homepage - web only" },
            { "/": "/privacy", exclude: true, comment: "Privacy policy - web only" },
            { "/": "/terms", exclude: true, comment: "Terms of service - web only" },
            { "/": "/support", exclude: true, comment: "Support page - web only" },
            { "/": "/support/*", exclude: true, comment: "Support sub-pages - web only" },
            { "/": "/creators", exclude: true, comment: "Creators page - web only" },
            { "/": "/creators/*", exclude: true, comment: "Creators sub-pages - web only" },
            { "/": "/launch", exclude: true, comment: "Launch page - web only" },
            { "/": "/prelaunch", exclude: true, comment: "Prelaunch page - web only" },
            { "/": "/delete-account", exclude: true, comment: "Account deletion page - web only" },

            // --- App deep link paths ---
            // NOTE: order matters. Apple takes the first matching component, so
            // anything added below the catch-all at the end of this list is dead.
            { "/": "/join", "?": { "code": "*" }, comment: "Household invite - query form" },
            { "/": "/join/*", comment: "Household invite - path form, shipped in earlier app builds" },
            { "/": "/r/*", comment: "Partner/affiliate referral links" },
            { "/": "/paywall" },
            // Uncomment and add specific patterns as the app grows:
            // { "/": "/pet/*", comment: "Pet profile deep links" },

            // Explicitly exclude everything else so the app NEVER hijacks the website
            { "/": "/*", exclude: true, comment: "Catch-all exclude" },
          ],
        },
      ],
    },
    webcredentials: {
      apps: ["B3NS238NQB.com.pawlo.app"],
    },
  };

  return NextResponse.json(aasa, {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
