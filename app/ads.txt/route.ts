import { adsTxt } from "@/lib/ads";

/* /ads.txt for Google AdSense. 404 until the owner sets NEXT_PUBLIC_ADSENSE_PUBLISHER_ID (never invented). */
export function GET() {
  const body = adsTxt();
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
