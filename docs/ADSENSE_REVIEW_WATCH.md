# AdSense review watch

**Status: rejected 2026-12-22, reason "Low value content"** (`makers-alpha.vercel.app`; ownership passed, `ads.txt` "Authorized"). Google doesn't say which pages failed. The recovery is live since 2026-12-23. **Not ready for a new review yet:** see the unticked items below.

## Recovery (branch `adsense-recovery`, merged 2026-12-23, merge commit `b6c5b84`)

**Likely causes found on the live site:** Home said "Nothing has been published yet" because no product was featured; 3 of 4 goal pages were empty but in the menu and sitemap; guides were linked only from the footer; Terms shows an "[Owner to fill]" marker; the guides have no first-hand material.

**Fixed and live:** Home shows the newest paid products when none is featured. Empty goal pages leave the menus, Home and the sitemap and are `noindex`; they return by themselves when a product is published there. Guides is in the desktop and mobile menus.

**New guide:** `animated-gmail-profile-picture`, from the owner's own PDF, Reel, Reel caption and frames. The owner authorised publishing it on 2026-12-23. The full walkthrough is on the page; the PDF is optional.

**Improved with the owner's own material (2026-12-23):** `clip-gameplay-for-reels` compares three crops of one screenshot from Saltwater Circuit, the owner's own game. `write-a-reel-hook` takes apart the openings of two of the owner's Reels (Sidekick mirroring and Gmail logo). No watch-time numbers were found, so the guide makes no claim about which works better.

### Audit of the seven published guides (2026-12-23)

All seven are clearly written and do not repeat each other. At the time of the audit none had a screenshot or an example from the owner, so each read like many other pages on the same topic. The clipping and hook guides now have some; the other five still have none.

| Guide                           | Decision                                 | Why, and what to do                                                                                                                                    |
| ------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `clip-gameplay-for-reels`       | **Improve first**                        | Matches a paid kit, and it is a visual job with no pictures. Needs one real clip followed from start to finish.                                        |
| `write-a-reel-hook`             | **Improve second**                       | The owner posts Reels, so real hooks and their results are possible. Today every example is made up.                                                   |
| `name-files-and-folders`        | Improve                                  | Good system, no proof. One before-and-after picture of a real folder is enough.                                                                        |
| `one-page-resume-for-freshers`  | Improve                                  | Strong text. Needs one picture of a finished one-page resume.                                                                                          |
| `tell-me-about-yourself`        | Keep, add one real example               | Complete, and the main interview guide, but every example is made up.                                                                                  |
| `star-method-interview-answers` | Consolidate, unless a real story arrives | Useful but very common. With one true story from the owner, keep it. Without one, merge it into `tell-me-about-yourself` and redirect the old address. |
| `follow-up-after-interview`     | Keep, add one real example               | Short but complete, with emails to copy. All are made up.                                                                                              |

### What the owner needs to send

The clipping and hook guides are already better, and these items would finish them. The other five guides wait for theirs.

**Gameplay clipping (one real clip, start to finish):**

1. The game, the recording app and the editing app you used.
2. Screenshot: the recording app's video settings, showing size and frame rate.
3. Screenshot: its audio settings, showing whether game and microphone are on separate tracks.
4. Your real list of marked moments from one session (a photo of the note is fine).
5. One wide frame from the recording and the same moment after the vertical crop.
6. Screenshot: the editing timeline of that clip.
7. Screenshot: the export settings.
8. The finished clip, 10 to 30 seconds, from footage you recorded, plus its link if you posted it.
9. One clip that didn't work, and one sentence on why.

**Reel hooks (three of your own Reels):**

1. The link to the Gmail logo Reel, if it is posted. (The Sidekick one is linked already.)
2. For both Reels, the Insights screenshot that shows how long people watched. Hide anything private.
3. One hook you rewrote: the old line, the new line and why.
4. Which opening worked best, in your own words.

**File naming:** a screenshot of one real folder before renaming, and the same folder after.

**Resume:** one finished one-page resume with private details removed, and its owner's permission to show it.

**Tell me about yourself:** the introduction you really use with a client or employer, in your own words, and what you changed in it over time.

**STAR method:** one true work story: what was happening, what you had to do, what you did, and how it ended. If you don't have one you want to share, say so and the guide gets merged.

**Follow-up email:** one real follow-up you sent to a client or employer, with names removed, and what happened next.

### Check on the public site before requesting review

Checked signed out on the live site, 2026-12-23. Ticked = seen working.

- [x] Home shows real products and nowhere says "Nothing has been published yet".
- [x] The menu shows Explore, Work Smarter, Guides and Free resources, on a computer and on a phone.
- [x] `/sitemap.xml` has no empty goal page. `/category/create` has `noindex` while it is empty.
- [x] The approved guides open, show their pictures, and appear in the sitemap. Drafts return 404.
- [x] Terms has no "[Owner to fill]" text. The owner approved removing only the editorial note from section 7 on 2026-12-24; the rest is unchanged. There is still no limitation-of-liability clause: Claude must not write one, the lawyer's approved text is needed. Also ask the lawyer about section 8, "We may improve a kit after you get it; updates appear in your library", if some products are sold as the current version only.
- [ ] About says who the owner is and why they can teach this, in their own words.
- [x] `/ads.txt` still opens and the verification tag is still in the page source.
- [x] The improved clipping and hook guides are live.
- [ ] Search Console shows the main pages as indexed, and the site has some real visitors.

If the owner buys the domain, do that before requesting review: a new domain needs its own review.

---

## First review: notes from 2026-12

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
| No placeholder content         | **Fail until you act:** ~~Sample product~~ archived 2026-12-07 (delete was refused: 2 people have access; archived = off Home, `/free`, `/pricing`, `/explore`, page 404, buyers keep access). Terms shows "[Owner to fill]" (lawyer's liability wording). `/license` says "being written" (unlinked from the footer, Terms and My Library on 2026-12-07 until the owner finishes it; Terms still mentions "the licence page" in plain text).                                                                                                                                                                                                                                                          |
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

| Slug                             | Words | Note                                                                                                             |
| -------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------- |
| `tell-me-about-yourself`         | 1132  | Approved                                                                                                         |
| `star-method-interview-answers`  | 1143  | Approved                                                                                                         |
| `one-page-resume-for-freshers`   | 990   | Approved                                                                                                         |
| `follow-up-after-interview`      | 813   | Approved                                                                                                         |
| `clip-gameplay-for-reels`        | 1036  | Approved                                                                                                         |
| `write-a-reel-hook`              | 874   | Approved                                                                                                         |
| `name-files-and-folders`         | 800   | Approved                                                                                                         |
| `animated-gmail-profile-picture` | 1700  | Approved 2026-12-23                                                                                              |
| `name-your-reel-links`           | 158   | Not recommended: thin, and it describes an admin "campaign column" and `?c=` short links that are not on `main`. |
