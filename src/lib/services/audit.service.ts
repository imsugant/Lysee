import { createServerActionClient } from "../supabase";
import { logger } from "../logger";

export const auditService = {
  logAction: async (action: string, actor: string, details?: any): Promise<void> => {
    // 1. Log to structured logger
    logger.audit(action, actor, details);

    // 2. Persist to audit_logs database table
    try {
      const supabase = createServerActionClient();
      await supabase.from("audit_logs").insert({
        action,
        actor,
        details,
      });
    } catch (err) {
      // Fail-soft: prevent logging failure from crashing database transaction
      logger.error("Failed to write audit logs to database", err);
    }
  }
};
