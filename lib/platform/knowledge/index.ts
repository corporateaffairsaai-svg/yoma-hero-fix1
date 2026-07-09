// ─────────────────────────────────────────────────────────────────────────────
// YOMA AI Knowledge Base
//
// Before creating a ticket the AI searches this KB.
// If confidence > 0.80 → respond automatically, no ticket.
// If confidence 0.60–0.80 → respond + offer to create ticket.
// If confidence < 0.60 → create ticket and assign to department.
// ─────────────────────────────────────────────────────────────────────────────

export interface KBEntry {
  id: string;
  title: string;
  /** Keywords used for matching */
  keywords: string[];
  /** The answer the AI provides */
  answer: string;
  category: string;
  /** Suggested follow-up actions */
  actions?: string[];
}

// ─── Business / Client Knowledge ─────────────────────────────────────────────

const BUSINESS_KB: KBEntry[] = [
  {
    id: "kb-biz-001",
    title: "Managed Staffing — how it works",
    keywords: ["managed staffing", "contractual staff", "outsource", "manpower", "workforce outsourcing", "on-roll"],
    answer: `**YOMA Managed Staffing** provides end-to-end contractual workforce solutions:\n\n• We source, screen and deploy workers within **48–72 hours**\n• YOMA becomes the employer-of-record — handling payroll, PF, ESI, compliance\n• Dedicated account manager for every engagement\n• Available across **150+ cities** in India\n• Industries: E-Commerce, Logistics, Retail, BFSI, Healthcare, IT\n\nTypical SLA: Deployment in 48 hours for standard roles, 5–7 days for specialised roles.\n\nShall I connect you with our Enterprise Sales team for a proposal?`,
    category: "Business",
    actions: ["Request Proposal", "Schedule Call"],
  },
  {
    id: "kb-biz-002",
    title: "Permanent Hiring — executive search",
    keywords: ["permanent hiring", "executive search", "full time", "direct hire", "lateral hiring", "leadership"],
    answer: `**YOMA Permanent Hiring** covers the full recruitment lifecycle:\n\n• Access to **8M+ verified professionals** on our proprietary talent graph\n• AI-powered candidate matching — avg. **11-day time-to-fill**\n• Industries: IT, BFSI, Healthcare, Manufacturing, Retail\n• Replacement guarantee for all confirmed hires\n• Roles from entry level to C-suite\n\nOur placement success rate is **94%** on accepted offers.\n\nWould you like to share your job requirements?`,
    category: "Business",
    actions: ["Share Requirements", "View Success Stories"],
  },
  {
    id: "kb-biz-003",
    title: "Payroll Management services",
    keywords: ["payroll", "salary processing", "payroll outsourcing", "payroll management", "payroll accuracy"],
    answer: `**YOMA Payroll Management** handles complete payroll outsourcing:\n\n• **98.2% accuracy** across all processed payrolls\n• Covers: salary computation, TDS, PF, ESI, PT, LWF\n• Supports full-time, contractual and gig workforce\n• Auto-compliance updates when regulations change\n• Available in **150+ cities**\n• Integration with all major HRMS platforms\n\nWe process payroll for **500+ enterprises** monthly.\n\nShall I arrange a demo of our payroll platform?`,
    category: "Business",
    actions: ["Book Demo", "Get Pricing"],
  },
  {
    id: "kb-biz-004",
    title: "Background Verification services",
    keywords: ["bgv", "background verification", "background check", "police verification", "employment verification", "education check"],
    answer: `**YOMA Background Verification (BGV)** covers:\n\n• Criminal record check\n• Employment history verification\n• Education credential verification\n• Address verification\n• Global watchlist screening\n• Court record check\n• Reference check\n\n**Turnaround: 24–72 hours** for standard checks.\nDigital reports with QR-verified certificates.\n\nWe process BGV for **1L+ candidates annually**.\n\nWhat type of verification do you need?`,
    category: "Business",
    actions: ["Start BGV", "Get Pricing"],
  },
  {
    id: "kb-biz-005",
    title: "Compliance & Statutory filing services",
    keywords: ["compliance", "statutory", "pf filing", "esi filing", "pt filing", "lwf", "tds", "labour law", "factory act", "shops act"],
    answer: `**YOMA Compliance & Statutory Services** cover:\n\n• PF (EPFO) — registration, monthly challans, annual returns\n• ESI — registration, monthly contributions, Form 6 returns\n• Professional Tax — state-wise PT registration and filing\n• LWF — Labour Welfare Fund filings\n• TDS on salary — Form 16, quarterly returns\n• Factory Act, Shops & Establishment Act licensing\n• Auto-regulatory updates — **zero penalty risk**\n\nOur compliance team monitors **all state regulation changes** in real-time.\n\nNeed a compliance health check for your organisation?`,
    category: "Business",
    actions: ["Compliance Audit", "Talk to Expert"],
  },
  {
    id: "kb-biz-006",
    title: "BPO / Customer Support staffing",
    keywords: ["bpo", "customer support", "call center", "contact center", "voice process", "non-voice", "customer service agents"],
    answer: `**YOMA BPO Staffing** specialises in customer support workforce:\n\n• Voice process (inbound/outbound)\n• Non-voice process (chat, email support)\n• Technical support agents\n• Collection executives\n• Available in English, Hindi and regional languages\n• Rapid deployment — **500+ agents within 7 days**\n• Performance monitoring included\n\nCurrent active BPO deployments: Zomato, Flipkart, Meesho, and 50+ others.\n\nHow many agents do you need and in which city?`,
    category: "Business",
    actions: ["Share Requirement", "View Case Studies"],
  },
  {
    id: "kb-biz-007",
    title: "GCC setup and IT staffing",
    keywords: ["gcc", "global capability centre", "it staffing", "technology staffing", "software developer", "tech talent"],
    answer: `**YOMA GCC & IT Staffing** helps you build tech teams in India:\n\n• Full-time and contractual IT professionals\n• Roles: Developers, QA, DevOps, Data Engineers, Product Managers\n• GCC setup support — HR, payroll, compliance from day one\n• Tech stack coverage: Java, Python, React, .NET, Cloud, AI/ML\n• Hiring timeline: **2–4 weeks** for most roles\n\nYOMA currently supports GCC setups for **20+ global companies** in India.\n\nWhat tech roles are you looking to fill?`,
    category: "Business",
    actions: ["Share JD", "Explore GCC Services"],
  },
  {
    id: "kb-biz-008",
    title: "Pricing and proposal",
    keywords: ["price", "pricing", "cost", "rate", "fee", "how much", "quotation", "quote", "proposal", "commercials", "billing"],
    answer: `YOMA pricing is customised based on:\n\n• **Service type** — Staffing, Payroll, BGV, Compliance\n• **Headcount** — volume-based pricing available\n• **Location** — metro vs non-metro rates\n• **Contract duration** — monthly/quarterly/annual\n\nFor a customised quote, our sales team will prepare a detailed proposal within **24 business hours**.\n\nShall I raise a quotation request for you? I'll need:\n1. Your company name and industry\n2. Service required\n3. Approximate headcount\n4. Location(s)`,
    category: "Business",
    actions: ["Request Quote", "Talk to Sales"],
  },
];

