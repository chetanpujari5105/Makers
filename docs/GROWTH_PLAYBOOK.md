# Growth playbook — Reels → bio link → free kit → email list

Branch `growth-ads-ready`. Checkout stays closed on Production; the domain (fieldkitt.xyz), Resend domain verification, Vercel Pro and the lawyer's review of new legal text are still pending. Nothing here depends on them except real marketing emails (see "Email list").

## The links to paste (Instagram)

Today these live at `https://makers-alpha.vercel.app`. After the domain switch, replace the host with `https://fieldkitt.xyz` (the short links keep working; see `docs/DOMAIN_SWITCH.md`).

| Slug             | Destination                                                   | Paste in Instagram                                          |
| ---------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| `/r/bio`         | "From Instagram" page: free kits + newest                     | `https://makers-alpha.vercel.app/r/bio` (bio link)          |
| `/r/gmail-guide` | Landing page of "Animated Gmail Profile Picture Guide" (free) | `https://makers-alpha.vercel.app/r/gmail-guide?c=reel-name` |

- Add `?c=<reel-name>` to name one Reel (lowercase letters, numbers, hyphens, up to 64). Example: `/r/gmail-guide?c=gmail-reel-dec`. Without it, the campaign is the slug.
- The redirect adds `utm_source=instagram`, `utm_medium=reel` (or `bio`) and `utm_campaign=<name>` itself. Don't type UTM tags by hand.
- New kit? Add a line to `lib/growth/links.ts` and a row here (a test fails if a link is missing from this table). Don't point links at sample products: sample kits are to be deleted before launch.
- Instagram puts only one clickable link in the bio. Use `/r/bio`. Links in captions are not clickable; say "link in bio".

## What the visitor sees

`/r/<slug>` → `/get/<kit>` (lean page: cover, one-line pitch, one button, no ads) → email form → download starts on the same screen. The tick box "Send me new free kits and updates" is optional and unticked.

## Captions

- Lead with the useful thing the kit does; end with "Free kit — link in bio."
- Never write "support us by clicking ads", "view ads to get the kit" or anything that asks or rewards ad views/clicks. Free kits have no ads at all.
- Don't promise results, earnings or numbers you can't show.

## Reading the results

1. Admin → **Leads**: the table "Free-kit claims by Reel or link" counts claims per campaign; the leads list and CSV have `utm_source`, `utm_medium`, `utm_campaign` columns.
2. A Reel with more claims than others is worth repeating. Claims are the only per-Reel number: page views are not tagged (Vercel Web Analytics strips everything after "?", on purpose).
3. A claim with "no tag" came from a direct visit, search or an untagged link.

## Weekly checklist

- [ ] Post 2–4 Reels, each with its own `?c=` name; note the names.
- [ ] Admin → Leads: write down claims per campaign; repeat the best topic.
- [ ] Check new free-kit claims came with a download (Admin → Orders/Customers if someone writes in).
- [ ] If the list has grown: draft one short email (`npm run marketing:dry-run` shows how it looks; real sending is off until the owner steps in `docs/LAUNCH_RUNBOOK.md` §5 are done).
- [ ] Unsubscribe requests: handled automatically by the link in every email. Data-deletion requests: `docs/DATA_MAP.md` → "How a person asks for deletion".

## Email list (consent-based)

- Consent is the tick box only, stored with the time and exact wording (`email_subscriptions`). Receipts, download links and My Library links are separate and never use the list.
- Every marketing email has an unsubscribe link and one-click headers. `/unsubscribe?t=…` shows one button; nothing changes on a plain page load.
- **No real marketing email is sent** until `MARKETING_EMAILS_ENABLED=true`, a Resend key, and `EMAIL_FROM` on a Resend-verified domain are all set. Until then `lib/marketing/send.tsx` logs instead of sending.
