import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Users,
  FileText,
  Building2,
  School,
  GraduationCap,
  MapPin,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  BrainCircuit,
  Megaphone,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AmbassadorForm } from "@/components/ambassadors/AmbassadorForm";

export const metadata: Metadata = {
  alternates: { canonical: "/ambassadors" },
  title: "Ambassadors",
  description:
    "Become an ACOB Campus Ambassador. Represent the Applied Cognitio Olympiad at your school or college, gain leadership experience, and earn verified credentials.",
};

const ROLES = [
  {
    num: "01",
    title: "Spread the word",
    description:
      "Tell your classmates and teachers about ACOB. Share updates in your school clubs or social groups to get people excited about reasoning and math.",
    icon: Megaphone,
    accent: "bg-amber-500/10 text-amber-800 border-amber-300/40",
  },
  {
    num: "02",
    title: "Help friends register",
    description:
      "Be the helpful friend on campus when people want to sign up, need past papers, or ask how the Olympiad rounds work.",
    icon: HelpCircle,
    accent: "bg-emerald-500/10 text-emerald-800 border-emerald-300/40",
  },
  {
    num: "03",
    title: "Be the campus voice",
    description:
      "Tell our team what students at your institution need, share feedback, and suggest new ideas directly to the organizing board.",
    icon: MessageCircle,
    accent: "bg-blue-500/10 text-blue-800 border-blue-300/40",
  },
  {
    num: "04",
    title: "Host study hangouts",
    description:
      "Get a few friends together to tackle past papers, solve logic puzzles, and have fun discussing tough problems without any pressure.",
    icon: BrainCircuit,
    accent: "bg-purple-500/10 text-purple-800 border-purple-300/40",
  },
];

const COHORTS = [
  {
    title: "School Ambassadors",
    badge: "Class 8 to 10",
    description:
      "Junior and secondary students who want to bring exciting logic challenges and problem-solving culture to their school.",
    icon: School,
  },
  {
    title: "College Ambassadors",
    badge: "Class 11, 12 / HSC & A-Levels",
    description:
      "Higher secondary leaders who coordinate campus participation, guide younger students, and represent their college.",
    icon: GraduationCap,
  },
  {
    title: "University Leads",
    badge: "Undergraduates",
    description:
      "Passionate university students who mentor regional school participants and help run campus outreach across Bangladesh.",
    icon: MapPin,
  },
];

const STEPS = [
  {
    step: "1",
    title: "Fill out the quick form",
    desc: "Takes 2 minutes. Enter your name, school or college, and why you want to represent ACOB.",
  },
  {
    step: "2",
    title: "Quick chat on WhatsApp",
    desc: "A friendly student team member will text you to welcome you, answer questions, and set up your profile.",
  },
  {
    step: "3",
    title: "Get your kit & start",
    desc: "Receive your official appointment letter, digital badge, and welcome pack to share with friends.",
  },
];

