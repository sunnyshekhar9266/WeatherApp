const test = require("node:test");
const assert = require("node:assert");
const { getWeather, describe } = require("./weather");

const sample = { name: "Ranchi", main: { temp: 21.6, humidity: 40 }, weather: [{ description: "clear sky" }] };
const reply = (status, body = {}) => async () => ({ status, ok: status === 200, json: async () => body });

test("describes the weather", () => {
  assert.equal(describe(sample), "Ranchi: 22°C, clear sky, humidity 40%");
  assert.match(describe(sample, true), /22°F/);
});

test("asks for the right city and unit", async () => {
  let url;
  const fetchFn = async (u) => ((url = new URL(u)), reply(200, sample)());
  assert.deepEqual(await getWeather("New Delhi", { key: "k", fetchFn }), sample);
  assert.equal(url.protocol, "https:");
  assert.equal(url.searchParams.get("q"), "New Delhi");
  assert.equal(url.searchParams.get("units"), "metric");
});

test("explains errors", async () => {
  await assert.rejects(getWeather("x", { key: "k", fetchFn: reply(401) }), /API key/);
  await assert.rejects(getWeather("Nowhere", { key: "k", fetchFn: reply(404) }), /No city found/);
  await assert.rejects(getWeather("x", { key: "k", fetchFn: reply(500) }), /500/);
  await assert.rejects(getWeather("x", { key: "k", fetchFn: async () => { throw new Error("offline"); } }), /Could not reach/);
});
