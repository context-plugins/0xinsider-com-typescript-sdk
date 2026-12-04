import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  pickOfTheDayNoEntitledPicksInternalSchema,
  pickOfTheDayNoEntitledPicksSchema,
  type PickOfTheDayNoEntitledPicks,
} from "../pick-of-the-day-no-entitled-picks.js";
import { pickOfTheDayInternalSchema, pickOfTheDaySchema, type PickOfTheDay } from "../pick-of-the-day.js";

export type Data0XinsiderComPickOfTheDayApi = PickOfTheDayNoEntitledPicks | PickOfTheDay;

export const data0XinsiderComPickOfTheDayApiInternalSchema: Schema<Data0XinsiderComPickOfTheDayApi> =
  s.of<Data0XinsiderComPickOfTheDayApi>(
    s.union([
      s.lazy(() => pickOfTheDayNoEntitledPicksInternalSchema),
      s.lazy(() => pickOfTheDayInternalSchema),
    ]),
  );

export const data0XinsiderComPickOfTheDayApiSchema: Schema<Data0XinsiderComPickOfTheDayApi> = s.lazySchema(
  () =>
    s.of<Data0XinsiderComPickOfTheDayApi>(
      s.union([s.lazy(() => pickOfTheDayNoEntitledPicksSchema), s.lazy(() => pickOfTheDaySchema)]),
    ),
);
