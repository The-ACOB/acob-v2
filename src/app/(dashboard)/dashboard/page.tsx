import type { Metadata } from "next";
import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/session";
import { db } from "@/lib/db/client";
import { primaryRoleLabel } from "@/lib/dashboard/nav-config";
import { DashboardPageHeader } from "@/components/dashboard/PageHeader";
import { ComparisonBars, ProductPurchaseChart, type ExecutiveChartDatum } from "@/components/dashboard/ExecutiveCharts";
import { EmptyState } from "@/components/ui/EmptyState";
import { Activity, CheckSquare, Users, Trophy, ScrollText, UserRound, RadioTower, Award } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

const getCachedExecutiveStats = unstable_cache(
  async () => {
    const [
      pendingApprovals,
      totalUsers,
      totalParticipants,
      totalAmbassadors,
      totalOlympiads,
      totalCertificates,
      totalLetters,
      purchaseProductCounts,
      recentActivity,
    ] = await Promise.all([
      db.approvalRequest.count({ where: { status: "pending" } }),
      db.user.count(),
      db.participant.count(),
      db.ambassador.count(),
      db.olympiad.count(),
      db.certificate.count(),
      db.recommendationLetter.count(),
      db.resourcePurchase.groupBy({
        by: ["contentId"],
        where: { status: "approved" },
        _count: { _all: true },
        orderBy: { _count: { contentId: "desc" } },
        take: 8,
      }),
      db.auditLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        select: { id: true, action: true, createdAt: true },
      }),
    ]);

    return {
      pendingApprovals,
      totalUsers,
      totalParticipants,
      totalAmbassadors,
      totalOlympiads,
      totalCertificates,
      totalLetters,
      purchaseProductCounts,
      recentActivity: recentActivity.map((log) => ({
        id: log.id,
        action: log.action,
        createdAt: log.createdAt.toISOString(),
      })),
    };
  },
  ["executive-overview-stats"],
  { revalidate: 45, tags: ["dashboard-overview"] },
);

