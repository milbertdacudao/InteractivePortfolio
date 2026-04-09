"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message } from "ai";
import ProjectCards from "./ProjectCards";

interface ChatMessageProps {
  message: Message;
}

const PROJECTS_MARKER = "[PROJECTS]";

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  // Split AI content around [PROJECTS] marker
  const segments = useMemo(() => {
    if (isUser || !message.content.includes(PROJECTS_MARKER)) {
      return [{ type: "text" as const, content: message.content }];
    }

    const parts = message.content.split(PROJECTS_MARKER);
    const result: Array<{ type: "text" | "projects"; content: string }> = [];

    parts.forEach((part, i) => {
      const trimmed = part.trim();
      if (trimmed) {
        result.push({ type: "text", content: trimmed });
      }
      if (i < parts.length - 1) {
        result.push({ type: "projects", content: "" });
      }
    });

    return result;
  }, [message.content, isUser]);

  const hasProjects = segments.some((s) => s.type === "projects");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, x: isUser ? -12 : 12 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className={`flex ${isUser ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`${hasProjects ? "max-w-[95%] md:max-w-[88%]" : "max-w-[88%] md:max-w-[78%]"} px-4 py-3 ${
          isUser
            ? "bg-zinc-200/60 dark:bg-zinc-800/70 rounded-2xl rounded-bl-md text-zinc-900 dark:text-zinc-100"
            : "bg-white/85 border border-cyan-400/20 shadow-sm dark:bg-zinc-900/80 dark:border-cyan-500/15 rounded-2xl rounded-br-md dark:shadow-[0_0_20px_rgba(6,182,212,0.06)] text-zinc-800 dark:text-zinc-200"
        }`}
      >
        {isUser ? (
          <p className="text-[0.935rem] leading-relaxed">{message.content}</p>
        ) : (
          <div className="chat-prose text-[0.935rem] leading-relaxed">
            {segments.map((seg, i) =>
              seg.type === "projects" ? (
                <ProjectCards key={`proj-${i}`} />
              ) : (
                <MarkdownBlock key={`md-${i}`} content={seg.content} />
              )
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function MarkdownBlock({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        strong: ({ children }) => (
          <strong className="text-cyan-600 dark:text-cyan-400 font-semibold">
            {children}
          </strong>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 underline underline-offset-2 transition-colors"
          >
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-inside mb-2 space-y-0.5 text-zinc-700 dark:text-zinc-300">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside mb-2 space-y-0.5 text-zinc-700 dark:text-zinc-300">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="text-zinc-700 dark:text-zinc-300">{children}</li>
        ),
        code: ({ className, children }) => {
          if (className) {
            return <code className={`${className} text-sm`}>{children}</code>;
          }
          return (
            <code className="bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-cyan-700 dark:text-cyan-300 text-xs font-mono">
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="bg-zinc-100/80 dark:bg-zinc-800/80 rounded-lg p-3 overflow-x-auto my-2 text-sm">
            {children}
          </pre>
        ),
        h1: ({ children }) => (
          <h1 className="text-lg font-bold mb-2 text-zinc-900 dark:text-zinc-100">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-base font-bold mb-1.5 text-zinc-900 dark:text-zinc-100">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-sm font-bold mb-1 text-zinc-900 dark:text-zinc-100">
            {children}
          </h3>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-cyan-500/40 pl-3 italic text-zinc-500 dark:text-zinc-400 my-2">
            {children}
          </blockquote>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
