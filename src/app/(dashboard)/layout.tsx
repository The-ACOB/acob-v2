import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth/session";
import { db } from "@/lib/db/client";
import { resolvePermissions } from "@/lib/authz/guards";
import { primaryRoleLabel } from "@/lib/dashboard/nav-config";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ToastProvider } from "@/components/dashboard/Toast";
import type { NotificationItem } from "@/components/dashboard/NotificationsMenu";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login?next=/dashboard");
  }

  const roleLabel = primaryRoleLabel(session.roleKeys);

  const [participant, permissionSet, rawNotifications] = await Promise.all([
    db.participant.findUnique({
      where: { userId: session.id },
      select: {
        gender: true,
        institution: true,
        gradeLevel: true,
      },
    }),
    resolvePermissions(session.roleKeys),
    db.notification.findMany({
      where: { userId: session.id },
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        title: true,
        body: true,
        createdAt: true,
        readAt: true,
      },
    }),
  ]);

  if (
    !participant ||
    !participant.gender ||
    !participant.institution ||
    !participant.gradeLevel
  ) {
    redirect("/onboarding");
  }

  const permissions = Array.from(permissionSet);

  const notifications: NotificationItem[] = rawNotifications.map(
    (n: {
      id: string;
      title: string;
      body: string | null;
      createdAt: Date;
      readAt: Date | null;
    }) => ({
      id: n.id,
      title: n.title,
      body: n.body,
      createdAt: n.createdAt.toISOString(),
      readAt: n.readAt ? n.readAt.toISOString() : null,
    }),
  );

  return (
    <ToastProvider>
      <div className="dashboard-shell flex min-h-dvh">
        <Sidebar
          roleKeys={session.roleKeys}
          permissions={permissions}
          roleLabel={roleLabel}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader
            roleKeys={session.roleKeys}
            permissions={permissions}
            roleLabel={roleLabel}
            user={{
              email: session.email,
              fullName: session.fullName,
              avatarUrl: session.avatarUrl,
            }}
            notifications={notifications}
          />

          <main className="flex-1 px-6 py-8 sm:px-8 lg:px-10">
            {children}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
