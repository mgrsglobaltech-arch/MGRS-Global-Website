"use server";

import { headers } from "next/headers";
import { contactSchema, type ActionResult } from "@/lib/validation";
import { hasDeliveryChannel, looksLikeBot, postWebhook, sendEmail, verifyTurnstile, whatsappLink } from "./deliver";

const FALLBACK = "One last step: tap below to send your details to us on WhatsApp. The message is already written for you.";

export async function submitContact(_: ActionResult | null, form: FormData): Promise<ActionResult> {
  // Silently accept bot submissions so they get no signal.
  if (looksLikeBot(form)) return { ok: true };

  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const human = await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip);
  if (!human) return { ok: false, error: "Please complete the verification and try again." };

  const d = parsed.data;
  const source = String(form.get("source") ?? "contact");

  const text = [
    `New website enquiry (${source})`,
    "",
    `Name: ${d.name}`,
    `Company: ${d.company || "—"}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Interested in: ${d.interest}`,
    `Monthly ad spend: ${d.adSpend || "—"}`,
    "",
    "Message:",
    d.message,
    d.context ? `\nContext: ${d.context}` : "",
  ].join("\n");

  const whatsapp = whatsappLink(
    [`Hi MGRS Global, I'm ${d.name}${d.company ? ` from ${d.company}` : ""}.`, `Interested in: ${d.interest}`, d.adSpend ? `Monthly ad spend: ${d.adSpend}` : "", d.message, `Email: ${d.email} · Phone: ${d.phone}`]
      .filter(Boolean)
      .join("\n"),
  );

  if (!hasDeliveryChannel()) {
    console.warn("[contact] No RESEND_API_KEY or CRM_WEBHOOK_URL configured — offering WhatsApp fallback:", d.email);
    return { ok: false, error: FALLBACK, whatsapp };
  }

  const [email, hook] = await Promise.all([
    sendEmail({ subject: `Website lead: ${d.name} — ${d.interest}`, text, replyTo: d.email }),
    postWebhook({
      type: "website_lead",
      source,
      submittedAt: new Date().toISOString(),
      name: d.name,
      company: d.company || null,
      email: d.email,
      phone: d.phone,
      interest: d.interest,
      adSpend: d.adSpend || null,
      message: d.message,
      context: d.context || null,
    }),
  ]);

  return email.sent || hook.sent ? { ok: true } : { ok: false, error: FALLBACK, whatsapp };
}
