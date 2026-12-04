import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * An entitled same-day slot with a future scheduled release: stable identity and backend-owned
 * release/kickoff instants. It leaves this list at its release instant; an unpublished slot is
 * never a delayed recommendation. No matchup, category, platform, side, price, or holder fields
 * appear before release. Unauthorized scheduled ranks appear only in locked_picks.
 */
export type ScheduledPickSlot = {
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank: number;
  /**
   * The slot's future release instant. Remove this preview at that instant and read again for
   * published picks; a scheduled slot does not guarantee publication.
   */
  releaseAt: Date;
  /** The backed game's current kickoff instant. */
  kickoff: Date;
  /** Stable pick row identity as decimal text. Never use a quality rank as identity. */
  pickId: string;
  /** Compatibility release slot. No quality claim; historic scheduling order is retained. */
  publicationOrder: number;
  /**
   * Viewer-independent free selection designation. New rows store it explicitly; historic null
   * storage uses the original free slot.
   */
  isFreeSelection: boolean;
  /**
   * Deprecated (#24157): always null. No replacement lineage was ever recorded in this field; the
   * key stays so existing V1 clients keep parsing. Identify a pick by pick_id.
   *
   * @deprecated
   */
  supersedesPickId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scheduledPickSlotProperties: s.Shape<ScheduledPickSlot> = {
  pickRank: s.int(),
  releaseAt: s.dateTime(),
  kickoff: s.dateTime(),
  pickId: s.string(),
  publicationOrder: s.int(),
  isFreeSelection: s.boolean(),
  supersedesPickId: s.nullable(s.string()),
  _keysMap: {
    pickRank: "pick_rank",
    releaseAt: "release_at",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
  },
};

export const scheduledPickSlotInternalSchema: Schema<ScheduledPickSlot> = s.object<ScheduledPickSlot>(
  scheduledPickSlotProperties,
  { additionalProperties: s.json() },
);

export const scheduledPickSlotSchema: Schema<ScheduledPickSlot> = s.lazySchema(() =>
  s.object<ScheduledPickSlot>(
    {
      ...scheduledPickSlotProperties,
      pickRank: s.int().check(s.gte(1), s.lte(30)),
      pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