async function ExecutiveOverview({ actorId }: { actorId: string }) {
  const {
    pendingApprovals,
    totalUsers,
    totalParticipants,
    totalAmbassadors,
    totalOlympiads,
    totalCertificates,
    totalLetters,
    purchaseProductCounts,
    recentActivity,
  } = await getCachedExecutiveStats();

  void actorId;

  const purchaseProductIds = purchaseProductCounts.map((item) => item.contentId);
  const purchaseProducts = purchaseProductIds.length
    ? await db.content.findMany({ where: { id: { in: purchaseProductIds } }, select: { id: true, title: true } })
    : [];
  const productTitles = new Map(purchaseProducts.map((product) => [product.id, product.title]));
  const purchaseProductData: ExecutiveChartDatum[] = purchaseProductCounts.map((item) => ({
    label: productTitles.get(item.contentId) ?? "Deleted product",
    value: item._count._all,
  }));
  const totalProductPurchases = purchaseProductData.reduce((sum, item) => sum + item.value, 0);

  const actionLabels: Record<string, string> = {
    "auth:login": "Account signed in",
    "participant:profile_updated": "Participant profile updated",
    "contact:replied": "Contact message replied",
    "olympiad:registration_closed": "Registration closed",
    "role:permissions_changed": "Role permissions changed",
  };
  const activityLabel = (action: string) =>
    actionLabels[action] ?? action.replaceAll(":", " ").replaceAll("_", " ").replace(/\\b\\w/g, (letter) => letter.toUpperCase());

  const kpis = [
    { label: "Pending approvals", value: pendingApprovals, icon: CheckSquare, note: "Awaiting review", featured: true },
    { label: "Total accounts", value: totalUsers, icon: Users, note: "Registered users" },
    { label: "Participants", value: totalParticipants, icon: UserRound, note: "Participant profiles" },
    { label: "Ambassadors", value: totalAmbassadors, icon: RadioTower, note: "Community ambassadors" },
    { label: "Olympiads", value: totalOlympiads, icon: Trophy, note: "All programmes" },
    { label: "Certificates", value: totalCertificates, icon: Award, note: "Issued to date" },
    { label: "Letters", value: totalLetters, icon: ScrollText, note: "Issued to date" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <section aria-label="Executive summary">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="field-kicker">Executive overview</p>
            <h2 className="mt-2 font-display text-2xl tracking-tight text-primary sm:text-3xl">The organisation, at a glance.</h2>
            <p className="mt-1 text-sm text-secondary">A live snapshot of ACOB operations and community.</p>
          </div>
          <div className="flex items-center gap-2 border border-border bg-elevated px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-secondary">Refreshes every 45s</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7">
          {kpis.map(({ label, value, icon: Icon, note, featured }) => (
            <article
              key={label}
              className={`group relative min-w-0 overflow-hidden border p-3 transition-colors duration-200 sm:p-4 ${featured ? "border-accent/50 bg-accent text-white" : "border-border bg-elevated hover:border-border-strong"}`}
            >
              {featured ? <span aria-hidden="true" className="absolute -right-5 -top-6 h-20 w-20 rounded-full border border-white/15" /> : null}
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] leading-4 sm:text-[11px] ${featured ? "text-white/75" : "text-secondary"}`}>{label}</span>
                <Icon aria-hidden="true" className={`h-4 w-4 shrink-0 ${featured ? "text-white" : "text-accent"}`} strokeWidth={1.7} />
              </div>
              <p className={`mt-4 font-mono text-2xl font-medium tabular-nums tracking-tight sm:text-3xl ${featured ? "text-white" : "text-primary"}`}>{value.toLocaleString()}</p>
              <p className={`mt-1 text-[9px] leading-4 ${featured ? "text-white/65" : "text-muted"}`}>{note}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="min-w-0 overflow-hidden border border-border bg-elevated xl:col-span-7" aria-labelledby="purchase-products-title">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
            <div className="min-w-0">
              <p className="field-kicker">Commerce analytics</p>
              <h2 id="purchase-products-title" className="mt-1.5 font-display text-xl tracking-tight text-primary sm:text-2xl">Product performance</h2>
              <p className="mt-1 text-xs text-secondary">Approved resource purchases, by product.</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-2xl font-medium tabular-nums tracking-tight text-primary sm:text-3xl">{totalProductPurchases.toLocaleString()}</p>
              <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-muted">Total sales</p>
            </div>
          </div>
          <div className="px-4 py-5 sm:px-6 sm:py-6">
            {purchaseProductData.length ? (
              <ProductPurchaseChart data={purchaseProductData} name="Approved resource purchases by product" />
            ) : (
              <div className="py-5">
                <EmptyState title="No approved purchases yet" description="Product sales will appear here once a purchase is approved." />
              </div>
            )}
          </div>
        </section>

        <section className="min-w-0 border border-border bg-elevated xl:col-span-5" aria-labelledby="recent-activity-title">
          <div className="flex items-center justify-between border-b border-border px-4 py-4 sm:px-5">
            <div>
              <p className="field-kicker">Operations / 02</p>
              <h2 id="recent-activity-title" className="mt-2 font-display text-xl text-primary">Recent activity</h2>
              <p className="mt-1 text-xs text-secondary">Latest recorded actions across ACOB.</p>
            </div>
            <div className="grid h-9 w-9 place-items-center border border-border bg-background">
              <Activity aria-hidden="true" className="h-4 w-4 text-accent" strokeWidth={1.7} />
            </div>
          </div>
          <div className="px-4 py-2 sm:px-5">
            {recentActivity.length === 0 ? (
              <div className="py-6">
                <EmptyState title="No activity recorded yet" description="Security-sensitive actions will appear here as they happen." />
              </div>
            ) : (
              <ol>
                {recentActivity.map((log: { id: string; action: string; createdAt: string }, index) => (
                  <li key={log.id} className="flex gap-3 border-b border-border/70 py-3.5 last:border-0">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 ${index === 0 ? "bg-accent" : "bg-border-strong"}`} aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-5 text-primary">{activityLabel(log.action)}</p>
                      <time className="mt-1 block font-mono text-[9px] tabular-nums text-muted" dateTime={log.createdAt}>
                        {new Date(log.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                      </time>
                    </div>
                    {index === 0 ? <span className="shrink-0 pt-0.5 font-mono text-[8px] uppercase tracking-wider text-accent">Latest</span> : null}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

async function RolePanels({ roleKeys, userId }: { roleKeys: string[]; userId: string }) {
  if (roleKeys.includes("HR_PR")) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <EmptyState
          title="Participant management"
          description="Participant records will appear here once the people module ships."
        />
        <EmptyState
          title="Ambassador management"
          description="Ambassador applications and status will appear here."
        />
        <EmptyState
          title="Contact inbox"
          description="Incoming contact submissions will appear here."
        />
        <EmptyState
          title="Careers"
          description="Manage open roles here once the careers module ships."
        />
      </div>
    );
  }

  if (roleKeys.includes("CONTENT_MEDIA")) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <EmptyState
          title="Inside Excellence"
          description="Episode drafts and publishing status will appear here."
        />
        <EmptyState
          title="Study guides & resources"
          description="Resource library management will appear here."
        />
      </div>
    );
  }

  if (roleKeys.includes("SUPPORT")) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <EmptyState
          title="Contact messages"
          description="Incoming contact form submissions will appear here."
        />
        <EmptyState
          title="Support conversations"
          description="Open support threads will appear here."
        />
      </div>
    );
  }

  if (roleKeys.includes("ACADEMIC")) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <EmptyState
          title="Olympiads"
          description="Olympiad tracks you manage will appear here."
        />
        <EmptyState
          title="Question bank"
          description="Draft and published questions will appear here."
        />
        <EmptyState
          title="Results & analytics"
          description="Once an Olympiad closes, results appear here."
        />
        <EmptyState
          title="Certificates"
          description="Certificate issuance queue will appear here."
        />
      </div>
    );
  }

  if (roleKeys.includes("AMBASSADOR")) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <EmptyState
          title="Referred participants"
          description="Participants you've registered will appear here."
        />
        <EmptyState
          title="Referral progress"
          description="Your referral standing will appear here."
        />
      </div>
    );
  }

  // PARTICIPANT (default)
  const registrations = await db.olympiadRegistration.findMany({
    where: {
      userId,
      olympiad: {
        status: "published",
      },
    },
    orderBy: { registeredAt: "desc" },
    take: 6,
    select: {
      olympiad: {
        select: {
          id: true,
          title: true,
          posterUrl: true,
          durationMinutes: true,
          startAt: true,
          endAt: true,
        },
      },
    },
  });

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <section className="rounded-lg border border-border bg-elevated p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl text-primary">
              Active Olympiads
            </h2>
            <p className="mt-1 text-sm text-secondary">
              Olympiads you&apos;re registered for.
            </p>
          </div>
          <Link
            href="/dashboard/olympiads"
            className="text-xs font-medium text-accent underline underline-offset-4"
          >
            View all
          </Link>
        </div>

        {registrations.length === 0 ? (
          <p className="text-sm text-muted">
            You aren&apos;t registered for any published Olympiads yet.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {registrations.map(({ olympiad }) => (
              <Link
                key={olympiad.id}
                href={`/dashboard/olympiads/${olympiad.id}/attempt`}
                className="flex items-center gap-4 rounded-md border border-border/60 p-3 transition-colors hover:border-accent/40 hover:bg-white/[0.02]"
              >
                {olympiad.posterUrl ? (
                  <img
                    src={olympiad.posterUrl}
                    alt=""
                    className="h-14 w-20 shrink-0 rounded object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded bg-black/30">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-muted">
                      ACOB
                    </span>
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-primary">
                    {olympiad.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {olympiad.durationMinutes} minutes
                    {olympiad.endAt
                      ? ` ? Closes ${olympiad.endAt.toLocaleDateString()}`
                      : ""}
                  </p>
                </div>

                <span className="shrink-0 text-xs font-medium text-accent">
                  View Exam
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <EmptyState
        title="Certificates"
        description="Certificates you've earned will appear here once issued."
      />
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-6 animate-pulse" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-20 border border-border bg-elevated" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="h-56 border border-border bg-elevated" />
        <div className="h-56 border border-border bg-elevated" />
      </div>
    </div>
  );
}

export default async function DashboardOverviewPage() {
  const session = await getCurrentSession();
  if (!session) return null;

  return (
    <div>
      <DashboardPageHeader
        title={`Welcome back${session.fullName ? `, ${session.fullName.split(" ")[0]}` : ""}`}
        description={primaryRoleLabel(session.roleKeys)}
      />

      <Suspense fallback={<OverviewSkeleton />}>
        {session.roleKeys.some((r) => ["CEO", "COO", "CTO"].includes(r)) ? (
          <ExecutiveOverview actorId={session.id} />
        ) : (
          <RolePanels roleKeys={session.roleKeys} userId={session.id} />
        )}
      </Suspense>
    </div>
  );
}

