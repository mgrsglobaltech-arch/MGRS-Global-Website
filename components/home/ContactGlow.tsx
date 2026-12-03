import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

/** Closing CTA: a dark card with an orange-to-white glow rising from the bottom. */
export function ContactGlow() {
  return (
    <section aria-labelledby="cta-title" className="pb-24 pt-8 md:pb-32">
      <div className="container-x">
        <div className="glow-card px-6 pb-40 pt-16 text-center md:pb-52 md:pt-24">
          <h2 id="cta-title" className="relative z-10 mx-auto max-w-3xl text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Stop losing leads you already paid for.
          </h2>
          <div className="relative z-10 mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link prefetch={false} href="/demo">
                Book a demo <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
