"use client";

import { motion } from "framer-motion";
import { stats } from "../data";

export function Content() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-10 md:gap-20 py-10 px-4 md:px-0">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Como as coisas funciona?
          <br />
          O Lab em números, tudo que foi feito, testado e aprendido.
        </h2>
      </motion.div>
      <div className="flex flex-col md:flex-row gap-8">
        {stats.map((item, index) => (
          <motion.div
            key={item.title}
            className="flex flex-col items-center gap-2 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
          >
            <motion.h3
              className="text-5xl md:text-7xl font-bold"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.15 }}
            >
              {item.info}
            </motion.h3>
            <p className="text-white text-sm font-bold uppercase tracking-wide">{item.title}</p>
            <p className="text-gray-500 text-sm text-center max-w-xs">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}