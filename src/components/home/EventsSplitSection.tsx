import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  FALLBACK_PAST,
  resolveOlympiadPosterUrl,
  type OlympiadRecord,
} from "@/lib/olympiads/fallback";

export type { OlympiadRecord };

export function EventsSplitSection({
  pastOlympiads = [],
}: {
  pastOlympiads?: OlympiadRecord[];
}) {
  const pastList = pastOlympiads.length > 0 ? pastOlympiads : FALLBACK_PAST;

  return (
    <section className="relative py-20 sm:py-28 bg-white/85 border-b border-border/80 overflow-hidden">
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-12">
        {/* Left-aligned Editorial Header with Archive Action */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-border pb-8 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary">
              Olympiad Events
            </h2>
            <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
              National Olympiads we have already conducted across Bangladesh, with results and details preserved in our archive.
            </p>
          </div>

          <Link
            href="/olympiads?tab=previous"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-elevated px-5 py-2.5 text-sm font-semibold text-primary hover:border-accent hover:text-accent transition-colors shrink-0"
          >
            <span>Browse all past Olympiads</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {/* Horizontal Editorial Rows — breaks the symmetrical vertical card grid */}
        <div className="space-y-6">
          {pastList.map((item, idx) => {
            const poster = resolveOlympiadPosterUrl(item.title, item.posterUrl);
            const summary = item.shortDescription ?? item.description;
            const dateLabel = item.startAt
              ? new Date(item.startAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : null;

            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="group grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[380px_1fr] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_6px_24px_-8px_rgba(15,23,42,0.06)] hover:border-accent/40 hover:shadow-[0_14px_36px_-10px_rgba(22,60,52,0.12)] transition-all duration-300">
                  {/* Left Poster Frame */}
                  <Link
                    href={`/olympiads/${item.id}`}
                    className="relative aspect-[16/9] md:aspect-auto md:min-h-[240px] w-full overflow-hidden bg-slate-900 border-b md:border-b-0 md:border-r border-border/80 block"
                  >
                    {poster ? (
                      <Image
                        src={poster}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#163c34] text-white/80">
                        <Trophy className="h-10 w-10" />
                      </div>
                    )}
                  </Link>

                  {/* Right Editorial Metadata & Summary */}
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                          <Trophy className="h-3 w-3" />
                          Concluded
                        </span>
                        {item.subject && (
                          <span className="text-secondary font-medium">
                            {item.subject}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {item.durationMinutes} mins
                        </span>
                        {dateLabel && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {dateLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-primary group-hover:text-accent transition-colors">
                        <Link href={`/olympiads/${item.id}`}>
                          {item.title}
                        </Link>
                      </h3>

                      {summary && (
                        <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed line-clamp-3 max-w-2xl">
                          {summary}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                      <span className="font-mono text-xs text-muted">
                        {item.eligibilityAcademicLevel
                          ? `${item.eligibilityAcademicLevel}${item.eligibilityGradeLevel ? ` · Class ${item.eligibilityGradeLevel}` : ""}`
                          : "National Round"}
                      </span>

                      <Link
                        href={`/olympiads/${item.id}`}
                        className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-strong px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                      >
                        <span>View Olympiad Details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
