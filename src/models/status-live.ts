import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusLive = {
  Live: "live",
  Insufficient: "insufficient",
  Stale: "stale",
  Unknown: "unknown",
  Degraded: "degraded",
} as const;
export type StatusLive = (typeof StatusLive)[keyof typeof StatusLive] | (string & {});

export const statusLiveSchema: EnumSchema<StatusLive> = s.enumOf<StatusLive>(StatusLive);
