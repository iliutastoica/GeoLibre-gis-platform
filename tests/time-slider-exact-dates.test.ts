import assert from "node:assert/strict";
import { test } from "node:test";
import { controlFromConfig } from "../packages/plugins/src/plugins/maplibre-time-slider";

const dates = ["2026-01-01T08:00:00.000Z", "2026-01-01T08:00:15.000Z", "2026-01-01T08:00:30.000Z"];
const config = {
  startDate: dates[0],
  endDate: dates[2],
  currentDate: dates[0],
  dates,
  granularity: "hour" as const,
  interval: 1,
  speed: 400,
  loop: false,
  sources: [],
};

test("a saved exact-date slider can seek between 15-second frames after a range update", () => {
  const slider = controlFromConfig({ ...config, preserveExactDates: true });
  slider.setRange(new Date(dates[0]), new Date(dates[2]));
  slider.goTo(new Date(dates[1]));
  assert.equal(slider.getConfig().currentDate, dates[1]);
  assert.deepEqual(slider.getConfig().dates, dates);
  const restored = controlFromConfig(slider.getConfig());
  restored.goTo(new Date(dates[2]));
  assert.equal(restored.getConfig().currentDate, dates[2]);
});

test("ordinary hourly acquisition slides still collapse timestamps in one hour", () => {
  const slider = controlFromConfig(config);
  assert.deepEqual(slider.getConfig().dates, [dates[0]]);
});
