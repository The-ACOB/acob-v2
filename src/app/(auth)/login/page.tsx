import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>;
}) {
  const { returnTo } = await searchParams;
  const registerHref = returnTo?.startsWith("/")
    ? `/register?returnTo=${encodeURIComponent(returnTo)}`
    : "/register";

  return (
    <AuthCard
      mode="login"
      returnTo={returnTo}
      eyebrow="Welcome back"
      title="Sign in to ACOB"
      description="Access your Olympiad registrations, exam portal, and certificates."
      footer={
        <p className="text-center sm:text-left">
          New to ACOB?{" "}
          <Link
            href={registerHref}
            className="font-semibold text-[#1e5145] hover:text-[#163c34] underline underline-offset-4 transition-colors"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <LoginForm returnTo={returnTo} />
    </AuthCard>
  );
}
