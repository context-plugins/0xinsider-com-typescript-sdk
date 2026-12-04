import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Editorial content kind. */
export const Kind = {
  Learn: "learn",
  Glossary: "glossary",
  Comparison: "comparison",
  Research: "research",
  Strategy: "strategy",
} as const;
export type Kind = (typeof Kind)[keyof typeof Kind] | (string & {});

export const kindSchema: EnumSchema<Kind> = s.enumOf<Kind>(Kind);
