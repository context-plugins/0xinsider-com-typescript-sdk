import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Trader0XinsiderComInsiderRadarApi = {
  id: string;
  address: string;
  username: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trader0XinsiderComInsiderRadarApiSchema: Schema<Trader0XinsiderComInsiderRadarApi> =
  s.object<Trader0XinsiderComInsiderRadarApi>(
    {
      id: s.string(),
      address: s.string(),
      username: s.nullable(s.string()),
    },
    { additionalProperties: s.json() },
  );
