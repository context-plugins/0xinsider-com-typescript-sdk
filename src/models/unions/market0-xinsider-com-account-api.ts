import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  comboLegMarketInternalSchema,
  comboLegMarketSchema,
  type ComboLegMarket,
} from "../combo-leg-market.js";

export type Market0XinsiderComAccountApi = ComboLegMarket;

export const market0XinsiderComAccountApiInternalSchema: Schema<Market0XinsiderComAccountApi> =
  s.of<Market0XinsiderComAccountApi>(s.union([s.lazy(() => comboLegMarketInternalSchema)]));

export const market0XinsiderComAccountApiSchema: Schema<Market0XinsiderComAccountApi> = s.lazySchema(() =>
  s.of<Market0XinsiderComAccountApi>(s.union([s.lazy(() => comboLegMarketSchema)])),
);
