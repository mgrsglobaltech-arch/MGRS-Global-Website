import { Building2, Car, GraduationCap, Home, Stethoscope, Wrench } from "lucide-react";
import { industries } from "@/content/industries";

const icons: Record<string, React.ElementType> = {
  "real-estate": Building2,
  education: GraduationCap,
  healthcare: Stethoscope,
  auto: Car,
  interiors: Home,
};

/** Light panel: one card per industry with the AI's opening question. */
export function UseCases() {
  return (
    <section aria-labelledby="uses-title" className="light-panel py-20 md:py-28">
      <div className="container-x">
        <div className="text-center">
          <h2 id="uses-title" className="h2 mx-auto max-w-3xl">Made for businesses that run lead ads.</h2>
          <p className="mt-3 text-[14px] text-muted">Sample scripts · industries [TBC]</p>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = icons[ind.id] ?? Wrench;
            return (
              <li key={ind.id} className="rounded-[22px] border border-ink/[0.07] bg-white p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-ink text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-[18px] font-bold">{ind.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">&ldquo;{ind.question}&rdquo;</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
