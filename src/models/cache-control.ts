import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CacheControl = {
  PrivateNoCache: "private, no-cache",
} as const;
export type CacheControl = (typeof CacheControl)[keyof typeof CacheControl] | (string & {});

export const cacheControlSchema: EnumSchema<CacheControl> = s.enumOf<CacheControl>(CacheControl);
