"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const PREMADE_FAQS = [
  {
    index: "01",
    question: "Who is eligible to participate in ACOB Olympiads?",
    answer:
      "ACOB Olympiads are open to students from Class 3 through 12 across both National Curriculum (Bangla and English Version) and International Curriculum (English Medium: O/A Levels). Each Olympiad specifies its eligible grade band.",
  },
  {
    index: "02",
    question: "How are ACOB questions different from board exam questions?",
    answer:
      "Board exams mostly test formula memorisation and predictable question types. ACOB problems are original challenges designed to test reasoning, deduction, and creative problem solving.",
  },
  {
    index: "03",
    question: "How are certificates and national ranks verified?",
    answer:
      "Every certificate issued by ACOB includes a unique verification code and QR code. Schools, universities, and institutions can verify any certificate directly on our verification page.",
  },
  {
    index: "04",
    question: "What registration methods and payment options are supported?",
    answer:
      "Participants can register online with a free ACOB account. Most seasonal rounds are completely free, and for paid tracks we support bKash and local mobile financial services.",
  },
  {
    index: "05",
    question: "Can students participate from outside Dhaka?",
    answer:
      "Yes. Online Olympiads and preliminary qualifier rounds can be taken from anywhere in Bangladesh with an internet connection.",
  },
];

export function FaqAiSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative py-20 sm:py-28 bg-background border-b border-border/80 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Column: Heading + Direct Actions */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary leading-[1.12]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed">
              Everything you need to know about eligibility, question format, registration, and certificate verification.
            </p>

            {/* Support Box */}
            <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)]">
              <p className="font-display text-lg font-bold text-primary">
                Have a question not covered here?
              </p>
              <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                Reach out to our support desk directly or verify an issued ACOB certificate online.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-strong px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  <span>Contact our team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-background hover:border-accent hover:text-accent px-4 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors"
                >
                  <span>Verify certificate</span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean Ruled Editorial Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white divide-y divide-border/80 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.07)] overflow-hidden">
              {PREMADE_FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${faq.index}`;

                return (
                  <div
                    key={faq.question}
                    className={`transition-colors duration-200 ${
                      isOpen ? "bg-accent-soft/40" : "bg-white hover:bg-slate-50/70"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`font-mono text-xs font-bold mt-1.5 tabular-nums transition-colors ${
                            isOpen ? "text-accent" : "text-muted"
                          }`}
                        >
                          {faq.index}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-primary tracking-tight leading-snug">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-accent bg-accent text-white"
                            : "border-border text-secondary"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0">
                            <div className="ml-8 border-l-2 border-accent pl-4 text-sm sm:text-base leading-relaxed text-secondary">
                              {faq.answer}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
