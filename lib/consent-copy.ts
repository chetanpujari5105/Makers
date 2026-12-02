/*
 * Cookie-notice wording. Draft: owner/lawyer review required.
 * India's DPDP Act asks for clear, plain-language notice and consent.
 * Whether visitors from the EEA/UK need a Google-certified consent tool is an open
 * question in docs/ADSENSE_READINESS.md; this simple banner is not one.
 */
export const draftWording = true;

export const consentCopy = {
  essential: {
    text: "We use only essential cookies, to keep you signed in to My Library. No advertising cookies.",
    ok: "OK",
  },
  ads: {
    text: "We’d like to show ads on our guides. Ads from Google use cookies to pick and measure ads. You can say no and still use everything, including free kits.",
    accept: "Accept ads",
    reject: "No ads",
  },
} as const;
