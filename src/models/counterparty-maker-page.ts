import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyParticipantSchema, type CounterpartyParticipant } from "./counterparty-participant.js";

export type CounterpartyMakerPage = {
  analysisId: string;
  snapshotId: string;
  executionId: string;
  items: CounterpartyParticipant[];
  /** Cursor bound to the analysis, execution, last full-denominator share total, and wallet. */
  nextCursor?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const counterpartyMakerPageSchema: Schema<CounterpartyMakerPage> = s.object<CounterpartyMakerPage>(
  {
    analysisId: s.string(),
    snapshotId: s.string(),
    executionId: s.string(),
    items: s.array(s.lazy(() => counterpartyParticipantSchema)),
    nextCursor: s.optional(s.string()),
    _keysMap: {
      analysisId: "analysis_id",
      snapshotId: "snapshot_id",
      executionId: "execution_id",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
