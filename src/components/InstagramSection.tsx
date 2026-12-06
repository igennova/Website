import { portfolio } from "@/data/portfolio";
import { InstagramIcon } from "./icons";
import SectionHeader from "./SectionHeader";

/** instagram.com/reel/ABC/?igsh=… → instagram.com/reel/ABC/embed */
function embedUrl(url: string) {
  const match = url.match(/instagram\.com\/(reel|reels|p|tv)\/([\w-]+)/);
  if (!match) return null;
  const kind = match[1] === "reels" ? "reel" : match[1];
  return `https://www.instagram.com/${kind}/${match[2]}/embed`;
}

export default function InstagramSection() {
  const { handle, tagline, workflow, reels } = portfolio.instagram;
  const profileUrl = handle ? `https://www.instagram.com/${handle}/` : null;
  const embeds = reels.map(embedUrl).filter((u): u is string => u !== null);

  return (
    <section id="videos" className="section-wrap">
      <div className="mx-auto max-w-3xl">
        <SectionHeader title="Videos" subtitle={tagline} />

        <div className="glass-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/5 text-text">
                <InstagramIcon />
              </span>
              <div>
                <p className="font-medium text-text">Clipping &amp; editing</p>
                {profileUrl ? (
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover text-sm text-accent"
                  >
                    @{handle}
                  </a>
                ) : (
                  <p className="text-sm text-text-muted">On Instagram</p>
                )}
              </div>
            </div>
            {profileUrl && (
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                Watch on Instagram →
              </a>
            )}
          </div>

          <ol className="mt-5 flex flex-wrap items-center gap-2 text-xs text-text-muted">
            {workflow.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="tag">
                  <span className="mr-1 text-text">{i + 1}</span>
                  {step}
                </span>
                {i < workflow.length - 1 && <span aria-hidden>→</span>}
              </li>
            ))}
          </ol>

          {embeds.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {embeds.map((src) => (
                <div
                  key={src}
                  className="overflow-hidden rounded-lg border border-border bg-black/40"
                >
                  <iframe
                    src={src}
                    title="Instagram clip"
                    loading="lazy"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    scrolling="no"
                    className="block h-[600px] w-full"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
