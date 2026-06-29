package com.weatherapp.service;

import com.weatherapp.model.WeatherModels.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;

@Service
@Slf4j
public class WeatherService {

    private final RestClient restClient;
    private final RestClient geocodingClient;

    @Value("${weather.open-meteo.base-url:https://api.open-meteo.com}")
    private String baseUrl;

    @Value("${weather.open-meteo.geocoding-url:https://geocoding-api.open-meteo.com}")
    private String geocodingUrl;

    public WeatherService(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder.build();
        this.geocodingClient = restClientBuilder.build();
    }

    @Cacheable(value = "forecast", key = "{#request.latitude, #request.longitude, #request.forecastDays}")
    public OpenMeteoResponse getForecast(WeatherRequest request) {
        log.info("Fetching forecast for lat={}, lon={}, days={}",
                request.getLatitude(), request.getLongitude(), request.getForecastDays());

        try {
            URI uri = buildWeatherUri(request);
            return restClient.get()
                    .uri(uri)
                    .retrieve()
                    .body(OpenMeteoResponse.class);
        } catch (RestClientResponseException e) {
            log.error("Open-Meteo API error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Upstream weather service returned an error"
            );
        } catch (Exception e) {
            log.error("Failed to fetch weather data", e);
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to reach weather service. Please try again later."
            );
        }
    }

    @Cacheable(value = "geocoding", key = "#query.trim().toLowerCase()")
    public GeocodingResponse searchLocation(String query, int count) {
        log.info("Geocoding search for: {}", query);

        try {
            URI uri = UriComponentsBuilder.fromHttpUrl(geocodingUrl + "/v1/search")
                    .queryParam("name", query)
                    .queryParam("count", count)
                    .queryParam("language", "en")
                    .queryParam("format", "json")
                    .build()
                    .toUri();

            return geocodingClient.get()
                    .uri(uri)
                    .retrieve()
                    .body(GeocodingResponse.class);
        } catch (RestClientResponseException e) {
            log.error("Geocoding API error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Location search service returned an error"
            );
        } catch (Exception e) {
            log.error("Failed to fetch geocoding data", e);
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to search locations. Please try again later."
            );
        }
    }

    private URI buildWeatherUri(WeatherRequest request) {
        String forecastDays = request.getForecastDays() != null ? request.getForecastDays() : "7";
        String pastDays = request.getPastDays() != null ? request.getPastDays() : "0";

        return UriComponentsBuilder.fromHttpUrl(baseUrl + "/v1/forecast")
                .queryParam("latitude", request.getLatitude())
                .queryParam("longitude", request.getLongitude())
                .queryParam("current",
                        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation," +
                        "weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m")
                .queryParam("hourly",
                        "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability," +
                        "precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m")
                .queryParam("daily",
                        "weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max," +
                        "apparent_temperature_min,precipitation_sum,precipitation_probability_max," +
                        "wind_speed_10m_max,wind_direction_10m_dominant,sunrise,sunset,uv_index_max")
                .queryParam("timezone", request.getTimezone())
                .queryParam("forecast_days", forecastDays)
                .queryParam("past_days", pastDays)
                .build()
                .toUri();
    }
}