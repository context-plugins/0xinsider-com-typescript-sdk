import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LockedPick = {
  pickRank: number;
  /** @default "max" */
  requiredTier?: "max";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lockedPickProperties: s.Shape<LockedPick> = {
  pickRank: s.int(),
  requiredTier: s.defaulted(s.literal("max"), "max"),
  _keysMap: {
    pickRank: "pick_rank",
    requiredTier: "required_tier",
  },
};

export const lockedPickInternalSchema: Schema<LockedPick> = s.object<LockedPick>(lockedPickProperties, {
  additionalProperties: s.json(),
});

export const lockedPickSchema: Schema<LockedPick> = s.lazySchema(() =>
  s.object<LockedPick>(
    {
      ...lockedPickProperties,
      pickRank: s.int().check(s.gte(1), s.lte(30)),
    },
    { additionalProperties: s.json() },
  ),
);
