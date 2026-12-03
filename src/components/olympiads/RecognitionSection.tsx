"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Trophy,
  Medal,
  Award,
  FileCheck2,
  X,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";

type PodiumTier = {
  rankLabel: string;
  tierName: string;
  standing: string;
  perks: string;
  mockupUrl: string;
  badgeBg: string;
  icon: typeof Trophy;
};

const PODIUM_TIERS: PodiumTier[] = [
  {
    rankLabel: "Rank 1st",
    tierName: "Prime Distinction",
    standing: "National 1st Place",
    perks: "Prime Distinction Grand Trophy, Gold Verification Crest, and Academic Recommendation Letter.",
    mockupUrl: "/certificates/1.-Prime-mockup.jpg",
    badgeBg: "bg-amber-500/10 text-amber-700 border-amber-300/60",
    icon: Trophy,
  },
  {
    rankLabel: "Rank 2nd",
    tierName: "Elite Distinction",
    standing: "National 2nd Place",
    perks: "Elite Silver Distinction Certificate, Signed ACOB Letter, and National Merit Honor.",
    mockupUrl: "/certificates/2.-Elite-mockup.jpg",
    badgeBg: "bg-slate-200/70 text-slate-700 border-slate-300",
    icon: Medal,
  },
  {
    rankLabel: "Rank 3rd",
    tierName: "Merit Distinction",
    standing: "National 3rd Place",
    perks: "Merit Bronze Distinction Certificate, Signed ACOB Letter, and Subject Honors.",
    mockupUrl: "/certificates/2.-Merit-mockup.jpg",
    badgeBg: "bg-amber-700/10 text-amber-800 border-amber-600/30",
    icon: Medal,
  },
];

export function RecognitionSection() {
  const [modalTier, setModalTier] = useState<PodiumTier | null>(null);

  const handleCloseModal = useCallback(() => {
    setModalTier(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
    };
    if (modalTier) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalTier, handleCloseModal]);

  return (
    <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 bg-slate-50/70 border-b border-border/80 scroll-mt-24">
      <Container>
        {/* Section Header with Generous Clearance */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-18">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
            Recognition, by how well you reasoned.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Every distinction awarded by ACOB reflects true conceptual mastery,
            deduction, and problem-solving ability.
          </p>
        </div>

        {/* 1. TOP PODIUM: 3 SHOWCASE CARDS (PRIME, ELITE, MERIT) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 items-stretch">
          {PODIUM_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <article
                key={tier.tierName}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-accent hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-12px_rgba(22,60,52,0.14)]"
              >
                <div>
                  {/* Certificate Mockup Visual */}
                  <div
                    onClick={() => setModalTier(tier)}
                    className="relative aspect-[16/11] w-full overflow-hidden bg-slate-950 cursor-zoom-in"
                  >
                    <Image
                      src={tier.mockupUrl}
                      alt={`${tier.tierName} official certificate mockup`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top Floating Badge */}
                    <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/20">
                      <Icon className="h-3.5 w-3.5 text-amber-400" />
                      <span>{tier.rankLabel}</span>
                    </div>

                    {/* Subtle Expand Indicator on Hover */}
                    <div className="absolute bottom-3 right-3 z-10 rounded-xl bg-slate-950/70 p-2 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-7 sm:p-8">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                      {tier.standing}
                    </p>

                    <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                      {tier.tierName}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {tier.perks}
                    </p>
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="px-7 sm:px-8 pb-7 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold pt-4">
                    <ShieldCheck className="h-4 w-4" />
                    <span>QR-Verifiable</span>
                  </span>
                  <span className="pt-4 text-slate-400">ACOB Official</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2. BOTTOM HONORS STRIP (HONOURABLE MENTION & PARTICIPATION) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Honourable Mention Card */}
          <div className="group rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-800 border border-emerald-300/50">
                <Award className="h-3.5 w-3.5" />
                <span>Ranks 4th – 10th</span>
              </span>
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest font-semibold">
                Top 10 Finalists
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors">
              Honourable Mention
            </h3>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              Awarded to the top 10 national performers demonstrating outstanding
              analytical ability. Includes official certificate of distinction and
              signed academic appreciation letter.
            </p>
          </div>

          {/* Participation Distinction Card */}
          <div className="group rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700 border border-slate-200">
                <FileCheck2 className="h-3.5 w-3.5" />
                <span>All Participants</span>
              </span>
              <span className="font-mono text-xs text-slate-400 uppercase tracking-widest font-semibold">
                Official Credential
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors">
              Participation Distinction
            </h3>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              Every participant who attempts the Olympiad receives an authentic,
              signed appreciation letter from ACOB and a permanent QR-verifiable
              digital credential.
            </p>
          </div>
        </div>
      </Container>

      {/* FULL-SCREEN HIGH RESOLUTION LIGHTBOX MODAL */}
      <AnimatePresence>
        {modalTier && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 sm:p-6 backdrop-blur-md"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-5xl w-full overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl flex flex-col"
            >
              {/* Close Button */}
              <div className="absolute top-4 right-4 z-20">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-full bg-slate-950/80 p-2.5 text-white hover:bg-slate-900 transition-colors backdrop-blur-md border border-white/20"
                  aria-label="Close mockup preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Image */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-950">
                <Image
                  src={modalTier.mockupUrl}
                  alt={`${modalTier.tierName} full certificate mockup`}
                  fill
                  sizes="100vw"
                  className="object-contain object-center"
                />
              </div>

              {/* Caption */}
              <div className="border-t border-white/10 bg-slate-950 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-300">
                <span className="font-display font-semibold text-white">
                  {modalTier.tierName} &middot; {modalTier.standing}
                </span>
                <span className="font-mono text-emerald-400 font-semibold">
                  QR-Verifiable Digital Credential &middot; Official Archive
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
