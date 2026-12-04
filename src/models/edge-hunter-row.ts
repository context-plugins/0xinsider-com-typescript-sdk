import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryEdgeHunterRowSchema, type CategoryEdgeHunterRow } from "./category-edge-hunter-row.js";
import { edgeHunterMarketContextSchema, type EdgeHunterMarketContext } from "./edge-hunter-market-context.js";
import { edgeHunterOutcomeSchema, type EdgeHunterOutcome } from "./edge-hunter-outcome.js";
import { edgeHunterParticipantSchema, type EdgeHunterParticipant } from "./edge-hunter-participant.js";
import {
  edgeHunterSignalInternalSchema,
  edgeHunterSignalSchema,
  type EdgeHunterSignal,
} from "./edge-hunter-signal.js";

/**
 * One full Max row from Edge Hunter. signal is populated on every row this endpoint returns.
 * Identity and quotes preserve provider values; unknown values stay null.
 */
export type EdgeHunterRow = {
  rank: number;
  /** @default "full" */
  state?: "full";
  /** @default false */
  free?: false;
  conditionId: string;
  eventSlug: string | null;
  title: string | null;
  category: CategoryEdgeHunterRow | null;
  rawCategory: string | null;
  gameStartTime: Date | null;
  /** Cumulative provider taker volume in shares, not cash in USD. Null when unavailable. */
  volume: number | null;
  participants: EdgeHunterParticipant[];
  image: string | null;
  outcomes: EdgeHunterOutcome[];
  signal: EdgeHunterSignal | null;
  /**
   * Required nullable frozen metadata context. Null only during the legacy-generation transition;
   * selected reads require sidecar readiness and fail closed with 503 instead.
   */
  marketContext: EdgeHunterMarketContext | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterRowProperties: s.Shape<EdgeHunterRow> = {
  rank: s.int(),
  state: s.defaulted(s.literal("full"), "full"),
  free: s.defaulted(s.literal(false), false),
  conditionId: s.string(),
  eventSlug: s.nullable(s.string()),
  title: s.nullable(s.string()),
  category: s.nullable(s.lazy(() => categoryEdgeHunterRowSchema)),
  rawCategory: s.nullable(s.string()),
  gameStartTime: s.nullable(s.dateTime()),
  volume: s.nullable(s.float64()),
  participants: s.array(s.lazy(() => edgeHunterParticipantSchema)),
  image: s.nullable(s.string()),
  outcomes: s.array(s.lazy(() => edgeHunterOutcomeSchema)),
  signal: s.nullable(s.lazy(() => edgeHunterSignalInternalSchema)),
  marketContext: s.nullable(s.lazy(() => edgeHunterMarketContextSchema)),
  _keysMap: {
    conditionId: "condition_id",
    eventSlug: "event_slug",
    rawCategory: "raw_category",
    gameStartTime: "game_start_time",
    marketContext: "market_context",
  },
};

export const edgeHunterRowInternalSchema: Schema<EdgeHunterRow> = s.object<EdgeHunterRow>(
  edgeHunterRowProperties,
  { additionalProperties: s.json() },
);

export const edgeHunterRowSchema: Schema<EdgeHunterRow> = s.lazySchema(() =>
  s.object<EdgeHunterRow>(
    {
      ...edgeHunterRowProperties,
      rank: s.int().check(s.gte(1)),
      outcomes: s.array(s.lazy(() => edgeHunterOutcomeSchema)).check(s.minLength(2), s.maxLength(2)),
      signal: s.nullable(s.lazy(() => edgeHunterSignalSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
