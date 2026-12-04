import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventReplayFreshnessSchema, type EventReplayFreshness } from "./event-replay-freshness.js";
import { eventReplaySourceSchema, type EventReplaySource } from "./event-replay-source.js";
import { largeTradeInternalSchema, largeTradeSchema, type LargeTrade } from "./large-trade.js";
import { payloadInternalSchema, payloadSchema, type Payload } from "./payload.js";

export type EventReplayEvent = {
  /**
   * Opaque event identity: the ef_-encoded whale_alerts.id, stable across cursor formats.
   * Deduplicate on this, never on cursor or sequence.
   */
  id: string;
  /** @default "whale_trades_inserted" */
  type?: "whale_trades_inserted";
  /**
   * Cursor positioned at this event: its (inserted_xid, id) commit-order position. Store the page's
   * next_cursor to continue; this one resumes from exactly this event.
   */
  cursor: string;
  /**
   * whale_alerts.id of the event. Not monotonic across a replay: events arrive in commit order, so
   * a lower id can follow a higher one when its write finished later. Order and resume by cursor,
   * deduplicate by id.
   */
  sequence: number;
  publishedAt: Date;
  /**
   * What the event announces. Every field is present on every event; a field added later is
   * additive, so a client tolerates keys it does not know.
   */
  payload: Payload;
  /**
   * Present only with expand=trade: the base trade fields for this row, read at request time from
   * one query per page. GET /api/v1/large-trades/{id} adds counterparty_analysis; replay does not
   * include it. traded_at, side, size_usd, price, outcome, token_id, recorded_signal_score and
   * trader.grade_at_trade with its status are the row's event-time facts; trader.grade,
   * trader.username, signal_score, suspicion_score, suspicion_track and market title/slug/category
   * are enrichment that can move after the event. null when that route would answer 404 for the row
   * (its trader or market is not synced yet).
   */
  trade?: LargeTrade | null;
  source: EventReplaySource;
  freshness: EventReplayFreshness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventReplayEventProperties: s.Shape<EventReplayEvent> = {
  id: s.string(),
  type: s.defaulted(s.literal("whale_trades_inserted"), "whale_trades_inserted"),
  cursor: s.string(),
  sequence: s.int(),
  publishedAt: s.dateTime(),
  payload: payloadInternalSchema,
  trade: s.optionalNullable(s.lazy(() => largeTradeInternalSchema)),
  source: eventReplaySourceSchema,
  freshness: eventReplayFreshnessSchema,
  _keysMap: {
    publishedAt: "published_at",
  },
};

export const eventReplayEventInternalSchema: Schema<EventReplayEvent> = s.object<EventReplayEvent>(
  eventReplayEventProperties,
  { additionalProperties: s.json() },
);

export const eventReplayEventSchema: Schema<EventReplayEvent> = s.lazySchema(() =>
  s.object<EventReplayEvent>(
    {
      ...eventReplayEventProperties,
      sequence: s.int().check(s.gte(1)),
      payload: payloadSchema,
      trade: s.optionalNullable(s.lazy(() => largeTradeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
