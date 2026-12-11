import { escapeEmailHtml, renderAcobEmail } from "./layout";

/**
 * Reusable email templates. Each returns { subject, html } (or html string)
 * and renders inside the shared ACOB editorial email wrapper.
 */
function formatMultiline(value: string): string {
  return escapeEmailHtml(value).replace(/\r?\n/g, "<br />");
}

function replyBlockquote(replyBody: string): string {
  return `
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 20px 0;">
      <tr>
        <td style="background-color: #f3f4f1; border-left: 3px solid #1e5145; border-radius: 0 12px 12px 0; padding: 16px 20px; font-size: 14px; line-height: 1.65; color: #0f172a;">
          ${formatMultiline(replyBody)}
        </td>
      </tr>
    </table>
  `;
}

export function accountInviteEmail(params: { fullName: string; link: string }) {
  const safeLink = escapeEmailHtml(params.link);
  return {
    subject: "You've been added to ACOB",
    html: renderAcobEmail({
      title: "Welcome to ACOB",
      preheader: "Your ACOB account is ready. Set your password to get started.",
      eyebrow: "Account Invitation",
      heading: "Set up your ACOB account",
      bodyHtml: `
        <p style="margin: 0 0 14px 0;">Hi ${escapeEmailHtml(params.fullName)},</p>
        <p style="margin: 0 0 14px 0;">
          An account on <strong>Applied Cognitio Olympiad Bangladesh</strong> has been created for you. Set your password below to sign in and get started.
        </p>
        <p style="margin: 0;">
          This invitation link expires in <strong>24 hours</strong>.
        </p>
      `,
      cta: {
        label: "Set Your Password",
        href: params.link,
      },
      noteHtml: `
        <strong style="color: #0f172a;">Button not working?</strong> Copy and paste this secure link into your browser:<br />
        <a href="${safeLink}" target="_blank" rel="noopener noreferrer" style="color: #1e5145; word-break: break-all; text-decoration: underline;">${safeLink}</a>
      `,
    }),
  };
}

export function contactResponseEmail(params: {
  name: string;
  subject: string;
  replyBody: string;
}) {
  const cleanSubject = params.subject.replace(/[\r\n]/g, " ");
  return {
    subject: `Re: ${cleanSubject}`,
    html: renderAcobEmail({
      title: `Re: ${cleanSubject}`,
      preheader: "The ACOB Support Team replied to your message.",
      eyebrow: "ACOB Support Desk",
      heading: "Response to your inquiry",
      bodyHtml: `
        <p style="margin: 0 0 14px 0;">Hi ${escapeEmailHtml(params.name)},</p>
        <p style="margin: 0;">Thanks for reaching out to Applied Cognitio Olympiad Bangladesh. Here is our reply regarding <strong>${escapeEmailHtml(cleanSubject)}</strong>:</p>
        ${replyBlockquote(params.replyBody)}
        <p style="margin: 0;">If you have any follow-up questions, feel free to reply directly to this email.</p>
      `,
      footerNote: "Sent by the ACOB Support Team.",
    }),
  };
}

export function supportResponseEmail(params: { name: string; replyBody: string }) {
  return {
    subject: "New reply on your ACOB support conversation",
    html: renderAcobEmail({
      title: "New reply on your support conversation",
      preheader: "ACOB Support has posted a new reply to your conversation.",
      eyebrow: "Support Update",
      heading: "New reply from ACOB Support",
      bodyHtml: `
        <p style="margin: 0 0 14px 0;">Hi ${escapeEmailHtml(params.name)},</p>
        <p style="margin: 0;">You have a new message on your support conversation:</p>
        ${replyBlockquote(params.replyBody)}
        <p style="margin: 0;">Sign in to your ACOB dashboard anytime to continue the conversation.</p>
      `,
      footerNote: "Sent by the ACOB Support Team.",
    }),
  };
}

export function approvalRequestedEmail(params: { type: string }) {
  const label = params.type.replace(/_/g, " ");
  return {
    subject: "A new approval request needs your review",
    html: renderAcobEmail({
      title: "Approval request awaiting review",
      preheader: `A new ${label} request is awaiting your review in the ACOB dashboard.`,
      eyebrow: "Staff Action Required",
      heading: "New approval request",
      bodyHtml: `
        <p style="margin: 0;">
          A new <strong>${escapeEmailHtml(label)}</strong> request has been submitted and is awaiting your review in the ACOB dashboard.
        </p>
      `,
    }),
  };
}

