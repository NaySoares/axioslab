"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  color?: "green" | "blue" | "red" | "yellow";
}

export function Badge({ children, color = "green"}: Readonly<BadgeProps>) {
  const colorClasses = {
    green: "border-green-500",
    blue: "border-blue-500",
    red: "border-red-500",
    yellow: "border-yellow-500"
  };

  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-white bg-transparent border ${colorClasses[color]} text-sm font-medium w-50 justify-center`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
    >
      {children}
    </motion.div>
  );
}