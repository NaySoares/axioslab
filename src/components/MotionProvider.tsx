"use client";

import { MotionConfig } from "framer-motion";

/** Animações curtas em todo o site, desligadas para quem pede movimento reduzido. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
