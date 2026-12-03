"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Play, X, ArrowUpRight } from "lucide-react";

type Episode = {
  id: string;
  title: string;
  description: string | null;
  body: string | null;
  externalUrl: string | null;
  publishedAt: Date | null;
};

function getYouTubeId(url: string | null): string | null {
  if (!url) return null;

  const match = url.match(
    /(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]{11})/,
  );

  return match?.[1] ?? null;
}

export function PodcastGrid({ episodes }: { episodes: Episode[] }) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeVideoId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideoId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideoId]);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {episodes.map((episode) => {
          const ytId = getYouTubeId(episode.externalUrl);
          const thumbUrl = ytId
            ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`
            : null;

          return (
            <article
              key={episode.id}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_20px_45px_-12px_rgba(22,60,52,0.14)]"
            >
              <div>
                {thumbUrl ? (
                  <button
                    type="button"
                    onClick={() => ytId && setActiveVideoId(ytId)}
                    className="relative aspect-video w-full overflow-hidden bg-slate-950 focus:outline-none cursor-pointer"
                  >
                    <Image
                      src={thumbUrl}
                      alt={episode.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition-colors group-hover:bg-slate-950/20">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </div>
                    </div>
                  </button>
                ) : null}

                <div className="p-7 sm:p-8">
                  <div className="flex items-center gap-2 text-xs font-mono text-accent font-semibold mb-2">
                    <span>Full Episode</span>
                    {episode.publishedAt && (
                      <>
                        <span className="text-slate-300">&middot;</span>
                        <span className="text-slate-500">
                          {new Date(episode.publishedAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                    {episode.title}
                  </h3>

                  {(episode.description || episode.body) && (
                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 line-clamp-3">
                      {episode.description || episode.body}
                    </p>
                  )}
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-0 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => ytId && setActiveVideoId(ytId)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:text-accent-strong transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Play Episode</span>
                </button>

                {episode.externalUrl && (
                  <a
                    href={episode.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-accent transition-colors"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {activeVideoId ? (
        <div
          onClick={() => setActiveVideoId(null)}
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-slate-950/85 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl cursor-default overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideoId(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/80 p-2 text-white hover:bg-slate-900 transition-colors border border-white/20"
              aria-label="Close video player"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                title="Inside Excellence Podcast Episode"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
