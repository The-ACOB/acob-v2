"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FALLBACK_PODCASTS, type PodcastItem } from "@/lib/podcasts/fallback";

export type { PodcastItem };

function getYouTubeId(url: string | null): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]{11})/,
  );
  return match?.[1] ?? null;
}

function getEpisodeNumber(title: string): number | null {
  const match = title.match(/#\s*(\d+)/i) ?? title.match(/episode\s*(\d+)/i);
  return match ? Number(match[1]) : null;
}

function sortEpisodesAscending(items: PodcastItem[]): PodcastItem[] {
  return [...items].sort((a, b) => {
    const numA = getEpisodeNumber(a.title);
    const numB = getEpisodeNumber(b.title);
    if (numA !== null && numB !== null && numA !== numB) {
      return numA - numB;
    }
    if (a.publishedAt && b.publishedAt) {
      return (
        new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
      );
    }
    return 0;
  });
}

export function PodcastStackedCarousel({
  episodes = [],
}: {
  episodes?: PodcastItem[];
}) {
  const list = useMemo(() => {
    const raw = episodes.length > 0 ? episodes : FALLBACK_PODCASTS;
    return sortEpisodesAscending(raw).filter((ep) => !ep.isComingSoon);
  }, [episodes]);

  const [playingYtId, setPlayingYtId] = useState<string | null>(null);

  return (
    <section className="relative py-20 sm:py-24 bg-[#0f241f] text-white border-b border-white/10 overflow-hidden">
      <Container>
        {/* Clean Header Row */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-white/15 pb-7 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Recent Podcast
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/75 leading-relaxed">
              Conversations on curiosity, Olympiad journeys, and the mindset behind great work.
            </p>
          </div>

          <Link
            href="/podcasts"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white hover:text-[#163c34] px-5 py-2.5 text-sm font-semibold text-white transition-colors shrink-0"
          >
            <span>All episodes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {/* Balanced Episode Cards Grid — Episode 01 First */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {list.map((ep, idx) => {
            const ytId = getYouTubeId(ep.externalUrl);
            const playable = Boolean(ytId) && !ep.isComingSoon;
            const isPlaying = playingYtId !== null && playingYtId === ytId;
            const epNum = getEpisodeNumber(ep.title) ?? idx + 1;

            return (
              <Reveal key={ep.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#152f29] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-white/30">
                  {/* 16:9 Thumbnail / Inline Video Player */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    {isPlaying && ytId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
                        title={ep.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <>
                        {ep.coverImageUrl ? (
                          <Image
                            src={ep.coverImageUrl}
                            alt={ep.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : ytId ? (
                          <Image
                            src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                            alt={ep.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : null}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                        {playable && ytId && (
                          <button
                            type="button"
                            onClick={() => setPlayingYtId(ytId)}
                            aria-label={`Play ${ep.title}`}
                            className="absolute inset-0 flex items-center justify-center cursor-pointer"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#163c34] shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-110">
                              <Play className="ml-0.5 h-5 w-5 fill-current" />
                            </span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono mb-2.5">
                        <span className="text-[#9fd4c4] font-semibold uppercase tracking-wider">
                          Episode {String(epNum).padStart(2, "0")}
                        </span>
                        {ep.publishedAt && (
                          <span className="text-white/55">
                            {new Date(ep.publishedAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                        {ep.title}
                      </h3>

                      {ep.description && (
                        <p className="mt-2.5 text-sm leading-relaxed text-white/75 line-clamp-2">
                          {ep.description}
                        </p>
                      )}
                    </div>

                    {playable && ytId && (
                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setPlayingYtId(ytId)}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9fd4c4] hover:text-white transition-colors cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>{isPlaying ? "Playing now" : "Watch episode"}</span>
                        </button>

                        {ep.externalUrl && (
                          <a
                            href={ep.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-white/60 hover:text-white transition-colors"
                          >
                            YouTube ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
