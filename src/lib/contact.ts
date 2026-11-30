/** Contact form rules, shared by the Mail app (client) and /api/contact (server). */

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;
export const EMAIL_MAX = 254;

/** Name of the hidden honeypot field. People never see it; bots tend to fill it in. */
export const HONEYPOT_FIELD = "website";

export type ContactInput = { email: string; message: string };

export type ContactResponse = { ok: true } | { ok: false; error: string };

// Practical check, not full RFC 5322: one @, no spaces, a dot in the domain.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error message for the first problem found, or null when the input is valid. */
export function validateContact({ email, message }: ContactInput): string | null {
  const e = email.trim();
  const m = message.trim();
  if (!e) return "Please enter your email so I can reply.";
  if (e.length > EMAIL_MAX || !EMAIL_RE.test(e)) return "That email address doesn't look right.";
  if (m.length < MESSAGE_MIN) return `Please write a little more (at least ${MESSAGE_MIN} characters).`;
  if (m.length > MESSAGE_MAX) return `That's a bit long. Please keep it under ${MESSAGE_MAX} characters.`;
  return null;
}
