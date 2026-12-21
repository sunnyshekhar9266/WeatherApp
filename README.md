# WeatherApp

See the current weather for any city in your terminal. No packages to install.

```
$ node weather.js "New Delhi"
New Delhi: 22°C, clear sky, humidity 40%
```

## Set up

1. Install [Node.js](https://nodejs.org) 20 or newer.
2. Get a free API key from [OpenWeather](https://openweathermap.org/api).
3. Set the key in your terminal. Never put it in the code.

```bash
export OPENWEATHER_API_KEY=your_key     # macOS / Linux
$env:OPENWEATHER_API_KEY="your_key"     # Windows PowerShell
```

## Use

```bash
node weather.js                 # Ranchi, the default
node weather.js London
node weather.js "Paris,FR" -f   # Fahrenheit
```

## Test

```bash
npm test
```
