import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockedPickInternalSchema, lockedPickSchema, type LockedPick } from "./locked-pick.js";
import { pickOfTheDayInternalSchema, pickOfTheDaySchema, type PickOfTheDay } from "./pick-of-the-day.js";
import {
  proofPendingPickSlotInternalSchema,
  proofPendingPickSlotSchema,
  type ProofPendingPickSlot,
} from "./proof-pending-pick-slot.js";
import {
  scheduledPickSlotInternalSchema,
  scheduledPickSlotSchema,
  type ScheduledPickSlot,
} from "./scheduled-pick-slot.js";

/**
 * A successful current-day entitlement response when only unauthorized ranks have published. It
 * carries an empty pick set, identity-free locked ranks and an upgrade message. Selection IDs, game
 * identity, prices and unauthorized clocks are absent. Any scheduled or proof-pending rows are
 * entitled rows.
 */
export type PickOfTheDayNoEntitledPicks = {
  /** Only locked ranks are published for this account. @default "none" */
  state?: "none";
  /** Current product date in America/New_York (YYYY-MM-DD). */
  pickDate: string;
  /** Empty: no entitled proof-readable picks are returned. */
  picks: PickOfTheDay[];
  /** Zero entitled proof-readable picks. @default 0 */
  pickCount?: 0;
  /**
   * Unauthorized unresolved published or scheduled ranks. Contains no game, provider identity,
   * price, or identifying clock. Pro may upgrade to Max to open these ranks.
   */
  lockedPicks: LockedPick[];
  /** Actionable status, including Upgrade to Max when only locked ranks are published. */
  message: string;
  /**
   * Rank-ordered entitled selections that have not released. Every row retains release_at and
   * kickoff; unauthorized scheduled ranks appear only in identity-free locked_picks.
   */
  scheduledPicks?: ScheduledPickSlot[];
  /**
   * Entitled published picks whose holder proof is unreadable, ordered by rank. Unauthorized ranks
   * appear only in locked_picks and cannot trigger proof warming. Read retry_at for the next read.
   */
  proofPendingPicks?: ProofPendingPickSlot[];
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

const pickOfTheDayNoEntitledPicksProperties: s.Shape<PickOfTheDayNoEntitledPicks> = {
  state: s.defaulted(s.literal("none"), "none"),
  pickDate: s.dateOnly(),
  picks: s.array(s.lazy(() => pickOfTheDayInternalSchema)),
  pickCount: s.defaulted(s.literal(0), 0),
  lockedPicks: s.array(s.lazy(() => lockedPickInternalSchema)),
  message: s.string(),
  scheduledPicks: s.optional(s.array(s.lazy(() => scheduledPickSlotInternalSchema))),
  proofPendingPicks: s.optional(s.array(s.lazy(() => proofPendingPickSlotInternalSchema))),
  supersedesPickId: s.nullable(s.string()),
  _keysMap: {
    pickDate: "pick_date",
    pickCount: "pick_count",
    lockedPicks: "locked_picks",
    scheduledPicks: "scheduled_picks",
    proofPendingPicks: "proof_pending_picks",
    supersedesPickId: "supersedes_pick_id",
  },
};

export const pickOfTheDayNoEntitledPicksInternalSchema: Schema<PickOfTheDayNoEntitledPicks> =
  s.object<PickOfTheDayNoEntitledPicks>(pickOfTheDayNoEntitledPicksProperties, {
    additionalProperties: s.json(),
  });

export const pickOfTheDayNoEntitledPicksSchema: Schema<PickOfTheDayNoEntitledPicks> = s.lazySchema(() =>
  s.object<PickOfTheDayNoEntitledPicks>(
    {
      ...pickOfTheDayNoEntitledPicksProperties,
      picks: s.array(s.lazy(() => pickOfTheDaySchema)).check(s.maxLength(0)),
      lockedPicks: s.array(s.lazy(() => lockedPickSchema)).check(s.minLength(1)),
      scheduledPicks: s.optional(s.array(s.lazy(() => scheduledPickSlotSchema))),
      proofPendingPicks: s.optional(s.array(s.lazy(() => proofPendingPickSlotSchema))),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
