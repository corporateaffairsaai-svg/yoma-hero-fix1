import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { analyzeMessage, generateTicketId, generateLeadId, calculateSLA } from "@/lib/platform/ai/routing";

/**
 * POST /api/email-classify
 *
 * Inbound email classification engine.
 * Called by:
 * - Email webhook (Resend inbound, SendGrid inbound, Postmark)
 * - Manual email import
 * - Gmail/Outlook integration (via OAuth webhook)
 *
 * Returns classification + auto-created ticket or lead ID.
 *
 * Production integration:
 *   Resend:    Set inbound webhook → this endpoint
 *   SendGrid:  Parse API webhook → this endpoint
 *   Gmail:     Pub/Sub push notification → this endpoint
 */

interface InboundEmail {
  /** From address */
  from: string;
  /** Sender name (if available) */
  fromName?: string;
  /** Email subject */
  subject: string;
  /** Plain-text body */
  body: string;
  /** Company extracted from email domain */
  companyDomain?: string;
  /** Any attachments */
  attachments?: { name: string; url: string }[];
  /** Message ID for deduplication */
  messageId?: string;
}

interface ClassificationResult {
  messageId: string;
  classification: {
    intent: string;
    department: string;
    priority: string;
    confidence: number;
    isBusinessLead: boolean;
    isAssociateQuery: boolean;
    sentiment: "positive" | "neutral" | "negative";
    urgencyScore: number;
    extractedEntities: Record<string, string | number>;
  };
  action: "ticket_created" | "lead_created" | "auto_answered" | "escalated";
  ticketId?: string;
  leadId?: string;
  suggestedReply?: string;
}

function extractSentiment(text: string): "positive" | "neutral" | "negative" {
  const neg = ["urgent", "complaint", "issue", "problem", "not credited", "pending", "wrong", "mistake", "error", "delay", "unhappy", "dissatisfied", "escalate"];
  const pos = ["interested", "proposal", "looking forward", "partnership", "opportunity", "great", "excellent"];
  const lower = text.toLowerCase();
  const negCount = neg.filter((w) => lower.includes(w)).length;
  const posCount = pos.filter((w) => lower.includes(w)).length;
  if (negCount > posCount) return "negative";
  if (posCount > negCount) return "positive";
  return "neutral";
}

function extractCompanyFromEmail(email: string): string {
  const domain = email.split("@")[1] ?? "";
  if (!domain || domain.includes("gmail") || domain.includes("yahoo") || domain.includes("outlook")) {
    return "Individual";
  }
  return domain.split(".")[0].charAt(0).toUpperCase() + domain.split(".")[0].slice(1);
}

export async function POST(request: NextRequest) {
  try {
    const email: InboundEmail = await request.json();

    if (!email.body || !email.from) {
      return NextResponse.json({ error: "from and body are required" }, { status: 400 });
    }

    // Combine subject + body for classification
    const fullText = `${email.subject ?? ""} ${email.body}`.trim();

    const routing = analyzeMessage(fullText);
    const sentiment = extractSentiment(fullText);
    void (email.companyDomain
      ? extractCompanyFromEmail(email.companyDomain)
      : extractCompanyFromEmail(email.from));

    const messageId = email.messageId ?? `msg-${Date.now()}`;
    const urgencyScore = Math.round(routing.confidence * 100);

    const classification: ClassificationResult["classification"] = {
      intent: routing.intent,
      department: routing.department,
      priority: routing.priority,
      confidence: routing.confidence,
      isBusinessLead: routing.action === "lead",
      isAssociateQuery: routing.intent === "payroll" || routing.intent === "pf_claim",
      sentiment,
      urgencyScore,
      extractedEntities: routing.extractedEntities,
    };

    let result: ClassificationResult;

    if (routing.action === "lead") {
      const leadId = generateLeadId();
      result = {
        messageId,
        classification,
        action: "lead_created",
        leadId,
        suggestedReply: routing.suggestedResponse,
      };
    } else if (routing.action === "escalate") {
      const ticketId = generateTicketId();
      const sla = calculateSLA(routing.priority);
      result = {
        messageId,
        classification,
        action: "escalated",
        ticketId,
        suggestedReply: routing.suggestedResponse,
      };
      void sla; // Used for storage in production
    } else {
      const ticketId = generateTicketId();
      const sla = calculateSLA(routing.priority);
      result = {
        messageId,
        classification,
        action: "ticket_created",
        ticketId,
        suggestedReply: routing.suggestedResponse,
      };
      void sla;
    }

    // In production:
    // - Save ticket/lead to database
    // - Send auto-reply via Resend/SendGrid
    // - Notify assigned agent via WebSocket/push
    // - Log to audit trail

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/email-classify]", error);
    return NextResponse.json({ error: "Classification failed" }, { status: 500 });
  }
}
