import { brand, legal } from "@/lib/brand";

/* React Email template for marketing emails. Always carries an unsubscribe link. */
export type MarketingEmailProps = {
  heading: string;
  paragraphs: string[];
  buttonLabel: string;
  buttonLink: string;
  unsubscribeUrl: string;
};

export function MarketingEmail({
  heading,
  paragraphs,
  buttonLabel,
  buttonLink,
  unsubscribeUrl,
}: MarketingEmailProps) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#f7f3ec",
          fontFamily: "-apple-system,Segoe UI,Helvetica,Arial,sans-serif",
          color: "#1d1b17",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto", padding: "32px 24px" }}>
          <p style={{ fontWeight: 700, letterSpacing: "0.08em" }}>{brand.name}</p>
          <h1 style={{ fontSize: 22, lineHeight: 1.3 }}>{heading}</h1>
          {paragraphs.map((text) => (
            <p key={text} style={{ fontSize: 16, lineHeight: 1.6 }}>
              {text}
            </p>
          ))}
          <p style={{ margin: "28px 0" }}>
            <a
              href={buttonLink}
              style={{
                background: "#b5381f",
                color: "#fff",
                padding: "14px 22px",
                borderRadius: 999,
                textDecoration: "none",
                fontSize: 16,
                display: "inline-block",
              }}
            >
              {buttonLabel}
            </a>
          </p>
          <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>
            You get this because you asked for new free kits and updates from {brand.name}
            {legal.legalName
              ? ` (${legal.legalName}${legal.address ? `, ${legal.address}` : ""})`
              : ""}
            .{" "}
            <a href={unsubscribeUrl} style={{ color: "#555" }}>
              Unsubscribe in one click
            </a>
            .
          </p>
        </div>
      </body>
    </html>
  );
}