export default function AmbassadorsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. CINEMATIC HERO SECTION
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Dynamic student collaboration photography */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ambassadors-hero-campus.jpg"
            alt="Students collaborating and demonstrating campus leadership"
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
              Represent ACOB where you already are.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              Connect your classmates to the Olympiad, earn official leadership credentials, and help build a culture of genuine curiosity and reasoning.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#apply-form"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-[#163c34] hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Register as an Ambassador</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#perks"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-sm font-semibold text-white hover:bg-white/15 transition-all backdrop-blur-xs hover:-translate-y-0.5"
              >
                <span>See What You Get</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. WHY BECOME AN AMBASSADOR (FRESH EDITORIAL SPLIT LAYOUT)
      ========================================================= */}
      <section id="perks" className="relative py-20 sm:py-28 bg-white border-b border-border/80 scroll-mt-24">
        <Container>
          <Reveal className="max-w-3xl mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              Why become an ACOB Ambassador?
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              More than a title. You gain real experience, verified credentials, and a national network of students who love problem-solving.
            </p>
          </Reveal>

          {/* Fresh Editorial Split Layout (Not a generic 4-box bento grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Flagship Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#163c34] to-[#0c241e] text-white p-8 sm:p-10 shadow-xl shadow-slate-900/10">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-emerald-400">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="mt-7 font-display text-2xl sm:text-3xl font-bold leading-snug">
                  Official Leadership Certificate & Badge
                </h3>
                <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed">
                  Every active ambassador receives an authentic ACOB Campus Ambassador certificate, QR-verifiable digital credential, and an appointment letter signed by the ACOB Directorate.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 space-y-3 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Permanent verification link for your CV & LinkedIn</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Recognized by student clubs & academic organizations</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Signed by the Academic Executive Board</span>
                </div>
              </div>
            </div>

            {/* Right Stack of 3 Distinct Value Cards */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              {/* Card 1 */}
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/60 p-7 sm:p-8 hover:bg-white hover:border-[#163c34]/40 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-[#163c34] border border-emerald-300/40">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-slate-900">
                      Direct Mentorship & Scholar Network
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Connect directly with previous national Olympiad winners, university researchers, and fellow campus leaders across Bangladesh.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/60 p-7 sm:p-8 hover:bg-white hover:border-[#163c34]/40 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-700 border border-blue-300/40">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-slate-900">
                      Letters of Recommendation
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Standout ambassadors receive personalized letters of recommendation from ACOB leadership to support university applications and scholarships.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/60 p-7 sm:p-8 hover:bg-white hover:border-[#163c34]/40 hover:shadow-md transition-all">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-700 border border-purple-300/40">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-slate-900">
                      Campus Leadership & Event Access
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Lead official ACOB awareness desks at your school or college, get priority access to events, and join exclusive roundtables.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          3. WHAT YOU WILL ACTUALLY DO (FRIENDLY 4-POINT LIST)
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-slate-50/70 border-b border-border/80">
        <Container>
          <Reveal className="max-w-2xl mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              What you will actually do.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Simple, fun, and impactful things you can easily do alongside your daily classes and study routines.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {ROLES.map((r, idx) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.num} delay={idx * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 transition-all duration-300 hover:border-accent hover:shadow-[0_16px_40px_-12px_rgba(22,60,52,0.12)] hover:-translate-y-1">
                    <div>
                      <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${r.accent}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-accent transition-colors">
                          Role {r.num}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                        {r.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                        {r.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================
          4. WHO CAN JOIN (COHORTS)
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white border-b border-border/80">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Who can join?
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Any student in Bangladesh who loves logic, thinking, and wants to represent their campus.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
            {COHORTS.map((c, idx) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={idx * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/50 p-8 transition-all duration-300 hover:bg-white hover:border-accent hover:shadow-[0_16px_36px_-12px_rgba(22,60,52,0.12)] hover:-translate-y-1">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-xs">
                        <Icon className="h-6 w-6" />
                      </span>

                      <span className="mt-5 inline-block rounded-full bg-slate-200/70 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700">
                        {c.badge}
                      </span>

                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-accent transition-colors">
                        {c.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                        {c.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================
          5. HOW TO JOIN (3 SIMPLE STEPS)
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-slate-50/70 border-b border-border/80">
        <Container>
          <Reveal className="max-w-2xl mx-auto text-center mb-14 sm:mb-18">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              How to join in 3 easy steps.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              No complicated interviews or tests. Just tell us about yourself.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
            {STEPS.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.08} className="h-full">
                <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs hover:border-accent hover:shadow-md transition-all">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/10 text-accent font-mono text-lg font-bold border border-emerald-300/40">
                    {s.step}
                  </span>
                  <h3 className="mt-5 font-display text-lg sm:text-xl font-bold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* =========================================================
          6. REGISTRATION FORM (REPLACING OLD GENERIC CTA)
      ========================================================= */}
      <section id="apply-form" className="relative py-20 sm:py-28 bg-white scroll-mt-20">
        <Container>
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
                Ready to represent ACOB?
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
                Send in your details below. We review applications regularly and will text you on WhatsApp to get you set up.
              </p>
            </div>

            <AmbassadorForm />
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
