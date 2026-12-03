import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="noise relative grid min-h-[90vh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <div aria-hidden className="glow absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2" />
      <div className="relative">
        <div aria-hidden className="mx-auto mb-12 size-28 animate-spin-slow md:size-36">
          <div className="size-full rotate-45 rounded-md bg-signal shadow-[0_0_80px_rgb(255_79_31/0.45)]" />
        </div>
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="h2 mt-4">This page took a wrong turn</h1>
        <p className="lead mx-auto mt-4 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Button asChild size="lg" className="mt-10">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}
