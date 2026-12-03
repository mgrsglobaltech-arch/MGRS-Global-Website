"use client";

import { LazyMotion } from "motion/react";

const loadFeatures = () => import("./features").then((r) => r.default);

/**
 * Animation features are fetched after hydration, so components only ship the
 * tiny `m.*` renderers in their first-load JS. Components must use `m` from
 * "motion/react-m" (strict mode throws if `motion.*` is used).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
