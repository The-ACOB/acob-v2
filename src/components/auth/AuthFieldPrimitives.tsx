"use client";

import { forwardRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { fieldClasses } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";

export const AuthPasswordInput = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(function AuthPasswordInput({ className, ...props }, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Lock
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      />
      <input
        ref={ref}
        type={visible ? "text" : "password"}
        className={cn(fieldClasses, "pl-10 pr-11", className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
});

export function AuthPrimaryButton({
  isSubmitting,
  idleLabel,
  loadingLabel,
  className,
}: {
  isSubmitting: boolean;
  idleLabel: string;
  loadingLabel: string;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={cn(
        "group relative mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#163c34] px-6 py-3.5 text-sm font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(22,60,52,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e5145] hover:shadow-[0_12px_28px_rgba(22,60,52,0.28)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-55 cursor-pointer overflow-hidden",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      {isSubmitting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          <span>{idleLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </>
      )}
    </button>
  );
}

export function AuthErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50/85 px-4 py-3 text-xs font-medium leading-relaxed text-red-800"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
      <span>{message}</span>
    </div>
  );
}

export function AuthSuccessBox({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-emerald-200/90 bg-emerald-50/55 p-6 sm:p-7">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-200 bg-white text-[#1e5145] shadow-2xs">
        <CheckCircle2 className="h-5 w-5" />
      </div>
      <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
