"use client";

import { useEffect } from "react";

// The first render (server HTML + hydration) must not start hidden, or it delays LCP.
let hasMounted = false;

/** Quick fade/slide between routes — client-side navigations only (CSS; reduced motion handled globally). */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasMounted;
  useEffect(() => {
    hasMounted = true;
  }, []);
  return <div className={animate ? "page-in" : undefined}>{children}</div>;
}
