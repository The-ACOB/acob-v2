"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/lib/auth/validation";
import { resetPasswordAction } from "@/lib/auth/actions";
import { FormField } from "@/components/ui/FormField";
import {
  AuthErrorBanner,
  AuthPasswordInput,
  AuthPrimaryButton,
  AuthSuccessBox,
} from "@/components/auth/AuthFieldPrimitives";
import type { z } from "zod";

type Values = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token },
  });

  const onSubmit = async (values: Values) => {
    setServerError(null);
    const result = await resetPasswordAction(values);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    setDone(true);
    setTimeout(() => router.push("/login"), 1800);
  };

  if (done) {
    return (
      <AuthSuccessBox
        title="Password updated"
        description="Redirecting you to sign in…"
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      <input type="hidden" {...register("token")} />

      <FormField
        label="New password"
        htmlFor="password"
        error={errors.password?.message}
      >
        <AuthPasswordInput
          id="password"
          placeholder="Enter a new password"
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
        idleLabel="Update password"
        loadingLabel="Updating…"
      />
    </form>
  );
}
