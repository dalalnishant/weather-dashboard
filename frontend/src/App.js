import React, { useState, useCallback } from 'react';
import WeatherDashboard from './components/WeatherDashboard';
import LocationSearch from './components/LocationSearch';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBanner from './components/ErrorBanner';
import { fetchForecast } from './services/weatherApi';
import { useGeolocation } from './hooks/useGeolocation';
import './App.css';

function App() {
  const { coords, error: geoError, loading: geoLoading, retry: retryGeo } = useGeolocation();
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const loadWeather = useCallback(async (latitude, longitude, locationName) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchForecast(latitude, longitude);
      setWeatherData(data);
      setSelectedLocation(locationName || `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-load weather when geolocation resolves
  React.useEffect(() => {
    if (coords && !weatherData) {
      loadWeather(coords.latitude, coords.longitude, 'My Location');
    }
  }, [coords, weatherData, loadWeather]);

  const handleLocationSelect = (location) => {
    loadWeather(location.latitude, location.longitude, location.name);
  };

  return (
    <div className="app">
      {/* Background gradient layers */}
      <div className="bg-gradient bg-gradient-1" />
      <div className="bg-gradient bg-gradient-2" />

      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/>
              <line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          </div>
          <h1 className="app-title">Weather<span className="title-accent">Dashboard</span></h1>
        </div>
        <div className="header-right">
          <LocationSearch onSelect={handleLocationSelect} />
          {selectedLocation && (
            <span className="current-location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              {selectedLocation}
            </span>
          )}
        </div>
      </header>

      <main className="app-main">
        {geoLoading && !weatherData && (
          <div className="status-container">
            <LoadingSpinner message="Getting your location..." />
          </div>
        )}

        {geoError && !weatherData && (
          <div className="status-container">
            <div className="geo-error-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <h2>Location Access Needed</h2>
              <p>{geoError}</p>
              <div className="geo-actions">
                <button className="btn btn-primary" onClick={retryGeo}>Enable Location</button>
                <span className="geo-or">or</span>
                <span className="geo-hint">Search for a city above</span>
              </div>
            </div>
          </div>
        )}

        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {loading && (
          <div className="loading-overlay">
            <LoadingSpinner message="Loading weather data..." />
          </div>
        )}

        {weatherData && (
          <WeatherDashboard data={weatherData} locationName={selectedLocation} />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">Open-Meteo</a> | Data via secure backend proxy</p>
      </footer>
    </div>
  );
}

export default App;
