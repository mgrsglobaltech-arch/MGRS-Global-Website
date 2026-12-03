"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowRight,
  Calculator,
  CalendarCheck,
  MessageCircle,
  FileText,
  Mail,
  Phone,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/sheet";
import { site } from "@/content/site";

import { PALETTE_EVENT as EVENT } from "./palette-events";

type Item = { label: string; href: string; icon: React.ElementType; external?: boolean; keywords?: string[] };

const groups: { heading: string; items: Item[] }[] = [
  {
    heading: "Quick actions",
    items: [
      { label: "Book a demo", href: "/demo", icon: CalendarCheck, keywords: ["meeting", "call"] },
      { label: "WhatsApp us", href: site.whatsapp, icon: MessageCircle, external: true, keywords: ["chat"] },
      { label: "Calculate ROI", href: "/pricing#roi", icon: Calculator, keywords: ["roi", "calculator", "revenue"] },
      { label: "Email us", href: `mailto:${site.email}`, icon: Mail, external: true },
      { label: "Call us", href: site.phone.tel, icon: Phone, external: true },
    ],
  },
  {
    heading: "Pages",
    items: [
      { label: "Home", href: "/", icon: FileText },
      { label: "AI Lead Automation", href: "/product", icon: FileText, keywords: ["product", "voice", "agent"] },
      { label: "Pricing", href: "/pricing", icon: FileText, keywords: ["plans", "cost"] },
      { label: "Services", href: "/services", icon: FileText },
      { label: "Software & App Development", href: "/services/software-development", icon: FileText },
      { label: "IT Staffing & Consulting", href: "/services/it-staffing", icon: FileText, keywords: ["hire", "developers"] },
      { label: "Meta Ads Management", href: "/services/meta-ads", icon: FileText, keywords: ["facebook", "instagram"] },
      { label: "Creatives & Video", href: "/services/creatives", icon: FileText },
      { label: "About", href: "/about", icon: FileText },
      { label: "Careers", href: "/careers", icon: FileText, keywords: ["jobs", "internship"] },
      { label: "Contact", href: "/contact", icon: FileText },
    ],
  },
  {
    heading: "Jump to",
    items: [
      { label: "How it works", href: "/#how-it-works", icon: ArrowRight },
      { label: "Hear the AI agent", href: "/#call-demo", icon: ArrowRight },
      { label: "WhatsApp follow-up", href: "/product#whatsapp", icon: ArrowRight },
      { label: "Dashboard preview", href: "/product#dashboard", icon: ArrowRight },
      { label: "FAQ", href: "/#faq", icon: ArrowRight },
    ],
  },
];

export default function CommandPalette({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENT, onOpen);
    };
  }, []);

  const run = (item: Item) => {
    setOpen(false);
    if (item.external) window.open(item.href, item.href.startsWith("http") ? "_blank" : "_self");
    else router.push(item.href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0" aria-describedby={undefined}>
        <DialogTitle className="sr-only">Search and quick actions</DialogTitle>
        <Command label="Search and quick actions" className="flex max-h-[70vh] flex-col">
          <Command.Input
            autoFocus
            placeholder="Jump to a page or action…"
            className="h-14 w-full border-b border-line-dark bg-transparent px-5 text-base text-white placeholder:text-muted-dark-2 focus:outline-none"
          />
          <Command.List className="overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center text-sm text-muted-dark-2">No results.</Command.Empty>
            {groups.map((g) => (
              <Command.Group
                key={g.heading}
                heading={g.heading}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-muted-dark-2"
              >
                {g.items.map((item) => (
                  <Command.Item
                    key={item.label}
                    value={item.label}
                    keywords={item.keywords}
                    onSelect={() => run(item)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-muted-dark data-[selected=true]:bg-signal-soft data-[selected=true]:text-white"
                  >
                    <item.icon className="size-4 text-muted-dark-2" aria-hidden />
                    {item.label}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
