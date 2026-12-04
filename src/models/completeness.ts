import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XinsiderComEventsApiSchema,
  type Status0XinsiderComEventsApi,
} from "./status0-xinsider-com-events-api.js";

export type Completeness = {
  /**
   * complete: the page carries every durable event matching the filters after the cursor below the
   * commit horizon, up to limit. caught_up: nothing matching after the cursor is visible below the
   * horizon; read pending_beyond_horizon to tell an idle stream from held rows, and note
   * next_cursor has still advanced to the horizon.
   */
  status: Status0XinsiderComEventsApi;
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completenessSchema: Schema<Completeness> = s.object<Completeness>(
  {
    status: status0XinsiderComEventsApiSchema,
    reason: s.string(),
  },
  { additionalProperties: s.json() },
);
