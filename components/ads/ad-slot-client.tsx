"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { adPublisherId, isAdRoute } from "@/lib/ads";
import { useConsent } from "@/lib/consent";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/*
 * One manual ad slot. Shows nothing unless: the route is a guide page, a valid
 * publisher ID is set, and the visitor accepted ads. The box has a fixed height,
 * so the page never jumps. The AdSense script loads only when the box scrolls
 * near the screen (after consent), once per page.
 */
export function AdSlotClient({ slot, height }: { slot: string; height: number }) {
  const pathname = usePathname();
  const consent = useConsent();
  const box = useRef<HTMLDivElement>(null);
  const publisher = adPublisherId();
  const show = Boolean(publisher) && consent === "accepted" && isAdRoute(pathname);

  useEffect(() => {
    if (!show || !box.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (!document.querySelector("script[data-adsense]")) {
          const script = document.createElement("script");
          script.async = true;
          script.crossOrigin = "anonymous";
          script.dataset.adsense = "1";
          script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${publisher}`;
          document.head.appendChild(script);
        }
        (window.adsbygoogle ??= []).push({});
      },
      { rootMargin: "300px" },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [show, publisher]);

  if (!show) return null;
  return (
    <aside aria-label="Advertisement" className="my-8">
      <p className="mb-1 text-xs text-muted-foreground">Advertisement</p>
      <div ref={box} style={{ height }} className="overflow-hidden bg-muted/40">
        <ins
          className="adsbygoogle"
          style={{ display: "block", height }}
          data-ad-client={`ca-${publisher}`}
          data-ad-slot={slot}
          data-full-width-responsive="false"
        />
      </div>
    </aside>
  );
}
