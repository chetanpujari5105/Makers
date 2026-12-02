import { sendCampaign, logTransport } from "../lib/marketing/send";

/*
 * npm run marketing:dry-run — builds the marketing email for every current
 * subscriber and only LOGS it (log transport). Nothing is sent, ever, from here.
 * Real sending is a separate owner step (docs/LAUNCH_RUNBOOK.md).
 */
const sent = await sendCampaign(
  {
    subject: "Test: a new free kit",
    heading: "A new free kit is up",
    paragraphs: ["This is a dry run. Nothing was sent."],
    buttonLabel: "See the kit",
    buttonLink: "https://example.test/",
  },
  logTransport,
);
console.warn(`Dry run: ${sent} email(s) logged, 0 sent.`);
