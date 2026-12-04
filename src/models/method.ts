import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** MCP method to invoke. */
export const Method = {
  Initialize: "initialize",
  NotificationsInitialized: "notifications/initialized",
  NotificationsCancelled: "notifications/cancelled",
  Ping: "ping",
  ToolsList: "tools/list",
  ToolsCall: "tools/call",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
