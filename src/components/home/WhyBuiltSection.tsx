import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function WhyBuiltSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-transparent border-b border-border/80 overflow-hidden">
      {/* Ambient depth lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-10 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl -z-10"
      />

      <Container>
        {/* Centered Section Header */}
        <Reveal className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary">
            Why ACOB Was Built
          </h2>
          <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed">
            Education should do far more than measure what a student can memorize under time pressure.
          </p>
        </Reveal>

        {/* 2-Column Content Grid: Modern Core Mission Box + Ambient Photo Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Card: Clean Crisp White Card with Editorial Quote Mark */}
          <Reveal delay={0.08} className="lg:col-span-7 flex">
          <div className="w-full group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.06)] overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(22,60,52,0.08)] hover:border-accent/30">
            {/* Top Fine Accent Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />

            {/* Giant Editorial Quotation Mark Watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 right-4 font-display font-black text-[14rem] sm:text-[16rem] text-slate-100 select-none leading-none -z-0"
            >
              &ldquo;
            </span>

            {/* Card Content */}
            <div className="relative z-10 space-y-5 sm:space-y-6">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                The gap between knowing an answer and understanding it.
              </h3>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
                In conventional examination systems, a student can easily score high marks simply by memorizing formulas, patterns, and past papers without ever truly understanding the core principles behind them. They pass the exam, but the habit of genuine inquiry is lost.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
                Applied Cognitio Olympiad Bangladesh was founded to bridge that divide. We construct authentic academic challenges that reward students who pause, question assumptions, deduce solutions from first principles, and apply knowledge to unfamiliar real-world problems.
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
                By placing curiosity above rote recall, our Olympiads cultivate thinkers, researchers, and innovators who don&apos;t just know answers, but understand how to ask better, deeper questions.
              </p>
            </div>

            {/* Bottom Card Footer */}
            <div className="relative z-10 mt-8 pt-6 border-t border-slate-100 flex items-center justify-end">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong transition-colors"
              >
                <span>Read our full story</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          </Reveal>

          {/* Right Card: Full-Bleed Authentic Photo with Matching Ambient Depth */}
          <Reveal delay={0.18} scale={0.98} className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full flex flex-col">
            {/* Subtle ambient theme depth glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 bg-gradient-to-tr from-accent/15 via-accent-soft to-transparent rounded-3xl blur-2xl -z-10"
            />

            <div className="relative flex-1 w-full rounded-3xl overflow-hidden border border-border/90 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] bg-neutral-900 group">
              <Image
                src="/images/O10 · Participant focused on difficult question.png"
                alt="ACOB participant deeply engaged in solving challenging Olympiad problems"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
