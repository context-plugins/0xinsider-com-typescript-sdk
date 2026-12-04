import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The departed card's admitted_by: most_held_48h on an admission=most_held_48h response. */
export const AdmittedByEdgeHunterObservationDeparture = {
  MostHeld: "most_held",
  SoonestKickoff: "soonest_kickoff",
  MostHeld48H: "most_held_48h",
} as const;
export type AdmittedByEdgeHunterObservationDeparture =
  | (typeof AdmittedByEdgeHunterObservationDeparture)[keyof typeof AdmittedByEdgeHunterObservationDeparture]
  | (string & {});

export const admittedByEdgeHunterObservationDepartureSchema: EnumSchema<AdmittedByEdgeHunterObservationDeparture> =
  s.enumOf<AdmittedByEdgeHunterObservationDeparture>(AdmittedByEdgeHunterObservationDeparture);
