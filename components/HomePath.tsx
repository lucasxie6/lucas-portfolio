"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore, type ComponentProps } from "react";

// The page with the work cards you came from (/, /gtm, /revops...), so "← Home" and the photo take you back there
// instead of always to / (Lucas, 3 Dec: "i click on a card, i go back, and im back to lucasxie.me").
const KEY = "home-path";

export function RememberHome() {
  useEffect(() => {
    sessionStorage.setItem(KEY, location.pathname);
    // Session cookie too, so proxy.ts can serve the matching resume at /resume.pdf.
    document.cookie = `${KEY}=${location.pathname}; path=/; SameSite=Lax`;
    window.dispatchEvent(new Event(KEY));
  }, []);
  return null;
}

const subscribe = (cb: () => void) => {
  window.addEventListener(KEY, cb);
  return () => window.removeEventListener(KEY, cb);
};
export function useHomePath() {
  return useSyncExternalStore(subscribe, () => sessionStorage.getItem(KEY) ?? "/", () => "/");
}

/** A Link to that page, for server components (the photo in the old nav). */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href">) {
  return <Link {...props} href={useHomePath()} />;
}
