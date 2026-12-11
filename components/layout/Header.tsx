"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X, ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Diamond } from "@/components/brand/Diamond";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Magnetic } from "@/components/motion/Magnetic";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { openCommandPalette } from "./palette-events";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        // Once scrolled, slide the announcement bar away and keep the capsule.
        scrolled ? "-translate-y-9" : "translate-y-0",
      )}
    >
      {/* Announcement bar */}
      <div className="flex h-9 items-center border-b border-line-dark bg-ink/90 text-[12.5px] backdrop-blur">
        <div className="container-x flex items-center justify-between gap-4">
          <p className="flex min-w-0 items-center gap-2 text-muted-dark">
            <Diamond size={6} />
            <span className="truncate">
              Early access open<span className="hidden sm:inline"> — an AI agent that calls every Meta lead in your own voice</span><span className="sm:hidden"> · AI that calls every lead</span>.
            </span>
            <Link prefetch={false} href="/demo" className="hidden flex-none items-center gap-1 font-semibold text-white hover:text-champagne md:inline-flex">
              Book a demo <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </p>
          <div className="hidden flex-none items-center gap-5 text-muted-dark-2 md:flex">
            <a href={site.phone.tel} className="hover:text-white">{site.phone.display}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Capsule nav */}
      <div className="container-x pt-3">
        <div className={cn("capsule mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-[max-width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[60px] md:pl-6", scrolled && "is-scrolled lg:max-w-[960px]")}>
          <Link href="/" aria-label="MGRS Global — home" className="rounded-md">
            <Logo size={26} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                    active ? "bg-white/[0.06] text-white" : "text-muted-dark-2 hover:text-white",
                  )}
                >
                  {item.label}
                  {active && <Diamond size={5} className="absolute -bottom-0.5 left-1/2 -translate-x-1/2" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden h-10 items-center gap-2 rounded-full border border-line-dark px-3 text-sm text-muted-dark-2 transition-colors hover:border-muted-dark-2 hover:text-white md:inline-flex"
              aria-label="Search and quick actions (Ctrl K)"
            >
              <Search className="size-4" aria-hidden />
              <kbd className="font-mono text-[11px] tracking-wide">⌘K</kbd>
            </button>
            <Magnetic className="hidden sm:inline-flex">
              <Button asChild size="sm" className="h-10 px-5">
                <Link prefetch={false} href="/demo">Book a demo</Link>
              </Button>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-line-dark text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="container-x flex h-16 items-center justify-between">
            <Logo size={28} />
            <SheetClose
              className="grid size-10 place-items-center rounded-full border border-line-dark text-white"
              aria-label="Close menu"
            >
              <X className="size-5" aria-hidden />
            </SheetClose>
          </div>
          <nav aria-label="Mobile" className="container-x mt-8 flex flex-1 flex-col">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((item, i) => (
              <div key={item.href} className="rise" style={{ animationDelay: `${50 + i * 50}ms`, animationDuration: "450ms" }}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between border-b border-line-dark py-4 text-3xl font-extrabold tracking-tight text-white"
                >
                  {item.label}
                  <ArrowUpRight className="size-6 text-muted-dark-2" aria-hidden />
                </Link>
              </div>
            ))}
            <div className="mt-auto space-y-3 pb-10 pt-8">
              <Button asChild size="lg" className="w-full">
                <Link prefetch={false} href="/demo">Book a demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full">
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
