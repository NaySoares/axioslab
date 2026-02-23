"use client";

import { motion } from "framer-motion";

interface CardProps {
  status?: string;
  statusActive?: boolean;
  description: string;
  repoUrl: string;
  repoName?: string;
  metadata?: {
    title: string;
    qtd: number;
  }[];
}

export function Card({
  status = "Ativo",
  statusActive = true,
  description,
  repoUrl,
  repoName = "GitHub",
  metadata,
}: Readonly<CardProps>) {

  return (
    <>
      <div className="text-white bg-black border-2 border-[#30363c] rounded-lg shadow-md w-full max-w-md min-h-75">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700">
          <span className="relative flex h-3 w-3">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                statusActive ? `bg-green-400 animate-ping` : "bg-gray-400"
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-3 w-3 ${
                statusActive ? `bg-green-500` : "bg-gray-500"
              }`}
            />
          </span>
          <span className="text-sm font-medium">{status}</span>
        </div>

        {/* Body */}
        <div className="px-4 py-4">
          <motion.p
            className="text-gray-300 text-sm border-b-2 border-gray-700 pb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {description}
          </motion.p>
          {metadata && (
            <div className="mt-4">
              {metadata.map((item, index) => (
                <motion.div
                  key={index}
                  className="mb-2 flex flex-row gap-2 items-center"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                >
                  <h3 className="text-gray-400 text-xs uppercase tracking-wide">{item.title}:</h3>
                  <p className="text-gray-300 text-sm">{item.qtd}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}

      </div>
      <div className="px-4 py-1">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-green-500 hover:text-green-400 hover:underline transition-colors"
          >
            {repoName}
          </a>
        </div>
    </>
  );
}