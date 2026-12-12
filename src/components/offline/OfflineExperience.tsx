"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const TIPS = [
  "Check that Wi-Fi or mobile data is turned on.",
  "Make sure Airplane Mode is disabled on your device.",
  "Reconnect and tap Try again to resume right where you left off.",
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
      const response = await fetch(`/favicon_io/favicon-32x32.png?ping=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
      });

      if (response.ok) {
        setReconnected(true);
        setStatusMessage("Connection restored. Loading page…");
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
      {/* Matching frosted header bar */}
      <header className="sticky top-0 z-10 w-full border-b border-border/70 bg-[#f3f4f1]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo href={isOverlay ? null : "/"} priority className="h-11 shrink-0 sm:h-12" />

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

      {/* Main split editorial card matching homepage & auth design */}
      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="relative w-full max-w-[960px] overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-16px_rgba(15,23,42,0.12)]">
          {/* Signature top emerald accent hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-[#1e5145] to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Brand forest-green panel */}
            <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c241e] via-[#163c34] to-[#0a1d18] p-7 text-white sm:p-9 lg:col-span-5 lg:p-10">
              {/* Subtle geometric rings echo AmbientBackground */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-20"
                fill="none"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="140"
                  stroke="#7dc6b2"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />
                <circle cx="180" cy="180" r="92" stroke="#7dc6b2" strokeWidth="1" />
              </svg>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#7dc6b2]/35 bg-white/10 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#b6e2d5]">
                  Curiosity Over Memorisation
                </span>

                <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#b6e2d5]">
                  {reconnected ? (
                    <Wifi className="h-5 w-5" />
                  ) : (
                    <WifiOff className="h-5 w-5" />
                  )}
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold leading-[1.16] tracking-tight text-white sm:text-3xl">
                  {reconnected
                    ? "Your connection is back."
                    : "No internet connection right now."}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                  Applied Cognitio Olympiad Bangladesh needs an active network connection to load live Olympiads, results, and your dashboard.
                </p>
              </div>

              <div className="relative z-10 mt-8 hidden rounded-2xl border border-white/15 bg-white/[0.07] p-5 lg:block">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9fd4c4]">
                  Quick checklist
                </p>
                <ul className="mt-3 space-y-2.5">
                  {TIPS.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7dc6b2]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Status & Recovery Panel */}
            <div className="flex flex-col justify-center bg-white p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-gradient-to-r from-[#1e5145] to-[#1e5145]/25"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1e5145]">
                  Network Status
                </span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-3xl">
                {reconnected ? "Connection restored" : "You’re offline"}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {reconnected
                  ? "We detected an active internet connection again. Reloading your page now."
                  : "It looks like your device lost its connection to the internet. Any unsaved actions will resume once you’re back online."}
              </p>

              {/* Status inset card */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#f3f4f1]/75 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    Connection
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-semibold",
                      reconnected ? "text-[#1e5145]" : "text-slate-700",
                    )}
                  >
                    {reconnected ? (
                      <Wifi className="h-3.5 w-3.5 text-[#1e5145]" />
                    ) : (
                      <WifiOff className="h-3.5 w-3.5 text-[#c84a31]" />
                    )}
                    {reconnected ? "Connected" : "Disconnected"}
                  </span>
                </div>
                {statusMessage ? (
                  <p className="mt-2 border-t border-slate-200/80 pt-2 text-xs text-slate-600">
                    {statusMessage}
                  </p>
                ) : null}
              </div>

              {/* Mobile checklist */}
              <ul className="mt-5 space-y-2 lg:hidden">
                {TIPS.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1e5145]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>

              {/* Tactile pill CTAs matching HomeCtaSection */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => void checkConnection()}
                  disabled={checking}
                  className="group relative inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163c34] px-7 py-3.5 text-sm font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(22,60,52,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e5145] disabled:pointer-events-none disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  <RefreshCw
                    className={cn("h-4 w-4", checking && "animate-spin")}
                  />
                  <span>{checking ? "Checking…" : "Try again"}</span>
                </button>

                {isOverlay && onDismiss ? (
                  <button
                    type="button"
                    onClick={onDismiss}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e5145] hover:text-[#1e5145] sm:w-auto cursor-pointer"
                  >
                    <span>Continue viewing page</span>
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#1e5145] hover:text-[#1e5145] sm:w-auto"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to home</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="px-4 pb-6 pt-1 text-center text-xs text-muted">
        © {year} Applied Cognitio Olympiad Bangladesh · Dhaka, Bangladesh
      </footer>
    </div>
  );
}
