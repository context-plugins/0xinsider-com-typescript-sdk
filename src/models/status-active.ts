import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * closed once Polymarket has closed trading or the market has resolved; active otherwise. The same
 * rule labels a market on markets/search, markets/explore and market/{condition_id}/snapshot.
 */
export const StatusActive = {
  Active: "active",
  Closed: "closed",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
