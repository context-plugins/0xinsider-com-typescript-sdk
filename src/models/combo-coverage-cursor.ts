import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComboCoverageCursor = {
  /** Indexed contract. */
  contract: string;
  lastBlock: number;
  seedBlock: number;
  seedOrigin: string;
  chainFinalizedBlock: number | null;
  lagBlocks: number | null;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboCoverageCursorSchema: Schema<ComboCoverageCursor> = s.object<ComboCoverageCursor>(
  {
    contract: s.string(),
    lastBlock: s.int(),
    seedBlock: s.int(),
    seedOrigin: s.string(),
    chainFinalizedBlock: s.nullable(s.int()),
    lagBlocks: s.nullable(s.int()),
    updatedAt: s.dateTime(),
    _keysMap: {
      lastBlock: "last_block",
      seedBlock: "seed_block",
      seedOrigin: "seed_origin",
      chainFinalizedBlock: "chain_finalized_block",
      lagBlocks: "lag_blocks",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
