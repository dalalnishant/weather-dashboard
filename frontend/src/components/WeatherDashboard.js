import React, { useMemo } from 'react';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import WeatherDetails from './WeatherDetails';
import './WeatherDashboard.css';

function WeatherDashboard({ data, locationName }) {
  const current = data?.current;
  const hourly = data?.hourly;
  const daily = data?.daily;

  // Determine color theme based on temperature
  const theme = useMemo(() => {
    if (!current) return 'cool';
    const temp = current.temperature2m;
    if (temp > 30) return 'hot';
    if (temp > 20) return 'warm';
    if (temp > 10) return 'mild';
    if (temp > 0) return 'cool';
    return 'cold';
  }, [current]);

  if (!data) return null;

  return (
    <div className={`dashboard dashboard--${theme}`}>
      {/* First row: Current conditions + detail cards */}
      <section className="dashboard-row dashboard-row--main">
        <CurrentWeather data={current} locationName={locationName} units={data.currentUnits} />
        <WeatherDetails data={current} units={data.currentUnits} />
      </section>

      {/* Hourly forecast strip */}
      {hourly && (
        <section className="dashboard-row">
          <HourlyForecast data={hourly} units={data.hourlyUnits} />
        </section>
      )}

      {/* Daily forecast grid */}
      {daily && (
        <section className="dashboard-row">
          <DailyForecast data={daily} units={data.dailyUnits} />
        </section>
      )}
    </div>
  );
}

export default WeatherDashboard;
