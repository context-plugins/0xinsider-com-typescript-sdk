import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Directional evidence provenance for Edge Hunter signals collections. The default board carries
 * this provenance in data.directional_source and omits this optional meta field.
 */
export const DirectionalSource = {
  Live: "live",
  Degraded: "degraded",
} as const;
export type DirectionalSource = (typeof DirectionalSource)[keyof typeof DirectionalSource] | (string & {});

export const directionalSourceSchema: EnumSchema<DirectionalSource> =
  s.enumOf<DirectionalSource>(DirectionalSource);
