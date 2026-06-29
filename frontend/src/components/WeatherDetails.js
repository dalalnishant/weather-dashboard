import React from 'react';
import './WeatherDetails.css';

function WeatherDetails({ data, units }) {
  if (!data) return null;

  const details = [
    {
      label: 'Cloud Cover',
      value: `${data.cloudCover}%`,
      icon: '☁️',
    },
    {
      label: 'Pressure',
      value: `${data.pressureMsl?.toFixed(0)} hPa`,
      icon: '🔽',
    },
    {
      label: 'Wind Gusts',
      value: `${data.windGusts10m?.toFixed(1)} km/h`,
      icon: '💨',
    },
    {
      label: 'Precipitation',
      value: `${data.precipitation ?? 0} mm`,
      icon: '🌧️',
    },
    {
      label: 'Wind Direction',
      value: `${data.windDirection10m}°`,
      icon: '🧭',
    },
  ];

  return (
    <div className="details-card">
      <h3 className="details-title">Detailed Conditions</h3>
      <div className="details-grid">
        {details.map((d) => (
          <div key={d.label} className="detail-item">
            <span className="detail-icon">{d.icon}</span>
            <div className="detail-info">
              <span className="detail-label">{d.label}</span>
              <span className="detail-value">{d.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;
