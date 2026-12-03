"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

export function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "relative inline-flex h-7 w-12 flex-none items-center rounded-full border border-line-dark bg-ink-3 transition-colors data-[state=checked]:bg-signal",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-5 translate-x-1 rounded-full bg-white transition-transform duration-300 ease-[var(--ease-brand)] data-[state=checked]:translate-x-6 data-[state=checked]:bg-ink" />
    </SwitchPrimitive.Root>
  );
}
