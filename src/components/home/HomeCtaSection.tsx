"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function HomeCtaSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-background overflow-hidden">
      <Container>
        <Reveal scale={0.98}>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-14 lg:p-16 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)] text-center max-w-5xl mx-auto">
            {/* Subtle top accent rule */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#1e5145] to-transparent"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-5">
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gradient-to-r from-transparent to-[#1e5145]/45"
                />
                <p className="font-display text-sm sm:text-base font-medium tracking-wide text-[#1e5145]">
                  Curiosity Over Memorisation
                </p>
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gradient-to-l from-transparent to-[#1e5145]/45"
                />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                Ready to compete on how you think?
              </h2>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Join students across all 64 districts of Bangladesh who are stepping beyond rote memorisation to test their reasoning and problem-solving.
              </p>

              {/* Tactile CTA buttons */}
              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div
                  whileHover={{ y: -2.5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/register"
                    className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 text-sm sm:text-base font-semibold text-white bg-[#163c34] hover:bg-[#1e5145] rounded-full shadow-[0_8px_24px_rgba(22,60,52,0.24)] transition-all duration-300 overflow-hidden"
                  >
                    <span>Sign Up for Free</span>
                    <ArrowRight className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ y: -2.5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/olympiads"
                    className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-sm sm:text-base font-semibold text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-300 hover:border-[#1e5145] rounded-full transition-all duration-300"
                  >
                    <span>Explore Olympiads</span>
                  </Link>
                </motion.div>
              </div>

              {/* Quiet trust strip */}
              <div className="mt-10 pt-7 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#1e5145]" />
                  <span>Free student account</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#1e5145]" />
                  <span>English &amp; Bangla papers</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#1e5145]" />
                  <span>QR-verifiable certificates</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
