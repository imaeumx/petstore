package com.henson.petstore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Pet Store Backend Application Entry Point.
 * 
 * This is the main Spring Boot application class that initializes the
 * Pet Store REST API server. The application provides endpoints for
 * browsing, filtering, and viewing pet catalog information.
 * 
 * API Base Path: /henson/api/v1
 */
@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
