import { NextRequest, NextResponse } from "next/server";
import { paymentService } from "@/lib/services/payment.service";
import { logger } from "@/lib/logger";
import { auditService } from "@/lib/services/audit.service";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  try {
    const result = await paymentService.handleWebhook(rawBody, signature);
    return NextResponse.json({ success: true, data: result }, { status: 200 });
  } catch (err) {
    logger.error("Razorpay webhook rejected", err as Error, { signature_present: Boolean(signature) });
    await auditService.logAction("WEBHOOK_REJECTED", "razorpay", {
      signature_present: Boolean(signature),
      error: err instanceof Error ? err.message : "unknown",
    });
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Webhook verification failed",
      },
      { status: 400 }
    );
  }
}
