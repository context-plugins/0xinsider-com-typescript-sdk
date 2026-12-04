import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyExecutionSchema, type CounterpartyExecution } from "./counterparty-execution.js";
import {
  statusCounterpartyAnalysisSchema,
  type StatusCounterpartyAnalysis,
} from "./status-counterparty-analysis.js";

export type CounterpartyAnalysis = {
  status: StatusCounterpartyAnalysis;
  unavailableReason?: string;
  /** Deterministic immutable membership snapshot for this detail response. */
  snapshotId?: string;
  /** Stable digest binding page cursors to one snapshot and execution set. */
  analysisId?: string;
  executionCount: number;
  availableExecutionCount: number;
  unavailableExecutionCount: number;
  executions: CounterpartyExecution[];
  /** Stable cursor after the last execution included in the bounded inline page. */
  executionsNextCursor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const counterpartyAnalysisSchema: Schema<CounterpartyAnalysis> = s.object<CounterpartyAnalysis>(
  {
    status: statusCounterpartyAnalysisSchema,
    unavailableReason: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    analysisId: s.optional(s.string()),
    executionCount: s.int(),
    availableExecutionCount: s.int(),
    unavailableExecutionCount: s.int(),
    executions: s.array(s.lazy(() => counterpartyExecutionSchema)),
    executionsNextCursor: s.optional(s.string()),
    _keysMap: {
      unavailableReason: "unavailable_reason",
      snapshotId: "snapshot_id",
      analysisId: "analysis_id",
      executionCount: "execution_count",
      availableExecutionCount: "available_execution_count",
      unavailableExecutionCount: "unavailable_execution_count",
      executionsNextCursor: "executions_next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
