import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { analyzeMessage, generateTicketId, calculateSLA } from "@/lib/platform/ai/routing";
import { MOCK_TICKETS } from "@/lib/platform/mock-data";
import type { Ticket } from "@/types/platform";

/**
 * GET /api/tickets — List tickets with optional filters
 * POST /api/tickets — Create a new AI-classified ticket
 *
 * Production: replace in-memory array with Prisma/Supabase queries.
 * The AI classification logic (analyzeMessage) remains identical.
 */

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status     = searchParams.get("status");
  const priority   = searchParams.get("priority");
  const department = searchParams.get("department");
  const search     = searchParams.get("q");

  let tickets = [...MOCK_TICKETS];

  if (status && status !== "all") {
    tickets = tickets.filter((t) => t.status === status);
  }
  if (priority && priority !== "all") {
    tickets = tickets.filter((t) => t.priority === priority);
  }
  if (department) {
    tickets = tickets.filter((t) => t.department === department);
  }
  if (search) {
    const q = search.toLowerCase();
    tickets = tickets.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        (t.companyName ?? "").toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    data: tickets,
    total: tickets.length,
    breached: tickets.filter((t) => t.slaBreached).length,
    escalated: tickets.filter((t) => t.escalationLevel > 0).length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      customerName,
      customerEmail,
      customerPhone,
      companyName,
    } = body;

    if (!description || !customerEmail) {
      return NextResponse.json(
        { error: "description and customerEmail are required" },
        { status: 400 }
      );
    }

    // AI classification
    const routing = analyzeMessage(description + " " + (title ?? ""));
    const sla = calculateSLA(routing.priority);
    const ticketId = generateTicketId();

    const ticket: Ticket = {
      id: ticketId,
      title: title ?? `${routing.intent.replace(/_/g, " ")} — ${customerName ?? "Customer"}`,
      description,
      status: "open",
      priority: routing.priority,
      category: routing.intent === "payroll" ? "payroll"
               : routing.intent === "pf_claim" ? "pf_esi"
               : routing.intent === "compliance" ? "compliance"
               : routing.intent === "recruitment" ? "recruitment"
               : routing.intent === "vendor_registration" ? "vendor"
               : routing.intent === "complaint" ? "complaint"
               : "general",
      department: routing.department,
      intent: routing.intent,
      customerId: `cust-${Date.now()}`,
      customerName: customerName ?? "Unknown",
      customerEmail,
      customerPhone,
      companyName,
      slaHours: sla.resolutionHours,
      slaDeadline: sla.deadline,
      slaBreached: false,
      escalationLevel: 0,
      aiSummary: routing.suggestedResponse,
      urgencyScore: Math.round(routing.confidence * 100),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // In production: await prisma.ticket.create({ data: ticket })
    // For now: prepend to in-memory array (ephemeral)
    MOCK_TICKETS.unshift(ticket);

    return NextResponse.json(
      {
        data: ticket,
        message: `Ticket ${ticketId} created successfully`,
        aiClassification: {
          intent: routing.intent,
          department: routing.department,
          priority: routing.priority,
          confidence: routing.confidence,
          suggestedResponse: routing.suggestedResponse,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/tickets]", error);
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}
