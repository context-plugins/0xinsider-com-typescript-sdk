import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XinsiderComSystemApiSchema,
  type Status0XinsiderComSystemApi,
} from "./status0-xinsider-com-system-api.js";
import { subsystemsInternalSchema, subsystemsSchema, type Subsystems } from "./subsystems.js";

export type Data0XinsiderComSystemApi = {
  status: Status0XinsiderComSystemApi;
  db: boolean;
  cache: boolean;
  subsystems: Subsystems;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const data0XinsiderComSystemApiProperties: s.Shape<Data0XinsiderComSystemApi> = {
  status: status0XinsiderComSystemApiSchema,
  db: s.boolean(),
  cache: s.boolean(),
  subsystems: subsystemsInternalSchema,
};

export const data0XinsiderComSystemApiInternalSchema: Schema<Data0XinsiderComSystemApi> =
  s.object<Data0XinsiderComSystemApi>(data0XinsiderComSystemApiProperties, {
    additionalProperties: s.json(),
  });

export const data0XinsiderComSystemApiSchema: Schema<Data0XinsiderComSystemApi> = s.lazySchema(() =>
  s.object<Data0XinsiderComSystemApi>(
    {
      ...data0XinsiderComSystemApiProperties,
      subsystems: subsystemsSchema,
    },
    { additionalProperties: s.json() },
  ),
);
