"use client";

import Link from "next/link";
import { BackgroundGrid } from "../components/BackgroundGrid";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { Content } from "./content";
import { motion } from "framer-motion";
import { projects, siteInfo } from "../data";

export default function Home() {

  return (
    <>
      <BackgroundGrid>
        <main className="flex min-h-screen items-center justify-center font-sans flex-col gap-8 md:gap-16 p-4 md:p-16">
          <div className="flex-1 w-full flex flex-col md:flex-row justify-center items-center gap-6 md:gap-20 p-4 md:p-16 text-center md:text-left">
            <motion.h1
              className="text-4xl sm:text-6xl md:text-8xl font-medium"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {siteInfo.title}
            </motion.h1>
            <motion.p
              className="text-gray-300 font-light ml-0 md:ml-4 max-w-sm md:max-w-none"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              {siteInfo.description}
              <br />
              <span className="block">Design, código e infra.</span>
              <br />
              <Link href={siteInfo.contactUrl} className="text-green-500 hover:text-green-400">
                {siteInfo.contact}
              </Link>
            </motion.p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center md:items-start w-full px-4 md:px-0">
              {projects.map((project, index) => (
                <motion.div
                  key={project.name}
                  className="flex items-center justify-center flex-col gap-2 w-full md:w-auto"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                >
                  <Badge color={project.color}>{project.name}</Badge>
                  <Card
                    status={project.status}
                    statusActive={project.statusActive}
                    description={project.description}
                    repoUrl={project.repoUrl}
                    repoName={project.repoName}
                    metadata={project.metadata}
                  />
                </motion.div>
              ))}
            </div>
            <Content />
        </main>
      </BackgroundGrid>
    </>
  );
}
