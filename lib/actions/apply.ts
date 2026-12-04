"use server";

import { headers } from "next/headers";
import { applySchema, CV_TYPES, MAX_CV_BYTES, type ActionResult } from "@/lib/validation";
import { hasDeliveryChannel, looksLikeBot, postWebhook, sendEmail, verifyTurnstile, whatsappLink } from "./deliver";

const FALLBACK = "One last step: tap below to send your application on WhatsApp, then attach your CV in the chat.";

export async function submitApplication(_: ActionResult | null, form: FormData): Promise<ActionResult> {
  if (looksLikeBot(form)) return { ok: true };

  const parsed = applySchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone"),
    role: form.get("role"),
    link: form.get("link") ?? "",
    message: form.get("message") ?? "",
  });
  const fieldErrors: Record<string, string> = {};
  if (!parsed.success) for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;

  const cv = form.get("cv");
  if (!(cv instanceof File) || cv.size === 0) fieldErrors.cv = "Please attach your CV";
  else if (cv.size > MAX_CV_BYTES) fieldErrors.cv = "CV must be 5 MB or smaller";
  else if (!CV_TYPES.includes(cv.type) && !/\.(pdf|docx?)$/i.test(cv.name)) fieldErrors.cv = "Upload a PDF or Word document";

  if (!parsed.success || Object.keys(fieldErrors).length) return { ok: false, error: "Please check the highlighted fields.", fieldErrors };

  const h = await headers();
  const human = await verifyTurnstile(form.get("cf-turnstile-response") as string | null, h.get("x-forwarded-for")?.split(",")[0]);
  if (!human) return { ok: false, error: "Please complete the verification and try again." };

  const d = parsed.data;
  const whatsapp = whatsappLink(
    [`Hi MGRS Global, I'd like to apply for: ${d.role}`, `Name: ${d.name}`, `Email: ${d.email} · Phone: ${d.phone}`, d.link ? `Link: ${d.link}` : "", d.message || "", "(Attaching my CV here.)"]
      .filter(Boolean)
      .join("\n"),
  );

  if (!hasDeliveryChannel()) {
    console.warn("[apply] No delivery channel configured — offering WhatsApp fallback:", d.email);
    return { ok: false, error: FALLBACK, whatsapp };
  }

  const file = cv as File;
  const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  const text = [
    `New job application`,
    "",
    `Role: ${d.role}`,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Link: ${d.link || "—"}`,
    "",
    d.message || "",
  ].join("\n");

  const [email, hook] = await Promise.all([
    sendEmail({
      subject: `Application: ${d.role} — ${d.name}`,
      text,
      replyTo: d.email,
      attachments: [{ filename: safeName, content: Buffer.from(await file.arrayBuffer()) }],
    }),
    postWebhook({ type: "job_application", submittedAt: new Date().toISOString(), ...d, cvFilename: safeName }),
  ]);

  return email.sent || hook.sent ? { ok: true } : { ok: false, error: FALLBACK, whatsapp };
}
