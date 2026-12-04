import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What to do next: poll the status route after poll_after_s, follow the download route, or submit a
 * new export. Published beside status so a status value added later does not strand a client.
 */
export const NextAction = {
  Poll: "poll",
  Download: "download",
  Resubmit: "resubmit",
} as const;
export type NextAction = (typeof NextAction)[keyof typeof NextAction] | (string & {});

export const nextActionSchema: EnumSchema<NextAction> = s.enumOf<NextAction>(NextAction);
