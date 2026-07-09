"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Paperclip,
  Mic,
  ChevronDown,
  Sparkles,
  Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAssistantStore } from "@/lib/platform/store";
import { ChatMessage, TypingIndicator } from "./ChatMessage";

const easeExpo: [number, number, number, number] = [0.19, 1, 0.22, 1];

const QUICK_SUGGESTIONS = [
  "I need 50 warehouse staff in Delhi",
  "Salary not credited this month",
  "My PF claim is pending",
  "Need BGV for new joinee",
];

/**
 * AIAssistant
 *
 * Floating chat widget mounted on every page.
 * Features:
 * - Opens/closes with animation
 * - AI routing and response (via useAssistantStore)
 * - Quick suggestion chips
 * - File upload (UI ready, wired to backend later)
 * - Typing indicator
 * - Auto-scroll to latest message
 */
export default function AIAssistant() {
  const {
    isOpen,
    isMinimized,
    isTyping,
    messages,
    toggleAssistant,
    closeAssistant,
    minimizeAssistant,
    sendMessage,
  } = useAssistantStore();

  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef       = useRef<HTMLInputElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, isMinimized]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    await sendMessage(text);
  };

  const handleSuggestion = async (suggestion: string) => {
    setInput("");
    await sendMessage(suggestion);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <>
      {/* ── Floating toggle button ─────────────────────────────────── */}
      <motion.button
        type="button"
        onClick={toggleAssistant}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className={cn(
          "fixed bottom-6 right-6 z-[450]",
          "flex items-center gap-2.5",
          "px-4 h-12 rounded-full",
          "text-white text-sm font-semibold",
          "shadow-[var(--shadow-xl)]",
          "transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#266EB6]"
        )}
        style={{ background: isOpen ? "#1d5a9a" : "#266EB6" }}
      >
        <motion.span
          key={isOpen ? "close" : "open"}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {isOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Bot className="w-4 h-4" aria-hidden="true" />
          )}
        </motion.span>
        <span className="hidden sm:inline">{isOpen ? "Close" : "YOMA AI"}</span>
        {/* Unread dot */}
        {!isOpen && (
          <span
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-[#0D1420] animate-pulse"
            style={{ background: "#F18024" }}
            aria-hidden="true"
          />
        )}
      </motion.button>

      {/* ── Chat window ───────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: easeExpo }}
            className={cn(
              "fixed bottom-[88px] right-6 z-[440]",
              "w-[360px] sm:w-[400px]",
              "rounded-2xl overflow-hidden",
              "shadow-[var(--shadow-2xl)]",
              "flex flex-col"
            )}
            style={{
              background: "#0D1420",
              border: "1px solid rgba(38,110,182,0.30)",
              maxHeight: "calc(100dvh - 120px)",
            }}
            role="dialog"
            aria-label="YOMA AI Assistant"
            aria-modal="false"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3.5 shrink-0"
              style={{
                background: "#266EB6",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-7 h-7 rounded-full bg-white/20">
                  <Sparkles className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none" style={{ fontFamily: "var(--font-sans)" }}>
                    YOMA AI
                  </p>
                  <p className="text-[10px] text-white/70 mt-0.5">Workforce Intelligence</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {/* Online indicator */}
                <span className="flex items-center gap-1 text-[10px] text-white/70 mr-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" aria-hidden="true" />
                  Online
                </span>
                <button
                  type="button"
                  onClick={minimizeAssistant}
                  aria-label="Minimize"
                  className="flex items-center justify-center w-7 h-7 rounded-lg text-white/70 hover:text-white hover:bg-white/15 transition-colors"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeAssistant}
                  aria-label="Close"
                  className="flex items-center justify-center w-7 h-7 rounded-lg text-white/70 hover:text-white hover:bg-white/15 transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[280px]"
              style={{ scrollbarWidth: "thin" }}
              role="list"
              aria-label="Chat messages"
            >
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick suggestions — show only after welcome */}
            {messages.length === 1 && (
              <div className="px-4 pb-3 flex flex-wrap gap-1.5 shrink-0">
                {QUICK_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSuggestion(s)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-lg text-[11px] font-medium",
                      "text-[#84b8f8] border transition-colors duration-150",
                      "hover:bg-[rgba(38,110,182,0.15)] hover:text-white"
                    )}
                    style={{ borderColor: "rgba(38,110,182,0.30)", background: "rgba(38,110,182,0.06)" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(255,255,255,0.07)" }} aria-hidden="true" />

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-3 py-3 shrink-0"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <button
                type="button"
                aria-label="Attach file"
                className="flex items-center justify-center w-8 h-8 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/8 transition-colors shrink-0"
              >
                <Paperclip className="w-4 h-4" aria-hidden="true" />
              </button>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything — hiring, payroll, PF..."
                aria-label="Message input"
                className={cn(
                  "flex-1 bg-transparent text-sm text-white placeholder:text-white/30",
                  "focus:outline-none"
                )}
                disabled={isTyping}
                autoComplete="off"
              />

              <button
                type="button"
                aria-label="Voice input"
                className="flex items-center justify-center w-8 h-8 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/8 transition-colors shrink-0"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-lg shrink-0",
                  "transition-all duration-150",
                  input.trim() && !isTyping
                    ? "text-white"
                    : "text-white/30 cursor-not-allowed"
                )}
                style={input.trim() && !isTyping ? { background: "#266EB6" } : {}}
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized state */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.button
            key="minimized"
            type="button"
            onClick={() => useAssistantStore.getState().openAssistant()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[88px] right-6 z-[440] flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-[var(--shadow-lg)]"
            style={{ background: "#266EB6", border: "1px solid rgba(255,255,255,0.15)" }}
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            YOMA AI — Click to expand
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
