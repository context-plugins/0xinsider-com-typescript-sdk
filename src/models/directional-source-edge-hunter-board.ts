import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** degraded means directional enrichment was unavailable. */
export const DirectionalSourceEdgeHunterBoard = {
  Live: "live",
  Degraded: "degraded",
} as const;
export type DirectionalSourceEdgeHunterBoard =
  | (typeof DirectionalSourceEdgeHunterBoard)[keyof typeof DirectionalSourceEdgeHunterBoard]
  | (string & {});

export const directionalSourceEdgeHunterBoardSchema: EnumSchema<DirectionalSourceEdgeHunterBoard> =
  s.enumOf<DirectionalSourceEdgeHunterBoard>(DirectionalSourceEdgeHunterBoard);
