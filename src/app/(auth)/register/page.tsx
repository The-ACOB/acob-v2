import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>;
}) {
  const { returnTo } = await searchParams;
  const loginHref = returnTo?.startsWith("/")
    ? `/login?returnTo=${encodeURIComponent(returnTo)}`
    : "/login";

  return (
    <AuthCard
      mode="register"
      returnTo={returnTo}
      eyebrow="Get started"
      title="Create your ACOB account"
      description="Register for free to participate in ACOB Olympiads and track your progress."
      footer={
        <p className="text-center sm:text-left">
          Already have an account?{" "}
          <Link
            href={loginHref}
            className="font-semibold text-[#1e5145] hover:text-[#163c34] underline underline-offset-4 transition-colors"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <RegisterForm returnTo={returnTo} />
    </AuthCard>
  );
}
