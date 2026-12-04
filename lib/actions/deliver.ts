import "server-only";

/**
 * Lead delivery: Resend email + CRM webhook + Turnstile verification.
 * Each channel is enabled by its env var; see .env.example.
 */

export async function verifyTurnstile(token: string | null, ip?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured → honeypot/timing checks only
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await r.json()) as { success?: boolean };
    return !!data.success;
  } catch {
    return false;
  }
}

type Attachment = { filename: string; content: Buffer };

export async function sendEmail(opts: { subject: string; text: string; replyTo?: string; attachments?: Attachment[] }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false as const, reason: "RESEND_API_KEY not set" };
  const { Resend } = await import("resend");
  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    // Until mgrsglobal.com is verified in Resend, its shared test sender works — but only to the Resend account's own email.
    from: process.env.RESEND_FROM || "MGRS Global Website <onboarding@resend.dev>",
    to: (process.env.LEADS_TO_EMAIL || "mgrsglobaltech@gmail.com").split(",").map((s) => s.trim()),
    subject: opts.subject,
    text: opts.text,
    replyTo: opts.replyTo,
    attachments: opts.attachments,
  });
  if (error) {
    console.error("[resend]", error);
    return { sent: false as const, reason: error.message };
  }
  return { sent: true as const };
}

export async function postWebhook(payload: Record<string, unknown>) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return { sent: false as const, reason: "CRM_WEBHOOK_URL not set" };
  try {
    const headers: Record<string, string> = { "content-type": "application/json" };
    if (process.env.CRM_WEBHOOK_SECRET) headers["x-webhook-secret"] = process.env.CRM_WEBHOOK_SECRET;
    const r = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return { sent: true as const };
  } catch (e) {
    console.error("[crm-webhook]", e);
    return { sent: false as const, reason: String(e) };
  }
}

/** WhatsApp chat link with a pre-written message — the fallback when online delivery is unavailable. */
export function whatsappLink(text: string) {
  return `https://wa.me/919019086169?text=${encodeURIComponent(text.slice(0, 1500))}`;
}

/** True when at least one delivery channel is configured. */
export const hasDeliveryChannel = () => !!(process.env.RESEND_API_KEY || process.env.CRM_WEBHOOK_URL);

/** Bot heuristics: filled honeypot, or submitted faster than a human could. */
export function looksLikeBot(form: FormData) {
  if (String(form.get("website") ?? "").trim() !== "") return true;
  const started = Number(form.get("startedAt") ?? 0);
  if (started && Date.now() - started < 2500) return true;
  return false;
}
