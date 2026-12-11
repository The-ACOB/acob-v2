import { getSiteUrl } from "@/lib/env";

export function escapeEmailHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

function resolveSiteUrl(): string | null {
  try {
    return getSiteUrl();
  } catch {
    return null;
  }
}

export type AcobEmailOptions = {
  /** HTML <title> and invisible inbox preheader summary */
  title: string;
  preheader: string;
  /** Short uppercase mono eyebrow, e.g. "Account Verification" */
  eyebrow: string;
  /** Editorial display heading */
  heading: string;
  /** Main HTML body paragraphs / blocks (already escaped) */
  bodyHtml: string;
  /** Optional primary pill CTA button */
  cta?: {
    label: string;
    href: string;
  };
  /** Optional secondary inset note box (e.g., expiry + fallback URL) */
  noteHtml?: string;
  /** Optional muted line below the footer rule */
  footerNote?: string;
};

/**
 * Renders an email-client-safe HTML email matching the ACOB website theme:
 * warm paper canvas (#f3f4f1), deep forest green brand header (#163c34),
 * crisp white card, serif display headings, and pill CTAs.
 */
export function renderAcobEmail({
  title,
  preheader,
  eyebrow,
  heading,
  bodyHtml,
  cta,
  noteHtml,
  footerNote,
}: AcobEmailOptions): string {
  const siteUrl = resolveSiteUrl();
  const logoUrl = siteUrl ? `${siteUrl}/assets/logo.png` : null;
  const homeUrl = siteUrl ?? "https://theacob.com";
  const year = new Date().getFullYear();

  const ctaBlock = cta
    ? `
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 28px 0 6px 0;">
        <tr>
          <td align="left">
            <a href="${escapeEmailHtml(cta.href)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: #163c34; color: #ffffff; padding: 14px 28px; border-radius: 9999px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 600; line-height: 1; text-decoration: none; letter-spacing: -0.01em;">
              ${escapeEmailHtml(cta.label)} &rarr;
            </a>
          </td>
        </tr>
      </table>
    `
    : "";

  const noteBlock = noteHtml
    ? `
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-top: 26px;">
        <tr>
          <td style="background-color: #f3f4f1; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 18px; font-size: 13px; line-height: 1.6; color: #475569;">
            ${noteHtml}
          </td>
        </tr>
      </table>
    `
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeEmailHtml(title)}</title>
  <style>
    @media only screen and (max-width: 620px) {
      .acob-outer-pad { padding: 20px 12px !important; }
      .acob-header-pad { padding: 26px 22px 22px 22px !important; }
      .acob-body-pad { padding: 28px 22px 24px 22px !important; }
      .acob-card-footer { padding: 18px 22px !important; }
      .acob-heading { font-size: 23px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f3f4f1; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <!-- Invisible inbox preview text -->
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all; font-size: 1px; line-height: 1px; color: #f3f4f1;">
    ${escapeEmailHtml(preheader)}
    &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f3f4f1;">
    <tr>
      <td align="center" class="acob-outer-pad" style="padding: 36px 16px 40px 16px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto;">
          <!-- Main Elevated Card -->
          <tr>
            <td style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; overflow: hidden; box-shadow: 0 18px 44px -14px rgba(15, 23, 42, 0.08);">
              <!-- Deep Forest Green Brand Banner matching Hero & Footer -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" class="acob-header-pad" style="background-color: #163c34; background-image: linear-gradient(135deg, #0c241e 0%, #163c34 55%, #1e5145 100%); padding: 30px 36px 26px 36px; border-bottom: 3px solid #7dc6b2;">
                    ${
                      logoUrl
                        ? `<a href="${escapeEmailHtml(homeUrl)}" target="_blank" rel="noopener noreferrer" style="display: inline-block; text-decoration: none;">
                            <img src="${escapeEmailHtml(logoUrl)}" alt="ACOB — Applied Cognitio Olympiad Bangladesh" width="120" style="display: block; height: auto; border: 0; margin: 0 auto;" />
                          </a>`
                        : `<span style="font-family: Georgia, 'Times New Roman', serif; font-size: 22px; font-weight: 700; letter-spacing: 0.04em; color: #ffffff;">ACOB</span>`
                    }
                    <p style="margin: 12px 0 0 0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #b6e2d5;">
                      Curiosity Over Memorisation
                    </p>
                  </td>
                </tr>

                <!-- Editorial Content Body -->
                <tr>
                  <td class="acob-body-pad" style="padding: 36px 36px 30px 36px; background-color: #ffffff;">
                    <!-- Emerald Eyebrow -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 14px;">
                      <tr>
                        <td style="width: 22px; vertical-align: middle;">
                          <div style="width: 18px; height: 2px; background-color: #1e5145;"></div>
                        </td>
                        <td style="vertical-align: middle; padding-left: 6px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #1e5145;">
                          ${escapeEmailHtml(eyebrow)}
                        </td>
                      </tr>
                    </table>

                    <!-- Display Headline -->
                    <h1 class="acob-heading" style="margin: 0 0 16px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 26px; font-weight: 700; line-height: 1.22; letter-spacing: -0.02em; color: #0f172a;">
                      ${escapeEmailHtml(heading)}
                    </h1>

                    <!-- Body Copy -->
                    <div style="font-size: 15px; line-height: 1.65; color: #334155;">
                      ${bodyHtml}
                    </div>

                    ${ctaBlock}
                    ${noteBlock}
                  </td>
                </tr>

                <!-- Card Footer Strip -->
                <tr>
                  <td class="acob-card-footer" style="background-color: #fafaf8; border-top: 1px solid #e2e8f0; padding: 18px 36px;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="font-size: 12px; line-height: 1.5; color: #64748b;">
                          <strong style="color: #163c34; font-weight: 600;">Applied Cognitio Olympiad Bangladesh</strong><br />
                          Dhaka, Bangladesh &middot;
                          <a href="${escapeEmailHtml(homeUrl)}/contact" target="_blank" rel="noopener noreferrer" style="color: #1e5145; text-decoration: underline;">Contact Desk</a>
                          &middot;
                          <a href="${escapeEmailHtml(homeUrl)}/verify" target="_blank" rel="noopener noreferrer" style="color: #1e5145; text-decoration: underline;">Verify Certificate</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quiet Outer Footer -->
          <tr>
            <td align="center" style="padding: 20px 12px 0 12px;">
              ${
                footerNote
                  ? `<p style="margin: 0 0 6px 0; font-size: 12px; line-height: 1.5; color: #64748b;">${footerNote}</p>`
                  : ""
              }
              <p style="margin: 0; font-size: 11px; color: #94a3b8; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0.04em;">
                &copy; 2025&ndash;${year} Applied Cognitio Olympiad Bangladesh
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
