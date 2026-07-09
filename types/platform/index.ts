// ─────────────────────────────────────────────────────────────────────────────
// YOMA AI Workforce Platform — Core Domain Types
// These mirror the PostgreSQL schema. Used across frontend and API routes.
// ─────────────────────────────────────────────────────────────────────────────

// ─── Enums ────────────────────────────────────────────────────────────────────

export type TicketStatus =
  | "open"
  | "in_progress"
  | "pending"
  | "resolved"
  | "closed"
  | "escalated";

export type TicketPriority = "low" | "medium" | "high" | "critical";

export type TicketCategory =
  | "payroll"
  | "pf_esi"
  | "recruitment"
  | "compliance"
  | "vendor"
  | "complaint"
  | "legal"
  | "finance"
  | "technology"
  | "general";

export type LeadStatus =
  | "new"
  | "qualified"
  | "contacted"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export type LeadSource =
  | "website"
  | "referral"
  | "direct"
  | "social"
  | "email"
  | "ai_chat";

export type IntentType =
  | "business_enquiry"
  | "employee_support"
  | "recruitment"
  | "payroll"
  | "pf_claim"
  | "compliance"
  | "vendor_registration"
  | "complaint"
  | "general";

export type Department =
  | "enterprise_sales"
  | "talent_acquisition"
  | "payroll_team"
  | "hr_operations"
  | "compliance_team"
  | "procurement"
  | "customer_success"
  | "legal"
  | "finance"
  | "it";

export type EscalationLevel = 0 | 1 | 2 | 3 | 4 | 5;
// 0=none, 1=owner(12h), 2=manager(24h), 3=dept_head(48h), 4=coo(72h), 5=ceo(96h)

export type UserRole =
  | "admin"
  | "ceo"
  | "manager"
  | "agent"
  | "client"
  | "associate";

export type MessageSender = "user" | "ai" | "agent";

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  department?: Department;
  companyId?: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Company ─────────────────────────────────────────────────────────────────

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: "startup" | "sme" | "enterprise" | "large_enterprise";
  email: string;
  phone?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  gstin?: string;
  isActive: boolean;
  createdAt: string;
}

// ─── Message ──────────────────────────────────────────────────────────────────

export interface Message {
  id: string;
  conversationId: string;
  sender: MessageSender;
  content: string;
  attachments?: Attachment[];
  timestamp: string;
  isRead: boolean;
  aiConfidence?: number;     // 0-1, only for AI messages
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
}

// ─── Ticket ───────────────────────────────────────────────────────────────────

export interface Ticket {
  id: string;                    // TKT-2025-001234
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  department: Department;
  intent: IntentType;

  // Parties
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  companyId?: string;
  companyName?: string;
  ownerId?: string;
  ownerName?: string;

  // SLA
  slaHours: number;              // target resolution hours
  slaDeadline: string;           // ISO datetime
  slaBreached: boolean;
  escalationLevel: EscalationLevel;

  // AI metadata
  aiSummary?: string;
  sentimentScore?: number;       // -1 to 1
  urgencyScore?: number;         // 0-100
  aiTags?: string[];

  // Timestamps
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  closedAt?: string;
  dueDate?: string;

  // Relations
  messages?: Message[];
  attachments?: Attachment[];
  internalNotes?: InternalNote[];
}

export interface InternalNote {
  id: string;
  ticketId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

// ─── Lead / Business Opportunity ─────────────────────────────────────────────

export interface Lead {
  id: string;                    // LEAD-2025-001234
  title: string;

  // Contact
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  companyName: string;
  industry?: string;
  companySize?: string;
  city?: string;

  // Qualification
  status: LeadStatus;
  source: LeadSource;
  score: number;                 // 0-100
  probability: number;           // 0-100

  // Service interest
  service: string;               // "Managed Staffing", "Payroll", etc.
  location?: string;
  hiringVolume?: number;
  estimatedRevenue?: number;

  // Assignment
  ownerId?: string;
  ownerName?: string;
  department: Department;
  region?: string;

