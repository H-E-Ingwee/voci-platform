import { SITE } from "./constants";

const STAFF_ALERT_EMAIL = process.env.STAFF_ALERT_EMAIL ?? process.env.RESEND_TO ?? SITE.email;

async function sendEmail(to: string | string[], subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const recipients = Array.isArray(to) ? to : [to];
  if (!key) {
    console.info(`[VOCI email] ${subject} → ${recipients.join(", ")}`);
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
      to: recipients,
      subject,
      html,
    }),
  });
}

export async function sendApplicationDecision(
  to: string,
  name: string,
  status: string,
  ref: string
) {
  await sendEmail(
    to,
    `VOCI Application ${status} — ${ref}`,
    `<p>Dear ${name},</p><p>Your VOCI application (${ref}) has been <strong>${status}</strong>.</p><p>${SITE.motto}</p>`
  );
}

export async function sendStaffAlert(subject: string, body: string) {
  await sendEmail(STAFF_ALERT_EMAIL, `[VOCI Staff] ${subject}`, `<p>${body}</p><p><em>Review in the admin console.</em></p>`);
}

export async function sendGradeNotification(to: string, name: string, assignmentTitle: string, grade: number, feedback: string) {
  await sendEmail(
    to,
    `VOCI — Assignment graded: ${assignmentTitle}`,
    `<p>Dear ${name},</p><p>Your submission for <strong>${assignmentTitle}</strong> has been graded.</p><p><strong>Grade:</strong> ${grade}</p>${feedback ? `<p><strong>Feedback:</strong> ${feedback}</p>` : ""}<p>View details in the member portal.</p>`
  );
}
