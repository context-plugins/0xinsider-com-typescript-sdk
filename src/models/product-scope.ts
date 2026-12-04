import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The markets the file's trades and markets sections hold: sports and esports markets only
 * (export_metadata.scope_note in a JSON or NDJSON file names the sections that still cover every
 * market). Absent on a file written before 2026-10-22, which holds every market; a submit never
 * reuses such a file.
 */
export const ProductScope = {
  SportsEsportsV1: "sports_esports_v1",
} as const;
export type ProductScope = (typeof ProductScope)[keyof typeof ProductScope] | (string & {});

export const productScopeSchema: EnumSchema<ProductScope> = s.enumOf<ProductScope>(ProductScope);
