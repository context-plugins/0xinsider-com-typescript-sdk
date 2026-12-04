import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The clock used for observed_at. board_snapshot is this service’s cache observation, not a
 * provider source timestamp.
 */
export const ObservationSource = {
  BoardSnapshot: "board_snapshot",
  ClobDisplay: "clob_display",
} as const;
export type ObservationSource = (typeof ObservationSource)[keyof typeof ObservationSource] | (string & {});

export const observationSourceSchema: EnumSchema<ObservationSource> =
  s.enumOf<ObservationSource>(ObservationSource);
