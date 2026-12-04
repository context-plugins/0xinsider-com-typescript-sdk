import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categorySkillV2InternalSchema,
  categorySkillV2Schema,
  type CategorySkillV2,
} from "./category-skill-v2.js";
import { statusLiveSchema, type StatusLive } from "./status-live.js";

/**
 * Current category evidence, independent of the global grade. Pick of the Day stamps only the
 * served display roster; frozen entry snapshots remain unchanged.
 */
export type HolderCategoryEvidence = {
  status: StatusLive;
  canonicalCategory?: string;
  /**
   * Forward-only category evidence from observed Polymarket taker fills. Status is category
   * eligibility, not a global letter grade or a guarantee of positive edge. Scores are probability
   * differences. Unknown and degraded rows withhold scores. Coverage is partial; observation counts
   * are not lifetime market counts.
   */
  skill?: CategorySkillV2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const holderCategoryEvidenceProperties: s.Shape<HolderCategoryEvidence> = {
  status: statusLiveSchema,
  canonicalCategory: s.optional(s.string()),
  skill: s.optional(s.lazy(() => categorySkillV2InternalSchema)),
  _keysMap: {
    canonicalCategory: "canonical_category",
  },
};

export const holderCategoryEvidenceInternalSchema: Schema<HolderCategoryEvidence> =
  s.object<HolderCategoryEvidence>(holderCategoryEvidenceProperties, { additionalProperties: s.json() });

export const holderCategoryEvidenceSchema: Schema<HolderCategoryEvidence> = s.lazySchema(() =>
  s.object<HolderCategoryEvidence>(
    {
      ...holderCategoryEvidenceProperties,
      skill: s.optional(s.lazy(() => categorySkillV2Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
