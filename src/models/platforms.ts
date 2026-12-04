import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformsWithPolymarketSchema, type PlatformsWithPolymarket } from "./platforms-with-polymarket.js";

export type Platforms = {
  platforms: PlatformsWithPolymarket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platformsSchema: Schema<Platforms> = s.object<Platforms>(
  {
    platforms: platformsWithPolymarketSchema,
  },
  { additionalProperties: s.json() },
);
