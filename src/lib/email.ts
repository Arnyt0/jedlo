import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom =
  process.env.EMAIL_FROM || "AccessDossier <onboarding@resend.dev>";

export async function sendMagicLinkEmail(params: {
  email: string;
  url: string;
}): Promise<void> {
  const { email, url } = params;

  // Always log in non-production so local dev works without Resend.
  if (process.env.NODE_ENV !== "production" || !resendApiKey) {
    console.info(`[AccessDossier] Magic link for ${email}: ${url}`);
  }

  if (!resendApiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY is required in production.");
    }
    return;
  }

  const resend = new Resend(resendApiKey);
  const { error } = await resend.emails.send({
    from: emailFrom,
    to: email,
    subject: "Your AccessDossier sign-in link",
    text: [
      "Sign in to AccessDossier with this link:",
      "",
      url,
      "",
      "This link expires soon. If you did not request it, you can ignore this email.",
      "",
      "AccessDossier documents compliance — it does not certify it.",
    ].join("\n"),
    html: `
      <p>Sign in to AccessDossier with this one-time link:</p>
      <p><a href="${url}">Sign in to AccessDossier</a></p>
      <p>This link expires soon. If you did not request it, ignore this email.</p>
      <p><small>AccessDossier documents compliance — it does not certify it.</small></p>
    `,
  });

  if (error) {
    throw new Error(`Failed to send magic link email: ${error.message}`);
  }
}
