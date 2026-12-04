import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scoring track that raised the flag. */
export const Track = {
  Whale: "whale",
  FreshConviction: "fresh_conviction",
  SlicedPosition: "sliced_position",
} as const;
export type Track = (typeof Track)[keyof typeof Track] | (string & {});

export const trackSchema: EnumSchema<Track> = s.enumOf<Track>(Track);
