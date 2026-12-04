import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockedPickInternalSchema, lockedPickSchema, type LockedPick } from "./locked-pick.js";
import {
  outcome0XinsiderComPickOfTheDayApiSchema,
  type Outcome0XinsiderComPickOfTheDayApi,
} from "./outcome0-xinsider-com-pick-of-the-day-api.js";
import { pickHolderInternalSchema, pickHolderSchema, type PickHolder } from "./pick-holder.js";
import {
  pickLeadBackerPickOfTheDayInternalSchema,
  pickLeadBackerPickOfTheDaySchema,
  type PickLeadBackerPickOfTheDay,
} from "./pick-lead-backer-pick-of-the-day.js";
import {
  pickSportsContextInternalSchema,
  pickSportsContextSchema,
  type PickSportsContext,
} from "./pick-sports-context.js";
import {
  platform0XinsiderComPickOfTheDayApiSchema,
  type Platform0XinsiderComPickOfTheDayApi,
} from "./platform0-xinsider-com-pick-of-the-day-api.js";
import {
  potdEntryAuthorizationPickOfTheDaySchema,
  type PotdEntryAuthorizationPickOfTheDay,
} from "./potd-entry-authorization-pick-of-the-day.js";
import {
  proofPendingPickSlotInternalSchema,
  proofPendingPickSlotSchema,
  type ProofPendingPickSlot,
} from "./proof-pending-pick-slot.js";
import { qualifyingExpertSchema, type QualifyingExpert } from "./qualifying-expert.js";
import {
  scheduledPickSlotInternalSchema,
  scheduledPickSlotSchema,
  type ScheduledPickSlot,
} from "./scheduled-pick-slot.js";

