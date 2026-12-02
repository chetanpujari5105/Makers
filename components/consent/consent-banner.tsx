"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { adsEnabled } from "@/lib/ads";
import { setConsent, useConsent } from "@/lib/consent";

/*
 * Cookie notice. Ads off: an "essential cookies only" notice with one OK button.
 * Ads on: Accept and Reject, same size and style. Fixed to the bottom, so it can
 * never push the page around. The wording is DRAFT (owner/lawyer review required);
 * set `draftWording` to false in lib/consent-copy.ts once approved.
 */
import { consentCopy, draftWording } from "@/lib/consent-copy";

export function ConsentBanner() {
  const consent = useConsent();
  const ads = adsEnabled();
  if (consent === undefined || consent !== null) return null; // not hydrated yet, or already chosen
  return (
    <section
      role="region"
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-raised sm:p-4"
    >
      <p className="flex-1 text-base leading-snug">
        {ads ? consentCopy.ads.text : consentCopy.essential.text}{" "}
        <Link href="/privacy">Privacy policy</Link>.
        {draftWording ? (
          <span className="ml-2 text-sm text-warning">Draft: owner/lawyer review required.</span>
        ) : null}
      </p>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:gap-3">
        {ads ? (
          <>
            <Button variant="outline" onClick={() => setConsent("rejected")}>
              {consentCopy.ads.reject}
            </Button>
            <Button variant="outline" onClick={() => setConsent("accepted")}>
              {consentCopy.ads.accept}
            </Button>
          </>
        ) : (
          <Button onClick={() => setConsent("noted")}>{consentCopy.essential.ok}</Button>
        )}
      </div>
    </section>
  );
}

/** Footer link to change the choice later; only exists when ads are on. */
export function ConsentSettings() {
  if (!adsEnabled()) return null;
  return (
    <button type="button" className="underline" onClick={() => setConsent(null)}>
      Cookie choices
    </button>
  );
}
