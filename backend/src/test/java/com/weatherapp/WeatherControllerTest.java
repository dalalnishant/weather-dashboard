package com.weatherapp;

import com.weatherapp.controller.WeatherController;
import com.weatherapp.model.WeatherModels.*;
import com.weatherapp.service.WeatherService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(WeatherController.class)
class WeatherControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private WeatherService weatherService;

    private OpenMeteoResponse mockResponse;

    @BeforeEach
    void setUp() {
        mockResponse = new OpenMeteoResponse();
        mockResponse.setLatitude(52.52);
        mockResponse.setLongitude(13.41);
        mockResponse.setTimezone("Europe/Berlin");

        CurrentWeather current = new CurrentWeather();
        current.setTemperature2m(22.5);
        current.setWeatherCode(1);
        mockResponse.setCurrent(current);
    }

    @Test
    void shouldReturnForecast() throws Exception {
        when(weatherService.getForecast(any())).thenReturn(mockResponse);

        mockMvc.perform(get("/api/v1/weather/forecast")
                        .param("latitude", "52.52")
                        .param("longitude", "13.41"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.latitude").value(52.52));
    }

    @Test
    void shouldRejectInvalidLatitude() throws Exception {
        mockMvc.perform(get("/api/v1/weather/forecast")
                        .param("latitude", "999")
                        .param("longitude", "13.41"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void shouldReturnHealth() throws Exception {
        mockMvc.perform(get("/api/v1/weather/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }
}