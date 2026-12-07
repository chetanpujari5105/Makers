import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, OwnerField } from "@/components/legal/legal-page";
import { brand, legal } from "@/lib/brand";

// DRAFT for owner + lawyer review (2026-12-07). Not indexed, not in the sitemap and not linked
// from the site until the owner approves it (docs/ADSENSE_REVIEW_WATCH.md, CLAUDE.md).
export const metadata: Metadata = { title: "Licence", robots: { index: false } };

export default function LicensePage() {
  return (
    <LegalPage
      title="Licence"
      draft
      intro="What you may do with a kit you buy or claim from us, in plain words."
    >
      <section>
        <h2>1. Who this licence is between</h2>
        <p>
          Kits on {brand.name} are made and sold by{" "}
          <OwnerField value={legal.legalName} label="legal name" />. When you buy or claim a kit,
          you — the person whose email is on the order — get a licence to use it. You don’t buy the
          copyright; it stays with us (or with the original creator, where a product page credits
          someone else).
        </p>
        <p>
          Each product page says which licence applies: <strong>Personal use</strong>,{" "}
          <strong>Commercial use</strong> or <strong>Team use</strong>. If a product page adds its
          own licence notes, those apply to that kit as well as this page.
        </p>
      </section>

      <section>
        <h2>2. What every licence allows</h2>
        <ul>
          <li>Download the kit and keep copies on your own devices and accounts.</li>
          <li>Print it for your own use.</li>
          <li>Edit, adapt and fill in templates, prompts and worksheets for your own work.</li>
          <li>
            Keep and use what you make with it — your resume, your video clips, your notes, the text
            you get from a prompt. Those results are yours.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. What no licence allows</h2>
        <ul>
          <li>
            Reselling, sharing or giving away the kit or its files, in full or in part, as they are
            or lightly changed.
          </li>
          <li>
            Uploading the files where others can get them: shared drives, group chats, marketplaces,
            “free download” sites or social media.
          </li>
          <li>
            Turning the kit into your own product, template pack, prompt pack or course, or claiming
            you made it.
          </li>
          <li>Sharing your library sign-in link or download links with anyone else.</li>
          <li>
            Using the kit’s files to train or fine-tune an AI model.{" "}
            <OwnerField value={null} label="owner to confirm this rule" />
          </li>
        </ul>
        <p>
          Short quotes for a review or a recommendation are fine, as long as you name {brand.name}.
        </p>
      </section>

      <section>
        <h2>4. Personal use</h2>
        <p>
          For one person. Use the kit for yourself: your own learning, job search, side projects and
          your own social accounts. It does not cover work you do for clients or an employer’s
          business — choose a Commercial or Team licence for that, where a kit offers one.
        </p>
      </section>

      <section>
        <h2>5. Commercial use</h2>
        <p>
          For one person or a one-person business. You may also use the kit in paid work for your
          clients or your own business, and hand clients the finished results you make with it. You
          may not give clients the kit or its files themselves.
        </p>
      </section>

      <section>
        <h2>6. Team use</h2>
        <p>
          For one organisation. People who work in that organisation may use the kit for its work,
          up to <OwnerField value={null} label="number of people a team licence covers" />. Keep the
          files inside the organisation; the rules in section 3 still apply.
        </p>
      </section>

      <section>
        <h2>7. Other tools and other people’s material</h2>
        <ul>
          <li>
            Some kits are used with other tools — for example AI chat tools, Canva, Notion or a
            video editor. A kit doesn’t include a licence for those tools; their own terms apply.
          </li>
          <li>
            AI tools can give wrong or made-up answers. Check what they produce before you rely on
            it or publish it.
          </li>
          <li>
            If a kit includes fonts, images or other material from someone else, the product page
            names it, and that material’s own licence applies to it.
          </li>
        </ul>
      </section>

      <section>
        <h2>8. How long it lasts</h2>
        <p>
          Your licence has no end date while you follow it. Updates we make to a kit appear in your
          library and come under the same licence. If you break these rules, your licence ends and
          we may close your access, as the <Link href="/terms">Terms</Link> explain.
        </p>
      </section>

      <section>
        <h2>9. Need a different use?</h2>
        <p>
          If you want to use a kit in a way this page doesn’t cover — a larger team, a course or a
          school — ask us first on <Link href="/contact">Contact</Link>. We answer by email.
        </p>
      </section>
    </LegalPage>
  );
}
