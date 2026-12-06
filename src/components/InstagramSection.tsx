"use client";

import { useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { InstagramIcon } from "./icons";
import SectionHeader from "./SectionHeader";

/** How far the wire sags at its middle, in px. */
const SAG = 34;

/** instagram.com/reel/ABC/?igsh=… → instagram.com/reel/ABC/embed */
function embedUrl(url: string) {
  const match = url.match(/instagram\.com\/(reel|reels|p|tv)\/([\w-]+)/);
  if (!match) return null;
  const kind = match[1] === "reels" ? "reel" : match[1];
  return `https://www.instagram.com/${kind}/${match[2]}/embed`;
}

function Clothespin() {
  return (
    <svg viewBox="0 0 18 40" className="clip-card__pin" aria-hidden>
      <defs>
        <linearGradient id="pin-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#5b5b61" />
          <stop offset="0.45" stopColor="#d9d9de" />
          <stop offset="1" stopColor="#6a6a70" />
        </linearGradient>
      </defs>
      <rect x="2" y="0" width="14" height="40" rx="3" fill="url(#pin-metal)" />
      <rect x="8.4" y="2" width="1.2" height="36" fill="#2a2a2e" opacity="0.7" />
      <circle cx="9" cy="16" r="3.6" fill="none" stroke="#1d1d20" strokeWidth="1.4" />
    </svg>
  );
}

function Clip({
  url,
  video,
  poster,
  wide,
  index,
  offset,
}: {
  url: string;
  video?: string;
  poster?: string;
  wide?: boolean;
  index: number;
  offset: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const embed = embedUrl(url);
  const tilt = index % 2 === 0 ? -2.5 : 2;

  return (
    <li
      className={`clip-card${wide ? " clip-card--wide" : ""}`}
      style={
        {
          marginTop: offset,
          "--tilt": `${tilt}deg`,
          "--delay": `${index * -1.3}s`,
        } as React.CSSProperties
      }
    >
      <Clothespin />
      <div className="clip-card__frame">
        {video ? (
          <button
            type="button"
            className="clip-card__media"
            onClick={() => {
              const el = videoRef.current;
              if (!el) return;
              el.muted = !el.muted;
              setMuted(el.muted);
              if (el.paused) el.play();
            }}
            aria-label={muted ? "Unmute clip" : "Mute clip"}
          >
            <video
              ref={videoRef}
              src={video}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <span className="clip-card__sound">{muted ? "Tap for sound" : "Sound on"}</span>
          </button>
        ) : (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-card__media"
            aria-label="Watch clip on Instagram"
          >
            {embed && (
              <iframe
                src={embed}
                title="Instagram clip"
                loading="lazy"
                scrolling="no"
                tabIndex={-1}
                className="clip-card__embed"
              />
            )}
            <span className="clip-card__sound">Watch ↗</span>
          </a>
        )}
      </div>
    </li>
  );
}

export default function InstagramSection() {
  const { handle, tagline, clips } = portfolio.instagram;
  const profileUrl = handle ? `https://www.instagram.com/${handle}/` : null;
  const n = clips.length;

  return (
    <section id="videos" className="section-wrap">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader title="Videos" subtitle={tagline} />
          {profileUrl && (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-hover mb-6 inline-flex items-center gap-2 text-sm text-text-muted"
            >
              <InstagramIcon />@{handle}
            </a>
          )}
        </div>

        {n > 0 && (
          <div className="clothesline">
            <svg
              className="clothesline__wire"
              viewBox={`0 0 100 ${SAG + 4}`}
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d={`M0 2 Q50 ${2 + SAG * 2} 100 2`}
                className="clothesline__cable"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={`M0 2 Q50 ${2 + SAG * 2} 100 2`}
                className="clothesline__current"
                vectorEffect="non-scaling-stroke"
                pathLength={100}
              />
            </svg>
            <span className="clothesline__post clothesline__post--l" aria-hidden />
            <span className="clothesline__post clothesline__post--r" aria-hidden />

            <ul className="clothesline__clips">
              {clips.map((clip, i) => {
                // Point on the wire above this clip: y = 4·sag·t(1−t).
                const t = (i + 0.5) / n;
                return (
                  <Clip
                    key={clip.url}
                    url={clip.url}
                    video={clip.video}
                    poster={clip.poster}
                    wide={clip.wide}
                    index={i}
                    offset={Math.round(4 * SAG * t * (1 - t))}
                  />
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
