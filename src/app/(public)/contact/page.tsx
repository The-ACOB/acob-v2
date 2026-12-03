import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  BookOpen,
  Users,
  Mic,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch with Applied Cognitio Olympiad Bangladesh. Inquiries on competitions, campus ambassadors, partnerships, and media.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. CINEMATIC HERO SECTION
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Dynamic communication & collaboration background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/contact-hero.jpg"
            alt="Applied Cognitio Olympiad team communication and outreach"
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
              Get in touch with ACOB.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              Have questions about an upcoming Olympiad, campus ambassadorships,
              academic partnerships, or media inquiries? Our team is always here to connect.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. CONTACT FORM & DIRECT DETAILS
      ========================================================= */}
      <section id="message-form" className="relative py-20 sm:py-28 bg-white scroll-mt-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Direct Contact Info & Quick Navigation */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="rounded-3xl border border-slate-200/90 bg-slate-50/60 p-8 sm:p-9 shadow-xs">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Direct Contact
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Reach our organizing teams directly through the following channels:
                  </p>

                  <div className="mt-8 space-y-6">
                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-[#163c34] border border-emerald-300/40">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                          Official Email
                        </p>
                        <a
                          href="mailto:reachappliedcognitio@gmail.com"
                          className="mt-1 block text-sm sm:text-base font-semibold text-slate-900 hover:text-accent transition-colors break-all"
                        >
                          reachappliedcognitio@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-700 border border-blue-300/40">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                          Headquarters
                        </p>
                        <p className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                          Dhaka, Bangladesh
                        </p>
                      </div>
                    </div>

                    {/* Response Time */}
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-700 border border-purple-300/40">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                          Typical Response
                        </p>
                        <p className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                          Within 24 to 48 hours
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Quick Navigation Help Cards */}
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 space-y-4">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Looking for something specific?
                  </h3>

                  <div className="space-y-3 pt-2">
                    <Link
                      href="/resources"
                      className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/50 p-4 hover:border-accent hover:bg-white hover:shadow-xs transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium text-slate-800">
                          Syllabus & Past Papers
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-accent transition-colors" />
                    </Link>

                    <Link
                      href="/ambassadors"
                      className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/50 p-4 hover:border-accent hover:bg-white hover:shadow-xs transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Users className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium text-slate-800">
                          Campus Ambassador Program
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-accent transition-colors" />
                    </Link>

                    <Link
                      href="/podcasts"
                      className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/50 p-4 hover:border-accent hover:bg-white hover:shadow-xs transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Mic className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium text-slate-800">
                          Inside Excellence Podcast
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-accent transition-colors" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.15}>
                <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-xl shadow-slate-900/5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Send us a message
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 mb-8">
                    Fill out the form below and our team will get back to you promptly.
                  </p>

                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
