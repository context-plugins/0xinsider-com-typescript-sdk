import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusMarketSnapshotTopOfBook = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type StatusMarketSnapshotTopOfBook =
  | (typeof StatusMarketSnapshotTopOfBook)[keyof typeof StatusMarketSnapshotTopOfBook]
  | (string & {});

export const statusMarketSnapshotTopOfBookSchema: EnumSchema<StatusMarketSnapshotTopOfBook> =
  s.enumOf<StatusMarketSnapshotTopOfBook>(StatusMarketSnapshotTopOfBook);
