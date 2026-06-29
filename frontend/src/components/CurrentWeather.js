import React, { useMemo } from 'react';
import { getWeatherIcon, getWeatherDescription, formatTemperature } from '../utils/weatherUtils';
import './CurrentWeather.css';

function CurrentWeather({ data, locationName, units }) {
  if (!data) return null;

  const weatherCode = data.weatherCode;
  const isDay = data.isDay === 1;
  const icon = getWeatherIcon(weatherCode, isDay);
  const description = getWeatherDescription(weatherCode);

  const temp = formatTemperature(data.temperature2m);
  const feelsLike = formatTemperature(data.apparentTemperature);
  const humidity = data.relativeHumidity2m;
  const windSpeed = data.windSpeed10m;
  const windDir = data.windDirection10m;

  const windCompass = useMemo(() => {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
                   'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(windDir / 22.5) % 16];
  }, [windDir]);

  return (
    <div className="current-card">
      <div className="current-header">
        <div className="current-loc">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
          </svg>
          <span>{locationName || 'Unknown location'}</span>
        </div>
      </div>

      <div className="current-main">
        <div className="current-icon-row">
          <span className="current-icon">{icon}</span>
          <div className="current-temp-group">
            <span className="current-temp">{temp}</span>
            <span className="current-desc">{description}</span>
          </div>
        </div>

        <div className="current-stats">
          <div className="stat">
            <span className="stat-label">Feels like</span>
            <span className="stat-value">{feelsLike}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Humidity</span>
            <span className="stat-value">{humidity}%</span>
          </div>
          <div className="stat">
            <span className="stat-label">Wind</span>
            <span className="stat-value">
              {windSpeed?.toFixed(1)} km/h {windCompass}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
