import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The same rule as the parent record: measured when decided cleared min_decided_for_win_rate,
 * not_enough_data when the counts are real but the sample is under the floor. A chip on a market in
 * this game shows this row's rate when it is measured and the Esports bucket's otherwise.
 */
export const StatusTraderEsportsGameRecord = {
  Measured: "measured",
  NotEnoughData: "not_enough_data",
} as const;
export type StatusTraderEsportsGameRecord =
  | (typeof StatusTraderEsportsGameRecord)[keyof typeof StatusTraderEsportsGameRecord]
  | (string & {});

export const statusTraderEsportsGameRecordSchema: EnumSchema<StatusTraderEsportsGameRecord> =
  s.enumOf<StatusTraderEsportsGameRecord>(StatusTraderEsportsGameRecord);
