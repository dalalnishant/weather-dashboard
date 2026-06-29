# Weather Dashboard

A full-stack weather application with a **React** frontend and a **Java Spring Boot** backend that securely proxies the [Open-Meteo](https://open-meteo.com/) weather API.

> **Security:** API keys and secrets live exclusively on the server. The browser never sees them.

---

## Architecture

```
┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│   React SPA      │  HTTPS  │  Java Backend    │  HTTPS  │  Open-Meteo API  │
│  (localhost:3000) │ ──────► │  (localhost:8080) │ ──────► │  (api.open-meteo) │
│                   │         │                   │         │                  │
│  No secrets here  │         │  API keys in env  │         │  Free, no key    │
└──────────────────┘         └──────────────────┘         └──────────────────┘
```

| Concern | Frontend | Backend |
|---|---|---|
| Framework | React 18 | Spring Boot 3.3 |
| Language | JavaScript | Java 17 |
| Port | 3000 | 8080 |
| API key exposure | **Zero** | Server-side only |
| Caching | — | Caffeine (in-memory) |
| Rate limiting | — | Resilience4j (120 req/min) |

---

## Quick Start

### Prerequisites
- **Java 17+** and Maven
- **Node.js 18+** and npm

### 1. Clone & enter
```bash
cd weather-app
```

### 2. Start the backend
```bash
cd backend
mvn spring-boot:run
```
The API will be available at `http://localhost:8080/api/v1/weather/`

### 3. Start the frontend
```bash
cd frontend
npm install
npm start
```
The React app opens at `http://localhost:3000` and proxies API calls to the backend.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/v1/weather/forecast?latitude=&longitude=` | Full weather forecast |
| `GET` | `/api/v1/weather/locations?query=` | Search cities (geocoding) |
| `GET` | `/api/v1/weather/health` | Health check |

### Forecast parameters

| Parameter | Type | Default | Range |
|---|---|---|---|
| `latitude` | Double | *required* | -90 … 90 |
| `longitude` | Double | *required* | -180 … 180 |
| `timezone` | String | `auto` | e.g. `America/New_York` |
| `forecastDays` | Int | `7` | 1 … 16 |
| `pastDays` | Int | `0` | 0 … 92 |

---

## Security Design

### Secrets stay server-side
The Java backend reads API keys from **environment variables**, never from source code:

```bash
export WEATHER_API_KEY=sk-abc123   # if needed by any upstream service
```

```properties
# application.properties
weather.api-key=${WEATHER_API_KEY:}
```

The frontend only calls `/api/v1/weather/*` — it has no knowledge of upstream credentials.

### CORS
Allowed origins are configured explicitly:

```properties
cors.allowed-origins=http://localhost:3000,https://yourdomain.com
```

### Rate limiting
120 requests per minute per IP via Resilience4j. Exceed that and you get HTTP 429.

### Production profile
```bash
java -jar target/weather-api-proxy-1.0.0.jar --spring.profiles.active=production
```
This locks down actuator endpoints and tightens CORS.

---

## Project Structure

```
weather-app/
├── backend/
│   ├── pom.xml
│   ├── src/main/java/com/weatherapp/
│   │   ├── WeatherApplication.java          # Entry point
│   │   ├── controller/WeatherController.java # REST endpoints
│   │   ├── service/WeatherService.java       # Open-Meteo client + caching
│   │   ├── config/
│   │   │   ├── CorsConfig.java               # CORS rules
│   │   │   ├── FilterConfig.java             # Rate limit filter registration
│   │   │   ├── GlobalExceptionHandler.java   # Unified error responses
│   │   │   └── RateLimitFilter.java          # In-memory rate limiter
│   │   └── model/WeatherModels.java          # All DTOs
│   └── src/main/resources/
│       ├── application.properties             # Default config
│       └── application-production.properties  # Production overrides
├── frontend/
│   ├── package.json
│   ├── public/index.html
│   ├── src/
│   │   ├── index.js                          # React entry
│   │   ├── App.js                            # Root component + layout
│   │   ├── App.css                           # Global styles (responsive)
│   │   ├── components/
│   │   │   ├── WeatherDashboard.js           # Orchestrates all weather cards
│   │   │   ├── CurrentWeather.js             # Current conditions hero
│   │   │   ├── WeatherDetails.js             # Detail cards (pressure, cloud, etc.)
│   │   │   ├── HourlyForecast.js             # Horizontal scrollable hourly strip
│   │   │   ├── DailyForecast.js              # 7-day forecast rows
│   │   │   ├── LocationSearch.js             # Debounced city search
│   │   │   ├── LoadingSpinner.js             # Animated spinner
│   │   │   └── ErrorBanner.js                # Dismissable error bar
│   │   ├── services/weatherApi.js            # Backend API client
│   │   ├── hooks/
│   │   │   ├── useGeolocation.js             # Browser geolocation hook
│   │   │   └── useDebounce.js                # Debounce hook for search
│   │   └── utils/weatherUtils.js             # WMO codes, emojis, formatting
│   └── .env.example                          # Environment variable template
└── README.md
```

---

## Features

- **Current conditions** — temperature, feels-like, humidity, wind, cloud cover, pressure
- **Hourly forecast** — scrollable 24h strip with temperature, precipitation %, humidity bar
- **7-day forecast** — temp range bars, conditions, wind
- **City search** — debounced geocoding with keyboard navigation
- **Auto-location** — prompts for browser geolocation on first load
- **Responsive** — works on mobile (320px) through ultrawide (1440px+)
- **Dark theme** — glassmorphism design with animated gradient background
- **Rate-limited** — backend protects against abuse
- **Cached** — server-side Caffeine cache reduces upstream calls

---

## Build for Production

### Backend
```bash
cd backend
mvn clean package -DskipTests
java -jar target/weather-api-proxy-1.0.0.jar --spring.profiles.active=production
```

### Frontend
```bash
cd frontend
REACT_APP_API_URL=https://your-backend.com/api/v1/weather npm run build
# Serve the build/ folder with nginx, caddy, or any static host
```

---

## License

MIT — free to use and modify.
