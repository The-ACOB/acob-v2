import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    text: "Free participant account & Olympiad portal",
  },
  {
    icon: BookOpen,
    text: "English & Bangla papers with study archives",
  },
  {
    icon: ShieldCheck,
    text: "QR-verifiable national & distinction certificates",
  },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <div className="auth-shell flex min-h-dvh flex-col">
      {/* Matching frosted public header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo priority className="h-11 shrink-0 sm:h-12" />

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/olympiads"
              className="hidden sm:inline-flex text-xs font-medium text-secondary hover:text-accent transition-colors"
            >
              Explore Olympiads
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/90 bg-gradient-to-b from-white via-white to-slate-50/90 px-4 py-1.5 text-xs font-semibold tracking-tight text-primary shadow-[0_2px_5px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,1)] hover:border-accent/50 hover:text-accent transition-all duration-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main split editorial card matching homepage surface language */}
      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="relative w-full max-w-[1040px] overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-16px_rgba(15,23,42,0.12)]">
          {/* Signature top emerald accent hairline from homepage cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-[#1e5145] to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Brand Panel (visible on desktop) */}
            <aside className="relative hidden lg:col-span-5 lg:flex flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white">
              <Image
                src="/images/O10 · Participant focused on difficult question.png"
                alt="ACOB participant engaged in solving Olympiad problems"
                fill
                priority
                sizes="420px"
                className="object-cover object-center select-none"
              />

              {/* Deep Brand Theme Green Tints matching HeroSection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0c241e]/94 via-[#163c34]/86 to-[#0a1d18]/94"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#7dc6b2]/35 bg-white/10 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#b6e2d5] backdrop-blur-md">
                  Curiosity Over Memorisation
                </span>

                <h2 className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white">
                  Compete on how you think, not what you memorised.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
                  Join students across all 64 districts of Bangladesh in national academic Olympiads built around reasoning, deduction, and real understanding.
                </p>
              </div>

              <div className="relative z-10 mt-10 rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9fd4c4]">
                  With your ACOB account
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#7dc6b2]" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Form Panel */}
            <div className="lg:col-span-7 flex flex-col justify-center bg-white p-6 sm:p-10 lg:p-12">
              <div className="mx-auto w-full max-w-[420px]">{children}</div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet contextual footer */}
      <footer className="pb-6 pt-1 text-center text-xs text-muted px-4">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {year} Applied Cognitio Olympiad Bangladesh</p>
          <div className="flex items-center gap-4">
            <Link
              href="/verify"
              className="hover:text-accent transition-colors"
            >
              Verify Certificate
            </Link>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <Link
              href="/contact"
              className="hover:text-accent transition-colors"
            >
              Contact Desk
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
