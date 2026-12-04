import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * fresh: served, and as_of carries this group's real observation or computation clock. partial:
 * some of the group's fields are served and some are missing. unknown: served, and this read has no
 * clock for it, so no age may be inferred. untracked: 0xinsider does not track this group for this
 * subject, by design. unavailable: the group could not be served. New values may be added; treat
 * one you do not recognize as unknown. fresh means the group is tracked and clocked, not that it is
 * inside any particular tolerance: compare as_of against your own.
 */
export const StatusDataQualityGroup = {
  Fresh: "fresh",
  Partial: "partial",
  Unknown: "unknown",
  Untracked: "untracked",
  Unavailable: "unavailable",
} as const;
export type StatusDataQualityGroup =
  | (typeof StatusDataQualityGroup)[keyof typeof StatusDataQualityGroup]
  | (string & {});

export const statusDataQualityGroupSchema: EnumSchema<StatusDataQualityGroup> =
  s.enumOf<StatusDataQualityGroup>(StatusDataQualityGroup);
