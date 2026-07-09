import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { analyzeMessage, generateLeadId } from "@/lib/platform/ai/routing";
import { MOCK_LEADS } from "@/lib/platform/mock-data";
import type { Lead } from "@/types/platform";

/**
 * GET /api/leads — List leads with optional filters
 * POST /api/leads — Create AI-scored lead from message/form
 */

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const region = searchParams.get("region");
  const search = searchParams.get("q");

  let leads = [...MOCK_LEADS];

  if (status && status !== "all") leads = leads.filter((l) => l.status === status);
  if (region) leads = leads.filter((l) => l.region?.toLowerCase().includes(region.toLowerCase()));
  if (search) {
    const q = search.toLowerCase();
    leads = leads.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.companyName.toLowerCase().includes(q) ||
        l.contactName.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    data: leads,
    total: leads.length,
    totalRevenue: leads.reduce((s, l) => s + (l.estimatedRevenue ?? 0), 0),
    avgScore: leads.length
      ? Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length)
      : 0,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      message,
      contactName,
      contactEmail,
      contactPhone,
      companyName,
      source = "ai_chat",
    } = body;

    if (!message && !companyName) {
      return NextResponse.json(
        { error: "message or companyName is required" },
        { status: 400 }
      );
    }

    const routing = analyzeMessage(message ?? `business enquiry from ${companyName}`);
    const entities = routing.extractedEntities;
    const leadId = generateLeadId();

    const lead: Lead = {
      id: leadId,
      title: entities.service
        ? `${entities.hiringVolume ?? ""}${entities.hiringVolume ? " " : ""}${entities.service}${entities.location ? ` — ${entities.location}` : ""}`
        : `Business Enquiry — ${companyName ?? "New Lead"}`,
      contactName: contactName ?? "Unknown",
      contactEmail: contactEmail ?? "",
      contactPhone,
      companyName: companyName ?? (entities.location ? `Company from ${entities.location}` : "Unknown"),
      city: String(entities.location ?? ""),
      status: "new",
      source,
      score: Math.round(routing.confidence * 100),
      probability: typeof entities.probability === "number" ? entities.probability : 50,
      service: String(entities.service ?? "Managed Staffing"),
      location: String(entities.location ?? ""),
      hiringVolume: typeof entities.hiringVolume === "number" ? entities.hiringVolume : undefined,
      estimatedRevenue: typeof entities.estimatedRevenue === "number" ? entities.estimatedRevenue : undefined,
      department: "enterprise_sales",
      region: String(entities.location ?? ""),
      dealStage: "New Lead",
      detectedIntent: routing.intent,
      aiSummary: routing.suggestedResponse,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    MOCK_LEADS.unshift(lead);

    return NextResponse.json(
      {
        data: lead,
        message: `Lead ${leadId} created`,
        score: lead.score,
        estimatedRevenue: lead.estimatedRevenue,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/leads]", error);
    return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
  }
}
