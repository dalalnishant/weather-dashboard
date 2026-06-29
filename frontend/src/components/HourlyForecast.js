import React, { useRef, useCallback } from 'react';
import { getWeatherIcon, formatTemperature, formatHour } from '../utils/weatherUtils';
import './HourlyForecast.css';

function HourlyForecast({ data, units }) {
  const scrollRef = useRef(null);

  const scroll = useCallback((direction) => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  }, []);

  if (!data || !data.time) return null;

  // Show next 24 hours
  const hoursToShow = Math.min(24, data.time.length);
  const hours = Array.from({ length: hoursToShow }, (_, i) => ({
    time: data.time[i],
    temp: data.temperature2m?.[i],
    humidity: data.relativeHumidity2m?.[i],
    precipProb: data.precipitationProbability?.[i],
    weatherCode: data.weatherCode?.[i],
    windSpeed: data.windSpeed10m?.[i],
  }));

  return (
    <div className="hourly-card">
      <div className="hourly-header">
        <h3 className="hourly-title">Hourly Forecast</h3>
        <div className="hourly-scroll-controls">
          <button className="scroll-btn" onClick={() => scroll('left')} aria-label="Scroll left">
            ‹
          </button>
          <button className="scroll-btn" onClick={() => scroll('right')} aria-label="Scroll right">
            ›
          </button>
        </div>
      </div>

      <div className="hourly-scroll" ref={scrollRef}>
        <div className="hourly-list">
          {hours.map((h, i) => (
            <div key={h.time} className="hourly-item">
              <span className="hourly-time">
                {i === 0 ? 'Now' : formatHour(h.time)}
              </span>
              <span className="hourly-icon">
                {getWeatherIcon(h.weatherCode, true)}
              </span>
              <span className="hourly-temp">{formatTemperature(h.temp)}</span>
              {h.precipProb > 0 && (
                <span className="hourly-precip">{h.precipProb}%</span>
              )}
              <div className="hourly-humidity-bar">
                <div
                  className="hourly-humidity-fill"
                  style={{ width: `${h.humidity || 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HourlyForecast;