// ─── Associate / Employee Knowledge ──────────────────────────────────────────

const ASSOCIATE_KB: KBEntry[] = [
  {
    id: "kb-emp-001",
    title: "Salary not credited",
    keywords: ["salary not credited", "salary not received", "salary not paid", "salary pending", "payment not received", "wages not credited"],
    answer: `I understand your salary hasn't been credited — I'll raise this as **High Priority** with our Payroll team right away.\n\nTo process this quickly, please share:\n1. Your **Employee ID** (e.g., EMP-XXXX)\n2. The **month** for which salary is missing\n3. Your **bank account details** (last 4 digits)\n\nOur Payroll team resolves salary issues within **24 hours**. You'll receive an SMS confirmation once processed.\n\nFor urgent queries: payroll@yomabusiness.com`,
    category: "Payroll",
    actions: ["Raise Ticket", "Contact Payroll Team"],
  },
  {
    id: "kb-emp-002",
    title: "PF claim status and withdrawal",
    keywords: ["pf claim", "pf withdrawal", "provident fund", "epf withdrawal", "pf balance", "uan", "pf transfer", "epf claim"],
    answer: `**PF (Provident Fund) Claim Process:**\n\n**To check PF balance:**\nVisit epfindia.gov.in → Member Passbook → Login with UAN\n\n**To apply for PF withdrawal:**\n1. Ensure your UAN is activated and KYC verified\n2. Login at unifiedportal-mem.epfindia.gov.in\n3. Choose: Online Services → Claim (Form-31/19/10C)\n4. YOMA HR will approve within **3–5 working days**\n\n**YOMA PF Team contacts:**\n• Email: pf@yomabusiness.com\n• Helpline: 1800-102-1345\n\nIf your claim is pending for more than 30 days, share your UAN and I'll escalate it immediately.`,
    category: "PF / ESI",
    actions: ["Check PF Status", "Escalate Claim"],
  },
  {
    id: "kb-emp-003",
    title: "ESI card and ESIC claim",
    keywords: ["esi", "esic", "medical", "health insurance", "esi card", "esic card", "esic hospital", "esic claim"],
    answer: `**ESI (Employee State Insurance) — YOMA Guide:**\n\n**Get your ESI card:**\n1. Visit esic.in → Insured Person login\n2. Download e-Pehchan Card using your IP number\n\n**For medical treatment:**\n• Use your ESI card at any **empanelled ESIC hospital/dispensary**\n• Find nearby ESIC hospitals: esic.in/hospital-list\n\n**For claims/reimbursements:**\n• Submit Form 19 (Sickness), Form 20 (Maternity), Form 14 (Disablement)\n• Processing time: 30 days\n\n**IP Number:** Check your salary slip — it's your 10-digit ESI number.\n\nNeed help with a specific ESI issue?`,
    category: "PF / ESI",
    actions: ["Find ESIC Hospital", "Raise ESI Query"],
  },
  {
    id: "kb-emp-004",
    title: "Offer letter request",
    keywords: ["offer letter", "appointment letter", "joining letter", "offer copy", "appointment copy"],
    answer: `**Offer Letter Request Process:**\n\n1. Your offer letter is usually emailed to your registered email ID at the time of joining\n2. To get a **duplicate copy**, share:\n   • Your Employee ID\n   • Full name as on offer letter\n   • Date of joining\n\n**Processing time: 1 working day**\n\nIf you're a **new joinee** yet to receive an offer letter, please share:\n• Your mobile number used during interview\n• Company/client name\n• Interview date\n\nShall I raise a request with HR Documents team?`,
    category: "HR",
    actions: ["Request Offer Letter", "Contact HR"],
  },
  {
    id: "kb-emp-005",
    title: "Relieving letter / Experience letter",
    keywords: ["relieving letter", "experience letter", "relieving", "exit", "separation", "service certificate", "employment certificate"],
    answer: `**Relieving Letter / Experience Letter Process:**\n\n**Eligibility:**\n• Must have served the **notice period** as per your offer letter\n• Full and final settlement must be completed\n• No pending dues or assets\n\n**How to request:**\n1. Submit an email to hr@yomabusiness.com with:\n   • Employee ID, Last working date, Purpose\n2. **Processing time:** 7 working days after FnF clearance\n\n**Current Status:**\nI can raise a formal request right now. Your Employee ID?`,
    category: "HR",
    actions: ["Request Letter", "Check FnF Status"],
  },
  {
    id: "kb-emp-006",
    title: "Attendance and leave queries",
    keywords: ["attendance", "leave", "absent", "half day", "lop", "loss of pay", "leave balance", "annual leave", "casual leave", "sick leave"],
    answer: `**Attendance & Leave — YOMA Policy:**\n\n**Check attendance:**\n• YOMA Portal → My Attendance → Monthly View\n• Any discrepancy → raise this query and I'll flag to HR\n\n**Leave types:**\n• Earned Leave (EL): 1.25 days/month (15 days/year)\n• Casual Leave (CL): 6 days/year\n• Sick Leave (SL): 7 days/year\n• Maternity Leave: 26 weeks (as per Maternity Benefit Act)\n\n**Leave application:**\n→ YOMA Portal → Leave Management → Apply Leave\n\n**LOP (Loss of Pay) deduction:**\n• Applied when leaves are exhausted\n• Reflected in next month's salary slip\n\nWhat's your specific attendance query?`,
    category: "HR",
    actions: ["Check Leave Balance", "Mark Attendance"],
  },
  {
    id: "kb-emp-007",
    title: "Full and Final Settlement",
    keywords: ["fnf", "full and final", "final settlement", "last salary", "dues", "resignation", "exit settlement"],
    answer: `**Full & Final Settlement (FnF) Process:**\n\n**Timeline:** 30–45 days from last working day\n\n**FnF includes:**\n• Pending salary for worked days\n• Earned leave encashment\n• Gratuity (if applicable — 5 years of continuous service)\n• PF settlement initiation\n\n**Steps after resignation:**\n1. Complete handover and get clearance from manager\n2. Return company assets (laptop, ID card, etc.)\n3. HR issues FnF statement within 30 days\n4. Payment via NEFT to registered bank account\n\n**Track FnF status:** Share your Employee ID and last working date.\n\nI'll raise a priority FnF query with HR now.`,
    category: "HR",
    actions: ["Track FnF Status", "Contact HR"],
  },
];

