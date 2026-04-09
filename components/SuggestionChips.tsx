"use client";

import { motion } from "framer-motion";
import { Briefcase, Wrench, Handshake, Sparkles } from "lucide-react";

const suggestions = [
  { text: "Show me your best projects", icon: Briefcase },
  { text: "What tools do you use?", icon: Wrench },
  { text: "How can we collaborate?", icon: Handshake },
  { text: "Tell me a fun fact", icon: Sparkles },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const chip = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};

interface SuggestionChipsProps {
  onSelect: (text: string) => void;
}

export default function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap justify-center gap-2.5"
    >
      {suggestions.map(({ text, icon: Icon }) => (
        <motion.button
          key={text}
          variants={chip}
          onClick={() => onSelect(text)}
          whileHover={{ scale: 1.04, borderColor: "rgba(6,182,212,0.4)" }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm backdrop-blur-sm cursor-pointer transition-colors
            border border-zinc-300/60 bg-white/50 text-zinc-600
            hover:text-cyan-600 hover:bg-zinc-100/70
            dark:border-zinc-700/60 dark:bg-zinc-900/40 dark:text-zinc-400
            dark:hover:text-cyan-400 dark:hover:bg-zinc-800/60"
        >
          <Icon size={15} strokeWidth={1.8} />
          <span>{text}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
