"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User } from "lucide-react";
import { registerSchema } from "@/lib/auth/validation";
import { registerAction } from "@/lib/auth/actions";
import { FormField, fieldClasses } from "@/components/ui/FormField";
import {
  AuthErrorBanner,
  AuthPasswordInput,
  AuthPrimaryButton,
  AuthSuccessBox,
} from "@/components/auth/AuthFieldPrimitives";
import { cn } from "@/lib/utils";
import type { z } from "zod";

type Values = z.infer<typeof registerSchema>;

export function RegisterForm({ returnTo }: { returnTo?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: Values) => {
    setServerError(null);
    const result = await registerAction(values);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    if (returnTo?.startsWith("/")) {
      router.push(`/login?returnTo=${encodeURIComponent(returnTo)}`);
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AuthSuccessBox
        title="Check your email"
        description="If that address isn't already registered, we've sent a verification link to confirm your ACOB account."
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      <FormField
        label="Full name"
        htmlFor="fullName"
        error={errors.fullName?.message}
      >
        <div className="relative">
          <User
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            id="fullName"
            placeholder="Your full name"
            className={cn(fieldClasses, "pl-10")}
            autoComplete="name"
            {...register("fullName")}
          />
        </div>
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={cn(fieldClasses, "pl-10")}
            autoComplete="email"
            {...register("email")}
          />
        </div>
      </FormField>

      <FormField
        label="Password"
        htmlFor="password"
        error={errors.password?.message}
      >
        <AuthPasswordInput
          id="password"
          placeholder="Create a strong password"
          autoComplete="new-password"
          {...register("password")}
        />
        {!errors.password?.message ? (
          <p className="text-[11px] text-slate-500">
            Must be at least 10 characters.
          </p>
        ) : null}
      </FormField>

      {serverError ? <AuthErrorBanner message={serverError} /> : null}

      <AuthPrimaryButton
        isSubmitting={isSubmitting}
        idleLabel="Create account"
        loadingLabel="Creating account…"
      />
    </form>
  );
}
