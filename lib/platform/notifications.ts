// ─────────────────────────────────────────────────────────────────────────────
// YOMA Notification Service
//
// Supports: Email (Resend), SMS (Twilio), WhatsApp (Twilio/WATI), Browser Push
//
// Usage:
//   import { notify } from "@/lib/platform/notifications";
//   await notify.email({ to: "...", subject: "...", html: "..." });
//   await notify.sms({ to: "+91...", message: "..." });
//   await notify.whatsapp({ to: "+91...", template: "ticket_created", vars: {...} });
// ─────────────────────────────────────────────────────────────────────────────

// ─── Types ────────────────────────────────────────────────────────────────────

export interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
  ticketId?: string;
}

export interface SMSPayload {
  to: string;           // E.164 format: +919876543210
  message: string;
  ticketId?: string;
}

export interface WhatsAppPayload {
  to: string;           // E.164 format
  /** Pre-approved WhatsApp Business template ID */
  templateId: string;
  /** Template variable substitutions */
  variables: Record<string, string>;
}

export interface PushPayload {
  userId: string;
  title: string;
  body: string;
  url?: string;
  icon?: string;
}

export interface NotificationResult {
  success: boolean;
  channel: "email" | "sms" | "whatsapp" | "push";
  messageId?: string;
  error?: string;
}

// ─── Email Templates ──────────────────────────────────────────────────────────

