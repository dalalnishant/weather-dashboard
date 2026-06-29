/**
 * Weather API Service
 * All calls go through our secure Java backend — API keys never reach the browser.
 */

const API_BASE = process.env.REACT_APP_API_URL || '/api/v1/weather';

async function apiRequest(endpoint, params = {}) {
  const url = new URL(`${API_BASE}${endpoint}`, window.location.origin);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.set(key, value);
    }
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      signal: controller.signal,
    });

    const body = await response.json();

    if (!response.ok || !body.success) {
      throw new Error(body.message || `Request failed (${response.status})`);
    }

    return body.data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetch weather forecast by coordinates.
 */
export async function fetchForecast(latitude, longitude, options = {}) {
  return apiRequest('/forecast', {
    latitude,
    longitude,
    timezone: options.timezone || 'auto',
    forecastDays: options.forecastDays || 7,
    pastDays: options.pastDays || 0,
  });
}

/**
 * Search for locations by name.
 */
export async function searchLocations(query, count = 5) {
  return apiRequest('/locations', { query, count });
}