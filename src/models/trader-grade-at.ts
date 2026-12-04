import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gradeTraderGradeAtSchema, type GradeTraderGradeAt } from "./grade-trader-grade-at.js";
import { observationSchema, type Observation } from "./observation.js";
import { statusTraderGradeAtSchema, type StatusTraderGradeAt } from "./status-trader-grade-at.js";

export type TraderGradeAt = {
  /** Prefixed trader id (trd_<wallet>). */
  id: string;
  /** Resolved wallet address, lowercased. */
  address: string;
  /** Requested event or decision time. */
  asOf: Date;
  /**
   * graded has a proven grade; ungraded is a proven null grade; unknown has no valid historical
   * observation.
   */
  status: StatusTraderGradeAt;
  /** Grade only when status is graded; null otherwise. */
  grade: GradeTraderGradeAt | null;
  /**
   * First proven visibility instant for this trader. Null when no observation exists. Earlier times
   * remain unknown.
   */
  availableFrom: Date | null;
  /** Proof row when status is graded or ungraded. Null when history is unknown. */
  observation: Observation | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderGradeAtSchema: Schema<TraderGradeAt> = s.object<TraderGradeAt>(
  {
    id: s.string(),
    address: s.string(),
    asOf: s.dateTime(),
    status: statusTraderGradeAtSchema,
    grade: s.nullable(s.lazy(() => gradeTraderGradeAtSchema)),
    availableFrom: s.nullable(s.dateTime()),
    observation: s.nullable(s.lazy(() => observationSchema)),
    _keysMap: {
      asOf: "as_of",
      availableFrom: "available_from",
    },
  },
  { additionalProperties: s.json() },
);
