"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "lucide-react";

/*
 * A YouTube video that contacts YouTube only after the visitor presses play
 * (the privacy page promises this). The still comes through our own image
 * route, so the visitor's browser never asks Google for it.
 */
export function YoutubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const frame = "relative aspect-video w-full overflow-hidden rounded-xl bg-foreground";

  if (playing)
    return (
      <iframe
        ref={(node) => node?.focus()}
        className={frame}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={`${frame} group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
    >
      {/* shortcut: this still exists only for HD uploads; add a fallback if an SD video is ever used */}
      <Image
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 768px) 65ch, 100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <PlayIcon aria-hidden="true" className="ml-1 size-7 fill-current" />
      </span>
    </button>
  );
}
