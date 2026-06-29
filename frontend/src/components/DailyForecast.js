import React from 'react';
import { getWeatherIcon, getWeatherDescription, formatTemperature, formatDay } from '../utils/weatherUtils';
import './DailyForecast.css';

function DailyForecast({ data, units }) {
  if (!data || !data.time) return null;

  const days = data.time.map((time, i) => ({
    time,
    weatherCode: data.weatherCode?.[i],
    tempMax: data.temperature2mMax?.[i],
    tempMin: data.temperature2mMin?.[i],
    precipSum: data.precipitationSum?.[i],
    precipProb: data.precipitationProbabilityMax?.[i],
    windSpeed: data.windSpeed10mMax?.[i],
    windDir: data.windDirection10mDominant?.[i],
    sunrise: data.sunrise?.[i],
    sunset: data.sunset?.[i],
    uvIndex: data.uvIndexMax?.[i],
  }));

  return (
    <div className="daily-card">
      <h3 className="daily-title">7-Day Forecast</h3>
      <div className="daily-grid">
        {days.map((d, i) => {
          const isToday = i === 0;
          const tempRange = d.tempMax - d.tempMin;
          // Normalize the bar position relative to the week's extremes
          const allTemps = days.flatMap(day => [day.tempMin, day.tempMax]).filter(Boolean);
          const globalMin = Math.min(...allTemps);
          const globalMax = Math.max(...allTemps);
          const globalRange = globalMax - globalMin || 1;
          const leftPct = ((d.tempMin - globalMin) / globalRange) * 100;
          const widthPct = Math.max(5, (tempRange / globalRange) * 100);

          return (
            <div key={d.time} className={`daily-row ${isToday ? 'daily-row--today' : ''}`}>
              <div className="daily-day">
                <span className="daily-day-name">{isToday ? 'Today' : formatDay(d.time)}</span>
                <span className="daily-date">{formatDay(d.time, true)}</span>
              </div>

              <div className="daily-icon-col">
                <span className="daily-icon">{getWeatherIcon(d.weatherCode, true)}</span>
                {d.precipProb > 15 && (
                  <span className="daily-precip-label">{d.precipProb}%</span>
                )}
              </div>

              <div className="daily-temp-col">
                <span className="daily-temp-min">{formatTemperature(d.tempMin)}</span>
                <div className="daily-temp-bar">
                  <div
                    className="daily-temp-range"
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  />
                </div>
                <span className="daily-temp-max">{formatTemperature(d.tempMax)}</span>
              </div>

              <div className="daily-desc-col">
                <span className="daily-desc">{getWeatherDescription(d.weatherCode)}</span>
                <span className="daily-wind">
                  {d.windSpeed?.toFixed(0)} km/h
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DailyForecast;