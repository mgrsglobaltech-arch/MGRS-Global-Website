"use client";

import { forwardRef, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const base =
  "w-full rounded-xl border bg-ink px-4 text-[16px] text-white placeholder:text-muted-dark-2/70 transition-colors focus:border-signal focus:outline-none aria-[invalid=true]:border-[#ff7a59]";

type FieldShell = { label: string; name: string; error?: string; required?: boolean; hint?: string; className?: string };

export function Shell({ label, name, error, required, hint, className, children }: FieldShell & { children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-[14px] font-semibold text-white">
        {label}
        {required && <span className="text-signal"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[13px] text-muted-dark-2">{hint}</p>}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-[13px] font-medium text-[#ff9a80]">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & FieldShell;
export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { label, name, error, required, hint, className, ...rest },
  ref,
) {
  return (
    <Shell label={label} name={name} error={error} required={required} hint={hint} className={className}>
      <input
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        aria-required={required}
        className={cn(base, "h-12 border-line-dark")}
        {...rest}
      />
    </Shell>
  );
});

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & FieldShell & { options: readonly string[]; placeholder?: string };
export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(function SelectField(
  { label, name, error, required, hint, className, options, placeholder, ...rest },
  ref,
) {
  return (
    <Shell label={label} name={name} error={error} required={required} hint={hint} className={className}>
      <select
        ref={ref}
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        aria-required={required}
        className={cn(base, "h-12 appearance-none border-line-dark bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23A8A8A3%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_16px_center] bg-no-repeat pr-10")}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Shell>
  );
});

type AreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & FieldShell;
export const TextArea = forwardRef<HTMLTextAreaElement, AreaProps>(function TextArea(
  { label, name, error, required, hint, className, ...rest },
  ref,
) {
  return (
    <Shell label={label} name={name} error={error} required={required} hint={hint} className={className}>
      <textarea
        ref={ref}
        id={name}
        name={name}
        rows={5}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        aria-required={required}
        className={cn(base, "border-line-dark py-3 leading-relaxed")}
        {...rest}
      />
    </Shell>
  );
});

/** Hidden honeypot + start timestamp for bot checks. */
export function BotTrap() {
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <StartedAt />
    </>
  );
}

function StartedAt() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.value = String(Date.now());
  }, []);
  return <input ref={ref} type="hidden" name="startedAt" defaultValue="" />;
}

/** Animated diamond check for success states. */
export function SuccessCheck() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: 0 }}
      animate={{ scale: 1, rotate: 45 }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      className="grid size-20 place-items-center rounded-xl bg-signal shadow-[0_0_80px_rgb(255_79_31/0.5)]"
    >
      <motion.svg viewBox="0 0 24 24" className="size-9 -rotate-45" fill="none" stroke="#0A0A0B" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.45 }} />
      </motion.svg>
    </motion.div>
  );
}
