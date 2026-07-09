import type {
  IntentType,
  Department,
  TicketPriority,
  RoutingResult,
} from "@/types/platform";

// ─── Intent Pattern Library ───────────────────────────────────────────────────
// Each pattern has keywords, intent, department, priority, and action.
// Patterns are evaluated in order; first match wins.

interface IntentPattern {
  keywords: string[];
  intent: IntentType;
  department: Department;
  priority: TicketPriority;
  action: "answer" | "ticket" | "lead" | "escalate";
}

const INTENT_PATTERNS: IntentPattern[] = [
  // Business leads — highest priority for sales
  {
    keywords: ["need staff", "hire", "recruit", "manpower", "workers", "candidates", "headcount",
               "staffing", "placement", "joining", "sourcing", "vendor", "outsource", "resource",
               "picker packer", "warehouse", "delivery", "field agents", "bpo", "customer support agents",
               "bulk hiring", "volume hiring", "100", "200", "50", "150"],
    intent: "business_enquiry",
    department: "enterprise_sales",
    priority: "high",
    action: "lead",
  },
  // Payroll issues
  {
    keywords: ["salary", "pay", "payroll", "salary not credited", "not received salary",
               "payment pending", "salary delay", "wage", "ctc", "increment", "appraisal",
               "reimbursement", "expenses", "allowance"],
    intent: "payroll",
    department: "payroll_team",
    priority: "high",
    action: "ticket",
  },
  // PF / ESI
  {
    keywords: ["pf", "provident fund", "epf", "esi", "esic", "gratuity", "claim",
               "pf claim", "pf withdrawal", "uan", "passbook", "transfer", "pension"],
    intent: "pf_claim",
    department: "hr_operations",
    priority: "medium",
    action: "ticket",
  },
  // Compliance
  {
    keywords: ["compliance", "statutory", "pt", "professional tax", "lwf", "tds", "form 16",
               "labour law", "factory act", "contractor", "license", "registration"],
    intent: "compliance",
    department: "compliance_team",
    priority: "medium",
    action: "ticket",
  },
  // Vendor
  {
    keywords: ["vendor", "supplier", "empanel", "registration", "partnership", "empanelment",
               "tie up", "collaborate", "associate", "sub-contractor"],
    intent: "vendor_registration",
    department: "procurement",
    priority: "medium",
    action: "ticket",
  },
  // Recruitment
  {
    keywords: ["job", "opening", "vacancy", "apply", "resume", "cv", "interview",
               "career", "hiring", "position", "role", "opportunity", "joining date"],
    intent: "recruitment",
    department: "talent_acquisition",
    priority: "medium",
    action: "ticket",
  },
  // Complaint
  {
    keywords: ["complaint", "issue", "problem", "unhappy", "dissatisfied", "escalate",
               "not working", "bad service", "wrong", "mistake", "error", "dispute"],
    intent: "complaint",
    department: "customer_success",
    priority: "high",
    action: "ticket",
  },
  // Legal
  {
    keywords: ["legal", "notice", "court", "lawsuit", "contract", "agreement",
               "nda", "termination", "wrongful", "arbitration"],
    intent: "general",
    department: "legal",
    priority: "critical",
    action: "escalate",
  },
  // Finance
  {
    keywords: ["invoice", "payment", "billing", "due", "outstanding", "receipt",
               "gst", "tax", "refund", "credit note"],
    intent: "general",
    department: "finance",
    priority: "medium",
    action: "ticket",
  },
];

// ─── Entity Extractors ────────────────────────────────────────────────────────

function extractNumber(text: string): number | undefined {
  const match = text.match(/\b(\d+)\s*(?:workers?|staff|people|candidates?|heads?|pax|persons?)?\b/i);
  return match ? parseInt(match[1]) : undefined;
}

function extractLocation(text: string): string | undefined {
  // Common Indian cities + states
  const cities = [
    "mumbai","delhi","bangalore","bengaluru","hyderabad","chennai","kolkata",
    "pune","ahmedabad","jaipur","lucknow","kanpur","nagpur","indore","bhopal",
    "visakhapatnam","patna","chandigarh","coimbatore","surat","vadodara",
    "noida","gurgaon","gurugram","faridabad","ghaziabad","thane","navi mumbai",
  ];
  const lower = text.toLowerCase();
  for (const city of cities) {
    if (lower.includes(city)) return city.charAt(0).toUpperCase() + city.slice(1);
  }
  return undefined;
}

function extractService(text: string): string {
  const lower = text.toLowerCase();
  if (lower.match(/bpo|call.?center|customer.?support/)) return "BPO / Customer Support";
  if (lower.match(/picker.?packer|warehouse|logistics|3pl/)) return "Managed Staffing – Logistics";
  if (lower.match(/it|technology|software|developer/)) return "IT Staffing";
  if (lower.match(/payroll/)) return "Payroll Management";
  if (lower.match(/compliance/)) return "Compliance & Statutory";
  if (lower.match(/bgv|background.?verif/)) return "Background Verification";
  if (lower.match(/permanent|executive|senior|leadership/)) return "Permanent Hiring";
  return "Managed Staffing";
}

