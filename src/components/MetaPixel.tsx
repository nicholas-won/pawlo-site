"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { APP_STORE_URL } from "@/lib/site";
import { trackCustomEvent, trackStandardEvent } from "@/lib/metaEvents";

/**
 * Meta (Facebook) Pixel.
 *
 * Renders nothing unless NEXT_PUBLIC_META_PIXEL_ID is set, so local dev and
 * preview builds stay clean and the site works untouched without an ad account.
 *
 * Beyond PageView it fires one custom event, `AppStoreClick`, whenever a
 * visitor taps any link out to the App Store. That is the closest thing to an
 * install this site can observe, and it is what Meta ad sets optimize against
 * until the app itself carries the Meta SDK. Build a Custom Conversion on it in
 * Events Manager before pointing a campaign at it.
 */

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/** Matching on host catches every App Store CTA site-wide, current and future. */
const APP_STORE_HOST = new URL(APP_STORE_URL).host;

export default function MetaPixel() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // The base snippet sends the first PageView. After that the App Router
  // navigates client-side, so each route change needs its own.
  useEffect(() => {
    if (!PIXEL_ID) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    trackStandardEvent("PageView");
  }, [pathname]);

  // One delegated listener rather than an onClick on each of the ~15 CTAs.
  useEffect(() => {
    if (!PIXEL_ID) return;

    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;

      let host: string;
      try {
        host = new URL(link.href, window.location.href).host;
      } catch {
        return; // mailto:, tel:, and other non-navigational hrefs
      }
      if (host !== APP_STORE_HOST) return;

      trackCustomEvent("AppStoreClick", {
        // The id on each CTA anchor, e.g. "hero-appstore-cta" — lets Events
        // Manager separate which surface actually drives the tap.
        cta: link.id || "untagged",
        path: window.location.pathname,
      });
    }

    // Capture phase, so the event still fires if a handler stops propagation.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  // Printing a tool sheet is the strongest intent signal the free tools give
  // us — it is someone about to put a paper chart on their fridge, which is
  // exactly the gap Pawlo closes. One window listener covers every tool.
  useEffect(() => {
    if (!PIXEL_ID) return;

    let lastFired = 0;
    function handlePrint() {
      // beforeprint and the matchMedia fallback can both fire for one print.
      const now = Date.now();
      if (now - lastFired < 1000) return;
      lastFired = now;
      trackCustomEvent("ToolPrint", { path: window.location.pathname });
    }

    window.addEventListener("beforeprint", handlePrint);
    // Older Safari never fires beforeprint; this is the documented fallback.
    const printMedia = window.matchMedia?.("print");
    const onMediaChange = (e: MediaQueryListEvent) => e.matches && handlePrint();
    printMedia?.addEventListener("change", onMediaChange);

    return () => {
      window.removeEventListener("beforeprint", handlePrint);
      printMedia?.removeEventListener("change", onMediaChange);
    };
  }, []);

  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
