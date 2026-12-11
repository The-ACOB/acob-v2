import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function AuthCard({
  eyebrow,
  title,
  description,
  mode,
  returnTo,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  mode?: "login" | "register";
  returnTo?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const query = returnTo?.startsWith("/")
    ? `?returnTo=${encodeURIComponent(returnTo)}`
    : "";

  return (
    <div className="field-enter">
      {/* Segmented pill switcher for login & signup */}
      {mode ? (
        <div
          role="navigation"
          aria-label="Account mode"
          className="mb-7 inline-flex w-full rounded-full border border-slate-200/90 bg-[#f3f4f1] p-1"
        >
          <Link
            href={`/login${query}`}
            className={cn(
              "flex-1 rounded-full py-2 text-center text-xs font-semibold tracking-tight transition-all duration-200",
              mode === "login"
                ? "bg-white text-[#163c34] shadow-xs ring-1 ring-slate-200/70"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            Sign in
          </Link>
          <Link
            href={`/register${query}`}
            className={cn(
              "flex-1 rounded-full py-2 text-center text-xs font-semibold tracking-tight transition-all duration-200",
              mode === "register"
                ? "bg-white text-[#163c34] shadow-xs ring-1 ring-slate-200/70"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            Create account
          </Link>
        </div>
      ) : null}

      {/* Emerald editorial eyebrow matching HomeCtaSection */}
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-[#1e5145] to-[#1e5145]/25"
        />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1e5145]">
          {eyebrow}
        </span>
      </div>

      <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-[1.15]">
        {title}
      </h1>

      {description ? (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      ) : null}

      <div className="mt-7">{children}</div>

      {footer ? (
        <div className="mt-7 border-t border-slate-200/80 pt-5 text-sm text-slate-600">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
