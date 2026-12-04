import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveSportsUpdatedDataSchema, type LiveSportsUpdatedData } from "./live-sports-updated-data.js";

export type LiveSportsUpdatedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "live_sports_updated" */
  type?: "live_sports_updated";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `live_sports_updated` data: one bounded pulse for one live game. A pulse fires when a material
   * field moved since this game's previous delivered pulse (`scores`, `status`, `period`, `live`,
   * `ended`), at most once per game per 20 seconds. A `live` or `ended` transition is exempt from
   * that interval, and the game clock alone never fires a pulse. Suppressed frames are folded into
   * the next pulse's `changed`, and its body carries the current state.
   */
  data: LiveSportsUpdatedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveSportsUpdatedRequestSchema: Schema<LiveSportsUpdatedRequest> =
  s.object<LiveSportsUpdatedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("live_sports_updated"), "live_sports_updated"),
      createdAt: s.dateTime(),
      data: liveSportsUpdatedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
