package com.smartride.javaapi;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class FastApiService {

    private final RestClient restClient;

    public FastApiService() {
        this.restClient = RestClient.builder()
                .baseUrl("http://127.0.0.1:8000")
                .build();
    }

    public Object predict(Map<String, Object> inputData) {

        return restClient.post()
                .uri("/predict")
                .body(inputData)
                .retrieve()
                .body(Object.class);
    }
}