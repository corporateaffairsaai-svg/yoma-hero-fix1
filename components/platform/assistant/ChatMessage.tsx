"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/types/platform";

interface ChatMessageProps {
  message: Message;
}

/**
 * ChatMessage
 * Renders a single chat bubble.
 * AI messages support **bold** markdown syntax.
 * User messages are plain text.
 */
export function ChatMessage({ message }: ChatMessageProps) {
  const isAI    = message.sender === "ai";
  const isUser  = message.sender === "user";
  void message.sender; // agent handled via !isUser

  return (
    <div
      className={cn(
        "flex gap-2.5",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
      role="listitem"
    >
      {/* Avatar */}
      {!isUser && (
        <div
          className="flex items-center justify-center w-7 h-7 rounded-full shrink-0 text-white text-[11px] font-bold mt-1"
          style={{ background: isAI ? "#266EB6" : "#F18024" }}
          aria-hidden="true"
        >
          {isAI ? "AI" : "AG"}
        </div>
      )}

      {/* Bubble */}
      <div
        className={cn(
          "max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm text-white"
            : "rounded-tl-sm text-white/90"
        )}
        style={
          isUser
            ? { background: "#266EB6" }
            : { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }
        }
      >
        <FormattedContent content={message.content} />
        <p className={cn("text-[10px] mt-1.5", isUser ? "text-white/55" : "text-white/35")}>
          {formatTime(message.timestamp)}
          {isAI && message.aiConfidence && message.aiConfidence >= 0.8 && (
            <span className="ml-1.5 text-[#F18024]">✓ AI</span>
          )}
        </p>
      </div>
    </div>
  );
}

/** Simple **bold** markdown renderer */
function FormattedContent({ content }: { content: string }) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
        }
        // Render newlines
        return part.split("\n").map((line, j, arr) => (
          <span key={`${i}-${j}`}>
            {line}
            {j < arr.length - 1 && <br />}
          </span>
        ));
      })}
    </span>
  );
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2.5" role="status" aria-label="AI is typing">
      <div
        className="flex items-center justify-center w-7 h-7 rounded-full shrink-0 text-white text-[11px] font-bold"
        style={{ background: "#266EB6" }}
        aria-hidden="true"
      >
        AI
      </div>
      <div
        className="flex items-center gap-1.5 px-3.5 py-3 rounded-2xl rounded-tl-sm"
        style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "#266EB6",
              animation: `typingDot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
