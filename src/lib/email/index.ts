import "server-only";
import { getEmailConfig } from "@/lib/env";
import { escapeEmailHtml, renderAcobEmail } from "./layout";

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
};

type SendEmailResult =
  | {
      delivered: true;
      id?: string;
    }
  | {
      delivered: false;
      reason: string;
    };

/**
 * Sends transactional email through Resend.
 *
 * Email contents (including single-use links) are intentionally never logged.
 */
export async function sendEmail({
  to,
  subject,
  html,
}: SendEmailInput): Promise<SendEmailResult> {
  const { apiKey, from } = getEmailConfig();
  console.info("[email] API key configured:", Boolean(apiKey));

  if (!apiKey) {
    console.error("[email] Not sent: RESEND_API_KEY is not configured.", {
      to,
      subject,
    });

    return {
      delivered: false,
      reason: "RESEND_API_KEY not configured",
    };
  }

  try {
    const request = () =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to,
          subject,
          html,
        }),
      });

    let res = await request();
    // Resend rate-limits bursts (HTTP 429); wait briefly and retry once.
    if (res.status === 429) {
      await new Promise((resolve) => setTimeout(resolve, 1100));
      res = await request();
    }

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      console.error("[email] Resend error:", {
        status: res.status,
        statusText: res.statusText,
        code: typeof data?.name === "string" ? data.name : undefined,
        message: typeof data?.message === "string" ? data.message : undefined,
      });

      return {
        delivered: false,
        reason:
          data?.message ?? data?.error ?? `Resend returned HTTP ${res.status}`,
      };
    }

    console.info("[email] Resend accepted message:", {
      to,
      subject,
      id: data?.id,
    });

    return {
      delivered: true,
      id: data?.id,
    };
  } catch (error) {
    console.error("[email] Network failure:", {
      message:
        error instanceof Error ? error.message : "Unknown email network error",
      to,
      subject,
    });

    return {
      delivered: false,
      reason:
        error instanceof Error ? error.message : "Unknown email network error",
    };
  }
}

/**
 * Sends many emails via Resend's batch endpoint (max 100 per request).
 * Never throws; returns how many were accepted. Contents are never logged.
 */
export async function sendEmailBatch(
  messages: SendEmailInput[],
): Promise<{ accepted: number; failed: number }> {
  const { apiKey, from } = getEmailConfig();
  if (messages.length === 0) return { accepted: 0, failed: 0 };
  if (!apiKey) {
    console.error("[email] Batch not sent: RESEND_API_KEY is not configured.", {
      count: messages.length,
    });
    return { accepted: 0, failed: messages.length };
  }

  let accepted = 0;
  let failed = 0;

  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    const payload = JSON.stringify(
      chunk.map((m) => ({ from, to: m.to, subject: m.subject, html: m.html })),
    );
    const request = () =>
      fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: payload,
      });

    try {
      let res = await request();
      if (res.status === 429) {
        await new Promise((resolve) => setTimeout(resolve, 1100));
        res = await request();
      }
      if (res.ok) {
        accepted += chunk.length;
      } else {
        failed += chunk.length;
        const data = await res.json().catch(() => null);
        console.error("[email] Resend batch error:", {
          status: res.status,
          message: typeof data?.message === "string" ? data.message : undefined,
        });
      }
    } catch (error) {
      failed += chunk.length;
      console.error("[email] Batch network failure:", {
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  return { accepted, failed };
}

export function verificationEmailHtml(link: string) {
  const safeLink = escapeEmailHtml(link);

  return renderAcobEmail({
    title: "Verify your ACOB account",
    preheader: "Confirm your email address to activate your ACOB account and enter your dashboard.",
    eyebrow: "Account Verification",
    heading: "Verify your email address",
    bodyHtml: `
      <p style="margin: 0 0 14px 0;">
        You're almost ready to join <strong>Applied Cognitio Olympiad Bangladesh</strong>. Confirm your email address below to activate your account, register for Olympiads, and track your certificates.
      </p>
      <p style="margin: 0;">
        This verification link expires in <strong>24 hours</strong>.
      </p>
    `,
    cta: {
      label: "Verify Email Address",
      href: link,
    },
    noteHtml: `
      <strong style="color: #0f172a;">Button not working?</strong> Copy and paste this secure link into your browser:<br />
      <a href="${safeLink}" target="_blank" rel="noopener noreferrer" style="color: #1e5145; word-break: break-all; text-decoration: underline;">${safeLink}</a>
    `,
    footerNote: "If you didn't create an account with ACOB, you can safely ignore this email.",
  });
}

export function passwordResetEmailHtml(link: string) {
  const safeLink = escapeEmailHtml(link);

  return renderAcobEmail({
    title: "Reset your ACOB password",
    preheader: "Use this secure link to choose a new password for your ACOB account.",
    eyebrow: "Account Recovery",
    heading: "Reset your password",
    bodyHtml: `
      <p style="margin: 0 0 14px 0;">
        We received a request to reset the password for your ACOB account. Click the button below to set a new password.
      </p>
      <p style="margin: 0;">
        For your security, this link expires in <strong>1 hour</strong> and can only be used once.
      </p>
    `,
    cta: {
      label: "Reset Password",
      href: link,
    },
    noteHtml: `
      <strong style="color: #0f172a;">Button not working?</strong> Copy and paste this secure link into your browser:<br />
      <a href="${safeLink}" target="_blank" rel="noopener noreferrer" style="color: #1e5145; word-break: break-all; text-decoration: underline;">${safeLink}</a>
    `,
    footerNote: "If you didn't request a password reset, you can safely ignore this email; your password has not changed.",
  });
}