  // Pipeline
  dealStage: string;
  expectedClose?: string;
  followUpDate?: string;

  // AI metadata
  aiSummary?: string;
  detectedIntent: string;

  createdAt: string;
  updatedAt: string;
}

// ─── AI Routing Result ────────────────────────────────────────────────────────

export interface RoutingResult {
  intent: IntentType;
  confidence: number;           // 0-1
  department: Department;
  priority: TicketPriority;
  action: "answer" | "ticket" | "lead" | "escalate";
  suggestedResponse?: string;
  extractedEntities: Record<string, string | number>;
  // e.g. { location: "Kanpur", hiringVolume: 150, service: "Managed Staffing" }
}

// ─── Knowledge Base ───────────────────────────────────────────────────────────

export interface KBArticle {
  id: string;
  title: string;
  content: string;
  category: TicketCategory;
  tags: string[];
  isPublished: boolean;
  views: number;
  helpful: number;
  createdAt: string;
  updatedAt: string;
}

// ─── SLA Rule ─────────────────────────────────────────────────────────────────

export interface SLARule {
  id: string;
  name: string;
  priority: TicketPriority;
  category?: TicketCategory;
  responseHours: number;         // first response SLA
  resolutionHours: number;       // full resolution SLA
  businessHoursOnly: boolean;
}

// ─── Notification ─────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  userId: string;
  type: "ticket" | "lead" | "sla" | "escalation" | "system";
  title: string;
  message: string;
  href?: string;
  isRead: boolean;
  createdAt: string;
}

// ─── Dashboard Metrics ────────────────────────────────────────────────────────

export interface DashboardMetrics {
  // Tickets
  openTickets: number;
  resolvedToday: number;
  pendingSLA: number;
  escalations: number;
  avgResolutionHours: number;

  // Leads
  todayLeads: number;
  qualifiedLeads: number;
  revenuePipeline: number;
  conversionRate: number;

  // Operations
  activePlacements: number;
  payrollAccuracy: number;
  complianceScore: number;
  associateSatisfaction: number;

  // Trends (last 7 days)
  ticketTrend: TrendPoint[];
  leadTrend: TrendPoint[];
  revenueTrend: TrendPoint[];
}

export interface TrendPoint {
  date: string;
  value: number;
}

// ─── Conversation (AI Assistant) ─────────────────────────────────────────────

export interface Conversation {
  id: string;
  visitorId: string;
  visitorName?: string;
  visitorEmail?: string;
  channel: "website" | "whatsapp" | "email";
  status: "active" | "resolved" | "converted_ticket" | "converted_lead";
  messages: Message[];
  routingResult?: RoutingResult;
  ticketId?: string;
  leadId?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Recruitment ──────────────────────────────────────────────────────────────

export type RequisitionStatus = "open" | "in_progress" | "on_hold" | "closed" | "fulfilled";
export type CandidateStage    = "applied" | "screened" | "interview" | "offered" | "joined" | "rejected";

export interface Requisition {
  id: string;
  role: string;
  clientName: string;
  location: string;
  positions: number;
  filled: number;
  status: RequisitionStatus;
  priority: TicketPriority;
  recruiter: string;
  department: string;
  openedAt: string;
  targetDate: string;
  jd?: string;
  ctcRange?: string;
  experience?: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  requisitionId: string;
  experience: string;
  currentCompany?: string;
  currentCTC?: string;
  expectedCTC?: string;
  location: string;
  stage: CandidateStage;
  matchScore: number;
  recruiter: string;
  appliedAt: string;
  interviewDate?: string;
  offerDate?: string;
  joiningDate?: string;
  notes?: string;
}

// ─── Proposal ────────────────────────────────────────────────────────────────

export interface Proposal {
  id: string;
  leadId: string;
  templateId: string;
  clientName: string;
  service: string;
  status: "draft" | "sent" | "accepted" | "rejected" | "expired";
  value: number;
  validUntil: string;
  createdBy: string;
  createdAt: string;
  sentAt?: string;
}
