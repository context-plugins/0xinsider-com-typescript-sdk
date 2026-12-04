import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * final only for a body whose source read started at or after final_after (the UTC close of the
 * range plus the whale-trade ingestion budget). rolling for a live range and for a closed range
 * still inside that budget: such a body refreshes every five minutes, is rebuilt once after
 * final_after, and is then frozen. Before 2026-09-22 a closed range read final from the calendar
 * alone, even for a body built before the range ended (#16225).
 */
export const StatusSnapshotState = {
  Final: "final",
  Rolling: "rolling",
} as const;
export type StatusSnapshotState =
  | (typeof StatusSnapshotState)[keyof typeof StatusSnapshotState]
  | (string & {});

export const statusSnapshotStateSchema: EnumSchema<StatusSnapshotState> =
  s.enumOf<StatusSnapshotState>(StatusSnapshotState);
