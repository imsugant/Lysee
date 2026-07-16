import { env } from "../env";
import { logger } from "../logger";
import { renderEmailTemplate, EmailTemplateName, EmailTemplateContext } from "./email.templates";

export type SendEmailInput = {
  to: string;
  template: EmailTemplateName;
  context?: EmailTemplateContext;
};

const sendWithResend = async (to: string, subject: string, html: string, text: string) => {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
    logger.warn("Resend is not configured; email delivery skipped", { to, subject });
    return { skipped: true };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.RESEND_FROM_EMAIL,
      to: [to],
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Resend request failed: ${response.status} ${message}`);
  }

  return response.json();
};

export const emailService = {
  sendEmail: async ({ to, template, context }: SendEmailInput) => {
    const rendered = renderEmailTemplate(template, context);
    await sendWithResend(to, rendered.subject, rendered.html, rendered.text);
    logger.info("Transactional email queued", { to, template, subject: rendered.subject });
    return rendered;
  },

  sendOrderConfirmation: async (to: string, context: EmailTemplateContext) => {
    return emailService.sendEmail({ to, template: "order-confirmation", context });
  },

  sendPaymentSuccess: async (to: string, context: EmailTemplateContext) => {
    return emailService.sendEmail({ to, template: "payment-success", context });
  },

  sendPaymentFailure: async (to: string, context: EmailTemplateContext) => {
    return emailService.sendEmail({ to, template: "payment-failure", context });
  },

  sendPasswordReset: async (to: string, context: EmailTemplateContext) => {
    return emailService.sendEmail({ to, template: "password-reset", context });
  },

  sendWelcome: async (to: string, context: EmailTemplateContext) => {
    return emailService.sendEmail({ to, template: "welcome", context });
  },

  sendNewsletterPlaceholder: async (to: string, context: EmailTemplateContext = {}) => {
    return emailService.sendEmail({ to, template: "newsletter-placeholder", context });
  },
};
