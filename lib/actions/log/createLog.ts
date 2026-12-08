import "server-only";
import type { RequestDetails } from "@/lib/utils/_log.server.utils";

/**
 * Deliberately NOT a "use server" action: every caller is already
 * server-side, so there's no reason to publish it as an endpoint.
 *
 * Logs go to stdout as one JSON line each, which Vercel's runtime logs
 * keep and make searchable by level and text.
 */

export type LogLevel = "INFO" | "WARN" | "ERROR";

export type CreateLogInput = {
  level?: LogLevel;
  /** Dot-namespaced, e.g. "contact.created". */
  event: string;
  message: string;
  context?: Record<string, unknown>;
  actor?: string | null;
  /** Pass the object you already fetched; avoids a second headers() read. */
  request?: Pick<
    RequestDetails,
    "ip" | "device" | "browser" | "os" | "geoCity" | "geoRegion"
  >;
};

const WRITERS = {
  INFO: console.info,
  WARN: console.warn,
  ERROR: console.error,
} as const;

/** Never throws, so logging can't break the operation it records. */
export function createLog({
  level = "INFO",
  event,
  message,
  context,
  actor,
  request,
}: CreateLogInput): void {
  try {
    WRITERS[level](
      JSON.stringify({ level, event, message, actor, context, request }),
    );
  } catch {
    console.error(`[createLog] ${event}: ${message}`);
  }
}

export const logInfo = (input: Omit<CreateLogInput, "level">) =>
  createLog({ ...input, level: "INFO" });

export const logWarn = (input: Omit<CreateLogInput, "level">) =>
  createLog({ ...input, level: "WARN" });

export const logError = (input: Omit<CreateLogInput, "level">) =>
  createLog({ ...input, level: "ERROR" });
