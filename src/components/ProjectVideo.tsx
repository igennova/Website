"use client";

import { useRef, useState } from "react";

/** Muted looping project video; a tap toggles the sound. */
export default function ProjectVideo({
  src,
  poster,
  name,
}: {
  src: string;
  poster?: string;
  name: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  return (
    <button
      type="button"
      className="project-video"
      aria-label={muted ? `Unmute ${name} video` : `Mute ${name} video`}
      onClick={() => {
        const el = ref.current;
        if (!el) return;
        el.muted = !el.muted;
        setMuted(el.muted);
        if (el.paused) el.play();
      }}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <span className="project-video__sound">{muted ? "🔇 Tap for sound" : "🔊 Sound on"}</span>
    </button>
  );
}
