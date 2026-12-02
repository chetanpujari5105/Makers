import { adsEnabled } from "@/lib/ads";

import { AdSlotClient } from "./ad-slot-client";

/**
 * A manual ad placement for guide pages only. Renders nothing at all unless ads
 * are switched on (so the client code is not even sent when they are off).
 */
export function AdSlot({ slot, height = 280 }: { slot?: string; height?: number }) {
  // AdSense slot IDs are digits the owner copies from the AdSense account; no ID, no ad.
  if (!adsEnabled() || !slot || !/^\d{6,20}$/.test(slot)) return null;
  return <AdSlotClient slot={slot} height={height} />;
}
