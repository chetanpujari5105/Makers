import { NextResponse, type NextRequest } from "next/server";

import { shortLinkTarget } from "@/lib/growth/links";

/*
 * GET /r/<slug>[?c=<reel-name>] — short link for Instagram. 307 (temporary), so an
 * app's in-app browser never caches it. Unknown slugs get a real 404; the target
 * always comes from the fixed list in lib/growth/links.ts, never from the URL.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/r/[slug]">) {
  const { slug } = await ctx.params;
  const target = shortLinkTarget(slug, request.nextUrl.searchParams.get("c"));
  if (!target) return new NextResponse("Not found", { status: 404 });
  return NextResponse.redirect(new URL(target, request.url), 307);
}