// ─── General Knowledge ────────────────────────────────────────────────────────

const GENERAL_KB: KBEntry[] = [
  {
    id: "kb-gen-001",
    title: "About YOMA Business Solutions",
    keywords: ["about yoma", "what is yoma", "yoma company", "yoma services", "byld group", "who are you"],
    answer: `**YOMA Business Solutions** is India's leading AI-powered workforce management company.\n\n🏢 **A BYLD Group Company**\nHeadquartered in Gurugram, Haryana\n\n**What we do:**\n• Managed Staffing — 2,800+ active placements\n• Permanent Hiring — 8M+ talent graph\n• Payroll Management — 98.2% accuracy\n• Background Verification — 24-hour TAT\n• Compliance & Statutory — all state filings\n• BPO / GCC Staffing\n\n**Scale:**\n• 500+ enterprise clients\n• 150+ cities\n• 24×7 support\n\n📞 1800-102-1345\n📧 hello@yomabusiness.com\n🌐 yomabusinesssolutions.com`,
    category: "General",
    actions: ["View Services", "Contact Us"],
  },
  {
    id: "kb-gen-002",
    title: "Contact YOMA",
    keywords: ["contact", "phone", "email", "address", "reach", "support", "helpline", "call"],
    answer: `**YOMA Business Solutions — Contact Details:**\n\n📞 **Helpline:** 1800-102-1345 (Toll-free, Mon–Sat 9AM–7PM)\n📧 **Email:** hello@yomabusiness.com\n💬 **WhatsApp:** +91-98001-23456\n🌐 **Website:** yomabusinesssolutions.com\n\n**Registered Office:**\n2nd and 3rd Floor, Plot No. 48, Sector-44\nOpp. EPF Regional Office, Gurugram, Haryana – 122003\n\n**Department Contacts:**\n• Sales: sales@yomabusiness.com\n• HR Ops: hr@yomabusiness.com\n• Payroll: payroll@yomabusiness.com\n• Compliance: compliance@yomabusiness.com`,
    category: "General",
  },
];

