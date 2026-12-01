"use client";

import { useChat } from "ai/react";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sun, Moon, RotateCcw } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import Avatar from "./Avatar";
import ChatMessage from "./ChatMessage";
import SuggestionChips from "./SuggestionChips";

type AvatarState = "idle" | "thinking" | "speaking";

const quickPrompts = [
  "What are your skills?",
  "Show me your projects",
  "How can we work together?",
  "Tell me about your experience",
];

export default function ChatInterface() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    append,
    setMessages,
    error,
    reload,
  } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isDark, toggle } = useTheme();

  const hasStarted = messages.length > 0;

  const getAvatarState = (): AvatarState => {
    if (!isLoading) return "idle";
    const last = messages[messages.length - 1];
    if (last?.role === "assistant") return "speaking";
    return "thinking";
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSuggestion = (text: string) => {
    append({ role: "user", content: text });
  };

  const handleRestart = () => {
    setMessages([]);
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col min-h-[100dvh] max-w-3xl mx-auto px-4">
      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-20 flex items-center gap-2">
        {/* Restart button — only in chat mode */}
        <AnimatePresence>
          {hasStarted && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleRestart}
              aria-label="New conversation"
              className="p-2.5 rounded-full border transition-all backdrop-blur-sm active:scale-95
                bg-white/70 border-zinc-300 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900
                dark:bg-zinc-900/60 dark:border-zinc-700/50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <RotateCcw size={15} strokeWidth={2} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="p-2.5 rounded-full border transition-all backdrop-blur-sm active:scale-95
            bg-white/70 border-zinc-300 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900
            dark:bg-zinc-900/60 dark:border-zinc-700/50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
        >
          {isDark ? (
            <Sun size={16} strokeWidth={1.8} />
          ) : (
            <Moon size={16} strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Avatar + greeting header */}
      <motion.div
        layout
        className="flex flex-col items-center shrink-0"
        animate={{
          paddingTop: hasStarted ? 20 : "18vh",
          paddingBottom: hasStarted ? 8 : 24,
        }}
        transition={{ type: "spring", stiffness: 70, damping: 20 }}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 70, damping: 20 }}
        >
          <Avatar state={getAvatarState()} size={hasStarted ? 52 : 150} />
        </motion.div>

        <AnimatePresence>
          {!hasStarted && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-center mt-7"
            >
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">
                Hey, I&apos;m Milbert{" "}
                <motion.span
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                  transition={{
                    duration: 2.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                  className="inline-block origin-[70%_70%]"
                >
                  {"👋"}
                </motion.span>
              </h1>
              <p className="text-zinc-500 dark:text-zinc-500 mt-3 text-base md:text-lg">
                AI Automation Specialist &mdash; Quezon City, PH
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {hasStarted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 dark:text-zinc-600 text-xs mt-1.5 tracking-wide"
            >
              Milbert&apos;s AI Assistant
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Messages area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 pb-2">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-end"
            >
              <div className="bg-white/80 border border-cyan-400/20 dark:bg-zinc-900/80 dark:border-cyan-500/15 rounded-2xl rounded-br-md px-5 py-3.5 shadow-sm dark:shadow-[0_0_20px_rgba(6,182,212,0.06)]">
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-[7px] h-[7px] bg-cyan-500/70 dark:bg-cyan-400/70 rounded-full"
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 0.65,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error — the API failed; let the visitor retry instead of showing an empty bubble */}
        {error && !isLoading && (
          <div role="alert" className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-br-md border border-rose-400/30 bg-rose-50 px-5 py-3.5 text-sm text-rose-900 dark:border-rose-500/25 dark:bg-rose-950/40 dark:text-rose-100">
              <p>Sorry, I couldn&apos;t answer just now. Please try again in a moment.</p>
              <button
                type="button"
                onClick={() => reload()}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-current/30 px-3 py-1 text-xs font-medium hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 dark:hover:bg-rose-900/40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Try again
              </button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion chips — landing only */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: 14, transition: { duration: 0.15 } }}
            transition={{ delay: 0.55 }}
            className="py-5"
          >
            <SuggestionChips onSelect={handleSuggestion} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input bar */}
      <div
        className={`sticky bottom-0 pb-5 pt-3 bg-gradient-to-t to-transparent ${
          isDark
            ? "from-[#050505] via-[#050505]/95"
            : "from-[#f4f4f5] via-[#f4f4f5]/95"
        }`}
      >
        {/* Quick prompts — in chat mode, above input */}
        <AnimatePresence>
          {hasStarted && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex gap-2 mb-2.5 overflow-x-auto pb-1 scrollbar-none"
            >
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSuggestion(prompt)}
                  className="shrink-0 px-3 py-1.5 rounded-full text-xs border transition-colors
                    border-zinc-300/50 text-zinc-500 bg-white/50 hover:text-cyan-600 hover:border-cyan-400/40 hover:bg-cyan-50/50
                    dark:border-zinc-700/40 dark:text-zinc-500 dark:bg-zinc-900/30 dark:hover:text-cyan-400 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-500/5"
                >
                  {prompt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="relative">
          <input
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            placeholder="Ask me anything about my projects, skills, experience, or how I can automate your business..."
            disabled={isLoading}
            className="w-full rounded-2xl pl-5 pr-14 py-4 text-[0.935rem] transition-all disabled:opacity-50 backdrop-blur-sm
              bg-white/80 border border-zinc-300 text-zinc-900 placeholder:text-zinc-400
              focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/15 focus:shadow-[0_0_24px_rgba(6,182,212,0.05)]
              dark:bg-zinc-900/70 dark:border-zinc-800 dark:text-white dark:placeholder:text-zinc-600
              dark:focus:border-cyan-500/35 dark:focus:ring-cyan-500/15 dark:focus:shadow-[0_0_24px_rgba(6,182,212,0.06)]"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all active:scale-95
              text-cyan-600 hover:text-cyan-700 hover:bg-cyan-500/10
              dark:text-cyan-500 dark:hover:text-cyan-400 dark:hover:bg-cyan-500/10
              disabled:text-zinc-400 dark:disabled:text-zinc-700 disabled:hover:bg-transparent disabled:cursor-not-allowed"
          >
            <Send size={18} strokeWidth={2} />
          </button>
        </form>
      </div>
    </div>
  );
}
