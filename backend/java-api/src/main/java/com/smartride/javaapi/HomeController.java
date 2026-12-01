// Import REST controller annotations
package com.smartride.javaapi;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Define this class as a REST controller
@RestController
public class HomeController {

    // Handle GET requests to the root URL
    @GetMapping("/")
    public String home() {
        return "SmartRide AI Java Backend is running!";
    }
}