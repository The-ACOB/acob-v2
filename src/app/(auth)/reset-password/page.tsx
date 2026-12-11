import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = { title: "Set a new password" };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <AuthCard
        eyebrow="Account recovery"
        title="Missing reset token"
        description="This link is missing its token. Request a new password reset link and use the link from that email."
        footer={
          <Link
            href="/forgot-password"
            className="font-semibold text-[#1e5145] hover:text-[#163c34] underline underline-offset-4 transition-colors"
          >
            Request a new reset link
          </Link>
        }
      >
        <Link
          href="/login"
          className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:border-[#1e5145] hover:text-[#1e5145] transition-colors"
        >
          Back to sign in
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      eyebrow="Account recovery"
      title="Set a new password"
      description="Choose a strong new password of at least 10 characters for your ACOB account."
      footer={
        <Link
          href="/login"
          className="font-semibold text-[#1e5145] hover:text-[#163c34] underline underline-offset-4 transition-colors"
        >
          Back to sign in
        </Link>
      }
    >
      <ResetPasswordForm token={token} />
    </AuthCard>
  );
}
