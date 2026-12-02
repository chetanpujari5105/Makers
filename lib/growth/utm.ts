import { z } from "zod";

/*
 * UTM tags on a Reel link (?utm_source=instagram&utm_medium=reel&utm_campaign=gmail-guide).
 * Only short lowercase words are kept; anything else is dropped, never stored.
 * The strict pattern also stops spreadsheet formulas ("=…") in the leads CSV.
 */
const utmValue = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9][a-z0-9_-]{0,63}$/);

export const utmSchema = z.object({
  utmSource: utmValue.optional().catch(undefined),
  utmMedium: utmValue.optional().catch(undefined),
  utmCampaign: utmValue.optional().catch(undefined),
});

export type Utm = z.infer<typeof utmSchema>;

/** Reads the three tags from a query string (e.g. window.location.search). */
export function utmFromSearch(search: string): Utm {
  const params = new URLSearchParams(search);
  return utmSchema.parse({
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
  });
}
