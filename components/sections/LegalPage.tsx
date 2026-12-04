import { Prose } from "./Blocks";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="pb-24 pt-32 md:pt-40">
      <div className="container-x">
        <p className="eyebrow">Legal</p>
        <h1 className="h2 mt-4">{title}</h1>
        <p className="mt-3 font-mono text-[13px] text-muted-dark-2">Last updated: {updated}</p>
        <div className="mt-12">
          <Prose>{children}</Prose>
        </div>
      </div>
    </article>
  );
}
