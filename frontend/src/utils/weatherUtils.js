/**
 * Weather utilities — WMO weather code interpretation, formatting, icons.
 */

// ─── WMO Weather Code → emoji icon (day/night variants where applicable) ───
const WEATHER_ICONS = {
  0:  { day: '☀️',  night: '🌙' },
  1:  { day: '🌤️',  night: '🌙' },
  2:  { day: '⛅',  night: '☁️' },
  3:  { day: '☁️',  night: '☁️' },
  45: { day: '🌫️',  night: '🌫️' },
  48: { day: '🌫️',  night: '🌫️' },
  51: { day: '🌦️',  night: '🌧️' },
  53: { day: '🌦️',  night: '🌧️' },
  55: { day: '🌧️',  night: '🌧️' },
  56: { day: '🌧️',  night: '🌧️' },
  57: { day: '🌧️',  night: '🌧️' },
  61: { day: '🌧️',  night: '🌧️' },
  63: { day: '🌧️',  night: '🌧️' },
  65: { day: '🌧️',  night: '🌧️' },
  66: { day: '🌨️',  night: '🌨️' },
  67: { day: '🌨️',  night: '🌨️' },
  71: { day: '❄️',  night: '❄️' },
  73: { day: '❄️',  night: '❄️' },
  75: { day: '❄️',  night: '❄️' },
  77: { day: '🌨️',  night: '🌨️' },
  80: { day: '🌦️',  night: '🌧️' },
  81: { day: '🌧️',  night: '🌧️' },
  82: { day: '⛈️',  night: '⛈️' },
  85: { day: '🌨️',  night: '🌨️' },
  86: { day: '🌨️',  night: '🌨️' },
  95: { day: '⛈️',  night: '⛈️' },
  96: { day: '⛈️',  night: '⛈️' },
  99: { day: '⛈️',  night: '⛈️' },
};

// ─── WMO Weather Code → description ───
const WEATHER_DESCRIPTIONS = {
  0:  'Clear sky',
  1:  'Mainly clear',
  2:  'Partly cloudy',
  3:  'Overcast',
  45: 'Foggy',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Heavy drizzle',
  56: 'Light freezing drizzle',
  57: 'Heavy freezing drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Light snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Light showers',
  81: 'Moderate showers',
  82: 'Heavy showers',
  85: 'Light snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm + light hail',
  99: 'Thunderstorm + heavy hail',
};

export function getWeatherIcon(code, isDay = true) {
  const entry = WEATHER_ICONS[code] || WEATHER_ICONS[3]; // default: overcast
  return entry[isDay ? 'day' : 'night'];
}

export function getWeatherDescription(code) {
  return WEATHER_DESCRIPTIONS[code] || 'Unknown';
}

export function formatTemperature(tempCelsius) {
  if (tempCelsius == null) return '—';
  const rounded = Math.round(tempCelsius);
  return `${rounded}°`;
}

export function formatHour(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function formatDay(isoString, withDate = false) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (withDate) {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString([], { weekday: 'short' });
}
