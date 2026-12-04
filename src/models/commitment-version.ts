import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Explicit proof provenance: 1 retains historic eight-field canonical JSON; 2 binds stable pick_id
 * and version without pick_rank.
 */
export const CommitmentVersion = {
  _1: 1,
  _2: 2,
} as const;
export type CommitmentVersion = (typeof CommitmentVersion)[keyof typeof CommitmentVersion] | (number & {});

export const commitmentVersionSchema: EnumSchema<CommitmentVersion> =
  s.enumOf<CommitmentVersion>(CommitmentVersion);
