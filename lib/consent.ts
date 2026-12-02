import { useSyncExternalStore } from "react";

/*
 * The visitor's choice, kept in this browser only (localStorage, not a cookie).
 * "accepted" / "rejected" apply when ads are on; "noted" just hides the
 * essential-cookies notice when ads are off.
 */
export type Consent = "accepted" | "rejected" | "noted" | null;
const KEY = "fk_consent";
const EVENT = "fk-consent-change";

function read(): Consent {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "accepted" || value === "rejected" || value === "noted" ? value : null;
  } catch {
    return null; // storage blocked: treat as no choice (ads stay hidden)
  }
}

export function setConsent(value: Consent) {
  try {
    if (value) window.localStorage.setItem(KEY, value);
    else window.localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** undefined on the server and during hydration, so nothing flashes or shifts. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}
