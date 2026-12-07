# AdSense review watch

**Review began:** 2026-12-03 (Google's "site under review" email; Google says it can take up to 4 weeks, so expect an answer by about 2026-12-31).
**Publisher ID:** already in the code (`app/layout.tsx` verification meta tag, `public/ads.txt`).
**Ads:** OFF. On `main` there is no ad code at all: no AdSense script, no ad slots and no consent banner. `NEXT_PUBLIC_ADS_ENABLED` is not read anywhere on `main`.

First, open AdSense → **Sites** and note which address is under review (`makers-alpha.vercel.app` or `fieldkitt.xyz`). Everything below assumes you know which one.

## Do not touch during review

- The `google-adsense-account` meta tag in `app/layout.tsx`.
- `public/ads.txt` (must keep serving at `/ads.txt` with status 200).
- `robots.txt` rules: Google's crawler must keep reaching `/`, `/about`, `/contact` and `/privacy`.
- Don't add ad code, Auto ads or `NEXT_PUBLIC_ADS_ENABLED=true` anywhere.
- Don't move the site to a new domain mid-review. A new domain is a new site in AdSense and needs its own review (see "After approval").
- Don't take pages down, rename URLs or change the wording of the legal pages (About, Contact, Privacy, Terms, Refunds, Pricing) without a reason.
- Don't merge `growth-ads-ready`. It needs a production database migration first, and it changes the privacy page (draft text makes `/privacy` noindex).

Safe to do: publish real, finished products and owner-approved guides; fix typos; delete the sample product.

## What Google checks (from the review email), and where we stand

Audit of 2026-12-07, branch `adsense-review-prep`:

| Check                          | Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| About page                     | Pass. `/about`, indexed, in the sitemap. Short (about 130 words).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Contact page with real details | Pass. `/contact`: legal name, address, phone, email, grievance officer. Indexed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Privacy policy                 | Pass. `/privacy`, indexed, in the sitemap. It does not mention Google ads or ad cookies yet (none run). That must be added, with the lawyer, before ads go on.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Links to them in header/footer | Pass. All three are linked in the footer on every page.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Easy navigation                | Fixed on this branch: the footer, mobile menu, home page and product pages no longer link to "still being built" pages (Bundles, Find, Help centre).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| No placeholder content         | **Fail until you act:** "Freelance project tracker (sample)" shows on Home, `/free` and `/pricing`. Terms shows "[Owner to fill]" (lawyer's liability wording). `/license` says "being written" (unlinked from the footer, Terms and My Library on 2026-12-07 until the owner finishes it; Terms still mentions "the licence page" in plain text).                                                                                                                                                                                                                                                                                                                                                     |
| Mobile layout and load speed   | Pass. At 390 px wide, Home, About, Contact, Privacy and a product page have no sideways scrolling and readable text (screenshots checked). Lighthouse mobile, live site: Home 94 / About 97 / Contact 97 / Privacy 95 / a product page 92 performance; accessibility, best practices and SEO 100 (a product page 92: Next.js streams its title/description into the body; per the Next.js docs Googlebot reads them there, and the AdSense crawler `Mediapartners-Google` gets them, with the verification tag, in the `<head>` — checked 2026-12-07). Pages answer in under 0.5 s; one first load on 2026-12-07 took 73 s and did not repeat (cause unknown — check Vercel logs if it happens again). |
| Enough original content        | 4 real products + 7 approved guides (go live on merge).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

## If rejected

1. Read the exact reason in AdSense (Sites → the site → status). Common ones: "Low value content", "Site down or unavailable", "Policy violation".
2. Fix what it names:
   - Low value content: publish more finished, original guides; remove sample or placeholder content; make About fuller.
   - Site unavailable: check that `/`, `/ads.txt` and the meta tag load from a phone network, and check Vercel for errors.
3. Wait until the fixes are live (a week or two of real content helps), then click **Request review** in AdSense.

## After approval (in this order)

1. **Domain:** if you're moving to `fieldkitt.xyz`, follow `docs/DOMAIN_SWITCH.md`. Then add the new domain in AdSense → Sites and wait for its own approval. `https://fieldkitt.xyz/ads.txt` must serve the same line.
2. **Merge the ad code:** it lives on the `growth-ads-ready` branch (ad slot, consent banner, `lib/ads.ts`). That branch needs migration `0002_growth_utm_email_list` run on the production database **before** merging. It will also clash with this branch's guide files; ask Claude to rebase it. The lawyer approves the privacy and cookie wording first.
3. **Vercel → Settings → Environment Variables → Production only:** set `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` (your `pub-…` ID), `NEXT_PUBLIC_ADSENSE_SLOT_GUIDE` (slot digits from AdSense) and finally `NEXT_PUBLIC_ADS_ENABLED=true`. Redeploy Production. Keep Auto ads OFF in AdSense.
4. **Consent banner:** open the live site in a private window. The banner must show, "Reject" must load no Google ad script (DevTools → Network: no `adsbygoogle`), and "Accept" may load it. For EEA/UK visitors Google wants a certified consent tool (see `docs/ADSENSE_READINESS.md` on `growth-ads-ready`).
5. **Ad slots only on `/guides/<slug>`:** check one published guide shows one ad box. Check that Home, `/explore`, product pages, checkout, My Library, legal pages and the 404 page show none.
6. Emergency off: set `NEXT_PUBLIC_ADS_ENABLED=false` in Production and redeploy.

## Guides: how approval works

**Approved by the owner 2026-12-07:** the 7 guides marked "Approved" below (`draft: false`). `name-your-reel-links` stays a draft. Drafts in `content/guides/index.ts` are hidden: on production a draft guide returns 404, and so does `/guides` while no guide is approved. On a Vercel preview or locally, drafts show with a "Draft" banner and `noindex`, so you can read them.

When you say "approve guides X, Y", Claude makes one change:

1. `draft: false` for X and Y in `content/guides/index.ts` (and updates `updated` if text changed).
2. Adds X and Y to `ownerApproved` in `app/(site)/guides/guides.test.ts`. The test fails if any other guide is published.

Everything else follows automatically from `publishedGuides`:

- **Sitemap** (`app/sitemap.ts`): adds `/guides` and `/guides/X`, `/guides/Y`.
- **Indexing:** the guide pages and the `/guides` list lose `noindex`.
- **Links:** a "Guides" link appears in the footer (`lib/brand.ts`). `/guides` lists only approved guides on production.
- **404s:** `proxy.ts` lets `/guides` and the approved slugs through on production.

| Slug                            | Words | Note                                                                                                             |
| ------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------- |
| `tell-me-about-yourself`        | 1132  | Approved                                                                                                         |
| `star-method-interview-answers` | 1143  | Approved                                                                                                         |
| `one-page-resume-for-freshers`  | 990   | Approved                                                                                                         |
| `follow-up-after-interview`     | 813   | Approved                                                                                                         |
| `clip-gameplay-for-reels`       | 1036  | Approved                                                                                                         |
| `write-a-reel-hook`             | 874   | Approved                                                                                                         |
| `name-files-and-folders`        | 800   | Approved                                                                                                         |
| `name-your-reel-links`          | 158   | Not recommended: thin, and it describes an admin "campaign column" and `?c=` short links that are not on `main`. |
