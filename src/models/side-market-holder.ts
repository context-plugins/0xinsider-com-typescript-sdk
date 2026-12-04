import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The outcome this wallet nets to. A wallet holding both outcomes is listed once, on its net side;
 * see `other_outcome_shares`.
 */
export const SideMarketHolder = {
  Yes: "YES",
  No: "NO",
} as const;
export type SideMarketHolder = (typeof SideMarketHolder)[keyof typeof SideMarketHolder] | (string & {});

export const sideMarketHolderSchema: EnumSchema<SideMarketHolder> =
  s.enumOf<SideMarketHolder>(SideMarketHolder);
