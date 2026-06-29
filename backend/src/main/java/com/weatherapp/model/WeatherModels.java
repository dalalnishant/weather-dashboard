package com.weatherapp.model;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

public class WeatherModels {

    // ─── Request DTO ───
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class WeatherRequest {
        private Double latitude;
        private Double longitude;
        private String timezone = "auto";
        private String forecastDays = "7";
        private String pastDays = "0";
    }

    // ─── Open-Meteo Response DTOs ───
    // @JsonAlias accepts snake_case from Open-Meteo on deserialization.
    // Jackson serializes using the Java field names (camelCase),
    // which is what the React frontend expects.
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class OpenMeteoResponse {
        private Double latitude;
        private Double longitude;
        @JsonAlias("generationtime_ms")
        private Double generationTimeMs;
        @JsonAlias("utc_offset_seconds")
        private Integer utcOffsetSeconds;
        private String timezone;
        @JsonAlias("timezone_abbreviation")
        private String timezoneAbbreviation;
        private Double elevation;
        @JsonAlias("current_units")
        private CurrentUnits currentUnits;
        private CurrentWeather current;
        @JsonAlias("hourly_units")
        private HourlyUnits hourlyUnits;
        private HourlyData hourly;
        @JsonAlias("daily_units")
        private DailyUnits dailyUnits;
        private DailyData daily;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CurrentUnits {
        private String time;
        @JsonAlias("interval")
        private String intervalSeconds;
        @JsonAlias("temperature_2m")
        private String temperature2m;
        @JsonAlias("relative_humidity_2m")
        private String relativeHumidity2m;
        @JsonAlias("apparent_temperature")
        private String apparentTemperature;
        @JsonAlias("is_day")
        private String isDay;
        private String precipitation;
        @JsonAlias("weather_code")
        private String weatherCode;
        @JsonAlias("cloud_cover")
        private String cloudCover;
        @JsonAlias("pressure_msl")
        private String pressureMsl;
        @JsonAlias("wind_speed_10m")
        private String windSpeed10m;
        @JsonAlias("wind_direction_10m")
        private String windDirection10m;
        @JsonAlias("wind_gusts_10m")
        private String windGusts10m;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CurrentWeather {
        private String time;
        @JsonAlias("interval")
        private Integer intervalSeconds;
        @JsonAlias("temperature_2m")
        private Double temperature2m;
        @JsonAlias("relative_humidity_2m")
        private Integer relativeHumidity2m;
        @JsonAlias("apparent_temperature")
        private Double apparentTemperature;
        @JsonAlias("is_day")
        private Integer isDay;
        private Double precipitation;
        @JsonAlias("weather_code")
        private Integer weatherCode;
        @JsonAlias("cloud_cover")
        private Integer cloudCover;
        @JsonAlias("pressure_msl")
        private Double pressureMsl;
        @JsonAlias("wind_speed_10m")
        private Double windSpeed10m;
        @JsonAlias("wind_direction_10m")
        private Integer windDirection10m;
        @JsonAlias("wind_gusts_10m")
        private Double windGusts10m;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class HourlyUnits {
        private String time;
        @JsonAlias("temperature_2m")
        private String temperature2m;
        @JsonAlias("relative_humidity_2m")
        private String relativeHumidity2m;
        @JsonAlias("apparent_temperature")
        private String apparentTemperature;
        @JsonAlias("precipitation_probability")
        private String precipitationProbability;
        private String precipitation;
        @JsonAlias("weather_code")
        private String weatherCode;
        @JsonAlias("cloud_cover")
        private String cloudCover;
        @JsonAlias("wind_speed_10m")
        private String windSpeed10m;
        @JsonAlias("wind_direction_10m")
        private String windDirection10m;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class HourlyData {
        private List<String> time;
        @JsonAlias("temperature_2m")
        private List<Double> temperature2m;
        @JsonAlias("relative_humidity_2m")
        private List<Integer> relativeHumidity2m;
        @JsonAlias("apparent_temperature")
        private List<Double> apparentTemperature;
        @JsonAlias("precipitation_probability")
        private List<Integer> precipitationProbability;
        private List<Double> precipitation;
        @JsonAlias("weather_code")
        private List<Integer> weatherCode;
        @JsonAlias("cloud_cover")
        private List<Integer> cloudCover;
        @JsonAlias("wind_speed_10m")
        private List<Double> windSpeed10m;
        @JsonAlias("wind_direction_10m")
        private List<Integer> windDirection10m;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DailyUnits {
        private String time;
        @JsonAlias("weather_code")
        private String weatherCode;
        @JsonAlias("temperature_2m_max")
        private String temperature2mMax;
        @JsonAlias("temperature_2m_min")
        private String temperature2mMin;
        @JsonAlias("apparent_temperature_max")
        private String apparentTemperatureMax;
        @JsonAlias("apparent_temperature_min")
        private String apparentTemperatureMin;
        private String precipitation;
        @JsonAlias("precipitation_sum")
        private String precipitationSum;
        @JsonAlias("precipitation_probability_max")
        private String precipitationProbabilityMax;
        @JsonAlias("wind_speed_10m_max")
        private String windSpeed10mMax;
        @JsonAlias("wind_direction_10m_dominant")
        private String windDirection10mDominant;
        private String sunrise;
        private String sunset;
        @JsonAlias("uv_index_max")
        private String uvIndexMax;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DailyData {
        private List<String> time;
        @JsonAlias("weather_code")
        private List<Integer> weatherCode;
        @JsonAlias("temperature_2m_max")
        private List<Double> temperature2mMax;
        @JsonAlias("temperature_2m_min")
        private List<Double> temperature2mMin;
        @JsonAlias("apparent_temperature_max")
        private List<Double> apparentTemperatureMax;
        @JsonAlias("apparent_temperature_min")
        private List<Double> apparentTemperatureMin;
        @JsonAlias("precipitation_sum")
        private List<Double> precipitationSum;
        @JsonAlias("precipitation_probability_max")
        private List<Integer> precipitationProbabilityMax;
        @JsonAlias("wind_speed_10m_max")
        private List<Double> windSpeed10mMax;
        @JsonAlias("wind_direction_10m_dominant")
        private List<Integer> windDirection10mDominant;
        private List<String> sunrise;
        private List<String> sunset;
        @JsonAlias("uv_index_max")
        private List<Double> uvIndexMax;
    }

    // ─── Unified API response envelope ───
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ApiResponse {
        private boolean success;
        private String message;
        private Object data;
        private long timestamp;

        public static ApiResponse ok(Object data) {
            return ApiResponse.builder()
                    .success(true)
                    .message("OK")
                    .data(data)
                    .timestamp(System.currentTimeMillis())
                    .build();
        }

        public static ApiResponse error(String message) {
            return ApiResponse.builder()
                    .success(false)
                    .message(message)
                    .data(null)
                    .timestamp(System.currentTimeMillis())
                    .build();
        }
    }

    // ─── Geocoding response ───
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class GeocodingResponse {
        private List<GeocodingResult> results;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class GeocodingResult {
        private Long id;
        private String name;
        private Double latitude;
        private Double longitude;
        private Double elevation;
        @JsonAlias("feature_code")
        private String featureCode;
        @JsonAlias("country_code")
        private String countryCode;
        @JsonAlias("admin1")
        private String admin1;
        @JsonAlias("admin2")
        private String admin2;
        @JsonAlias("admin3")
        private String admin3;
        @JsonAlias("admin4")
        private String admin4;
        private String timezone;
        private Long population;
        @JsonAlias("country")
        private String countryName;
    }
}