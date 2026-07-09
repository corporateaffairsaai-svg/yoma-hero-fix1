"use client";

import { create } from "zustand";
import type {
  Conversation,
  Message,
  Ticket,
  Lead,
  Notification,
  RoutingResult,
} from "@/types/platform";
import { analyzeMessage, generateTicketId, generateLeadId, calculateSLA } from "@/lib/platform/ai/routing";
import { getKBAnswerWithConfidence } from "@/lib/platform/knowledge";

// ─── AI Assistant Store ───────────────────────────────────────────────────────

interface AssistantState {
  isOpen: boolean;
  isMinimized: boolean;
  isTyping: boolean;
  conversation: Conversation | null;
  messages: Message[];

  // Actions
  openAssistant: () => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
  minimizeAssistant: () => void;
  sendMessage: (content: string, attachments?: File[]) => Promise<void>;
  clearConversation: () => void;
}

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  conversationId: "init",
  sender: "ai",
  content: "Hello! I'm YOMA AI, your intelligent workforce assistant. I can help you with:\n\n• **Business enquiries** — staffing, hiring, payroll\n• **Employee support** — salary, PF, ESI queries\n• **Compliance** — statutory filings and updates\n• **General support** — raise tickets or get instant answers\n\nHow can I assist you today?",
  timestamp: new Date().toISOString(),
  isRead: false,
  aiConfidence: 1,
};

export const useAssistantStore = create<AssistantState>((set, get) => ({
  isOpen: false,
  isMinimized: false,
  isTyping: false,
  conversation: null,
  messages: [WELCOME_MESSAGE],

  openAssistant: () => set({ isOpen: true, isMinimized: false }),
  closeAssistant: () => set({ isOpen: false }),
  toggleAssistant: () => {
    const { isOpen, isMinimized } = get();
    if (isOpen && isMinimized) {
      set({ isMinimized: false });
    } else {
      set({ isOpen: !isOpen, isMinimized: false });
    }
  },
  minimizeAssistant: () => set({ isMinimized: true }),

  sendMessage: async (content: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: "active",
      sender: "user",
      content,
      timestamp: new Date().toISOString(),
      isRead: true,
    };

    set((s) => ({ messages: [...s.messages, userMsg], isTyping: true }));

    // Simulate AI processing delay (faster KB hits, slower routing)
    await new Promise((r) => setTimeout(r, 700 + Math.random() * 500));

    // Step 1: Check KB first
    const kbResult = getKBAnswerWithConfidence(content);

    let responseContent: string;
    let aiConfidence: number;

    if (kbResult && kbResult.confidence >= 0.80) {
      // High confidence KB answer — respond directly, no ticket
      responseContent = kbResult.answer;
      if (kbResult.actions && kbResult.actions.length > 0) {
        responseContent += `\n\n*Quick actions: ${kbResult.actions.join(" · ")}*`;
      }
      aiConfidence = kbResult.confidence;
    } else {
      // Step 2: Route via intent detection
      const result: RoutingResult = analyzeMessage(content);
      responseContent = result.suggestedResponse ?? "Let me help you with that.";
      aiConfidence = result.confidence;

      // If KB had a partial answer, prepend it
      if (kbResult && kbResult.confidence >= 0.50) {
        responseContent = kbResult.answer + `\n\n---\n` + responseContent;
      }

      // Append action confirmation
      if (result.action === "ticket") {
        const ticketId = generateTicketId();
        const { resolutionHours } = calculateSLA(result.priority);
        responseContent += `\n\n**Ticket Created:** \`${ticketId}\`\n**Priority:** ${result.priority.toUpperCase()}\n**SLA:** ${resolutionHours} hours\n**Status:** Open`;
      } else if (result.action === "lead") {
        const leadId = generateLeadId();
        responseContent += `\n\n**Opportunity Created:** \`${leadId}\`\n**Lead Score:** ${Math.round(result.confidence * 100)}/100\n**Assigned To:** Enterprise Sales`;
      }
    }

    const aiMsg: Message = {
      id: `msg-${Date.now() + 1}`,
      conversationId: "active",
      sender: "ai",
      content: responseContent,
      timestamp: new Date().toISOString(),
      isRead: false,
      aiConfidence,
    };

    set((s) => ({
      messages: [...s.messages, aiMsg],
      isTyping: false,
    }));
  },

  clearConversation: () => set({ messages: [WELCOME_MESSAGE] }),
}));

// ─── Tickets Store ────────────────────────────────────────────────────────────

interface TicketsState {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  filters: { status?: string; priority?: string; department?: string };

  setTickets: (tickets: Ticket[]) => void;
  selectTicket: (ticket: Ticket | null) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  setFilters: (f: Partial<TicketsState["filters"]>) => void;
}

export const useTicketsStore = create<TicketsState>((set) => ({
  tickets: [],
  selectedTicket: null,
  filters: {},

  setTickets: (tickets) => set({ tickets }),
  selectTicket: (ticket) => set({ selectedTicket: ticket }),
  updateTicket: (id, updates) =>
    set((s) => ({
      tickets: s.tickets.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      selectedTicket:
        s.selectedTicket?.id === id
          ? { ...s.selectedTicket, ...updates }
          : s.selectedTicket,
    })),
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
}));

// ─── Leads Store ──────────────────────────────────────────────────────────────

interface LeadsState {
  leads: Lead[];
  selectedLead: Lead | null;

  setLeads: (leads: Lead[]) => void;
  selectLead: (lead: Lead | null) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
}

export const useLeadsStore = create<LeadsState>((set) => ({
  leads: [],
  selectedLead: null,

  setLeads: (leads) => set({ leads }),
  selectLead: (lead) => set({ selectedLead: lead }),
  updateLead: (id, updates) =>
    set((s) => ({
      leads: s.leads.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),
}));

// ─── Notifications Store ──────────────────────────────────────────────────────

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;

  addNotification: (n: Omit<Notification, "id" | "createdAt">) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (n) => {
    const notif: Notification = {
      ...n,
      id: `notif-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({
      notifications: [notif, ...s.notifications].slice(0, 50),
      unreadCount: s.unreadCount + (n.isRead ? 0 : 1),
    }));
  },

  markRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, s.unreadCount - 1),
    })),

  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),
}));
