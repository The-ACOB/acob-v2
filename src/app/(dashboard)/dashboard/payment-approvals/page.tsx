import { requirePermission } from "@/lib/authz/guards";
import { db } from "@/lib/db/client";
import { PaymentApprovalClient } from "./PaymentApprovalClient";
import { ResourcePurchaseApprovalClient } from "@/components/dashboard/ResourcePurchaseApprovalClient";
import { getResourcePaymentReference } from "@/lib/payments/resource-reference";

export default async function PaymentApprovalsPage() {
  await requirePermission("payment:view");

  const payments = await db.olympiadPayment.findMany({
    where: { status: "pending" },
    include: { olympiad: true, payer: true, registration: true },
    orderBy: { createdAt: "asc" },
  });

  const transactionIds = [...new Set(payments.map((payment) => payment.transactionId))];
  const duplicateGroups = transactionIds.length > 0
    ? await db.olympiadPayment.groupBy({
        by: ["transactionId"],
        where: { transactionId: { in: transactionIds } },
        _count: { _all: true },
      })
    : [];

  const duplicateCounts = new Map(
    duplicateGroups.map((group) => [group.transactionId, group._count._all]),
  );

  const serializedPayments = payments.map((payment) => ({
    id: payment.id,
    olympiadId: payment.olympiadId,
    olympiadTitle: payment.olympiad.title,
    participantId: payment.userId,
    participantEmail: payment.payer.email,
    amount: payment.amount.toString(),
    senderNumber: payment.senderNumber,
    transactionId: payment.transactionId,
    status: "pending" as const,
    createdAt: payment.createdAt.toISOString(),
    duplicateCount: duplicateCounts.get(payment.transactionId) ?? 1,
  }));

  const resourcePurchases = await db.resourcePurchase.findMany({
    where: { status: "pending" },
    include: { content: true, payer: { include: { profile: true } } },
    orderBy: { createdAt: "asc" },
  });
  const serializedResourcePurchases = resourcePurchases.map((p) => ({
    id: p.id,
    resourceTitle: p.content.title,
    paymentReference: getResourcePaymentReference(p.contentId),
    participantEmail: p.payer.email,
    participantName: p.payer.profile?.fullName ?? null,
    accountPhone: p.payer.profile?.phone ?? null,
    accountId: p.payer.id,
    amount: p.amount.toString(),
    method: p.method,
    senderNumber: p.senderNumber,
    transactionId: p.transactionId,
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-10">
      <div>
        <p className="field-kicker">Finance</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight text-primary sm:text-4xl">
          Payment Approvals
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Review bKash payments submitted for paid Olympiads.
        </p>
      </div>
      <PaymentApprovalClient payments={serializedPayments} />
      <ResourcePurchaseApprovalClient purchases={serializedResourcePurchases} />
    </div>
  );
}
