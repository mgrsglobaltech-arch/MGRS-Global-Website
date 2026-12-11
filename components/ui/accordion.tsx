"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("border-b border-line-dark", className)} {...props} />;
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-white transition-colors hover:text-champagne md:text-xl",
          className,
        )}
        {...props}
      >
        {children}
        <span className="grid size-9 flex-none place-items-center rounded-full border border-line-dark transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-champagne group-data-[state=open]:text-champagne">
          <Plus className="size-4" aria-hidden />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden data-[state=closed]:animate-[acc-up_250ms_var(--ease-brand)] data-[state=open]:animate-[acc-down_300ms_var(--ease-brand)]"
      {...props}
    >
      <div className={cn("pb-6 pr-12 text-muted-dark", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
