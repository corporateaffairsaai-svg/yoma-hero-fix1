import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { analyzeMessage, generateTicketId, generateLeadId, calculateSLA } from "@/lib/platform/ai/routing";
import { getKBAnswerWithConfidence } from "@/lib/platform/knowledge";

/**
 * POST /api/assistant
 *
 * Processes a visitor message through the AI pipeline:
 * 1. KB search (confidence >= 0.80 → auto-answer)
 * 2. Intent routing (business lead / support ticket / escalate)
 * 3. Returns structured response for the frontend
 *
 * When integrated with OpenAI:
 * - Replace the KB/routing logic with an API call to GPT-4o
 * - Pass the routing result as a function call schema
 * - Keep this same response contract
 */

interface AssistantRequest {
  message: string;
  conversationId?: string;
  visitorType?: "business" | "associate" | "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const body: AssistantRequest = await request.json();
    const { message, conversationId = "anon" } = body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const trimmed = message.trim();

    // ── Step 1: KB lookup ────────────────────────────────────────────────────
    const kbResult = getKBAnswerWithConfidence(trimmed);

    if (kbResult && kbResult.confidence >= 0.80) {
      let answer = kbResult.answer;
      if (kbResult.actions?.length) {
        answer += `\n\n*Quick actions: ${kbResult.actions.join(" · ")}*`;
      }

      return NextResponse.json({
        type: "kb_answer",
        response: answer,
        confidence: kbResult.confidence,
        requiresTicket: false,
        conversationId,
      });
    }

    // ── Step 2: Intent routing ───────────────────────────────────────────────
    const routing = analyzeMessage(trimmed);
    let response = routing.suggestedResponse ?? "I'll help you with that right away.";

    // Prefix partial KB answer if available
    if (kbResult && kbResult.confidence >= 0.50) {
      response = `${kbResult.answer}\n\n---\n${response}`;
    }

    const result: Record<string, unknown> = {
      type: "routed",
      response,
      confidence: routing.confidence,
      intent: routing.intent,
      department: routing.department,
      priority: routing.priority,
      action: routing.action,
      extractedEntities: routing.extractedEntities,
      conversationId,
      requiresTicket: routing.action === "ticket" || routing.action === "escalate",
      requiresLead: routing.action === "lead",
    };

    // Create ticket if needed
    if (routing.action === "ticket" || routing.action === "escalate") {
      const ticketId = generateTicketId();
      const sla = calculateSLA(routing.priority);
      result.ticketId = ticketId;
      result.slaHours = sla.resolutionHours;
      result.slaDeadline = sla.deadline;
      result.response =
        `${response}\n\n**Ticket Created:** \`${ticketId}\`\n**Priority:** ${routing.priority.toUpperCase()}\n**SLA:** ${sla.resolutionHours} hours`;
    }

    // Create lead if needed
    if (routing.action === "lead") {
      const leadId = generateLeadId();
      const entities = routing.extractedEntities;
      result.leadId = leadId;
      result.response =
        `${response}\n\n**Opportunity Created:** \`${leadId}\`\n**Lead Score:** ${Math.round(routing.confidence * 100)}/100\n**Assigned To:** Enterprise Sales`;

      if (entities.estimatedRevenue) {
        result.estimatedRevenue = entities.estimatedRevenue;
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[/api/assistant] Error:", error);
    return NextResponse.json(
      {
        type: "error",
        response:
          "I apologise — something went wrong on my end. Please try again or call us on 1800-102-1345.",
        confidence: 0,
        requiresTicket: false,
      },
      { status: 500 }
    );
  }
}
