import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * complete: the page carries every durable event matching the filters after the cursor below the
 * commit horizon, up to limit. caught_up: nothing matching after the cursor is visible below the
 * horizon; read pending_beyond_horizon to tell an idle stream from held rows, and note next_cursor
 * has still advanced to the horizon.
 */
export const Status0XinsiderComEventsApi = {
  Complete: "complete",
  CaughtUp: "caught_up",
} as const;
export type Status0XinsiderComEventsApi =
  | (typeof Status0XinsiderComEventsApi)[keyof typeof Status0XinsiderComEventsApi]
  | (string & {});

export const status0XinsiderComEventsApiSchema: EnumSchema<Status0XinsiderComEventsApi> =
  s.enumOf<Status0XinsiderComEventsApi>(Status0XinsiderComEventsApi);
