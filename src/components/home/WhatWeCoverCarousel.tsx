"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const SUBJECTS = [
  {
    id: "mathematics",
    name: "Mathematics",
    image: "/images/subjects/mathematics.jpg",
    description:
      "Solve interesting puzzles, work with numbers and geometry, and find clear logical ways to crack tricky problems.",
  },
  {
    id: "physics",
    name: "Physics",
    image: "/images/subjects/physics.jpg",
    description:
      "See how motion, forces, electricity, and light work in the real world instead of just memorizing textbook formulas.",
  },
  {
    id: "chemistry",
    name: "Chemistry",
    image: "/images/subjects/chemistry.jpg",
    description:
      "Understand how elements bond, why chemical reactions happen, and how substances change in the lab and everyday life.",
  },
  {
    id: "biology",
    name: "Biology",
    image: "/images/subjects/biology.jpg",
    description:
      "Explore how living cells, genetics, the human body, and natural ecosystems work together to support life.",
  },
  {
    id: "ict",
    name: "ICT",
    image: "/images/subjects/ict.jpg",
    description:
      "Break complex problems into simple steps, learn how algorithms work, and build practical logic for computing.",
  },
];

// Duplicate exactly 2x so translate3d(-50%, 0, 0) loops seamlessly without any jump
const MARQUEE_SUBJECTS = [...SUBJECTS, ...SUBJECTS];

export function WhatWeCoverCarousel() {
  return (
    <section className="relative py-16 sm:py-24 bg-slate-900/[0.03] border-b border-border/80 overflow-hidden">
      <Container>
        <Reveal className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            What We Cover
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Five demanding disciplines designed to reward real thinking and understanding over formula memorisation.
          </p>
        </Reveal>
      </Container>

      {/* Continuous Auto-Moving Subject Carousel (masked cleanly so ambient background shows through) */}
      <Reveal delay={0.12} className="relative w-full">
        <div className="flex overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee-subjects flex shrink-0">
            {MARQUEE_SUBJECTS.map((subject, idx) => (
              <div
                key={`${subject.id}-${idx}`}
                className="shrink-0 w-[290px] sm:w-[340px] lg:w-[375px] pr-5 sm:pr-6"
              >
                <article className="group h-full flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_8px_24px_-6px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-8px_rgba(0,0,0,0.1)] hover:border-accent/30">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={subject.image}
                      alt={subject.name}
                      fill
                      sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 375px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight transition-colors duration-200 group-hover:text-accent">
                      {subject.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {subject.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
