import { env } from "./env";

type LogMeta = Record<string, any>;

const formatMessage = (level: string, message: string, meta?: LogMeta) => {
  const timestamp = new Date().toISOString();
  return JSON.stringify({
    timestamp,
    level,
    message,
    ...(meta || {}),
  });
};

export const logger = {
  info: (message: string, meta?: LogMeta) => {
    if (env.NODE_ENV !== "test") {
      console.info(formatMessage("INFO", message, meta));
    }
  },
  warn: (message: string, meta?: LogMeta) => {
    if (env.NODE_ENV !== "test") {
      console.warn(formatMessage("WARN", message, meta));
    }
  },
  error: (message: string, error?: Error | unknown, meta?: LogMeta) => {
    if (env.NODE_ENV !== "test") {
      const errDetails = error instanceof Error 
        ? { error_name: error.name, error_message: error.message, error_stack: error.stack }
        : { error_raw: error };
      console.error(formatMessage("ERROR", message, { ...errDetails, ...(meta || {}) }));
    }
  },
  audit: (action: string, actor: string, details?: LogMeta) => {
    if (env.NODE_ENV !== "test") {
      console.info(formatMessage("AUDIT", `AUDIT LOG: ${action}`, { actor, ...(details || {}) }));
    }
  }
};
