"use client";

import { useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adSpendRanges, contactSchema, interests, type ContactInput } from "@/lib/validation";
import { submitContact } from "@/lib/actions/contact";
import { site } from "@/content/site";
import { BotTrap, SelectField, SuccessCheck, TextArea, TextField } from "./fields";
import { Turnstile } from "./Turnstile";

/** Contact / demo form — RHF + Zod on the client, the same schema re-checked in the server action. */
export function ContactForm({ source = "contact" }: { source?: "contact" | "demo" }) {
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [waLink, setWaLink] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { interest: source === "demo" ? "AI Lead Automation" : undefined },
  });

  // Prefill from query params (ROI calculator, service pages, pricing plans).
  const [context, setContext] = useState("");
  useEffect(() => {
    const interest = params.get("interest");
    if (interest) {
      const match = interests.find((i) => interest.toLowerCase().includes(i.toLowerCase().split(" ")[0].toLowerCase()));
      if (match) setValue("interest", match);
    }
    const roi = ["adSpend", "leads", "reachToday", "conversion", "dealValue"].filter((k) => params.get(k));
    const parts: string[] = [];
    if (params.get("plan")) parts.push(`Plan: ${params.get("plan")}`);
    if (roi.length) parts.push("ROI calculator — " + roi.map((k) => `${k}: ${params.get(k)}`).join(", "));
    if (interest) parts.push(`From: ${interest}`);
    setContext(parts.join(" · "));
    if (roi.length) {
      setValue("message", `I'd like a personalised plan. My numbers: ${roi.map((k) => `${k} ${params.get(k)}`).join(", ")}.`);
    }
  }, [params, setValue]);

  const onSubmit = handleSubmit((_, e) => {
    setServerError(null);
    const fd = new FormData(e?.target as HTMLFormElement);
    start(async () => {
      const res = await submitContact(null, fd);
      if (res.ok) setDone(true);
      else {
        setServerError(res.error);
        setWaLink(res.whatsapp ?? null);
        Object.entries(res.fieldErrors ?? {}).forEach(([k, m]) => setError(k as keyof ContactInput, { message: m }));
      }
    });
  });

  if (done) {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center text-center" role="status">
        <SuccessCheck />
        <h2 className="h3 mt-10 !text-3xl">Thanks — we&apos;ve got it.</h2>
        <p className="mt-3 max-w-sm text-muted-dark">We&apos;ll get back to you shortly. Want a faster answer? Message us on WhatsApp.</p>
        <Button asChild variant="outline" className="mt-8">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden /> Chat on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2" aria-label={source === "demo" ? "Book a demo" : "Contact us"}>
      <TextField label="Name" required autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField label="Company" autoComplete="organization" error={errors.company?.message} {...register("company")} />
      <TextField label="Email" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField label="Phone / WhatsApp" type="tel" required autoComplete="tel" placeholder="+91" error={errors.phone?.message} {...register("phone")} />
      <SelectField label="Interested in" required options={interests} placeholder="Choose one" error={errors.interest?.message} {...register("interest")} />
      <SelectField label="Monthly ad spend" options={adSpendRanges} placeholder="Optional" error={errors.adSpend?.message} {...register("adSpend")} />
      <TextArea label="Message" required className="sm:col-span-2" placeholder="What would you like to achieve?" error={errors.message?.message} {...register("message")} />
      <input type="hidden" name="context" value={context} readOnly />
      <input type="hidden" name="source" value={source} readOnly />
      <BotTrap />
      <div className="sm:col-span-2">
        <Turnstile />
      </div>
      {serverError && (
        <div role="alert" className="rounded-xl border border-[#ff7a59]/40 bg-[#ff7a59]/10 px-4 py-3 text-[14px] text-[#ffb7a6] sm:col-span-2">
          <p>{serverError}</p>
          {waLink && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 font-semibold text-ink">
              Send on WhatsApp <ArrowRight className="size-4" aria-hidden />
            </a>
          )}
        </div>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted-dark-2">
          By submitting, you agree to be contacted about your enquiry. See our <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white">privacy policy</a>.
        </p>
        <Button type="submit" size="lg" disabled={pending} className="flex-none">
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
          {pending ? "Sending…" : source === "demo" ? "Request a demo" : "Send message"}
          {!pending && <ArrowRight aria-hidden />}
        </Button>
      </div>
    </form>
  );
}
