import { BRAND } from "../brand";

export type EmailTemplateName =
  | "order-confirmation"
  | "payment-success"
  | "payment-failure"
  | "password-reset"
  | "welcome"
  | "newsletter-placeholder";

export type EmailTemplateContext = {
  orderNumber?: string;
  amount?: number;
  paymentMethod?: string;
  couponCode?: string | null;
  recipientName?: string | null;
  resetUrl?: string;
  subject?: string;
  previewText?: string;
};

const formatCurrency = (amount?: number) => {
  if (typeof amount !== "number") return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const shell = (title: string, body: string, previewText: string) => `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>${title}</title>
    <style>
      body { margin: 0; padding: 0; background: #f7f6f2; color: #111111; font-family: Arial, Helvetica, sans-serif; }
      .container { width: 100%; padding: 32px 16px; }
      .card { max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid rgba(17,17,17,0.08); }
      .inner { padding: 40px 32px; }
      .brand { font-size: 24px; line-height: 1; letter-spacing: 0.24em; text-transform: uppercase; font-weight: 700; }
      .eyebrow { font-size: 11px; letter-spacing: 0.28em; text-transform: uppercase; color: rgba(17,17,17,0.55); }
      h1, h2, p { margin: 0; }
      h1 { font-size: 28px; line-height: 1.2; margin-top: 20px; margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.08em; }
      p { font-size: 14px; line-height: 1.7; color: rgba(17,17,17,0.78); margin-bottom: 16px; }
      .panel { margin: 24px 0; padding: 20px; background: #fbfaf7; border: 1px solid rgba(17,17,17,0.08); }
      .button { display: inline-block; padding: 14px 22px; background: #111111; color: #ffffff !important; text-decoration: none; font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 700; }
      .footer { padding: 22px 32px 32px; border-top: 1px solid rgba(17,17,17,0.08); font-size: 11px; color: rgba(17,17,17,0.45); text-align: center; }
      .muted { color: rgba(17,17,17,0.6); }
      @media (max-width: 600px) { .inner { padding: 28px 20px; } .footer { padding: 18px 20px 28px; } h1 { font-size: 24px; } }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="card">
        <div class="inner">
          <div class="brand">${BRAND.name}</div>
          <div class="eyebrow" style="margin-top: 8px;">${previewText}</div>
          ${body}
        </div>
        <div class="footer">${BRAND.name} | Premium essentials, designed with restraint.</div>
      </div>
    </div>
  </body>
</html>`;

const subjectFor = (template: EmailTemplateName, context: EmailTemplateContext) => {
  if (context.subject) return context.subject;

  switch (template) {
    case "order-confirmation":
      return `Your ${BRAND.name} Order is Confirmed${context.orderNumber ? `: #${context.orderNumber}` : ""}`;
    case "payment-success":
      return `Payment received${context.orderNumber ? ` for #${context.orderNumber}` : ""}`;
    case "payment-failure":
      return `Payment failed${context.orderNumber ? ` for #${context.orderNumber}` : ""}`;
    case "password-reset":
      return `${BRAND.name} password reset instructions`;
    case "welcome":
      return `Welcome to ${BRAND.name}`;
    case "newsletter-placeholder":
      return `${BRAND.name} newsletter update`;
  }
};

const bodyFor = (template: EmailTemplateName, context: EmailTemplateContext) => {
  const orderNumber = context.orderNumber ? `#${context.orderNumber}` : "your order";
  const amount = formatCurrency(context.amount);
  const couponLine = context.couponCode ? `<p><strong>Coupon:</strong> ${context.couponCode}</p>` : "";

  switch (template) {
    case "order-confirmation":
    case "payment-success":
      return `
        <h1>${template === "order-confirmation" ? "Order Confirmed" : "Payment Successful"}</h1>
        <p>${BRAND.name} has received your payment for <strong>${orderNumber}</strong>. Your order is now being prepared.</p>
        <div class="panel">
          <p><strong>Amount paid:</strong> ${amount}</p>
          ${couponLine}
          <p><strong>Payment method:</strong> ${context.paymentMethod || "Razorpay"}</p>
        </div>
        <p class="muted">A confirmation email has been sent and your inventory has been reserved only after payment verification.</p>
      `;
    case "payment-failure":
      return `
        <h1>Payment Failed</h1>
        <p>We could not confirm the payment for <strong>${orderNumber}</strong>.</p>
        <div class="panel">
          <p><strong>Amount:</strong> ${amount}</p>
          <p><strong>Payment method:</strong> ${context.paymentMethod || "Razorpay"}</p>
        </div>
        <p>Please retry the payment from your order page. No inventory has been deducted.</p>
      `;
    case "password-reset":
      return `
        <h1>Password Reset</h1>
        <p>We received a request to reset the password for your account.</p>
        <p style="text-align:center; margin: 28px 0;"><a href="${context.resetUrl || "#"}" class="button">Reset Password</a></p>
        <p class="muted">If you did not request this, you can ignore this message.</p>
      `;
    case "welcome":
      return `
        <h1>Welcome</h1>
        <p>Welcome to ${BRAND.name}. We will keep your inbox focused with essential product updates and order notifications.</p>
      `;
    case "newsletter-placeholder":
      return `
        <h1>Newsletter Placeholder</h1>
        <p>This template is reserved for future editorial newsletters. It keeps the transactional stack isolated from marketing automation.</p>
      `;
  }
};

export const renderEmailTemplate = (template: EmailTemplateName, context: EmailTemplateContext = {}) => {
  const subject = subjectFor(template, context);
  const previewText = context.previewText || subject;
  const html = shell(subject, bodyFor(template, context), previewText);
  const text = [
    subject,
    "",
    `${BRAND.name}`,
    context.orderNumber ? `Order: #${context.orderNumber}` : "",
    context.amount ? `Amount: ${formatCurrency(context.amount)}` : "",
    context.couponCode ? `Coupon: ${context.couponCode}` : "",
    context.paymentMethod ? `Payment method: ${context.paymentMethod}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
};
