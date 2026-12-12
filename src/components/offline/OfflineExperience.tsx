"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    index: "01",
    title: "Check your signal",
    copy: "Ensure Wi-Fi or mobile data is active and Airplane Mode is switched off.",
  },
  {
    index: "02",
    title: "Reconnect automatically",
    copy: "Tap Try again above, or simply wait—this page detects when your internet returns.",
  },
  {
    index: "03",
    title: "Nothing is lost",
    copy: "Your ACOB registrations, results, and certificates stay safely stored on our servers.",
  },
];

export function OfflineExperience({
  isOverlay = false,
  onRetrySuccess,
  onDismiss,
}: {
  isOverlay?: boolean;
  onRetrySuccess?: () => void;
  onDismiss?: () => void;
}) {
  const [checking, setChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [reconnected, setReconnected] = useState(false);

  const checkConnection = useCallback(async () => {
    setChecking(true);
    setStatusMessage("Checking connection…");

    try {
      const response = await fetch(
        `/favicon_io/favicon-32x32.png?ping=${Date.now()}`,
        {
          method: "HEAD",
          cache: "no-store",
        },
      );

      if (response.ok) {
        setReconnected(true);
        setStatusMessage("Connection restored. Reloading page…");
        if (onRetrySuccess) {
          onRetrySuccess();
        } else {
          window.location.reload();
        }
        return;
      }
    } catch {
      // Still offline
    }

    setReconnected(false);
    setStatusMessage("Still offline. Please check your network and try again.");
    setChecking(false);
  }, [onRetrySuccess]);

  useEffect(() => {
    const handleOnline = () => {
      void checkConnection();
    };
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [checkConnection]);

  const year = new Date().getFullYear();

  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col bg-[#f3f4f1] text-primary",
        isOverlay && "fixed inset-0 z-[120] overflow-y-auto",
      )}
    >
      {/* Matching frosted public header */}
      <header className="sticky top-0 z-20 w-full border-b border-border/70 bg-[#f3f4f1]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo
            href={isOverlay ? null : "/"}
            priority
            className="h-11 shrink-0 sm:h-12"
          />

          <div
            role="status"
            aria-live="polite"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
              reconnected
                ? "border-emerald-200 bg-emerald-50 text-[#1e5145]"
                : "border-amber-200/90 bg-amber-50/90 text-amber-900",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 rounded-full",
                reconnected ? "bg-[#1e5145]" : "bg-[#c84a31] animate-pulse",
              )}
            />
            <span>{reconnected ? "Back online" : "Offline"}</span>
          </div>
        </div>
      </header>

      {/* Full-bleed edge-to-edge Hero matching homepage HeroSection (no box) */}
      <section className="relative flex w-full flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0c241e] via-[#163c34] to-[#0a1d18] px-6 py-20 text-center text-white sm:py-24 lg:py-28">
        {/* Soft vignette & radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(125,198,178,0.14),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25"
        />

        {/* Subtle full-bleed orbital rings echoing ACOB visual language */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-15 sm:h-[820px] sm:w-[820px]"
          fill="none"
        >
          <circle
            cx="400"
            cy="400"
            r="340"
            stroke="#7dc6b2"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="400" cy="400" r="245" stroke="#7dc6b2" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#b6e2d5] backdrop-blur-md">
            {reconnected ? (
              <Wifi className="h-6 w-6" />
            ) : (
              <WifiOff className="h-6 w-6" />
            )}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            {reconnected ? "Connection Restored" : "You’re Currently Offline"}
          </h1>

          {/* Official motto hairline divider matching HeroSection */}
          <div className="mt-5 flex w-full items-center justify-center gap-3 sm:mt-6 sm:gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-gradient-to-r from-transparent to-[#7dc6b2]/60 min-[400px]:inline-block sm:w-14"
            />
            <p className="font-display text-lg font-semibold tracking-tight text-[#b6e2d5] sm:text-2xl">
              Curiosity Over Memorisation
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-gradient-to-l from-transparent to-[#7dc6b2]/60 min-[400px]:inline-block sm:w-14"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            {reconnected
              ? "Your internet connection is active again. Reloading Applied Cognitio Olympiad Bangladesh now."
              : "Applied Cognitio Olympiad Bangladesh needs an active internet connection to load live Olympiads, results, and your participant portal."}
          </p>

          {/* Hero-matched tactile pill CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => void checkConnection()}
              disabled={checking}
              className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-60 sm:text-base cursor-pointer"
            >
              <RefreshCw
                className={cn("h-4 w-4 text-[#1e5145]", checking && "animate-spin")}
              />
              <span>{checking ? "Checking…" : "Try again"}</span>
            </button>

            {isOverlay && onDismiss ? (
              <button
                type="button"
                onClick={onDismiss}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/80 hover:bg-white/20 sm:text-base cursor-pointer"
              >
                <span>Continue viewing page</span>
              </button>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/80 hover:bg-white/20 sm:text-base"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to home</span>
              </Link>
            )}
          </div>

          {statusMessage ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-6 font-mono text-xs tracking-wide text-[#b6e2d5]"
            >
              {statusMessage}
            </p>
          ) : null}
        </div>
      </section>

      {/* Open, unboxed editorial guidance strip on warm paper canvas */}
      <section className="w-full border-t border-border bg-[#f3f4f1] px-6 py-12 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
          {STEPS.map((step) => (
            <div key={step.index} className="border-l-2 border-[#1e5145]/35 pl-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1e5145]">
                {step.index}
              </span>
              <h2 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900">
                {step.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet matching footer strip */}
      <footer className="border-t border-[#1e5145] bg-[#163c34] px-6 py-5 text-xs text-white/80 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© 2025–{year} Applied Cognitio Olympiad Bangladesh</p>
          <p className="font-mono uppercase tracking-[0.14em] text-white/75">
            Dhaka, Bangladesh
          </p>
        </div>
      </footer>
    </div>
  );
}
