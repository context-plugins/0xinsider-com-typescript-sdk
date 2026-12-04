import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XinsiderComReportsApiSchema,
  type Status0XinsiderComReportsApi,
} from "./status0-xinsider-com-reports-api.js";

export type SnapshotCompleteness = {
  /**
   * complete only on a final body (snapshot.status final). partial for a live range and for a
   * closed range whose body was read before final_after; reason says which. empty when the range
   * has no whale activity.
   */
  status: Status0XinsiderComReportsApi;
  reason: string;
  expectedDays: number;
  /**
   * Canonical key since #16304; covered_days_with_whale_activity is its deprecated spelling,
   * emitted beside it with the same value until its sunset on 2027-02-01 (#29352).
   */
  coveredDaysWithLargeTradeActivity: number;
  /**
   * Deprecated spelling of covered_days_with_large_trade_activity, emitted beside it with the same
   * value. Sunset 2027-02-01 (#29352): removed from V1 on that date; read
   * covered_days_with_large_trade_activity.
   *
   * @deprecated
   */
  coveredDaysWithWhaleActivity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotCompletenessSchema: Schema<SnapshotCompleteness> = s.object<SnapshotCompleteness>(
  {
    status: status0XinsiderComReportsApiSchema,
    reason: s.string(),
    expectedDays: s.int(),
    coveredDaysWithLargeTradeActivity: s.int(),
    coveredDaysWithWhaleActivity: s.int(),
    _keysMap: {
      expectedDays: "expected_days",
      coveredDaysWithLargeTradeActivity: "covered_days_with_large_trade_activity",
      coveredDaysWithWhaleActivity: "covered_days_with_whale_activity",
    },
  },
  { additionalProperties: s.json() },
);
