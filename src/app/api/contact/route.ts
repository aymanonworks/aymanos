import { Resend } from "resend";
import { profile } from "@/content/content";
import { HONEYPOT_FIELD, validateContact, type ContactResponse } from "@/lib/contact";

/** Sender on Ayman's own domain (verified in Resend). Nobody reads this inbox: replies go to the visitor via reply-to. */
const FROM = `AymanOS <hello@${profile.domain}>`;

// Rate limit: at most LIMIT attempts per IP per WINDOW_MS. Kept in memory, so it is per server
// instance (enough to stop one person or script hammering the form, not a distributed attack).
const LIMIT = 3;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Keep the map small on long-lived instances.
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function reply(body: ContactResponse, status: number) {
  return Response.json(body, { status });
}

const GENERIC_ERROR = `Sorry, your message couldn't be sent. Please email ${profile.email} directly.`;

export async function POST(request: Request) {
  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return reply({ ok: false, error: GENERIC_ERROR }, 403);
  }

  // Every attempt counts, valid or not, so scripts can't hammer the endpoint with junk either.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return reply(
      { ok: false, error: `You've sent a few messages already. Please try again in a few minutes, or email ${profile.email}.` },
      429,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, error: GENERIC_ERROR }, 400);
  }
  const fields = (typeof body === "object" && body !== null ? body : {}) as Record<string, unknown>;
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";
  const honeypot = fields[HONEYPOT_FIELD];

  // Honeypot filled in: almost certainly a bot. Refuse without saying why.
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return reply({ ok: false, error: GENERIC_ERROR }, 400);
  }

  const invalid = validateContact({ email, message });
  if (invalid) return reply({ ok: false, error: invalid }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return reply({ ok: false, error: GENERIC_ERROR }, 500);
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: FROM,
    to: profile.email,
    replyTo: email,
    subject: `AymanOS: new message from ${email}`,
    text: `${message}\n\n---\nFrom: ${email}\nSent through the Mail app on ${profile.domain}. Reply to answer them directly.`,
  });

  // Only report success when Resend accepted the email and returned an id.
  if (error || !data?.id) {
    console.error("contact: Resend error", error?.name, error?.message);
    return reply({ ok: false, error: GENERIC_ERROR }, 502);
  }
  return reply({ ok: true }, 200);
}
