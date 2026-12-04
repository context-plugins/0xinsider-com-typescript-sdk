import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { traderSyncedDataSchema, type TraderSyncedData } from "./trader-synced-data.js";

export type WhaleTraderSyncedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "whale_trader_synced" */
  type?: "whale_trader_synced";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `trader_synced` data: a tracked wallet finished a sync pass and has a fresh grade. The
   * deprecated spelling `whale_trader_synced` delivers the same object until its sunset on
   * 2027-02-01 (#29352).
   */
  data: TraderSyncedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whaleTraderSyncedRequestSchema: Schema<WhaleTraderSyncedRequest> =
  s.object<WhaleTraderSyncedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("whale_trader_synced"), "whale_trader_synced"),
      createdAt: s.dateTime(),
      data: traderSyncedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
