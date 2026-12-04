import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { edgeHunterPriceSchema, type EdgeHunterPrice } from "./edge-hunter-price.js";
import { indexSchema, type Index } from "./index.js";

/**
 * One provider outcome in fixed YES/NO order, including its frozen token identity and independently
 * observed quote. Null current_price means no verified current quote is available.
 */
export type EdgeHunterOutcome = {
  index: Index;
  label: string | null;
  providerId: number | null;
  /**
   * Frozen provider CLOB token ID for this exact outcome in YES/NO order. Null when unavailable;
   * not a participant identity.
   */
  tokenId: string | null;
  currentPrice: EdgeHunterPrice | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterOutcomeSchema: Schema<EdgeHunterOutcome> = s.object<EdgeHunterOutcome>(
  {
    index: indexSchema,
    label: s.nullable(s.string()),
    providerId: s.nullable(s.int()),
    tokenId: s.nullable(s.string()),
    currentPrice: s.nullable(s.lazy(() => edgeHunterPriceSchema)),
    _keysMap: {
      providerId: "provider_id",
      tokenId: "token_id",
      currentPrice: "current_price",
    },
  },
  { additionalProperties: s.json() },
);
