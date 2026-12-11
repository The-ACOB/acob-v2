"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { loginSchema } from "@/lib/auth/validation";
import { loginAction } from "@/lib/auth/actions";
import { FormField, fieldClasses } from "@/components/ui/FormField";
import {
  AuthErrorBanner,
  AuthPasswordInput,
  AuthPrimaryButton,
} from "@/components/auth/AuthFieldPrimitives";
import { cn } from "@/lib/utils";
import type { z } from "zod";

type Values = z.infer<typeof loginSchema>;

export function LoginForm({ returnTo }: { returnTo?: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: Values) => {
    setServerError(null);
    const result = await loginAction(values);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push(returnTo?.startsWith("/") ? returnTo : "/");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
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

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="password"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[#1e5145] hover:text-[#163c34] hover:underline underline-offset-4 transition-colors"
          >
            Forgot password?
          </Link>
        </div>
        <AuthPasswordInput
          id="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password?.message ? (
          <p role="alert" className="text-xs text-error">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      {serverError ? <AuthErrorBanner message={serverError} /> : null}

      <AuthPrimaryButton
        isSubmitting={isSubmitting}
        idleLabel="Sign in"
        loadingLabel="Signing in…"
      />
    </form>
  );
}
