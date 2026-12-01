"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Loan Booking Automation",
    description:
      "End-to-end automation for Car, Housing, Personal, and Business Loan booking — scaled loan services without adding headcount.",
    image: "/project-images/loan-booking-automation-tool.png",
    metrics: ["5 FTEs saved", "~200 hrs saved/week", "4 loan types"],
    tools: ["Power Automate", "VBA", "Selenium", "SharePoint"],
  },
  {
    title: "Customer Data Center Workflow",
    description:
      "Self-service portal for bank employees to request existing customer information — customers are no longer asked twice for the same documents.",
    image: "/project-images/cdc-workflow.webp",
    metrics: ["1.8 FTEs saved", "~72 hrs saved/week", "Faster processing"],
    tools: ["PowerApps", "Power Automate"],
  },
  {
    title: "AI Video Content Automation",
    description:
      "AI pipeline that transcribes long-form video and auto-generates multiple viral clips for social media distribution.",
    image: "/project-images/ai-automation-for-social-media-content.png",
    metrics: ["Auto-transcription", "Many clips per video", "Social-ready"],
    tools: ["n8n", "AI Tools", "API Integration"],
  },
  {
    title: "Reporting Automation",
    description:
      "Automated reporting workflows that eliminated manual data processing, saving the equivalent of 1.5 FTEs.",
    image: "/project-images/alteryx.png",
    metrics: ["1.5 FTEs saved", "~60 hrs saved/week", "Avoided new hires"],
    tools: ["Alteryx"],
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 16 },
  },
};

export default function ProjectCards() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 w-full"
    >
      {projects.map((project) => (
        <motion.div
          key={project.title}
          variants={card}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="group rounded-xl overflow-hidden border transition-colors
            bg-white/80 border-zinc-200/80 hover:border-cyan-400/30
            dark:bg-zinc-900/60 dark:border-zinc-800 dark:hover:border-cyan-500/30"
        >
          {/* Screenshot */}
          <div className="relative w-full h-28 overflow-hidden bg-zinc-100 dark:bg-zinc-800/50">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Content */}
          <div className="p-3">
            <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-1">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-2.5 line-clamp-2">
              {project.description}
            </p>

            {/* Metric badges */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {project.metrics.map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium
                    bg-cyan-50 text-cyan-700 border border-cyan-200/60
                    dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20"
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Tool tags */}
            <div className="flex flex-wrap gap-1">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded
                    text-zinc-500 bg-zinc-100
                    dark:text-zinc-500 dark:bg-zinc-800/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
