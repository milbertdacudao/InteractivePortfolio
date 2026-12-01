"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type Project = {
  title: string;
  description: string;
  images: string[];
  metrics?: string[];
  tools: string[];
};

// Mirrors the Projects section of milbertautomates.vercel.app (same titles, descriptions, tools and images).
// Keep the two in sync: when a project changes there, change it here too.
const img = (f: string) => `/project-images/${f}`;
const projects: Project[] = [
  {
    title: "AI Voice Appointment Setter",
    description:
      "An AI voice agent that answers real phone calls, checks calendar availability, and books, reschedules or cancels appointments, logging everything to the CRM automatically.",
    images: [img("voice-1.png")],
    tools: ["n8n", "AI Voice Agent", "CRM"],
  },
  {
    title: "Document-Based AI Agent",
    description:
      "An AI assistant that answers questions strictly from a document you provide, and declines when the answer isn't there. Ideal for FAQs, policies and information requests.",
    images: [img("docai-1.png"), img("docai-2.png"), img("docai-3.png")],
    tools: ["n8n", "AI Agent", "API"],
  },
  {
    title: "Lead Enrichment & Scoring",
    description:
      "Captures new leads, enriches them with Apollo, scores and prioritizes them, saves them to Google Sheets and alerts sales in Slack about high-priority leads, with AI-drafted follow-up emails.",
    images: [
      img("enrich-brief.png"),
      img("Zapier_Lead_Enrichment_Automation_with_Apollo_API_1.jpg"),
      img("Zapier_Lead_Enrichment_Automation_with_Apollo_API_2.jpg"),
    ],
    tools: ["Zapier", "Apollo API", "Google Sheets", "Slack"],
  },
  {
    title: "GoHighLevel Lead Capture & Follow-ups",
    description:
      "Leads choose how they want to be contacted on an opt-in form, and GoHighLevel automatically sends an email or SMS, or creates a call task for a live agent.",
    images: [
      img("GoHighLevel_-_Leads_Opt-in_Form.png"),
      img("GoHighLevel_-_List_of_Automations.png"),
      img("GoHighLevel_-_Email_Reachout_Followup.png"),
      img("GoHighLevel_-_SMS_Reachout_Followup.png"),
      img("GoHighLevel_-_Call_Reachout_Followup.png"),
    ],
    metrics: ["Every lead followed up"],
    tools: ["GoHighLevel", "Lead Capture"],
  },
  {
    title: "Lead Compilation Workflow",
    description:
      "Compiles leads from multiple Google Sheets into one master file and posts the result to a Discord channel.",
    images: [img("n8n_Lead_Compilation_Workflow.png"), img("leadcomp-2.png")],
    tools: ["n8n", "Google Sheets", "Discord"],
  },
  {
    title: "Xero Report to Asana",
    description:
      "When a task is marked complete in Asana, generates the past year's Xero account transactions report as a CSV and attaches it to the task.",
    images: [
      img("Make.com_Generate_and_Attach_Report_from_Xero_to_Asana.jpg"),
      img("xero-2.png"),
      img("xero-3.png"),
    ],
    tools: ["Make.com", "Xero", "Asana"],
  },
  {
    title: "Order Monitoring & Notifications",
    description:
      "Watches for new orders on a WordPress e-commerce site, updates Google Sheets, and notifies the customer once the order ships.",
    images: [img("zapier_automation.jpg"), img("zapier-2.jpg")],
    tools: ["Zapier", "WordPress", "Google Sheets"],
  },
  {
    title: "AI Blog Post Generator",
    description:
      "Transcribes newly uploaded videos from Google Drive and turns them into AI-written blog posts.",
    images: [img("AI_Enabled_Blog_Post_Generator.jpg")],
    tools: ["Zapier", "ChatGPT API"],
  },
  {
    title: "Request Helpdesk App",
    description:
      "A centralized helpdesk for a bank: employees submit and track customer data requests, with approvals, SLA monitoring and a full audit trail.",
    images: [
      img("powerapps-login_new_blur.png"),
      img("powerapps-dashboard_safe.png"),
      img("powerapps-form_new_blur.png"),
      img("powerapps-admin_new_blur.png"),
    ],
    metrics: ["1.8 FTEs saved"],
    tools: ["Power Apps", "Power Automate"],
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

type Viewer = { title: string; images: string[]; index: number };

const arrowBtn =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-1 text-white hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";

// Steps through a project's images. All images stay mounted (hidden ones at opacity 0)
// so they download up front and "next" switches instantly.
function Thumb({ project, onOpen }: { project: Project; onOpen: (v: Viewer) => void }) {
  const [index, setIndex] = useState(0);
  const count = project.images.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <div className="group/thumb relative w-full h-32 overflow-hidden bg-white">
      <button
        type="button"
        onClick={() => onOpen({ title: project.title, images: project.images, index })}
        className="relative block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
        aria-label={`View full size: ${project.title}, image ${index + 1} of ${count}`}
      >
        {project.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            unoptimized // same file as the full-size viewer, so opening it reuses the browser cache instead of a second download
            className={`object-contain transition-opacity duration-200 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </button>
      {count > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrowBtn} left-1.5`}>
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrowBtn} right-1.5`}>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <span className="absolute top-1.5 right-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
            {index + 1} / {count}
          </span>
        </>
      )}
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded bg-black/60 p-1 text-white opacity-70 group-hover/thumb:opacity-100">
        <Maximize2 className="w-3 h-3" aria-hidden="true" />
      </span>
    </div>
  );
}

// Full-size viewer. Mounted fresh per opening (keyed by the caller), so it starts on the clicked image.
function Lightbox({ viewer, onClose }: { viewer: Viewer; onClose: () => void }) {
  const [index, setIndex] = useState(viewer.index);
  const count = viewer.images.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (count > 1 && e.key === "ArrowRight") go(1);
      if (count > 1 && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={viewer.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center justify-between text-white">
          <p className="text-sm font-semibold">
            {viewer.title}
            {count > 1 && <span className="ml-2 font-normal text-white/70">{index + 1} / {count}</span>}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative h-[78vh] rounded-lg bg-white">
          {/* All full-size images mount when the viewer opens, so the arrows switch instantly instead of waiting for a download */}
          {viewer.images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={i === index ? `${viewer.title}, image ${index + 1} of ${count}` : ""}
              aria-hidden={i !== index}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-150 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrowBtn} left-2 p-2`}>
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrowBtn} right-2 p-2`}>
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectCards() {
  const [viewer, setViewer] = useState<Viewer | null>(null);

  return (
    <>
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
            <Thumb project={project} onOpen={setViewer} />

            {/* Content */}
            <div className="p-3">
              <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-1">
                {project.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-2.5">
                {project.description}
              </p>

              {/* Metric badges */}
              {project.metrics && (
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
              )}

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

      {/* Portal to <body>: chat messages are animated (transformed), which would otherwise trap a fixed overlay inside the bubble */}
      {viewer &&
        createPortal(
          <Lightbox key={`${viewer.title}-${viewer.index}`} viewer={viewer} onClose={() => setViewer(null)} />,
          document.body
        )}
    </>
  );
}
