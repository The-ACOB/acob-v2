"use client";

import {
  Brain,
  QrCode,
  Trophy,
  Languages,
  FileCheck,
  GraduationCap,
  Target,
  Award,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type HighlightCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  hoverBorder: string;
};

const COLUMN_ONE: HighlightCard[] = [
  {
    title: "Think, Don't Cram",
    description:
      "Every question rewards curiosity and logic instead of memorized textbook tricks.",
    icon: Brain,
    accent: "bg-accent-soft text-accent border-accent/20",
    hoverBorder: "hover:border-accent/40",
  },
  {
    title: "QR-Verified Certificates",
    description:
      "Instant online verification on every certificate for schools, colleges, and applications.",
    icon: QrCode,
    accent: "bg-sky-50 text-sky-700 border-sky-200/80",
    hoverBorder: "hover:border-sky-300",
  },
  {
    title: "True National Rankings",
    description:
      "Measure your problem-solving fairly alongside peers from all 64 districts.",
    icon: Trophy,
    accent: "bg-amber-50 text-amber-700 border-amber-200/80",
    hoverBorder: "hover:border-amber-300",
  },
];

const COLUMN_TWO: HighlightCard[] = [
  {
    title: "English & Bangla Papers",
    description:
      "Complete bilingual problem sets so language never blocks a great idea.",
    icon: Languages,
    accent: "bg-violet-50 text-violet-700 border-violet-200/80",
    hoverBorder: "hover:border-violet-300",
  },
  {
    title: "Letters of Recommendation",
    description:
      "Top national performers receive formal academic recommendation letters.",
    icon: FileCheck,
    accent: "bg-rose-50 text-rose-700 border-rose-200/80",
    hoverBorder: "hover:border-rose-300",
  },
  {
    title: "Crafted by Educators",
    description:
      "Original problems reviewed by active academics, teachers, and past medalists.",
    icon: GraduationCap,
    accent: "bg-teal-50 text-teal-700 border-teal-200/80",
    hoverBorder: "hover:border-teal-300",
  },
];

const COLUMN_THREE: HighlightCard[] = [
  {
    title: "Fair Negative Marking",
    description:
      "Balanced scoring rules that encourage smart reasoning over blind guessing.",
    icon: Target,
    accent: "bg-orange-50 text-orange-700 border-orange-200/80",
    hoverBorder: "hover:border-orange-300",
  },
  {
    title: "Prime, Elite & Merit",
    description:
      "Meaningful distinction tiers honoring standout thinkers at every competition level.",
    icon: Award,
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    hoverBorder: "hover:border-indigo-300",
  },
  {
    title: "Open Everywhere",
    description:
      "Join online from any town or campus across Bangladesh with equal opportunity.",
    icon: Compass,
    accent: "bg-accent-soft text-accent border-accent/20",
    hoverBorder: "hover:border-accent/40",
  },
];

const ALL_CARDS = [...COLUMN_ONE, ...COLUMN_TWO, ...COLUMN_THREE];

function FeatureCard({ card, idx }: { card: HighlightCard; idx: number }) {
  const Icon = card.icon;
  const tiltClass = idx % 2 === 0 ? "rotate-[-0.6deg]" : "rotate-[0.6deg]";

  return (
    <div
      className={`group rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_14px_28px_-8px_rgba(0,0,0,0.09)] ${tiltClass} ${card.hoverBorder}`}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${card.accent} transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight leading-snug">
            {card.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {card.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function WhyChoseMarquee() {
  return (
    <section className="relative py-16 sm:py-24 bg-transparent border-b border-border/80 overflow-hidden">
      <Container>
        {/* Clean Section Header (No Top Pill) */}
        <Reveal className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Why Choose ACOB
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Engineered from first principles to evaluate and reward genuine intellectual ability.
          </p>
        </Reveal>

        {/* Desktop: Playful 3-Column Counter-Scrolling Vertical Cascade (Up / Down / Up) */}
        <Reveal delay={0.12} className="hidden md:block relative">
          <div className="grid grid-cols-3 gap-6 h-[430px] overflow-hidden px-1 [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]">
            {/* Column 1: Gliding Up */}
            <div className="overflow-hidden">
              <div className="animate-marquee-up">
                {[...COLUMN_ONE, ...COLUMN_ONE].map((card, idx) => (
                  <div key={`col1-${idx}`} className="pb-4 px-1">
                    <FeatureCard card={card} idx={idx} />
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Gliding Down (Opposite Flow!) */}
            <div className="overflow-hidden">
              <div className="animate-marquee-down">
                {[...COLUMN_TWO, ...COLUMN_TWO].map((card, idx) => (
                  <div key={`col2-${idx}`} className="pb-4 px-1">
                    <FeatureCard card={card} idx={idx + 1} />
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Gliding Up at Staggered Tempo */}
            <div className="overflow-hidden">
              <div className="animate-marquee-up-slow">
                {[...COLUMN_THREE, ...COLUMN_THREE].map((card, idx) => (
                  <div key={`col3-${idx}`} className="pb-4 px-1">
                    <FeatureCard card={card} idx={idx} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Mobile: Opposite-Direction Counter-Scrolling Tracks (Right & Left) */}
      <Reveal delay={0.12} className="md:hidden relative space-y-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">

        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-right flex shrink-0">
            {[...ALL_CARDS.slice(0, 5), ...ALL_CARDS.slice(0, 5)].map((card, idx) => (
              <div key={`m1-${idx}`} className="w-[270px] shrink-0 pr-3">
                <FeatureCard card={card} idx={idx} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden py-1">
          <div className="animate-marquee-left flex shrink-0">
            {[...ALL_CARDS.slice(4), ...ALL_CARDS.slice(4)].map((card, idx) => (
              <div key={`m2-${idx}`} className="w-[270px] shrink-0 pr-3">
                <FeatureCard card={card} idx={idx + 1} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
