
package com.smartride.javaapi;

import org.springframework.web.bind.annotation.*;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class PredictionController {

    private final FastApiService fastApiService;
    private final PredictionRepository predictionRepository;
    private final JsonMapper objectMapper;

    public PredictionController(
            FastApiService fastApiService,
            PredictionRepository predictionRepository,
            JsonMapper objectMapper) {

        this.fastApiService = fastApiService;
        this.predictionRepository = predictionRepository;
        this.objectMapper = objectMapper;
    }

    @PostMapping("/predict")
    public Object predict(@RequestBody Map<String, Object> inputData)
            throws JacksonException {

        // Get the prediction from FastAPI
        Map<String, Object> result =
                (Map<String, Object>) fastApiService.predict(inputData);

        // Create a prediction record
        Prediction prediction = new Prediction();

        // Store the input features as JSON text
        prediction.setInputData(
                objectMapper.writeValueAsString(inputData)
        );

        // Store the predicted rental count
        prediction.setPredictedRentals(
                ((Number) result.get("predicted_rentals")).doubleValue()
        );

        // Store the prediction date and time
        prediction.setCreatedAt(LocalDateTime.now());

        // Save the prediction in PostgreSQL
        predictionRepository.save(prediction);

        // Return the prediction result
        return result;
    }
    @GetMapping("/history")
    public Object getPredictionHistory() {

        return predictionRepository.findAll(
                org.springframework.data.domain.Sort
                        .by(org.springframework.data.domain.Sort.Direction.DESC, "createdAt")
        );
    }
}
