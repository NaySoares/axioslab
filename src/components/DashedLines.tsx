import { motion } from "framer-motion";

export function DashedLines() {
  const colorStroke = "var(--line)";
  return (
     <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Linha horizontal no topo */}
        <line
          x1="6.1%"
          y1="17%"
          x2="24%"
          y2="17%"
          stroke={colorStroke}
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        {/* Linha horizontal embaixo */}
        {/* <line
          x1="0"
          y1="85%"
          x2="100%"
          y2="85%"
          stroke={colorStroke}
          strokeWidth="1"
          strokeDasharray="8 6"
        /> */}
        {/* Linha vertical esquerda */}
        <line
          x1="23.8%"
          y1="0"
          x2="23.8%"
          y2="17%"
          stroke={colorStroke}
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        <line
          x1="6.1%"
          y1="17%"
          x2="6.1%"
          y2="50%"
          stroke={colorStroke}
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        {/* Linha vertical direita */}
        {/* <line
          x1="80%"
          y1="0"
          x2="80%"
          y2="100%"
          stroke={colorStroke}
          strokeWidth="1"
          strokeDasharray="8 6"
        /> */}
      </svg>
    </motion.div>

  )
}