export type PickOfTheDay = {
  /** Full success containing entitled proof-readable picks. @default "full" */
  state?: "full";
  /** The pick's local publication date (YYYY-MM-DD). */
  pickDate?: string;
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank?: number;
  /**
   * Published picks for this product day in the returned display order. Use pick_id for identity.
   */
  picks?: PickOfTheDay[];
  /**
   * Number of items in `picks`: the proof-readable picks. Picks held in `proof_pending_picks` are
   * not counted.
   */
  pickCount?: number;
  /**
   * Rank-ordered entitled selections that have not released. Every row retains release_at and
   * kickoff; unauthorized scheduled ranks appear only in identity-free locked_picks.
   */
  scheduledPicks?: ScheduledPickSlot[];
  /** Human-readable matchup (e.g. "Portugal vs. Uzbekistan"). */
  matchup?: string;
  /**
   * Recorded canonical sport category. Prefer display_category for the public competition label.
   */
  category?: string;
  /**
   * Frozen public presentation category. Tennis uses the provider-verified ATP or WTA tour,
   * including Wimbledon and doubles; unknown tours retain Tennis. Every men's and women's cricket
   * competition uses Cricket. Other sports use the curated league, esports title or soccer
   * competition label, then the provider series name without its season year, then category when no
   * competition is known. The canonical category and measured cohort are unchanged: an esports
   * title still uses the pooled Esports category. Optional for mixed-version client compatibility.
   */
  displayCategory?: string;
  /** Provider platform. Always polymarket. */
  platform?: Platform0XinsiderComPickOfTheDayApi;
  /**
   * The pick's stored release instant. Use the returned timestamp; published_at records when
   * publication occurred.
   */
  releaseAt?: Date;
  /**
   * True only before the pick's stored release instant (a pre-release embargo flag); effectively
   * always false on a served, already-published pick. To detect that the backed game has kicked
   * off, use `game_started`.
   */
  isLocked?: boolean;
  /**
   * True once the backed game's kickoff has passed (kickoff <= now). When true the snapshotted
   * pre-game price is no longer actionable. Absent for a legacy pick with no stored kickoff (treat
   * as not-started).
   */
  gameStarted?: boolean;
  /**
   * Whether the backed game is over according to the cached live scoreboard, read at serve time.
   * Tells a finished game from one still in play before `outcome` settles. Omitted when the pick
   * has no event slug or no scoreboard is cached for it; absence is unknown, never false.
   */
  gameEnded?: boolean;
  /** Settlement outcome of the backed side; 'pending' until the market resolves. */
  outcome?: Outcome0XinsiderComPickOfTheDayApi;
  /**
   * Pre-formatted SETTLEMENT STATUS for display: "Win" / "Loss" / "Void" / "Pending" -- the outcome
   * enum above as a label. Convenience only; outcome is the source value. NOTE: this is the
   * win/loss STATUS, not the backed side. The backed side is pick_outcome_label ("Belgium (-2.5)")
   * -- a different field answering a different question.
   */
  outcomeDisplay?: string;
  /**
   * The backed side phrased as a bet: a team for a moneyline (e.g. "Portugal"), the handicap line
   * for a spread (e.g. "Belgium (-2.5)"), or "{team} to advance" for a knockout advancement market
   * (e.g. "Spain to advance").
   */
  pickOutcomeLabel?: string;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the backed outcome; omitted
   * when unavailable (e.g. unsynced markets).
   */
  tokenId?: string;
  /** The backed side phrased as a bet (e.g. "Portugal to win"). */
  position?: string;
  /**
   * One-line summary of which side sharp money is backing. Required on every item in `picks`: a
   * current-day published pick whose required holder proof is not safely readable is listed in
   * `proof_pending_picks` instead of being served with a partial success shape or a synthetic zero,
   * and the route returns 503 read_model_warming only when no published pick has readable proof.
   */
  sideSummary?: string;
  /** S/A wallet count on the backed side in the public V1 compatibility projection. */
  sharpWalletCount?: number;
  /**
   * Deprecated spelling of sharp_wallet_count with the same value.
   *
   * @deprecated
   */
  smartWalletCount?: number;
  /** Best recorded S/A grade in the public V1 compatibility projection. */
  topGrade?: string;
  /** Recorded sharp-money magnitude in USD when available. */
  sharpUsd?: number;
  /**
   * Deprecated spelling of sharp_usd with the same value.
   *
   * @deprecated
   */
  smartUsd?: number;
  /**
   * Frozen pre-game probability (0..1) for the backed side, written once at publication. It is the
   * Polymarket CLOB order book midpoint at release, not an executed fill: a buyer lifts the ask, so
   * a subscriber's own entry is usually a little worse than this price.
   */
  backedPrice?: number;
  /**
   * Full-only disclosure when backed_price was recovered from provider history within 30 seconds
   * before publication. Render beside the price. Absent for ordinary publication captures and
   * teasers; this is a historical reference, not an executed fill.
   */
  entryPriceNote?: string;
  /**
   * Pre-formatted backed_price as cents-on-the-dollar odds, to ONE decimal: "62.0c" / "99.9c".
   * Never rounded to a whole cent -- a 99.9c favorite is not a 100c certainty. Convenience only;
   * backed_price is the source value. Omitted when backed_price is.
   */
  oddsDisplay?: string;
  /**
   * The flat stake the published record puts on every pick, in USD: 1000 since 2026-09-22 (it was
   * 100 before). Present exactly when return_usd is, so a reader never has to know the stake from
   * anywhere else.
   */
  stakeUsd?: number;
  /**
   * Gross return of stake_usd at the frozen midpoint price (stake_usd / backed_price). A real fill
   * pays the ask, so an executed stake usually returns a little less. Omitted with backed_price.
   */
  returnUsd?: number;
  /**
   * The same return on a literal $100 (100 / backed_price), kept for compatibility: the field
   * predates stake_usd and its name promises the $100 basis, so a client that scales it to its own
   * stake stays right. Present exactly when return_usd is.
   */
  returnPer100?: number;
  /**
   * Pre-formatted return_usd as USD with cents and thousands separators: "$1,612.90" /
   * "$12,500.00". The GROSS return (the stake included), so it carries no sign. Convenience only;
   * return_usd is the source value. Omitted when return_usd is.
   */
  payoutDisplay?: string;
  /**
   * Pre-formatted PROFIT on the stake -- return_usd minus stake_usd, i.e. the payout net of what
   * you put in -- as a signed USD string: "+$612.90". Distinct from payout_display, which is gross.
   * Omitted when return_usd is.
   */
  profitDisplay?: string;
  /**
   * Backend-owned CLV capture disposition. "pending" means no capture decision exists yet; terminal
   * provider or quality statuses remain distinguishable. The raw close price and timestamp are
   * never serialized.
   */
  clvStatus?: string;
  /**
   * Backend-owned CLV evidence basis. `frozen_displayed_entry` uses the persisted displayed entry.
   * `historical_provider_entry` uses a known-CLOB point at or before publication.
   * `historical_provider_price_match` requires the latest point in the prior hour to match.
   * `historical_provider_nearby_price_match` requires a matching point within five minutes before
   * publication. Source-null bases preserve unknown original provenance.
   */
  clvBasis?: string;
  /**
   * Closing-line value toward the backed side, computed as (close / entry - 1) * 100. The
   * basis-specific provider p entry must match the stored display; historical_provider_price_match
   * also requires source provenance to remain null and its latest entry to be within the one-hour
   * window at or before publication. Every basis requires a later quality-checked p close from the
   * same series in the bounded post-entry, pre-kickoff window. Omitted when not measured.
   */
  clvPct?: number;
  /** Backend-formatted signed CLV percentage, present exactly when clv_pct is present. */
  clvDisplay?: string;
  /**
   * Backend-owned CLV formula text with the entry probability, close probability, and rounded
   * result. Provider timestamps remain private.
   */
  clvExplanation?: string;
  /**
   * Net return for the pick in stake units (return_usd / stake_usd - 1); one unit is one stake_usd
   * stake, and the figure is the same under any stake size. Omitted when the outcome is not valued.
   */
  unitScore?: number;
  /** Backend-formatted signed unit score, present exactly when unit_score is present. */
  unitScoreDisplay?: string;
  /**
   * Recorded sharp-money share as a 0..1 fraction when available. This is not a winning
   * probability.
   */
  sharpPct?: number;
  /** Recorded market-implied probability as a 0..1 fraction when available. */
  marketPct?: number;
  /**
   * Optional recorded specialist facts on a full response. These describe the trader, not the
   * pick's win probability. Omitted when no recorded specialist is available.
   */
  qualifyingExpert?: QualifyingExpert;
  /** Public V1 S/A wallet count on the backed side, equal to sharp_wallet_count. */
  traders?: number;
  /**
   * Recorded aggregate backed-side position value in USD when available, not a live balance or
   * entry cost. The display_holders roster can include additional wallets; use the returned
   * aggregate rather than summing that roster.
   */
  backedSharpUsd?: number;
  /**
   * Bounded S/A holder display projection from the recorded snapshot. Historical rows retain their
   * recorded display shape.
   */
  holders?: PickHolder[];
  /**
   * Optional recorded holder roster in display order, with lead_backer first when present. Preserve
   * the returned order. The roster can include wallets outside the recorded count and aggregate
   * fields; do not derive holder_count, wallet counts or backed_sharp_usd from its length or a sum.
   * Position values are gross holdings on the backed outcome and can coexist with holdings on the
   * other outcome. Historical rows retain their recorded display shape.
   */
  displayHolders?: PickHolder[];
  /**
   * S/A holder count for the public V1 compatibility projection. display_holders can include
   * additional grades.
   */
  holderCount?: number;
  /**
   * Display-ready explanation of the recorded pick. Render the returned text rather than
   * reconstructing it from holder counts or grades.
   */
  thesis?: string;
  /** Canonical web market URL. */
  marketUrl?: string;
  /**
   * Where this pick's outbound Polymarket link lands: Polymarket's own redirect answer for
   * `/event/<event_slug>`, carrying the referral tag. Omitted until that redirect has been
   * resolved; link to the event page instead when it is absent.
   */
  polymarketUrl?: string;
  /**
   * The canonical /event game-page slug (one neutral page per game); omitted when the game has no
   * neutral event page.
   */
  eventSlug?: string;
  /**
   * Backend-resolved /event destination slug for the source market. Omitted outside full responses;
   * null is an authoritative no-link decision.
   */
  eventLinkSlug?: string | null;
  /**
   * Provider-first sports context for the pick's market (team logos, league branding, live score).
   * Full-state only; omitted when the pick is not a team-sports market.
   */
  sportsContext?: PickSportsContext;
  /** Risk disclaimer shown with every pick. */
  disclaimer?: string;
  /**
   * Entitled published picks whose holder proof is unreadable, ordered by rank. Unauthorized ranks
   * appear only in locked_picks and cannot trigger proof warming. Read retry_at for the next read.
   */
  proofPendingPicks?: ProofPendingPickSlot[];
  /**
   * Optional full-response entry authorization. Missing or expired authorization cannot authorize
   * an automated entry.
   */
  entryAuthorization?: PotdEntryAuthorizationPickOfTheDay;
  /**
   * Unauthorized unresolved published or scheduled ranks. Contains no game, provider identity,
   * price, or identifying clock. Pro may upgrade to Max to open these ranks.
   */
  lockedPicks?: LockedPick[];
  /** Actionable status, including Upgrade to Max when only locked ranks are published. */
  message?: string;
  /** Stable pick row identity as decimal text. Never use a quality rank as identity. */
  pickId?: string;
  /** Compatibility release slot. No quality claim; historic scheduling order is retained. */
  publicationOrder?: number;
  /**
   * Viewer-independent free selection designation. New rows store it explicitly; historic null
   * storage uses the original free slot.
   */
  isFreeSelection?: boolean;
  /**
   * Deprecated (#24157): always null. No replacement lineage was ever recorded in this field; the
   * key stays so existing V1 clients keep parsing. Identify a pick by pick_id.
   *
   * @deprecated
   */
  supersedesPickId: string | null;
  /**
   * Optional full-only lead wallet publication facts. Omitted on legacy picks or when the recorded
   * evidence is unavailable.
   */
  leadBacker?: PickLeadBackerPickOfTheDay;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayProperties: s.Shape<PickOfTheDay> = {
  state: s.defaulted(s.literal("full"), "full"),
  pickDate: s.optional(s.dateOnly()),
  pickRank: s.optional(s.int()),
  picks: s.optional(s.array(s.lazy(() => pickOfTheDayInternalSchema))),
  pickCount: s.optional(s.int()),
  scheduledPicks: s.optional(s.array(s.lazy(() => scheduledPickSlotInternalSchema))),
  matchup: s.optional(s.string()),
  category: s.optional(s.string()),
  displayCategory: s.optional(s.string()),
  platform: s.optional(s.lazy(() => platform0XinsiderComPickOfTheDayApiSchema)),
  releaseAt: s.optional(s.dateTime()),
  isLocked: s.optional(s.boolean()),
  gameStarted: s.optional(s.boolean()),
  gameEnded: s.optional(s.boolean()),
  outcome: s.optional(s.lazy(() => outcome0XinsiderComPickOfTheDayApiSchema)),
  outcomeDisplay: s.optional(s.string()),
  pickOutcomeLabel: s.optional(s.string()),
  tokenId: s.optional(s.string()),
  position: s.optional(s.string()),
  sideSummary: s.optional(s.string()),
  sharpWalletCount: s.optional(s.int()),
  smartWalletCount: s.optional(s.int()),
  topGrade: s.optional(s.string()),
  sharpUsd: s.optional(s.float64()),
  smartUsd: s.optional(s.float64()),
  backedPrice: s.optional(s.float64()),
  entryPriceNote: s.optional(s.string()),
  oddsDisplay: s.optional(s.string()),
  stakeUsd: s.optional(s.float64()),
  returnUsd: s.optional(s.float64()),
  returnPer100: s.optional(s.float64()),
  payoutDisplay: s.optional(s.string()),
  profitDisplay: s.optional(s.string()),
  clvStatus: s.optional(s.string()),
  clvBasis: s.optional(s.string()),
  clvPct: s.optional(s.float64()),
  clvDisplay: s.optional(s.string()),
  clvExplanation: s.optional(s.string()),
  unitScore: s.optional(s.float64()),
  unitScoreDisplay: s.optional(s.string()),
  sharpPct: s.optional(s.float64()),
  marketPct: s.optional(s.float64()),
  qualifyingExpert: s.optional(s.lazy(() => qualifyingExpertSchema)),
  traders: s.optional(s.int()),
  backedSharpUsd: s.optional(s.float64()),
  holders: s.optional(s.array(s.lazy(() => pickHolderInternalSchema))),
  displayHolders: s.optional(s.array(s.lazy(() => pickHolderInternalSchema))),
  holderCount: s.optional(s.int()),
  thesis: s.optional(s.string()),
  marketUrl: s.optional(s.string()),
  polymarketUrl: s.optional(s.string()),
  eventSlug: s.optional(s.string()),
  eventLinkSlug: s.optionalNullable(s.string()),
  sportsContext: s.optional(s.lazy(() => pickSportsContextInternalSchema)),
  disclaimer: s.optional(s.string()),
  proofPendingPicks: s.optional(s.array(s.lazy(() => proofPendingPickSlotInternalSchema))),
  entryAuthorization: s.optional(s.lazy(() => potdEntryAuthorizationPickOfTheDaySchema)),
  lockedPicks: s.optional(s.array(s.lazy(() => lockedPickInternalSchema))),
  message: s.optional(s.string()),
  pickId: s.optional(s.string()),
  publicationOrder: s.optional(s.int()),
  isFreeSelection: s.optional(s.boolean()),
  supersedesPickId: s.nullable(s.string()),
  leadBacker: s.optional(s.lazy(() => pickLeadBackerPickOfTheDayInternalSchema)),
  _keysMap: {
    pickDate: "pick_date",
    pickRank: "pick_rank",
    pickCount: "pick_count",
    scheduledPicks: "scheduled_picks",
    displayCategory: "display_category",
    releaseAt: "release_at",
    isLocked: "is_locked",
    gameStarted: "game_started",
    gameEnded: "game_ended",
    outcomeDisplay: "outcome_display",
    pickOutcomeLabel: "pick_outcome_label",
    tokenId: "token_id",
    sideSummary: "side_summary",
    sharpWalletCount: "sharp_wallet_count",
    smartWalletCount: "smart_wallet_count",
    topGrade: "top_grade",
    sharpUsd: "sharp_usd",
    smartUsd: "smart_usd",
    backedPrice: "backed_price",
    entryPriceNote: "entry_price_note",
    oddsDisplay: "odds_display",
    stakeUsd: "stake_usd",
    returnUsd: "return_usd",
    returnPer100: "return_per_100",
    payoutDisplay: "payout_display",
    profitDisplay: "profit_display",
    clvStatus: "clv_status",
    clvBasis: "clv_basis",
    clvPct: "clv_pct",
    clvDisplay: "clv_display",
    clvExplanation: "clv_explanation",
    unitScore: "unit_score",
    unitScoreDisplay: "unit_score_display",
    sharpPct: "sharp_pct",
    marketPct: "market_pct",
    qualifyingExpert: "qualifying_expert",
    backedSharpUsd: "backed_sharp_usd",
    displayHolders: "display_holders",
    holderCount: "holder_count",
    marketUrl: "market_url",
    polymarketUrl: "polymarket_url",
    eventSlug: "event_slug",
    eventLinkSlug: "event_link_slug",
    sportsContext: "sports_context",
    proofPendingPicks: "proof_pending_picks",
    entryAuthorization: "entry_authorization",
    lockedPicks: "locked_picks",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
    leadBacker: "lead_backer",
  },
};

export const pickOfTheDayInternalSchema: Schema<PickOfTheDay> = s.object<PickOfTheDay>(
  pickOfTheDayProperties,
  { additionalProperties: s.json() },
);

export const pickOfTheDaySchema: Schema<PickOfTheDay> = s.lazySchema(() =>
  s.object<PickOfTheDay>(
    {
      ...pickOfTheDayProperties,
      pickRank: s.optional(s.int().check(s.gte(1), s.lte(30))),
      picks: s.optional(s.array(s.lazy(() => pickOfTheDaySchema))),
      pickCount: s.optional(s.int().check(s.gte(0), s.lte(25))),
      scheduledPicks: s.optional(s.array(s.lazy(() => scheduledPickSlotSchema))),
      holders: s.optional(s.array(s.lazy(() => pickHolderSchema))),
      displayHolders: s.optional(s.array(s.lazy(() => pickHolderSchema))),
      sportsContext: s.optional(s.lazy(() => pickSportsContextSchema)),
      proofPendingPicks: s.optional(s.array(s.lazy(() => proofPendingPickSlotSchema))),
      lockedPicks: s.optional(s.array(s.lazy(() => lockedPickSchema))),
      pickId: s.optional(s.string().check(s.pattern("^[1-9][0-9]*$"))),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
      leadBacker: s.optional(s.lazy(() => pickLeadBackerPickOfTheDaySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
