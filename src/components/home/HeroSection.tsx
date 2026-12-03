"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Bell,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";

const HERO_SLIDES = [
  {
    src: "/images/hero_caro/slide-1.png",
    alt: "Students actively engaged in Applied Cognitio Olympiad examination",
  },
  {
    src: "/images/hero_caro/slide-2.png",
    alt: "ACOB National Award and Distinction Ceremony on stage",
  },
  {
    src: "/images/hero_caro/slide-3.png",
    alt: "Participants interacting, collaborating, and discussing with peers",
  },
  {
    src: "/images/hero_caro/slide-4.png",
    alt: "Competition day operations and student engagement",
  },
  {
    src: "/images/hero_caro/slide-5.png",
    alt: "National Academic Olympiad examination venue",
  },
];

const NOTICES = [
  "Registration is now open for Divisional Qualifiers 2026 across all 8 divisions nationwide.",
  "Official Syllabus & Sample Problem-Solving Papers for Class 3–12 are available in the Resources archive.",
  "QR-Verifiable Distinction Certificates and regional scorecards have been published.",
  "National Finals venue and reporting instructions for qualified candidates will be released soon.",
  "Institutional registrations for schools and colleges are now being accepted.",
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((curr) => {
      setPrev(curr);
      return (curr + 1) % HERO_SLIDES.length;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((curr) => {
      setPrev(curr);
      return (curr - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    });
  }, []);

  const goToSlide = useCallback((target: number) => {
    setCurrent((curr) => {
      if (curr === target) return curr;
      setPrev(curr);
      return target;
    });
  }, []);

  // Automatic slide transition every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative w-full min-h-[calc(100dvh-4.5rem)] flex flex-col bg-background">
      {/* ============ BIG CINEMATIC HERO BANNER WITH BRAND THEME GREEN TINT ============ */}
      <div className="relative flex-1 min-h-[540px] w-full overflow-hidden bg-slate-950 flex flex-col justify-between pt-14 sm:pt-16 lg:pt-20 pb-10 sm:pb-12">
        {/* Seamless photo cross-dissolve: incoming slide on top of previous slide (zero black flash) */}
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = current === idx;
          const isPrev = prev === idx;

          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isCurrent
                  ? "opacity-100 z-1 pointer-events-auto"
                  : isPrev
                  ? "opacity-100 z-0 pointer-events-none"
                  : "opacity-0 -z-10 pointer-events-none"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center select-none transition-transform duration-[7000ms] ease-out ${
                  isCurrent ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* 1. Deep Brand Theme Green Tint (#163c34 / #1e5145) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-2 bg-gradient-to-r from-[#0c241e]/92 via-[#163c34]/80 to-[#0a1d18]/86"
        />

        {/* 2. Soft Dark Vignette for Cinematic Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-2 bg-black/25"
        />

        {/* 3. Bottom & Top Vignette for Contrast & Focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-2 bg-gradient-to-t from-black/70 via-transparent to-black/35"
        />

        {/* ============ CENTERED HERO CONTENT (COHESIVE EDITORIAL TYPOGRAPHY, NO PILLS) ============ */}
        <Container className="relative z-10 w-full flex-1 flex flex-col items-center justify-center text-center my-auto py-8 sm:py-12">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            {/* 1. Full Name of the Olympiad in Grand Serif Display Typography */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Applied Cognitio <br className="hidden sm:inline" />
              Olympiad Bangladesh
            </h1>

            {/* 2. Official Motto in Single Line (Non-Italic, Harmonious Font) */}
            <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4 w-full">
              <span aria-hidden="true" className="w-6 sm:w-14 h-px bg-gradient-to-r from-transparent to-[#7dc6b2]/60 hidden min-[400px]:inline-block" />
              <p className="font-display text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl lg:text-[2.25rem] font-semibold tracking-tight text-[#b6e2d5] whitespace-nowrap">
                Curiosity Over Memorisation
              </p>
              <span aria-hidden="true" className="w-6 sm:w-14 h-px bg-gradient-to-l from-transparent to-[#7dc6b2]/60 hidden min-[400px]:inline-block" />
            </div>

            {/* 3. Narrative Subtext */}
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-sans font-normal">
              We design national academic Olympiads and learning experiences that reward reasoning, deduction, and deep conceptual understanding: cultivating students who ask better questions.
            </p>

            {/* 4. Action Buttons with Spring & Hover Sheen Animations */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
              {/* Primary Action Button */}
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                <Link
                  href="/olympiads"
                  className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 text-base font-semibold text-slate-950 bg-white hover:bg-slate-50 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.35),0_1px_3px_rgba(0,0,0,0.2)] hover:shadow-[0_10px_32px_rgba(255,255,255,0.25),0_4px_12px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-[#1e5145]/20 to-transparent transition-transform duration-700 ease-out" />
                  <span>Explore Olympiads</span>
                  <ArrowRight className="h-4 w-4 text-[#1e5145] transition-transform duration-200 ease-out group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* Secondary Action Button */}
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                <Link
                  href="/register"
                  className="group relative inline-flex items-center justify-center px-8 py-3.5 sm:py-4 text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 hover:border-white/80 backdrop-blur-md rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_24px_rgba(255,255,255,0.15)] transition-all duration-300 overflow-hidden"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out" />
                  <span>Sign Up</span>
                </Link>
              </motion.div>
            </div>

            {/* Carousel Pagination Dots */}
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 select-none" aria-label="Carousel pagination">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                    current === idx
                      ? "w-8 bg-white shadow-sm"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </Container>

        {/* Carousel Arrow Controls on Edges */}
        <div className="hidden sm:flex pointer-events-none absolute inset-x-4 lg:inset-x-8 top-1/2 -translate-y-1/2 justify-between z-10">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="pointer-events-auto w-11 h-11 rounded-full border border-white/30 bg-black/30 hover:bg-white hover:text-slate-900 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 active:scale-95 cursor-pointer shadow-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="pointer-events-auto w-11 h-11 rounded-full border border-white/30 bg-black/30 hover:bg-white hover:text-slate-900 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 active:scale-95 cursor-pointer shadow-lg"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* ============ DEDICATED NOTICE BAR BOX BELOW THE HERO BANNER ============ */}
      <div className="w-full bg-elevated/95 dark:bg-slate-900 border-b border-border/80 py-3 sm:py-3.5 shadow-2xs">
        <Container>
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Notice Tag (solid accent tag, clean rectangular rounded corners) */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent text-white text-xs font-mono font-bold uppercase tracking-wider shrink-0 shadow-2xs select-none">
              <Bell className="h-3.5 w-3.5 animate-bounce" />
              <span>Notice</span>
            </div>

            {/* Continuous Scrolling Notice Marquee Ticker */}
            <div className="min-w-0 flex-1 overflow-hidden select-none relative">
              {/* Fade masks on left & right of marquee track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-elevated/95 dark:from-slate-900 to-transparent z-2"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-elevated/95 dark:from-slate-900 to-transparent z-2"
              />

              <div className="animate-marquee-left flex items-center gap-10 sm:gap-14 whitespace-nowrap text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 hover:[animation-play-state:paused] cursor-default py-0.5 shrink-0">
                {[...NOTICES, ...NOTICES, ...NOTICES, ...NOTICES].map((notice, idx) => (
                  <div key={idx} className="inline-flex items-center gap-3 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span>{notice}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* View All Notices Link */}
            <Link
              href="/olympiads"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent hover:text-accent-strong transition-colors shrink-0 pl-3 border-l border-border/80 select-none"
            >
              <span>View All</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
