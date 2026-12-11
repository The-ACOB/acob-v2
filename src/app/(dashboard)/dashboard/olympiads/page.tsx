import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getCurrentSession } from "@/lib/auth/session";
import { hasPermission } from "@/lib/authz/guards";
import { db } from "@/lib/db/client";
import { DashboardPageHeader } from "@/components/dashboard/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { checkOlympiadEligibility } from "@/lib/exam/eligibility";

export const metadata: Metadata = { title: "Olympiads" };

type StaffRow = {
  id: string;
  title: string;
  status: "draft" | "published" | "unpublished";
  durationMinutes: number;
  createdAt: Date;
};

const STATUS_TONE = {
  draft: "neutral",
  published: "success",
  unpublished: "warning",
} as const;

export default async function OlympiadsPage() {
  const session = await getCurrentSession();
  if (!session) return null;

  const canManage = await hasPermission("olympiad:create");

  if (canManage) {
    const olympiads: StaffRow[] = await db.olympiad.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        title: true,
        status: true,
        durationMinutes: true,
        createdAt: true,
      },
    });

    return (
      <div>
        <DashboardPageHeader
          title="Olympiads"
          description="Create, schedule, and manage ACOB Olympiads."
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Olympiads" },
          ]}
          actions={
            <Button
              href="/dashboard/olympiads/new"
              variant="primary"
              className="text-xs"
            >
              New Olympiad
            </Button>
          }
        />

        {olympiads.length === 0 ? (
          <EmptyState
            title="No Olympiads yet"
            description="Create the first Olympiad to get started."
          />
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border bg-elevated">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black/20 text-xs font-mono uppercase tracking-wider text-muted">
                  <th className="p-4">Title</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Created</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-sm">
                {olympiads.map((r) => (
                  <tr
                    key={r.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-4 font-medium text-primary">{r.title}</td>
                    <td className="p-4">
                      <Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge>
                    </td>
                    <td className="p-4 text-secondary font-mono text-xs">
                      {r.durationMinutes} min
                    </td>
                    <td className="p-4 text-muted text-xs">
                      {r.createdAt.toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/dashboard/olympiads/${r.id}`}
                        className="text-xs text-accent underline underline-offset-4 font-medium hover:text-accent/80"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // Participant / Ambassador view — fetch all required data in a single parallel batch
  const [published, participantProfile, myAttempts, myRegistrations] =
    await Promise.all([
      db.olympiad.findMany({
        where: { status: "published" },
        orderBy: { createdAt: "desc" },
        take: 50,
        select: {
          id: true,
          title: true,
          description: true,
          posterUrl: true,
          subject: true,
          durationMinutes: true,
          startAt: true,
          endAt: true,
          eligibilityMode: true,
          eligibilityGradeLevel: true,
          eligibilityInstitution: true,
          eligibilityAcademicLevel: true,
        },
      }),
      db.participant.findUnique({
        where: { userId: session.id },
        select: {
          gradeLevel: true,
          institution: true,
          academicLevel: true,
        },
      }),
      db.attempt.findMany({
        where: { userId: session.id },
        select: {
          olympiadId: true,
          status: true,
        },
      }),
      db.olympiadRegistration.findMany({
        where: { userId: session.id },
        select: {
          olympiadId: true,
        },
      }),
    ]);

  const eligiblePublished = published.filter((olympiad) =>
    checkOlympiadEligibility(olympiad, participantProfile),
  );

  const attemptByOlympiad = new Map(
    myAttempts.map((attempt) => [attempt.olympiadId, attempt.status]),
  );

  const registeredOlympiads = new Set(
    myRegistrations.map((registration) => registration.olympiadId),
  );

  const now = new Date();

  return (
    <div>
      <DashboardPageHeader
        title="Active Olympiads"
        description="Olympiads open for participation."
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Olympiads" },
        ]}
      />

      {eligiblePublished.length === 0 ? (
        <EmptyState
          title="No Olympiads open right now"
          description="Check back soon — new Olympiads will appear here once published."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {eligiblePublished.map((o) => {
            const attemptStatus = attemptByOlympiad.get(o.id);
            const isRegistered = registeredOlympiads.has(o.id);

            const examStarted = o.startAt ? now >= o.startAt : true;
            const examEnded = o.endAt ? now >= o.endAt : false;

            let action: React.ReactNode;

            if (attemptStatus === "in_progress") {
              action = (
                <Button
                  href={`/dashboard/olympiads/${o.id}/attempt`}
                  variant="primary"
                  className="shrink-0 text-xs"
                >
                  Resume
                </Button>
              );
            } else if (
              attemptStatus === "submitted" ||
              attemptStatus === "expired_auto_submitted"
            ) {
              action = <Badge tone="neutral">Attempted</Badge>;
            } else if (isRegistered && examStarted && !examEnded) {
              action = (
                <Button
                  href={`/dashboard/olympiads/${o.id}/attempt`}
                  variant="primary"
                  className="shrink-0 text-xs"
                >
                  Start Exam
                </Button>
              );
            } else if (isRegistered) {
              action = (
                <Button
                  href={`/dashboard/olympiads/${o.id}/attempt`}
                  variant="secondary"
                  className="shrink-0 text-xs"
                >
                  Registered — View Exam
                </Button>
              );
            } else {
              action = (
                <Button
                  href={`/dashboard/olympiads/${o.id}/register`}
                  variant="secondary"
                  className="shrink-0 text-xs"
                >
                  Register
                </Button>
              );
            }

            return (
              <article
                key={o.id}
                className="flex flex-col sm:flex-row overflow-hidden rounded-lg border border-border bg-elevated transition-all duration-300 hover:border-accent/40"
              >
                {/* Left Thumbnail/Poster */}
                {o.posterUrl ? (
                  <div className="relative sm:w-64 sm:shrink-0 aspect-[16/9] sm:aspect-auto sm:min-h-full bg-black/40 border-b sm:border-b-0 sm:border-r border-border">
                    <Image
                      src={o.posterUrl}
                      alt={o.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 256px"
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="sm:w-64 sm:shrink-0 h-28 sm:h-auto border-b sm:border-b-0 sm:border-r border-border bg-gradient-to-br from-neutral-900 to-neutral-950 flex items-center justify-center p-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted/60 text-center">
                      {o.subject ?? "ACOB Olympiad"}
                    </span>
                  </div>
                )}

                {/* Right Content Area */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl text-primary">
                      {o.title}
                    </h3>

                    {o.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-secondary line-clamp-2">
                        {o.description}
                      </p>
                    ) : null}

                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {o.durationMinutes} minutes
                      {o.endAt ? ` · Closes ${o.endAt.toLocaleString()}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/40 mt-4 pt-4">
                    <span className="font-mono text-xs text-muted">
                      {o.startAt
                        ? `Opens ${o.startAt.toLocaleDateString()}`
                        : "Open now"}
                    </span>
                    {action}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
