"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { forgotPasswordSchema } from "@/lib/auth/validation";
import { forgotPasswordAction } from "@/lib/auth/actions";
import { FormField, fieldClasses } from "@/components/ui/FormField";
import {
  AuthPrimaryButton,
  AuthSuccessBox,
} from "@/components/auth/AuthFieldPrimitives";
import { cn } from "@/lib/utils";
import type { z } from "zod";

type Values = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (values: Values) => {
    await forgotPasswordAction(values);
    // Always shows the same confirmation, regardless of whether the
    // email exists — the server never reveals that.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AuthSuccessBox
        title="Check your email"
        description="If an account exists for that address, a password reset link is on its way."
      />
    );
  }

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

      <AuthPrimaryButton
        isSubmitting={isSubmitting}
        idleLabel="Send reset link"
        loadingLabel="Sending…"
      />
    </form>
  );
}
