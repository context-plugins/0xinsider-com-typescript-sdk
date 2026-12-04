import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  market0XinsiderComAccountApiInternalSchema,
  market0XinsiderComAccountApiSchema,
  type Market0XinsiderComAccountApi,
} from "./unions/market0-xinsider-com-account-api.js";

export type ComboLeg = {
  legIndex: number;
  outcomeIndex: number;
  moduleId: number;
  state: State;
  market: Market0XinsiderComAccountApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboLegProperties: s.Shape<ComboLeg> = {
  legIndex: s.int(),
  outcomeIndex: s.int(),
  moduleId: s.int(),
  state: stateSchema,
  market: market0XinsiderComAccountApiInternalSchema,
  _keysMap: {
    legIndex: "leg_index",
    outcomeIndex: "outcome_index",
    moduleId: "module_id",
  },
};

export const comboLegInternalSchema: Schema<ComboLeg> = s.object<ComboLeg>(comboLegProperties, {
  additionalProperties: s.json(),
});

export const comboLegSchema: Schema<ComboLeg> = s.lazySchema(() =>
  s.object<ComboLeg>(
    {
      ...comboLegProperties,
      market: market0XinsiderComAccountApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
