import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformCapabilitiesSchema, type PlatformCapabilities } from "./platform-capabilities.js";

export type PlatformsWithPolymarket = {
  polymarket: PlatformCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platformsWithPolymarketSchema: Schema<PlatformsWithPolymarket> =
  s.object<PlatformsWithPolymarket>(
    {
      polymarket: platformCapabilitiesSchema,
    },
    { additionalProperties: s.json() },
  );
