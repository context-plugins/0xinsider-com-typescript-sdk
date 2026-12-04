import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A settled market's roster is whatever the provider still lists as open; it empties as holders
 * redeem.
 */
export const StatusMarketHoldersMarket = {
  Open: "open",
  Closed: "closed",
  Resolved: "resolved",
} as const;
export type StatusMarketHoldersMarket =
  | (typeof StatusMarketHoldersMarket)[keyof typeof StatusMarketHoldersMarket]
  | (string & {});

export const statusMarketHoldersMarketSchema: EnumSchema<StatusMarketHoldersMarket> =
  s.enumOf<StatusMarketHoldersMarket>(StatusMarketHoldersMarket);
