import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Market0XinsiderComInsiderRadarApi = {
  id: string;
  conditionId: string;
  /** Canonical market question when available. */
  title: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market0XinsiderComInsiderRadarApiSchema: Schema<Market0XinsiderComInsiderRadarApi> =
  s.object<Market0XinsiderComInsiderRadarApi>(
    {
      id: s.string(),
      conditionId: s.string(),
      title: s.nullable(s.string()),
      _keysMap: {
        conditionId: "condition_id",
      },
    },
    { additionalProperties: s.json() },
  );
