#!/usr/bin/env node
const { parseArgs } = require("node:util");

const API = "https://api.openweathermap.org/data/2.5/weather";
const HELP = `Usage: node weather.js [city] [--fahrenheit]

  city              City name, default Ranchi. Add a country code if needed: "Paris,FR"
  -f, --fahrenheit  Show Fahrenheit instead of Celsius
  -h, --help        Show this help

Set your OpenWeather key first: export OPENWEATHER_API_KEY=your_key`;

async function getWeather(city, { key, fahrenheit = false, fetchFn = fetch }) {
  const params = new URLSearchParams({ q: city, units: fahrenheit ? "imperial" : "metric", appid: key });
  let res;
  try {
    res = await fetchFn(`${API}?${params}`);
  } catch {
    throw new Error("Could not reach OpenWeather. Check your internet connection.");
  }
  if (res.status === 401) throw new Error("OpenWeather did not accept the API key.");
  if (res.status === 404) throw new Error(`No city found called "${city}".`);
  if (!res.ok) throw new Error(`OpenWeather returned an error (${res.status}).`);
  return res.json();
}

function describe(data, fahrenheit = false) {
  const unit = fahrenheit ? "°F" : "°C";
  return `${data.name}: ${Math.round(data.main.temp)}${unit}, ${data.weather[0].description}, humidity ${data.main.humidity}%`;
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { fahrenheit: { type: "boolean", short: "f" }, help: { type: "boolean", short: "h" } },
  });
  if (values.help) return console.log(HELP);
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) throw new Error("OPENWEATHER_API_KEY is not set. Run with --help to see how.");
  const city = positionals.join(" ") || "Ranchi";
  console.log(describe(await getWeather(city, { key, fahrenheit: values.fahrenheit }), values.fahrenheit));
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  });
}

module.exports = { getWeather, describe };
