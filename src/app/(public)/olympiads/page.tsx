import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ShieldCheck,
  FileCheck2,
  Layers,
  BrainCircuit,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { db } from "@/lib/db/client";
import {
  FALLBACK_PAST,
  resolveOlympiadPosterUrl,
  type OlympiadRecord,
} from "@/lib/olympiads/fallback";
import { RecognitionSection } from "@/components/olympiads/RecognitionSection";

export const metadata: Metadata = {
  alternates: { canonical: "/olympiads" },
  title: "Olympiads",
  description:
    "ACOB Olympiads are academic competitions designed to reward reasoning, application, and understanding over recall.",
};

const EXAMINATION_BLUEPRINT = [
  {
    step: "01",
    phase: "Problem Formulation",
    title: "First-Principles Conceptual Blueprints",
    summary:
      "Every question is formulated by academic subject specialists to evaluate how a student deduces unknown scenarios using core fundamentals, rendering rote memorization obsolete.",
    metric: "100% Deductive",
    icon: BrainCircuit,
  },
  {
    step: "02",
    phase: "Competition Session",
    title: "Calibrated 40-Minute Environment",
    summary:
      "A focused 40-minute examination consisting of 30 multi-tiered MCQs. No negative marking is applied, encouraging participants to reason through complex problems without hesitation.",
    metric: "30 Questions · 40 Mins",
    icon: Clock,
  },
  {
    step: "03",
    phase: "Evaluation Parity",
    title: "Automated Double-Blind Scoring",
    summary:
      "Every submission is evaluated against cryptographic rubrics and verified parity checks. Automated integrity analysis ensures zero subjectivity or regional bias.",
    metric: "Zero Subjective Bias",
    icon: ShieldCheck,
  },
  {
    step: "04",
    phase: "Authentic Verification",
    title: "QR-Cryptographic Distinction Credentials",
    summary:
      "Participants receive instant performance percentiles, detailed answer breakdowns, and permanently verifiable distinction certificates with authenticated signatures.",
    metric: "Lifetime Verification",
    icon: FileText,
  },
];

export default async function OlympiadsPage() {
  let pastOlympiads: OlympiadRecord[] = [];

  try {
    const dbRows = await db.olympiad.findMany({
      where: { status: "published" },
      orderBy: [{ endAt: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        description: true,
        posterUrl: true,
        subject: true,
        durationMinutes: true,
        registrationStartAt: true,
        registrationEndAt: true,
        startAt: true,
        endAt: true,
        resultsPublishedAt: true,
        status: true,
        registrationEnabled: true,
        eligibilityGradeLevel: true,
        eligibilityAcademicLevel: true,
      },
    });

    const now = new Date();
    const filtered = dbRows.filter(
      (item) => (item.endAt && new Date(item.endAt) <= now) || item.resultsPublishedAt,
    );

    pastOlympiads = filtered.length > 0 ? filtered : FALLBACK_PAST;
  } catch {
    pastOlympiads = FALLBACK_PAST;
  }

  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. CINEMATIC HERO SECTION (IDENTICAL OVERLAY TINT TO HERO/ABOUT)
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Dynamic high-resolution student examination desk background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/olympiads-hero.jpg"
            alt="Students taking an academic Olympiad examination"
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
              Academic competitions built on deduction, not recall.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              ACOB Olympiads evaluate first-principles reasoning across subjects
              and grade levels: cultivating students who think through genuinely
              unfamiliar problems.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. PREVIOUS OLYMPIAD ARCHIVE (CONCLUDED COMPETITIONS)
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white border-b border-border/80">
        <Container>
          <Reveal className="max-w-2xl mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Previous Olympiad Archive
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore past competitions, question sets, and participation
              records conducted by Applied Cognitio Olympiad Bangladesh.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {pastOlympiads.map((olympiad, idx) => {
              const poster = resolveOlympiadPosterUrl(
                olympiad.title,
                olympiad.posterUrl,
              );

              const gradeText = olympiad.eligibilityGradeLevel
                ? `Class ${olympiad.eligibilityGradeLevel.replace(/,/g, "–")}`
                : olympiad.eligibilityAcademicLevel ?? "All Grades";

              return (
                <Reveal key={olympiad.id} delay={idx * 0.1}>
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_20px_45px_-12px_rgba(22,60,52,0.14)]">
                    <div>
                      {/* Visual Header / Poster Preview */}
                      {poster ? (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                          <Image
                            src={poster}
                            alt={olympiad.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            unoptimized
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4 z-10">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/20">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              <span>Concluded Edition</span>
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-44 w-full bg-gradient-to-br from-[#163c34] to-[#0c241e] p-6 flex flex-col justify-between text-white">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300 w-fit border border-white/15">
                            Concluded Edition
                          </span>
                          <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
                            {olympiad.subject ?? "Mathematics"}
                          </span>
                        </div>
                      )}

                      {/* Content Body */}
                      <div className="p-7 sm:p-8">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="inline-flex items-center rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                            {olympiad.subject ?? "Mathematics"}
                          </span>
                          <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                            {gradeText}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                          {olympiad.title}
                        </h3>

                        {olympiad.description && (
                          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 line-clamp-3">
                            {olympiad.description}
                          </p>
                        )}

                        {/* Metadata Strip */}
                        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-mono">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            <span>{olympiad.durationMinutes} Minutes</span>
                          </span>
                          <span>&middot;</span>
                          <span>30 MCQ Questions</span>
                          <span>&middot;</span>
                          <span className="text-emerald-700 font-semibold">
                            No Negative Marking
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action */}
                    <div className="p-7 sm:p-8 pt-0">
                      <Link
                        href={`/olympiads/${olympiad.id}`}
                        className="inline-flex items-center justify-between w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-3.5 text-sm font-semibold text-slate-900 group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-300"
                      >
                        <span>View Olympiad Overview & Questions</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================
          3. RECOGNITION TIERS WITH INTERACTIVE CERTIFICATE MOCKUPS
      ========================================================= */}
      <RecognitionSection />

      {/* =========================================================
          4. HOW OUR EXAMINATIONS ARE STRUCTURED (SPACIOUS 2-COLUMN GRID)
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white">
        <Container>
          <Reveal className="max-w-2xl mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              How our examinations are structured.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Every detail: from question architecture to parity checks: is
              engineered to ensure a fearless, objective academic contest.
            </p>
          </Reveal>

          {/* Spacious, Decongested 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {EXAMINATION_BLUEPRINT.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.step} delay={idx * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/50 p-8 sm:p-10 transition-all duration-300 hover:bg-white hover:border-accent hover:shadow-[0_16px_40px_-12px_rgba(22,60,52,0.12)] hover:-translate-y-1">
                    <div>
                      {/* Top Step Number & Icon */}
                      <div className="flex items-center justify-between pb-6 border-b border-slate-200/80">
                        <span className="font-mono text-3xl sm:text-4xl font-black text-slate-300 group-hover:text-accent transition-colors">
                          {step.step}
                        </span>
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-xs">
                          <Icon className="h-6 w-6" />
                        </span>
                      </div>

                      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                        {step.phase}
                      </p>

                      <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                        {step.title}
                      </h3>

                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                        {step.summary}
                      </p>
                    </div>

                    {/* Metric Tag at Base */}
                    <div className="mt-8 pt-5 border-t border-slate-200/80">
                      <span className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 border border-slate-200 shadow-2xs">
                        {step.metric}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