function estimateRevenue(volume: number, service: string): number {
  // Simplified revenue estimation (₹ per head per month)
  const rateMap: Record<string, number> = {
    "Managed Staffing":             2000,
    "Managed Staffing – Logistics": 1800,
    "BPO / Customer Support":       2500,
    "IT Staffing":                  8000,
    "Permanent Hiring":             15000,
    "Payroll Management":           500,
    "Compliance & Statutory":       1000,
    "Background Verification":      800,
  };
  const rate = rateMap[service] ?? 2000;
  return volume * rate;
}

// ─── Main Routing Function ────────────────────────────────────────────────────

/**
 * analyzeMessage
 *
 * Takes raw user input, returns a RoutingResult containing:
 * - detected intent and confidence
 * - assigned department
 * - recommended action (answer / ticket / lead / escalate)
 * - extracted entities (location, volume, service, etc.)
 * - a suggested AI response snippet
 *
 * This runs entirely client-side / on-server without an LLM call.
 * When integrated with OpenAI/Claude, this becomes the fallback classifier.
 */
export function analyzeMessage(input: string): RoutingResult {
  const text = input.toLowerCase();
  let bestMatch: IntentPattern | null = null;
  let matchCount = 0;

  for (const pattern of INTENT_PATTERNS) {
    const hits = pattern.keywords.filter((kw) => text.includes(kw.toLowerCase()));
    if (hits.length > matchCount) {
      matchCount = hits.length;
      bestMatch = pattern;
    }
  }

  // Default: general support ticket
  if (!bestMatch) {
    bestMatch = {
      keywords: [],
      intent: "general",
      department: "customer_success",
      priority: "low",
      action: "ticket",
    };
    matchCount = 0;
  }

  const confidence = Math.min(0.95, 0.5 + matchCount * 0.15);

  // Extract entities
  const entities: Record<string, string | number> = {};

  const location = extractLocation(input);
  if (location) entities.location = location;

  const volume = extractNumber(input);
  if (volume) entities.hiringVolume = volume;

  if (bestMatch.action === "lead") {
    const service = extractService(input);
    entities.service = service;
    if (volume) entities.estimatedRevenue = estimateRevenue(volume, service);
    entities.dealStage = "New Lead";
    entities.probability = volume && volume >= 100 ? 75 : 50;
  }

  // Build suggested response
  const suggestedResponse = buildSuggestedResponse(bestMatch, entities);

  return {
    intent: bestMatch.intent,
    confidence,
    department: bestMatch.department,
    priority: bestMatch.priority,
    action: bestMatch.action,
    suggestedResponse,
    extractedEntities: entities,
  };
}

function buildSuggestedResponse(
  match: IntentPattern,
  entities: Record<string, string | number>
): string {
  switch (match.action) {
    case "lead": {
      const vol  = entities.hiringVolume ? `${entities.hiringVolume} ` : "";
      const loc  = entities.location     ? ` in ${entities.location}` : "";
      const svc  = entities.service      ? ` for ${entities.service}` : "";
      return `Thank you for reaching out! I've detected a business requirement for ${vol}resources${loc}${svc}. Our Enterprise Sales team will contact you within 2 business hours with a detailed proposal. I've created a priority lead for you.`;
    }
    case "ticket":
      if (match.intent === "payroll") {
        return "I understand your salary hasn't been credited. This is high priority. I've raised a ticket with our Payroll team and they will resolve this within 24 hours. Your ticket ID has been generated.";
      }
      if (match.intent === "pf_claim") {
        return "I've noted your PF claim concern. Our HR Operations team will review and update you within 48 hours. I've created a support ticket for tracking.";
      }
      return `I've understood your query and raised a support ticket. Our ${formatDepartment(match.department)} team will attend to this promptly.`;
    case "escalate":
      return "I've flagged this as a priority matter and escalated directly to the concerned senior team. You will receive a call back within 4 business hours.";
    default:
      return "Thank you for reaching out to YOMA. How can I assist you further?";
  }
}

function formatDepartment(dept: Department): string {
  const map: Record<Department, string> = {
    enterprise_sales:    "Enterprise Sales",
    talent_acquisition:  "Talent Acquisition",
    payroll_team:        "Payroll",
    hr_operations:       "HR Operations",
    compliance_team:     "Compliance",
    procurement:         "Procurement",
    customer_success:    "Customer Success",
    legal:               "Legal",
    finance:             "Finance",
    it:                  "IT",
  };
  return map[dept] ?? dept;
}

// ─── SLA Calculator ───────────────────────────────────────────────────────────

export function calculateSLA(priority: TicketPriority): {
  resolutionHours: number;
  deadline: string;
} {
  const hoursMap: Record<TicketPriority, number> = {
    critical: 4,
    high:     24,
    medium:   48,
    low:      96,
  };
  const hours = hoursMap[priority];
  const deadline = new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
  return { resolutionHours: hours, deadline };
}

// ─── Ticket ID Generator ──────────────────────────────────────────────────────

export function generateTicketId(): string {
  const year = new Date().getFullYear();
  const num  = Math.floor(Math.random() * 900000) + 100000;
  return `TKT-${year}-${num}`;
}

export function generateLeadId(): string {
  const year = new Date().getFullYear();
  const num  = Math.floor(Math.random() * 900000) + 100000;
  return `LEAD-${year}-${num}`;
}

// ─── KB-integrated analysis ───────────────────────────────────────────────────
// Re-export for convenience in store.ts
export { searchKnowledgeBase, getKBAnswerWithConfidence } from "@/lib/platform/knowledge";
