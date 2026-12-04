import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largePositionsUpdatedDataSchema,
  type LargePositionsUpdatedData,
} from "./large-positions-updated-data.js";

export type LargePositionsUpdatedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "large_positions_updated" */
  type?: "large_positions_updated";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /** `large_positions_updated` data: one large-positions refresh finished. */
  data: LargePositionsUpdatedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largePositionsUpdatedRequestSchema: Schema<LargePositionsUpdatedRequest> =
  s.object<LargePositionsUpdatedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("large_positions_updated"), "large_positions_updated"),
      createdAt: s.dateTime(),
      data: largePositionsUpdatedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
