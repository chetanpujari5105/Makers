# AdSense readiness — switched OFF

**Status:** code is ready, `NEXT_PUBLIC_ADS_ENABLED` is unset (= off). **We have not applied to AdSense.** Applying and every account step is yours.

## Rules we built in

- Off = no script, no cookie, no reserved space, no ad component code sent to the browser. `lib/ads.ts`, tests in `lib/ads.test.ts`, `components/ads/ad-slot.test.tsx`.
- On needs **both** `NEXT_PUBLIC_ADS_ENABLED=true` and `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=pub-…` (your real ID from AdSense; never invent one) and, per slot, `NEXT_PUBLIC_ADSENSE_SLOT_GUIDE` (digits from AdSense).
- Manual `AdSlot` only (fixed height, loads when scrolled near, only after "Accept ads"). No Auto ads.
- Allowed only on single guide pages (`/guides/<slug>`). A test fails if `AdSlot` is used anywhere else (checkout, success, library, downloads, free-claim pages, login, admin, legal, 404/errors). The component also checks the route itself.
- `/ads.txt` is the static file `public/ads.txt` with the owner's publisher ID (live on `main` since 2026-12-03).
- Never ask or reward anyone to view or click ads (also in `CLAUDE.md`).

## Google's requirements (official pages)

- Eligibility: original, high-quality content that attracts an audience; you must be able to access the site's HTML; applicant 18+. [Eligibility](https://support.google.com/adsense/answer/9724), [Create an account](https://support.google.com/adsense/answer/7402253), [Age](https://support.google.com/adsense/answer/14230).
- Pages must follow Publisher Policies (no scraped or copyrighted content). [Make sure your pages are ready](https://support.google.com/adsense/answer/7299563).
- ads.txt line: `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0` with your own ID, without `ca-`. [ads.txt FAQs](https://support.google.com/adsense/answer/9785052), [crawl guide](https://support.google.com/adsense/answer/7679060).
- **EEA, UK, Switzerland visitors:** Google requires a Google-certified consent tool (a CMP that works with IAB Europe's TCF) to serve personalised ads; traffic with a non-certified tool may get only non-personalised or limited ads. [For publishers](https://support.google.com/adsense/answer/13554116). **Our own banner is not a certified CMP.** Before ads go on, either choose a certified CMP or accept limited ads for those visitors, and ask a lawyer.
- I could not find a stated privacy-policy rule in the search results I read; check [AdSense Program policies](https://support.google.com/adsense/answer/48182) yourself before applying (a visible privacy policy that names Google ads/cookies is standard practice).
- India's DPDP Rules 2025: notice and consent duties start about 18 months after notification (about May 2027); notices must be clear and separate. Secondary sources only (e.g. [SCC Online](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/)); not checked against the gazette. Lawyer to confirm.

## What we have / what is missing

| Need                         | Status                                                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Own domain                   | **Missing** (fieldkitt.xyz not switched; `*.vercel.app` is not accepted as your own site by most guidance — check Google's current text)     |
| Enough original content      | **Missing**: 1 draft guide, noindex. Plan 15–30 useful, original guides                                                                      |
| Indexed pages                | **Missing**: guides are noindex until you approve; add Search Console after the domain                                                       |
| Privacy policy visible       | Exists and is linked in the footer; the new draft sections and the "no advertising cookies" sentence need **lawyer review** before ads go on |
| Cookie/consent notice        | Draft; not a certified CMP (see above)                                                                                                       |
| Traffic                      | **Missing**: none to speak of yet                                                                                                            |
| Checkout closed / legal text | Unrelated to ads but still pending                                                                                                           |

## Steps for you, when ready (owner only)

1. Buy and switch the domain (`docs/DOMAIN_SWITCH.md`); verify it in Google Search Console (account + login: you).
2. Publish 15+ original guides (flip `draft` to `false` in `content/guides/index.ts` only after you read each one; add them to the sitemap — ask Claude).
3. Get the lawyer to approve the privacy draft, cookie wording and the ads sentence; set `draftWording = false` in `lib/consent-copy.ts` and `draft` off in `lib/legal/data-map.ts`.
4. Create the AdSense account and add the site (login/2FA: you). Keep **Auto ads OFF** in the account.
5. In Vercel (Production): set `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`, `NEXT_PUBLIC_ADSENSE_SLOT_GUIDE`, then `NEXT_PUBLIC_ADS_ENABLED=true`, redeploy.
6. Wait for AdSense review (can take days to weeks). Don't change the site's ads wording meanwhile.
7. If rejected, read the reason in AdSense, fix content, re-apply.
