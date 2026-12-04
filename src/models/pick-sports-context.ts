import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pickSportsTeamInternalSchema,
  pickSportsTeamSchema,
  type PickSportsTeam,
} from "./pick-sports-team.js";

/**
 * Provider-first sports context for a Pick of the Day market: team crests, league branding, and
 * live score. Each team `logo` is a registered club crest or national flag as a same-origin path
 * where one exists, and provider artwork otherwise.
 */
export type PickSportsContext = {
  /** League or competition display name (e.g. "Premier League"). */
  leagueName: string | null;
  /**
   * Provider-owned event taxonomy from Gamma eventMetadata, joined in league · serie · tournament
   * order with blanks and case-insensitive duplicates removed. A tennis qualifying match ends in ",
   * Qualification", including an ATP Challenger qualifying match, which Gamma marks only in
   * eventMetadata.tennisFixtureSource. Separate from league_name; omitted when the provider does
   * not supply the metadata.
   */
  competitionLabel?: string;
  /** League logo URL (provider-owned). */
  leagueLogo: string | null;
  /**
   * The team mapped to the market's YES outcome, or the parent-event home/first team when
   * event_matchup is true.
   */
  yesTeam: PickSportsTeam | null;
  /**
   * The team mapped to the market's NO outcome, or the parent-event away/second team when
   * event_matchup is true.
   */
  noTeam: PickSportsTeam | null;
  /**
   * Provider game identifier (Polymarket Gamma gameId); omitted when the provider supplies none.
   */
  gameId?: number;
  /**
   * Always present. True when the two teams are the parent-event match identity for a teamless
   * binary leg (e.g. a draw, totals, or prop market), not the market's own outcomes.
   */
  eventMatchup: boolean;
  /**
   * Present only alongside event_matchup: the event team the binary leg is about (provider
   * group_item_title matched to a matchup team, e.g. Belgium for "Will Belgium win?"), i.e. the
   * winner on a Yes resolution. Omitted for teamless legs (draw, totals, prop).
   */
  eventSubjectTeam?: PickSportsTeam;
  /**
   * The two teams as a single whole-game label, joined "<home> – <away>" (en-dash) in provider
   * display order (e.g. "Portugal – Uzbekistan"). Composed server-side from the provider team names
   * (no title/slug parsing). Present when both teams resolve a name; omitted for single-subject,
   * teamless, or non-two-team contexts.
   */
  matchupTitle?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickSportsContextProperties: s.Shape<PickSportsContext> = {
  leagueName: s.nullable(s.string()),
  competitionLabel: s.optional(s.string()),
  leagueLogo: s.nullable(s.string()),
  yesTeam: s.nullable(s.lazy(() => pickSportsTeamInternalSchema)),
  noTeam: s.nullable(s.lazy(() => pickSportsTeamInternalSchema)),
  gameId: s.optional(s.int()),
  eventMatchup: s.boolean(),
  eventSubjectTeam: s.optional(s.lazy(() => pickSportsTeamInternalSchema)),
  matchupTitle: s.optional(s.string()),
  _keysMap: {
    leagueName: "league_name",
    competitionLabel: "competition_label",
    leagueLogo: "league_logo",
    yesTeam: "yes_team",
    noTeam: "no_team",
    gameId: "game_id",
    eventMatchup: "event_matchup",
    eventSubjectTeam: "event_subject_team",
    matchupTitle: "matchup_title",
  },
};

export const pickSportsContextInternalSchema: Schema<PickSportsContext> = s.object<PickSportsContext>(
  pickSportsContextProperties,
  { additionalProperties: s.json() },
);

export const pickSportsContextSchema: Schema<PickSportsContext> = s.lazySchema(() =>
  s.object<PickSportsContext>(
    {
      ...pickSportsContextProperties,
      yesTeam: s.nullable(s.lazy(() => pickSportsTeamSchema)),
      noTeam: s.nullable(s.lazy(() => pickSportsTeamSchema)),
      eventSubjectTeam: s.optional(s.lazy(() => pickSportsTeamSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
