import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Truthful state of the directional read, which classifies each graded holder by its fresh synced
 * legs across the game's markets and, when holder_scan_complete is true, by Polymarket's
 * currentValue on both outcomes of this market. A wider_holder row can remain emitted with
 * unavailable and terminal wider_holder_emitted; in_play fails closed instead and terminates as
 * in_play_directional_unavailable.
 */
export const DirectionalStatus = {
  Available: "available",
  UnknownUngrouped: "unknown_ungrouped",
  UnknownStale: "unknown_stale",
  Unavailable: "unavailable",
} as const;
export type DirectionalStatus = (typeof DirectionalStatus)[keyof typeof DirectionalStatus] | (string & {});

export const directionalStatusSchema: EnumSchema<DirectionalStatus> =
  s.enumOf<DirectionalStatus>(DirectionalStatus);
