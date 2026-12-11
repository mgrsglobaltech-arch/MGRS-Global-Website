"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { applySchema, CV_TYPES, MAX_CV_BYTES, type ApplyInput } from "@/lib/validation";
import { submitApplication } from "@/lib/actions/apply";
import { BotTrap, SelectField, Shell, SuccessCheck, TextArea, TextField } from "./fields";
import { Turnstile } from "./Turnstile";

export function ApplyForm({ roles }: { roles: string[] }) {
  const [pending, start] = useTransition();
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [waLink, setWaLink] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>();

  const { register, handleSubmit, setError, formState: { errors } } = useForm<ApplyInput>({
    resolver: zodResolver(applySchema),
    defaultValues: { role: roles.length === 1 ? roles[0] : "" },
  });

  const checkFile = (f: File | null) => {
    if (!f) return "Please attach your CV";
    if (f.size > MAX_CV_BYTES) return "CV must be 5 MB or smaller";
    if (!CV_TYPES.includes(f.type) && !/\.(pdf|docx?)$/i.test(f.name)) return "Upload a PDF or Word document";
    return undefined;
  };

  const onSubmit = handleSubmit((_, e) => {
    const fe = checkFile(file);
    setFileError(fe);
    if (fe) return;
    setServerError(null);
    const fd = new FormData(e?.target as HTMLFormElement);
    start(async () => {
      const res = await submitApplication(null, fd);
      if (res.ok) setDone(true);
      else {
        setServerError(res.error);
        setWaLink(res.whatsapp ?? null);
        Object.entries(res.fieldErrors ?? {}).forEach(([k, m]) => (k === "cv" ? setFileError(m) : setError(k as keyof ApplyInput, { message: m })));
      }
    });
  }, () => setFileError(checkFile(file)));

  if (done) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
        <SuccessCheck />
        <h3 className="h3 mt-10 !text-3xl">Application received.</h3>
        <p className="mt-3 max-w-sm text-muted-dark">Thanks for applying. We&apos;ll review your CV and get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2" aria-label="Job application" encType="multipart/form-data">
      <TextField label="Name" required autoComplete="name" error={errors.name?.message} {...register("name")} />
      <TextField label="Email" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextField label="Phone" type="tel" required autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <SelectField label="Role" required options={roles} placeholder="Choose a role" error={errors.role?.message} {...register("role")} />
      <TextField label="LinkedIn or portfolio" type="url" placeholder="https://" className="sm:col-span-2" error={errors.link?.message} {...register("link")} />
      <Shell label="CV (PDF or Word, max 5 MB)" name="cv" required error={fileError} className="sm:col-span-2">
        <label
          htmlFor="cv"
          className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-line-dark bg-ink px-4 py-5 transition-colors hover:border-signal focus-within:border-signal"
        >
          <span className="grid size-10 flex-none place-items-center rounded-lg bg-ink-3 text-champagne">
            <Upload className="size-4" aria-hidden />
          </span>
          <span className="min-w-0 text-[15px]">
            <span className="block truncate font-semibold text-white">{file ? file.name : "Choose a file"}</span>
            <span className="block text-muted-dark-2">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "or drop it here"}</span>
          </span>
          <input
            id="cv"
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            aria-invalid={!!fileError}
            aria-describedby={fileError ? "cv-error" : undefined}
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              setFile(f);
              setFileError(f ? checkFile(f) : undefined);
            }}
          />
        </label>
      </Shell>
      <TextArea label="Anything else?" className="sm:col-span-2" rows={4} error={errors.message?.message} {...register("message")} />
      <BotTrap />
      <div className="sm:col-span-2"><Turnstile /></div>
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
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Loader2 className="animate-spin" aria-hidden />}
          {pending ? "Sending…" : "Submit application"}
        </Button>
      </div>
    </form>
  );
}
