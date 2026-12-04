import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the provider holder page came from the shared cache or a live provider read. */
export const ProviderReadSource = {
  Cached: "cached",
  Live: "live",
} as const;
export type ProviderReadSource = (typeof ProviderReadSource)[keyof typeof ProviderReadSource] | (string & {});

export const providerReadSourceSchema: EnumSchema<ProviderReadSource> =
  s.enumOf<ProviderReadSource>(ProviderReadSource);
