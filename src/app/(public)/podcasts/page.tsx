import type { Metadata } from "next";
import Image from "next/image";
import {
  BrainCircuit,
  Lightbulb,
  Compass,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { db } from "@/lib/db/client";
import { PodcastGrid } from "@/components/podcasts/PodcastGrid";
import { PodcastGuestForm } from "@/components/podcasts/PodcastGuestForm";
import {
  FALLBACK_PODCASTS,
  COMING_SOON_EPISODE,
} from "@/lib/podcasts/fallback";

export const metadata: Metadata = {
  alternates: { canonical: "/podcasts" },
  title: "Inside Excellence",
  description:
    "Inside Excellence is ACOB's podcast: conversations on curiosity, reasoning, and what it takes to think well under a hard problem.",
};

const THEMES = [
  {
    title: "Inside the Mind of Medalists",
    description:
      "How top Olympiad competitors deconstruct problems they have never encountered before, stay calm under pressure, and build deep intuition.",
    icon: BrainCircuit,
    accent: "bg-emerald-500/10 text-[#163c34] border-emerald-300/40",
  },
  {
    title: "First-Principles Education",
    description:
      "Candid dialogues with pioneering teachers and mentors on replacing rote memorization with curiosity, deduction, and creative understanding.",
    icon: Lightbulb,
    accent: "bg-amber-500/10 text-amber-800 border-amber-300/40",
  },
  {
    title: "Unconventional Journeys",
    description:
      "Stories of students, researchers, and builders who turned childhood curiosity in science and logic into meaningful discoveries and careers.",
    icon: Compass,
    accent: "bg-blue-500/10 text-blue-800 border-blue-300/40",
  },
];

export default async function PodcastsPage() {
  let episodes: Array<{
    id: string;
    title: string;
    description: string | null;
    body: string | null;
    externalUrl: string | null;
    publishedAt: Date | null;
  }> = [];

  try {
    const dbEpisodes = await db.content.findMany({
      where: { kind: "podcast", status: "published" },
      orderBy: { publishedAt: "desc" },
    });
    if (dbEpisodes && dbEpisodes.length > 0) {
      episodes = dbEpisodes;
    }
  } catch {
    episodes = [];
  }

  const displayEpisodes =
    episodes.length > 0
      ? episodes
      : FALLBACK_PODCASTS.map((ep) => ({
          id: ep.id,
          title: ep.title,
          description: ep.description,
          body: ep.body ?? null,
          externalUrl: ep.externalUrl,
          publishedAt: ep.publishedAt ?? null,
        }));

  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. CINEMATIC HERO SECTION
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Studio broadcast microphone and recording setting */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/inside-excellence-hero-v2.jpg"
            alt="Inside Excellence podcast studio recording microphone"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
        </div>

        {/* Brand Theme Green Tint & Vignette Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-r from-[#0c241e]/94 via-[#163c34]/85 to-[#0b1d19]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"
        />

        <Container className="relative z-10 py-20 sm:py-28 text-center max-w-4xl mx-auto">
          <Reveal>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Inside Excellence.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              A podcast from Applied Cognitio Olympiad Bangladesh on curiosity,
              reasoning, and what it takes to think clearly under genuinely hard
              problems.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#episodes"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-[#163c34] hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>Listen to Episodes</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#guest-pitch"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-sm font-semibold text-white hover:bg-white/15 transition-all backdrop-blur-xs hover:-translate-y-0.5"
              >
                <span>Join as a Guest</span>
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. EPISODES COLLECTION
      ========================================================= */}
      <section id="episodes" className="relative py-20 sm:py-28 bg-white border-b border-border/80 scroll-mt-20">
        <Container>
          <Reveal className="max-w-2xl mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Listen & Watch Episodes
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              In-depth conversations with Olympiad competitors, educators, and
              academic leaders across Bangladesh.
            </p>
          </Reveal>

          {/* Episode Cards Grid */}
          <PodcastGrid episodes={displayEpisodes} />

          {/* Coming Soon Episode Spotlight Card */}
          <Reveal delay={0.2} className="mt-12 sm:mt-16">
            <div className="relative overflow-hidden rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent border border-accent/20">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
                  </span>
                  <span>Episode 03 &middot; In Production</span>
                </span>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {COMING_SOON_EPISODE.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  {COMING_SOON_EPISODE.description}
                </p>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center rounded-2xl bg-white px-5 py-3 text-xs font-mono font-bold text-slate-700 border border-slate-200 shadow-2xs">
                  Releasing Soon
                </span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          3. WHAT WE EXPLORE
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-slate-50/70 border-b border-border/80">
        <Container>
          <Reveal className="max-w-2xl mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              What we explore.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Every episode looks past standard exam results to uncover how people actually learn, reason, and discover.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
            {THEMES.map((theme, idx) => {
              const Icon = theme.icon;
              return (
                <Reveal key={theme.title} delay={idx * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-8 transition-all duration-300 hover:border-accent hover:shadow-[0_16px_36px_-12px_rgba(22,60,52,0.12)] hover:-translate-y-1">
                    <div>
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${theme.accent}`}>
                        <Icon className="h-6 w-6" />
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold text-slate-900 group-hover:text-accent transition-colors">
                        {theme.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                        {theme.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================
          4. JOIN AS A GUEST FORM
      ========================================================= */}
      <section id="guest-pitch" className="relative py-20 sm:py-28 bg-white scroll-mt-20">
        <Container>
          <Reveal>
            <PodcastGuestForm />
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
