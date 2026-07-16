"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { BRAND } from "@/lib/brand";

type EmailTemplate = {
  id: string;
  name: string;
  subject: string;
  preheader: string;
  render: () => React.ReactNode;
};

export default function EmailsPreviewPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("welcome");

  const templates: EmailTemplate[] = [
    {
      id: "welcome",
      name: "Welcome Email",
      subject: `Welcome to ${BRAND.name} - Crafted in Quiet Luxury`,
      preheader: "Step into our studio. Discover minimalist silhouettes and everyday essentials.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">{BRAND.name}</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Everyday Essentials / India</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Welcome to the Club, Ananya</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              Thank you for registering at {BRAND.name}. We are dedicated to creating curated wardrobe staples made from cotton, linen blends, and high-quality textiles—designed for everyday comfort.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              As a welcome gesture, enjoy 10% off on your first order. Use the coupon code below at checkout:
            </p>
            <div className="bg-[#FAF9F6] border border-dashed border-black/20 p-4 text-center font-bold text-lg tracking-widest uppercase my-4">
              WELCOME10
            </div>
            <p className="text-sm text-black/70 leading-relaxed">
              We look forward to accompanying your journey toward a minimal, refined wardrobe.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40 space-y-1">
            <p className="font-semibold text-black/50">{BRAND.name} Studio, India</p>
            <p>You received this email because you registered at {BRAND.website.replace("https://", "")}</p>
          </div>
        </div>
      )
    },
    {
      id: "order-confirmation",
      name: "Order Confirmation",
      subject: "Your LYSEE Order Confirmed: #LYS-982741",
      preheader: "We have received your order. Delhivery tracking details are inside.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Order Receipt</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Order Confirmed</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              We have received your payment. Your order <strong>#LYS-982741</strong> is registered and being prepared in our atelier.
            </p>
            
            <div className="border border-black/10 p-4 rounded bg-[#FAF9F6]">
              <span className="text-[9px] uppercase tracking-widest text-black/40 font-bold block mb-2">Items Ordered</span>
              <div className="flex justify-between items-center text-xs font-semibold py-1">
                <span>Aesthetic Polo Knit Shirt x1</span>
                <span>₹19,360</span>
              </div>
              <hr className="border-t-black/10 my-2" />
              <div className="flex justify-between items-center text-xs font-medium text-black/60">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold text-black pt-1">
                <span>Total (GST Included)</span>
                <span>₹19,360</span>
              </div>
            </div>

            <p className="text-sm text-black/70 leading-relaxed">
              We will email you the Delhivery tracking link as soon as your package leaves our fulfillment center.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    },
    {
      id: "shipping",
      name: "Order Shipped",
      subject: "Your LYSEE Order has been Shipped: #LYS-982741",
      preheader: "Out for delivery soon via Delhivery. Track your shipment live.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Shipment Update</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Package Shipped</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              Your order <strong>#LYS-982741</strong> has been carefully packed and handed over to our logistics partner, <strong>Delhivery</strong>.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              You can track your package live using the button below or AWB tracking number <strong>DLV-7462841</strong>:
            </p>
            <div className="text-center my-6">
              <a href="#" onClick={(e) => e.preventDefault()} className="inline-block bg-black text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold">
                Track Shipment Live
              </a>
            </div>
            <p className="text-sm text-black/70 leading-relaxed">
              Standard delivery takes 2-3 business days. Please ensure someone is available at your address to receive the shipment.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    },
    {
      id: "delivered",
      name: "Order Delivered",
      subject: "Delivered: Your LYSEE Package: #LYS-982741",
      preheader: "Enjoy your minimalist essentials. Share your feedback.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Delivery Complete</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Package Delivered</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              Our courier executive confirms that order <strong>#LYS-982741</strong> has been successfully delivered to your address.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              We hope you love your new garments. If you experience any fit issues, we offer hassle-free 30-day returns and exchanges through your customer account.
            </p>
            <div className="text-center my-6">
              <Link href="/account?tab=orders" className="inline-block border border-black text-black px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-black hover:text-white transition-all">
                Request Return / Exchange
              </Link>
            </div>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    },
    {
      id: "cancelled",
      name: "Order Cancelled",
      subject: "Cancelled: LYSEE Order: #LYS-982741",
      preheader: "Your order cancellation is complete. Refund details inside.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Cancellation Confirmation</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider text-red-600">Order Cancelled</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              As requested, your order <strong>#LYS-982741</strong> has been cancelled.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              Since this order was prepaid, we have initiated a full refund of <strong>₹19,360</strong>. Please find the refund status details in the next section.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    },
    {
      id: "refund",
      name: "Refund Processed",
      subject: "Refund Initiated for LYSEE Order: #LYS-982741",
      preheader: "We have processed your refund of ₹19,360 to your original payment mode.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Refund Details</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Refund Processed</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              A full refund of <strong>₹19,360</strong> has been processed back to your original payment mode (Razorpay UPI).
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              Funds usually reflect in your bank account within 3 to 5 business days, depending on your banking institution. The transaction reference ID is <strong>REF-827492164</strong>.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              If you have any questions, please reply directly to this email to speak with our studio care team.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    },
    {
      id: "password-reset",
      name: "Password Reset",
      subject: "Reset your LYSEE Account Password",
      preheader: "Secure link to reset password. Link expires in 60 minutes.",
      render: () => (
        <div className="space-y-6 text-black">
          <div className="text-center border-b border-black/10 pb-6">
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-1">LYSEE</h1>
            <span className="text-[10px] text-black/50 uppercase tracking-widest font-semibold">Password Reset Request</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold uppercase tracking-wider">Reset Account Password</h2>
            <p className="text-sm text-black/70 leading-relaxed">
              We received a request to reset the password for the account registered under your email address.
            </p>
            <p className="text-sm text-black/70 leading-relaxed">
              Click the button below to set a new password. This link is secure and will expire in 60 minutes.
            </p>
            <div className="text-center my-6">
              <a href="#" onClick={(e) => e.preventDefault()} className="inline-block bg-black text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold">
                Reset Password
              </a>
            </div>
            <p className="text-xs text-black/40 leading-relaxed">
              If you did not initiate this request, you can safely ignore this email. Your current password will remain unchanged.
            </p>
          </div>
          <div className="border-t border-black/10 pt-6 text-center text-xs text-black/40">
            <p>© 2026 LYSEE. All Rights Reserved.</p>
          </div>
        </div>
      )
    }
  ];

  const currentTemplate = templates.find((t) => t.id === selectedTemplate) || templates[0];

  return (
    <main className="pb-24 pt-6 bg-gray-50 min-h-screen">
      <div className="max-w-[1000px] mx-auto px-4">
        
        {/* Back Link */}
        <Link href="/account" className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-black/60 hover:text-black mb-6 transition-all">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Account</span>
        </Link>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Controls Box */}
          <aside className="w-full md:max-w-[280px] bg-white border border-black/10 rounded-[8px] p-5 space-y-4 flex-shrink-0">
            <div className="flex items-center space-x-3.5 border-b border-black/5 pb-4">
              <Mail className="w-5 h-5 text-black/60" />
              <h3 className={cn([satoshi.className, "text-sm font-bold uppercase tracking-wider text-black"])}>Email Templates</h3>
            </div>

            <div className="flex flex-col space-y-1.5">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => setSelectedTemplate(tpl.id)}
                  className={cn([
                    "text-left py-2.5 px-3 text-xs font-semibold uppercase tracking-wider rounded transition-all w-full",
                    selectedTemplate === tpl.id ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
                  ])}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </aside>

          {/* Email Client Preview Area */}
          <section className="flex-1 w-full space-y-4">
            
            {/* Email Metadata Bar */}
            <div className="bg-white border border-black/10 rounded-[8px] p-4 text-xs space-y-2">
              <div>
                <span className="font-semibold text-black/45">To: </span>
                <span className="text-black">ananya@lysee.in</span>
              </div>
              <div className="border-t border-black/5 pt-2">
                <span className="font-semibold text-black/45">Subject: </span>
                <span className="text-black font-semibold">{currentTemplate.subject}</span>
              </div>
              <div className="border-t border-black/5 pt-2 text-[10px] text-black/40">
                <span className="font-semibold">Preheader Snippet: </span>
                <span>{currentTemplate.preheader}</span>
              </div>
            </div>

            {/* Email Body Wrapper */}
            <div className="bg-white border border-black/10 rounded-[8px] p-8 md:p-12 shadow-sm relative max-w-[600px] mx-auto">
              {currentTemplate.render()}
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
