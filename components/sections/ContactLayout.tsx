import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CalEmbed } from "@/components/forms/CalEmbed";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { site } from "@/content/site";

/** Split contact layout: form left; booking / contact card + map right (CLAUDE.md §7). */
export function ContactLayout({ source }: { source: "contact" | "demo" }) {
  return (
    <section aria-label={source === "demo" ? "Book a demo" : "Contact"} className="pb-24">
      <div className="container-x grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div className="card p-6 md:p-10">
          <h2 className="h3 mb-8 !text-2xl">{source === "demo" ? "Tell us about your leads" : "Send us a message"}</h2>
          <Suspense fallback={<div className="min-h-[520px]" />}>
            <ContactForm source={source} />
          </Suspense>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card p-4 md:p-6">
            <Tabs defaultValue={source === "demo" ? "book" : "details"}>
              <TabsList className="w-full" aria-label="Contact options">
                <TabsTrigger value="book" className="flex-1">Book a call</TabsTrigger>
                <TabsTrigger value="details" className="flex-1">Contact details</TabsTrigger>
              </TabsList>
              <TabsContent value="book" className="mt-4">
                <CalEmbed />
              </TabsContent>
              <TabsContent value="details" className="mt-4">
                <div className="space-y-1 rounded-2xl border border-line-dark bg-ink p-5">
                  <p className="text-lg font-bold text-white">{site.founder.name}</p>
                  <p className="text-[14px] text-muted-dark-2">{site.founder.role}, MGRS Global</p>
                </div>
                <ul className="mt-3 divide-y divide-line-dark rounded-2xl border border-line-dark bg-ink">
                  {[
                    { icon: Phone, label: "Phone", value: site.phone.display, href: site.phone.tel },
                    { icon: MessageCircle, label: "WhatsApp", value: site.phone.display, href: site.whatsapp, external: true },
                    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
                  ].map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
                      >
                        <c.icon className="size-5 flex-none text-champagne" aria-hidden />
                        <span className="min-w-0">
                          <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">{c.label}</span>
                          <span className="block truncate font-semibold text-white">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-start gap-4 px-5 py-4">
                    <MapPin className="mt-0.5 size-5 flex-none text-champagne" aria-hidden />
                    <address className="not-italic">
                      <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-dark-2">Office</span>
                      <span className="block font-semibold text-white">{site.address.line1}</span>
                      <span className="block text-[15px] text-muted-dark">{site.address.line2}</span>
                    </address>
                  </li>
                </ul>
              </TabsContent>
            </Tabs>
          </div>
          <MapEmbed className="min-h-[280px] flex-1" />
        </div>
      </div>
    </section>
  );
}
