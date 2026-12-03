import { AlertTriangle } from "lucide-react";
import { Prose } from "./Blocks";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="pb-24 pt-32 md:pt-40">
      <div className="container-x">
        <p className="eyebrow">Legal</p>
        <h1 className="h2 mt-4">{title}</h1>
        <p className="mt-3 font-mono text-[13px] text-muted-dark-2">Last updated: {updated}</p>
        <div className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-dashed border-signal/60 bg-signal-soft p-4 text-[15px] text-white">
          <AlertTriangle className="mt-0.5 size-5 flex-none text-signal" aria-hidden />
          <p>
            Draft for review. This page must be reviewed by a lawyer before launch (India DPDP Act 2023, TRAI telemarketing rules and WhatsApp
            Business policy). <span className="font-mono text-[12px]">[TBC]</span>
          </p>
        </div>
        <div className="mt-12">
          <Prose>{children}</Prose>
        </div>
      </div>
    </article>
  );
}