// ─── Combined KB ──────────────────────────────────────────────────────────────

export const KNOWLEDGE_BASE: KBEntry[] = [
  ...BUSINESS_KB,
  ...ASSOCIATE_KB,
  ...GENERAL_KB,
];

// ─── KB Search Function ───────────────────────────────────────────────────────

export interface KBSearchResult {
  entry: KBEntry;
  confidence: number;
  matchedKeywords: string[];
}

/**
 * searchKnowledgeBase
 *
 * Searches the knowledge base for a given user query.
 * Returns the best match with a confidence score 0–1.
 *
 * Confidence scoring:
 * - 0.90+ : High confidence → answer directly, no ticket
 * - 0.70–0.90 : Medium → answer + offer ticket
 * - < 0.70 : Low → create ticket
 */
export function searchKnowledgeBase(query: string): KBSearchResult | null {
  const q = query.toLowerCase();
  let bestMatch: KBSearchResult | null = null;

  for (const entry of KNOWLEDGE_BASE) {
    const matched = entry.keywords.filter((kw) => q.includes(kw.toLowerCase()));
    if (matched.length === 0) continue;

    // Confidence: fraction of matched keywords * bonus for title match
    const baseScore = matched.length / Math.max(entry.keywords.length * 0.5, 1);
    const titleBonus = entry.keywords.some((kw) =>
      kw.length > 4 && q.includes(kw.toLowerCase())
    )
      ? 0.15
      : 0;

    const confidence = Math.min(0.97, baseScore * 0.75 + titleBonus + matched.length * 0.08);

    if (!bestMatch || confidence > bestMatch.confidence) {
      bestMatch = { entry, confidence, matchedKeywords: matched };
    }
  }

  return bestMatch;
}

/**
 * getKBCategory
 * Returns which KB subset to search based on the visitor type
 */
export function getKBAnswerWithConfidence(
  query: string
): { answer: string; confidence: number; actions?: string[] } | null {
  const result = searchKnowledgeBase(query);
  if (!result) return null;

  return {
    answer: result.entry.answer,
    confidence: result.confidence,
    actions: result.entry.actions,
  };
}
