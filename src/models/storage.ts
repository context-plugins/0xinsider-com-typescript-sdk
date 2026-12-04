import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * durable for canonical daily, ISO-week, and monthly snapshot identities; ephemeral for explicit
 * weekly from/to ranges, which are recomputed within a bounded 31-day window and never persisted.
 */
export const Storage = {
  Durable: "durable",
  Ephemeral: "ephemeral",
} as const;
export type Storage = (typeof Storage)[keyof typeof Storage] | (string & {});

export const storageSchema: EnumSchema<Storage> = s.enumOf<Storage>(Storage);