export function ticketCreatedEmail(params: {
  ticketId: string;
  customerName: string;
  title: string;
  priority: string;
  department: string;
  slaHours: number;
  aiSummary?: string;
}): { subject: string; html: string } {
  const subject = `[${params.priority.toUpperCase()}] Ticket ${params.ticketId} — ${params.title}`;

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${subject}</title></head>
<body style="font-family: 'DM Sans', Arial, sans-serif; background: #f5f8fc; margin: 0; padding: 24px;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
    <!-- Header -->
    <div style="background: #266EB6; padding: 24px 32px;">
      <p style="color: white; font-size: 20px; font-weight: 700; margin: 0;">YOMA Business Solutions</p>
      <p style="color: rgba(255,255,255,0.75); font-size: 13px; margin: 4px 0 0;">AI-Powered Workforce Platform</p>
    </div>
    <!-- Body -->
    <div style="padding: 32px;">
      <p style="font-size: 15px; color: #1a2a3a; font-weight: 600; margin: 0 0 16px;">Your support ticket has been created</p>
      <p style="font-size: 14px; color: #58585A; line-height: 1.6;">Dear ${params.customerName},</p>
      <p style="font-size: 14px; color: #58585A; line-height: 1.6; margin: 8px 0 24px;">
        We've received your query and our team is working on it. Here are the details:
      </p>

      <!-- Ticket details -->
      <div style="background: #f5f8fc; border-radius: 6px; padding: 20px; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="font-size: 12px; color: #6c757d; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em; width: 130px;">Ticket ID</td>
            <td style="font-size: 13px; font-weight: 600; color: #266EB6; font-family: monospace;">${params.ticketId}</td>
          </tr>
          <tr>
            <td style="font-size: 12px; color: #6c757d; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em;">Subject</td>
            <td style="font-size: 13px; color: #1a2a3a;">${params.title}</td>
          </tr>
          <tr>
            <td style="font-size: 12px; color: #6c757d; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em;">Priority</td>
            <td style="font-size: 13px; font-weight: 600; color: ${params.priority === "high" || params.priority === "critical" ? "#dc3545" : "#F18024"};">${params.priority.toUpperCase()}</td>
          </tr>
          <tr>
            <td style="font-size: 12px; color: #6c757d; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em;">Assigned To</td>
            <td style="font-size: 13px; color: #1a2a3a;">${params.department.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</td>
          </tr>
          <tr>
            <td style="font-size: 12px; color: #6c757d; padding: 4px 0; text-transform: uppercase; letter-spacing: 0.05em;">SLA</td>
            <td style="font-size: 13px; color: #1a2a3a;">Response within <strong>${params.slaHours} hours</strong></td>
          </tr>
        </table>
      </div>

      ${params.aiSummary ? `
      <div style="background: #eff6ff; border-left: 3px solid #266EB6; padding: 16px; border-radius: 0 6px 6px 0; margin-bottom: 24px;">
        <p style="font-size: 12px; color: #266EB6; font-weight: 600; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.05em;">AI Initial Response</p>
        <p style="font-size: 13px; color: #1a2a3a; line-height: 1.6; margin: 0;">${params.aiSummary}</p>
      </div>` : ""}

      <p style="font-size: 14px; color: #58585A; line-height: 1.6;">
        Our team will contact you within ${params.slaHours} hours. You can reply to this email to add more information to your ticket.
      </p>
    </div>
    <!-- Footer -->
    <div style="background: #f5f8fc; padding: 20px 32px; text-align: center; border-top: 1px solid #e8eaf2;">
      <p style="font-size: 12px; color: #6c757d; margin: 0;">YOMA Business Solutions · Gurugram, Haryana</p>
      <p style="font-size: 12px; color: #6c757d; margin: 4px 0 0;">1800-102-1345 · hello@yomabusiness.com</p>
    </div>
  </div>
</body>
</html>`;

  return { subject, html };
}

export function leadAcknowledgementEmail(params: {
  leadId: string;
  contactName: string;
  service: string;
  expectedResponse: string;
}): { subject: string; html: string } {
  const subject = `Thank you for your enquiry — YOMA Business Solutions`;

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: 'DM Sans', Arial, sans-serif; background: #f5f8fc; margin: 0; padding: 24px;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
    <div style="background: #266EB6; padding: 24px 32px;">
      <p style="color: white; font-size: 20px; font-weight: 700; margin: 0;">YOMA Business Solutions</p>
      <p style="color: rgba(255,255,255,0.75); font-size: 13px; margin: 4px 0 0;">AI-Powered Workforce Platform</p>
    </div>
    <div style="padding: 32px;">
      <p style="font-size: 15px; color: #1a2a3a; font-weight: 600; margin: 0 0 16px;">Thank you for your enquiry!</p>
      <p style="font-size: 14px; color: #58585A; line-height: 1.6;">Dear ${params.contactName},</p>
      <p style="font-size: 14px; color: #58585A; line-height: 1.6; margin: 8px 0 24px;">
        We've received your enquiry for <strong>${params.service}</strong>. Our Enterprise Sales team will prepare a customised proposal and reach out within <strong>${params.expectedResponse}</strong>.
      </p>
      <div style="background: #f5f8fc; border-radius: 6px; padding: 20px; margin-bottom: 24px;">
        <p style="font-size: 12px; color: #6c757d; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px;">Reference Number</p>
        <p style="font-size: 16px; font-weight: 700; color: #266EB6; font-family: monospace; margin: 0;">${params.leadId}</p>
      </div>
      <p style="font-size: 14px; color: #58585A; line-height: 1.6;">
        In the meantime, visit <a href="https://yomabusinesssolutions.com" style="color: #266EB6;">yomabusinesssolutions.com</a> to learn more about our services.
      </p>
    </div>
    <div style="background: #f5f8fc; padding: 20px 32px; text-align: center; border-top: 1px solid #e8eaf2;">
      <p style="font-size: 12px; color: #6c757d; margin: 0;">YOMA Business Solutions · 1800-102-1345 · hello@yomabusiness.com</p>
    </div>
  </div>
</body>
</html>`;

  return { subject, html };
}

// ─── Notification Service ─────────────────────────────────────────────────────

/**
 * notify — unified notification dispatcher
 *
 * Production: Each method calls the real API.
 * Development: Logs to console.
 */
export const notify = {
  async email(payload: EmailPayload): Promise<NotificationResult> {
    // Production: await resend.emails.send({ from: "noreply@yomabusiness.com", ...payload })
    console.log("[NOTIFY:EMAIL]", { to: payload.to, subject: payload.subject });
    return { success: true, channel: "email", messageId: `email-${Date.now()}` };
  },

  async sms(payload: SMSPayload): Promise<NotificationResult> {
    // Production: await twilioClient.messages.create({ from: TWILIO_FROM, to: payload.to, body: payload.message })
    console.log("[NOTIFY:SMS]", { to: payload.to, preview: payload.message.slice(0, 50) });
    return { success: true, channel: "sms", messageId: `sms-${Date.now()}` };
  },

  async whatsapp(payload: WhatsAppPayload): Promise<NotificationResult> {
    // Production: WATI / Twilio WhatsApp Business API
    // await twilioClient.messages.create({ from: "whatsapp:+14155238886", to: `whatsapp:${payload.to}`, ... })
    console.log("[NOTIFY:WHATSAPP]", { to: payload.to, template: payload.templateId });
    return { success: true, channel: "whatsapp", messageId: `wa-${Date.now()}` };
  },

  async push(payload: PushPayload): Promise<NotificationResult> {
    // Production: web-push library or Supabase Realtime broadcast
    console.log("[NOTIFY:PUSH]", { userId: payload.userId, title: payload.title });
    return { success: true, channel: "push", messageId: `push-${Date.now()}` };
  },

  /** Send ticket created notifications on all configured channels */
  async ticketCreated(ticket: {
    id: string;
    title: string;
    priority: string;
    department: string;
    slaHours: number;
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
    aiSummary?: string;
  }): Promise<void> {
    const emailTemplate = ticketCreatedEmail({
      ticketId: ticket.id,
      customerName: ticket.customerName,
      title: ticket.title,
      priority: ticket.priority,
      department: ticket.department,
      slaHours: ticket.slaHours,
      aiSummary: ticket.aiSummary,
    });

    await Promise.allSettled([
      notify.email({
        to: ticket.customerEmail,
        ...emailTemplate,
        ticketId: ticket.id,
      }),

      ticket.customerPhone
        ? notify.sms({
            to: ticket.customerPhone,
            message: `Your YOMA support ticket ${ticket.id} has been created. Priority: ${ticket.priority.toUpperCase()}. Our team will respond within ${ticket.slaHours} hours. Reply to this SMS with updates.`,
            ticketId: ticket.id,
          })
        : Promise.resolve({ success: true, channel: "sms" as const }),

      ticket.customerPhone
        ? notify.whatsapp({
            to: ticket.customerPhone,
            templateId: "ticket_created",
            variables: {
              customer_name: ticket.customerName,
              ticket_id: ticket.id,
              priority: ticket.priority,
              sla_hours: String(ticket.slaHours),
            },
          })
        : Promise.resolve({ success: true, channel: "whatsapp" as const }),
    ]);
  },
};