export function approvalDecidedEmail(params: {
  type: string;
  status: "approved" | "rejected";
}) {
  const label = params.type.replace(/_/g, " ");
  const isApproved = params.status === "approved";

  return {
    subject: `Your request was ${params.status}`,
    html: renderAcobEmail({
      title: `Request ${params.status}`,
      preheader: `Your ${label} request has been ${params.status}.`,
      eyebrow: "Request Status",
      heading: isApproved ? "Request approved" : "Request not approved",
      bodyHtml: `
        <p style="margin: 0 0 16px 0;">
          Your <strong>${escapeEmailHtml(label)}</strong> request has been reviewed and marked as <strong>${escapeEmailHtml(params.status)}</strong>.
        </p>
        <table role="presentation" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td style="background-color: ${isApproved ? "#ecfdf5" : "#fef2f2"}; border: 1px solid ${isApproved ? "#a7f3d0" : "#fecaca"}; border-radius: 9999px; padding: 6px 14px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: ${isApproved ? "#163c34" : "#991b1b"};">
              Status: ${escapeEmailHtml(params.status)}
            </td>
          </tr>
        </table>
      `,
    }),
  };
}

export function securityNotificationEmail(params: { message: string }) {
  return {
    subject: "Security notification — ACOB account",
    html: renderAcobEmail({
      title: "ACOB Account Security Notice",
      preheader: params.message,
      eyebrow: "Account Security",
      heading: "Security notification",
      bodyHtml: `
        <p style="margin: 0 0 14px 0;">${escapeEmailHtml(params.message)}</p>
        <p style="margin: 0;">If this wasn&apos;t you, please reset your password immediately to keep your account secure.</p>
      `,
      noteHtml:
        "Never share your password or verification links with anyone. ACOB staff will never ask for your password.",
    }),
  };
}

export function resourcePurchaseStatusEmail(params: {
  resourceTitle: string;
  approved: boolean;
  rejectionReason?: string | null;
  resourceLink?: string;
}) {
  const safeTitle = escapeEmailHtml(params.resourceTitle);
  const reason =
    params.rejectionReason?.trim() ||
    "Please contact support if you believe this is a mistake.";

  return {
    subject: params.approved
      ? "Your ACOB resource purchase has been verified"
      : "Update on your ACOB resource purchase",
    html: renderAcobEmail({
      title: params.approved
        ? "Resource purchase verified"
        : "Resource purchase update",
      preheader: params.approved
        ? `Your purchase of "${params.resourceTitle}" has been verified.`
        : `Update regarding your purchase of "${params.resourceTitle}".`,
      eyebrow: "Resources & Purchases",
      heading: params.approved ? "Purchase verified" : "Purchase not approved",
      bodyHtml: params.approved
        ? `
          <p style="margin: 0 0 14px 0;">
            Your purchase of <strong>${safeTitle}</strong> has been verified.
          </p>
          <p style="margin: 0;">
            The resource is now unlocked and available in your ACOB dashboard.
          </p>
        `
        : `
          <p style="margin: 0 0 14px 0;">
            Your purchase of <strong>${safeTitle}</strong> was reviewed and could not be approved at this time.
          </p>
          <p style="margin: 0;">${escapeEmailHtml(reason)}</p>
        `,
      cta:
        params.approved && params.resourceLink
          ? {
              label: "Open Resource",
              href: params.resourceLink,
            }
          : undefined,
    }),
  };
}

/**
 * Generic email mirror of an in-app notification. Used by notify() whenever
 * a caller doesn't supply a more specific template.
 */
export function notificationEmail(params: {
  title: string;
  body?: string | null;
  link?: string;
}) {
  const safeTitle = params.title.replace(/[\r\n]/g, " ");
  return {
    subject: safeTitle,
    html: renderAcobEmail({
      title: safeTitle,
      preheader: params.body ?? safeTitle,
      eyebrow: "ACOB Notification",
      heading: safeTitle,
      bodyHtml: params.body
        ? `<p style="margin: 0;">${formatMultiline(params.body)}</p>`
        : `<p style="margin: 0;">You have a new update waiting in your ACOB dashboard.</p>`,
      cta: params.link
        ? {
            label: "Open in Dashboard",
            href: params.link,
          }
        : undefined,
      footerNote:
        "You can manage email notification preferences anytime from the Notifications page in your dashboard.",
    }),
  };
}
