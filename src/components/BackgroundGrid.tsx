"use client";

import { motion } from "framer-motion";
import { DashedLines } from "./DashedLines";

export function BackgroundGrid({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
    <div className="fixed inset-0 -z-10">
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, var(--line) 1px, transparent 1px)',
            backgroundSize: '25px 25px',
          }}
        />
      </motion.div>
      <DashedLines />
    </div>
      {children}
    </>
  )
}