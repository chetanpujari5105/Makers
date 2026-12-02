import { render } from "@react-email/render";
import { Resend } from "resend";

import { MarketingEmail, type MarketingEmailProps } from "@/emails/marketing-email";
import { isEmailConfigured, senderFrom } from "@/lib/email/send";
import { siteUrl } from "@/lib/site-url";

import { listSubscribers, unsubscribeToken } from "./subscriptions";

/*
 * Marketing email: kept apart from transactional mail (lib/email/send.tsx).
 * Real sending needs ALL of: MARKETING_EMAILS_ENABLED=true (owner flips it only
 * after the domain is verified in Resend; code cannot see that), a Resend key,
 * and EMAIL_FROM on that domain (not Resend's test address). Otherwise
 * everything goes to the log transport and nothing leaves the machine.
 */
export type Message = {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers: Record<string, string>;
};
export type Transport = (message: Message) => Promise<void>;

export function marketingSendsEnabled() {
  const from = process.env.EMAIL_FROM ?? "";
  return (
    process.env.MARKETING_EMAILS_ENABLED === "true" &&
    isEmailConfigured() &&
    !/@resend\.dev\b/i.test(from)
  );
}

export const logTransport: Transport = async (m) => {
  console.warn(`[marketing email — LOG ONLY, not sent] to=${m.to} subject="${m.subject}"`);
};

export const resendTransport: Transport = async (m) => {
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: senderFrom(process.env.EMAIL_FROM!),
    to: m.to,
    subject: m.subject,
    html: m.html,
    text: m.text,
    headers: m.headers,
  });
  if (error) throw new Error(`Resend: ${error.name}`);
};

export const defaultTransport = () => (marketingSendsEnabled() ? resendTransport : logTransport);

export type Campaign = {
  subject: string;
} & Omit<MarketingEmailProps, "unsubscribeUrl">;

/** Builds one subscriber's email, with the unsubscribe link and the one-click headers. */
export async function buildMessage(to: string, campaign: Campaign): Promise<Message> {
  const unsubscribeUrl = `${siteUrl()}/unsubscribe?t=${unsubscribeToken(to)}`;
  const element = <MarketingEmail {...campaign} unsubscribeUrl={unsubscribeUrl} />;
  return {
    to,
    subject: campaign.subject,
    html: await render(element),
    text: await render(element, { plainText: true }),
    headers: {
      "List-Unsubscribe": `<${unsubscribeUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

/** Sends a campaign to everyone currently subscribed. Returns how many were handed to the transport. */
export async function sendCampaign(campaign: Campaign, transport: Transport = defaultTransport()) {
  let sent = 0;
  for (const email of await listSubscribers()) {
    await transport(await buildMessage(email, campaign));
    sent += 1;
  }
  return sent;
}
