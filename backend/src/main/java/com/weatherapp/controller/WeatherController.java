package com.weatherapp.controller;

import com.weatherapp.model.WeatherModels.*;
import com.weatherapp.service.WeatherService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/weather")
@RequiredArgsConstructor
@Validated
@CrossOrigin(origins = "${cors.allowed-origins:http://localhost:3000}")
public class WeatherController {

    private final WeatherService weatherService;

    /**
     * Get weather forecast by coordinates.
     * All API keys and secrets are handled server-side only.
     * The client never sees any credentials.
     */
    @GetMapping("/forecast")
    public ResponseEntity<ApiResponse> getForecast(
            @RequestParam @Min(-90) @Max(90) Double latitude,
            @RequestParam @Min(-180) @Max(180) Double longitude,
            @RequestParam(defaultValue = "auto") String timezone,
            @RequestParam(defaultValue = "7") @Min(1) @Max(16) String forecastDays,
            @RequestParam(defaultValue = "0") @Min(0) @Max(92) String pastDays) {

        WeatherRequest request = new WeatherRequest(latitude, longitude, timezone, forecastDays, pastDays);
        OpenMeteoResponse forecast = weatherService.getForecast(request);
        return ResponseEntity.ok(ApiResponse.ok(forecast));
    }

    /**
     * Search locations by name (geocoding).
     */
    @GetMapping("/locations")
    public ResponseEntity<ApiResponse> searchLocations(
            @RequestParam @NotBlank @Size(min = 2, max = 100) String query,
            @RequestParam(defaultValue = "5") @Min(1) @Max(10) int count) {

        GeocodingResponse results = weatherService.searchLocation(query, count);
        return ResponseEntity.ok(ApiResponse.ok(results));
    }

    /**
     * Health check endpoint — no auth required for monitoring.
     */
    @GetMapping("/health")
    public ResponseEntity<ApiResponse> health() {
        return ResponseEntity.ok(ApiResponse.ok("Weather API proxy is running"));
    }
}