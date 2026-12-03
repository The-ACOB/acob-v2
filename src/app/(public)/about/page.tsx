import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Compass,
  Layers,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { db } from "@/lib/db/client";
import {
  FALLBACK_CORE_TEAM,
  FALLBACK_EXECUTIVE_TEAM,
  type TeamMember,
} from "@/lib/organisation-team/fallback";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About ACOB",
  description:
    "Applied Cognitio Olympiad Bangladesh was founded on the belief that education should measure understanding, not memorisation.",
};

const PILLARS = [
  {
    num: "01",
    label: "Curiosity",
    tagline: "The question that follows the answer",
    description:
      "We construct problems that reward a student for pausing, testing counter-examples, and asking why an established result works rather than accepting it on blind faith.",
    icon: Sparkles,
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
    highlights: [
      "Original problem frameworks",
      "No repetitive formula patterns",
      "Rewards exploratory reasoning",
    ],
  },
  {
    num: "02",
    label: "Reasoning",
    tagline: "Deduction from first principles",
    description:
      "Olympiad problems evaluate the visible chain of logical deduction: no shortcuts, no guessed options, and genuine conceptual depth from fundamental axioms.",
    icon: Compass,
    badgeBg: "bg-sky-50 text-sky-800 border-sky-200/80",
    highlights: [
      "Rigorous step-by-step logic",
      "Balanced negative marking",
      "Tests deduction under time",
    ],
  },
  {
    num: "03",
    label: "Application",
    tagline: "Knowledge in unfamiliar territory",
    description:
      "Technique is evaluated in settings students have not already rehearsed. The challenge rewards adapting core principles to novel, real-world situations.",
    icon: Layers,
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200/80",
    highlights: [
      "Real-world problem modeling",
      "Cross-disciplinary questions",
      "Unseen problem scenarios",
    ],
  },
  {
    num: "04",
    label: "Rigor",
    tagline: "Academic integrity in every problem",
    description:
      "Every problem set is vetted by active educators, university researchers, and past medalists for mathematical precision, fair difficulty curves, and bilingual clarity.",
    icon: ShieldCheck,
    badgeBg: "bg-teal-50 text-teal-800 border-teal-200/80",
    highlights: [
      "Peer-reviewed question bank",
      "Bilingual English & Bangla clarity",
      "Standardized grading criteria",
    ],
  },
];

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function CoreTeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-[0_12px_36px_-10px_rgba(22,60,52,0.09)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_20px_48px_-10px_rgba(22,60,52,0.16)]">
      {/* Subtle top brand hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />

      {/* Avatar Header Row */}
      <div className="flex items-center gap-5">
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center shadow-inner">
          {member.imageUrl ? (
            <Image
              src={member.imageUrl}
              alt={member.name}
              fill
              sizes="96px"
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="font-display text-2xl font-bold text-accent select-none">
              {initials(member.name)}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-tight">
            {member.name}
          </h4>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-accent font-semibold leading-relaxed">
            {member.title}
          </p>
        </div>
      </div>

      {/* Bio Copy */}
      {member.bio && (
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 flex-1">
          {member.bio}
        </p>
      )}

      {/* Footer Links */}
      {(member.linkedinUrl || member.websiteUrl) && (
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
          {member.linkedinUrl && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-strong transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {member.websiteUrl && (
            <a
              href={member.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-accent transition-colors"
            >
              <span>Website</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function ExecutiveTeamMemberCard({ member }: { member: TeamMember }) {
  const departmentTag =
    member.title.toLowerCase().includes("academic")
      ? "Academics"
      : member.title.toLowerCase().includes("communication") ||
        member.title.toLowerCase().includes("outreach")
      ? "Outreach"
      : member.title.toLowerCase().includes("media")
      ? "Digital Media"
      : "Operations";

  return (
    <article className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(22,60,52,0.12)]">
      <div>
        {/* Top Header: Avatar + Name + Department Tag */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-accent-soft/40 flex items-center justify-center shadow-2xs group-hover:bg-accent group-hover:border-accent transition-all duration-300">
              {member.imageUrl ? (
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  sizes="64px"
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="font-display text-base sm:text-lg font-bold text-accent group-hover:text-white transition-colors duration-300 select-none">
                  {initials(member.name)}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-tight">
                {member.name}
              </h4>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent font-semibold leading-relaxed">
                {member.title}
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 group-hover:bg-accent-soft group-hover:text-accent transition-colors shrink-0">
            {departmentTag}
          </span>
        </div>

        {member.bio && (
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 border-t border-slate-100 pt-4">
            {member.bio}
          </p>
        )}
      </div>

      {(member.linkedinUrl || member.websiteUrl) && (
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end text-xs">
          {member.linkedinUrl && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-accent transition-colors"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default async function AboutPage() {
  let dbMembers: TeamMember[] = [];

  try {
    const raw = await db.organisationTeamMember.findMany({
      where: { active: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    dbMembers = raw.map((m) => ({
      id: m.id,
      name: m.name,
      title: m.title,
      bio: m.bio,
      imageUrl: m.imageUrl,
      displayOrder: m.displayOrder,
      linkedinUrl: m.linkedinUrl,
      websiteUrl: m.websiteUrl,
      active: m.active,
    }));
  } catch {
    dbMembers = [];
  }

  // Combine database members or fall back to verified roster
  const allMembers =
    dbMembers.length > 0
      ? dbMembers
      : [...FALLBACK_CORE_TEAM, ...FALLBACK_EXECUTIVE_TEAM];

  const coreTeam = allMembers.slice(0, 3);
  const executiveTeam = allMembers.slice(3);

  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. HERO SECTION WITH CINEMATIC PHOTO BACKGROUND
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Cinematic photo background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about-hero.jpg"
            alt="Students collaborating and examining academic challenges"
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
              Founded on the gap between understanding and knowing.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              Applied Cognitio Olympiad Bangladesh began in 2025 with a simple
              question: what happens to a student&apos;s curiosity once
              they&apos;ve learned to pass the test?
            </p>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. OUR ORIGIN: EDITORIAL STORY
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white border-b border-border/80 overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Headline */}
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                Education should do more than measure what a student can
                remember.
              </h2>
            </Reveal>

            {/* Right Narrative Copy */}
            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                A student can answer a question correctly without ever wondering
                why the answer is correct. They can pass an examination without
                becoming curious about the subject itself. We watched that
                happen often enough across Bangladesh to build something in
                response.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                ACOB creates academic challenges, learning resources, and
                opportunities that encourage students to question, reason,
                apply, experiment, and understand: rather than simply recall
                formulaic templates.
              </p>
              <div className="pt-2">
                <Link
                  href="/olympiads"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong transition-colors"
                >
                  <span>Explore our academic Olympiads</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* =========================================================
          3. FOUR THINGS EVERY OLYMPIAD IS DESIGNED AROUND
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-background border-b border-border/80 overflow-hidden">
        <Container>
          <Reveal className="max-w-3xl mx-auto text-center mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              Four things every Olympiad is designed around.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              The foundational principles that guide every problem we write,
              test, and publish.
            </p>
          </Reveal>

          {/* Elevated 4 Pillars with Rich Editorial Anatomy & Proof Bullets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.label} delay={idx * 0.08} className="h-full">
                  <div className="group relative h-full flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 hover:shadow-[0_22px_50px_-14px_rgba(22,60,52,0.14)] hover:border-accent/40 transition-all duration-300 ease-out">
                    <div>
                      {/* Card Top Strip */}
                      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                        <span
                          className={`flex h-13 w-13 items-center justify-center rounded-2xl border ${pillar.badgeBg} transition-transform duration-300 ease-out group-hover:scale-110`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-200 group-hover:text-accent/30 transition-colors">
                          {pillar.num}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight group-hover:text-accent transition-colors">
                        {pillar.label}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        {pillar.tagline}
                      </p>

                      <p className="mt-4 text-base leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Proof Points Strip */}
                    <div className="mt-8 pt-6 border-t border-slate-100 space-y-2.5">
                      {pillar.highlights.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================
          4. OUR TEAM: CORE ADMINISTRATIVE + EXECUTIVE TEAMS
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white border-b border-border/80 overflow-hidden">
        <Container>
          {/* Section Header */}
          <Reveal className="max-w-2xl mx-auto text-center mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Our Team
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              The people building Applied Cognitio Olympiad Bangladesh around
              curiosity, reasoning, and applied learning.
            </p>
          </Reveal>

          {/* Part A: Core Administrative Team (First 3 People) */}
          <div className="mb-14 sm:mb-18">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Core Administrative Team
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 items-stretch">
              {coreTeam.map((member) => (
                <CoreTeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          {/* Part B: Executive Team (Spacious, Balanced 2-Column Grid) */}
          {executiveTeam.length > 0 && (
            <div>
              <div className="mb-8 border-b border-slate-200 pb-4">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Executive Team
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Leading curriculum design, examination standards, outreach networks, and student engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
                {executiveTeam.map((member) => (
                  <ExecutiveTeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
