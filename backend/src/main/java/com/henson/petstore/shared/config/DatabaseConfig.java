package com.henson.petstore.shared.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

/**
 * Database Configuration for JPA and Flyway.
 * 
 * This configuration class enables Spring Data JPA repositories and
 * configures Flyway for database schema migrations. Flyway migrations
 * are located in src/main/resources/db/migration/ and are automatically
 * applied on application startup.
 */
@Configuration
@EnableJpaRepositories(basePackages = {
    "com.henson.petstore.shared.repository",
    "com.henson.petstore.pets.repository"
})
public class DatabaseConfig {
    // Flyway configuration is handled by Spring Boot auto-configuration
    // See application.properties for datasource and Flyway settings
}
