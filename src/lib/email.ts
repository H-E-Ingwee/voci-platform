import { SITE } from "./constants";

export async function sendApplicationDecision(
  to: string,
  name: string,
  status: string,
  ref: string
) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[VOCI email] ${status} → ${to} (${ref})`);
    return;
  }
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? `VOCI <noreply@${SITE.site}>`,
      to: [to],
      subject: `VOCI Application ${status} — ${ref}`,
      html: `<p>Dear ${name},</p><p>Your VOCI application (${ref}) has been <strong>${status}</strong>.</p><p>${SITE.motto}</p>`,
    }),
  });
}
