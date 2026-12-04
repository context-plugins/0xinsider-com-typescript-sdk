import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Persisted scorer track. Null when a legacy row has no stored track label. */
export const SuspicionTrack = {
  Whale: "whale",
  FreshConviction: "fresh_conviction",
  SlicedPosition: "sliced_position",
} as const;
export type SuspicionTrack = (typeof SuspicionTrack)[keyof typeof SuspicionTrack] | (string & {});

export const suspicionTrackSchema: EnumSchema<SuspicionTrack> = s.enumOf<SuspicionTrack>(SuspicionTrack);
