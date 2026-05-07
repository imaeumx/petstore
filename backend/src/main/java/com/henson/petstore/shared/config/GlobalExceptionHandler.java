package com.henson.petstore.shared.config;

import com.henson.petstore.pets.dto.ErrorResponse;
import com.henson.petstore.pets.exception.InvalidPetTypeException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Global Exception Handler for Pet Store API
 * 
 * Handles exceptions across all controllers and returns consistent error responses.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /**
     * Handle InvalidPetTypeException (400 Bad Request)
     */
    @ExceptionHandler(InvalidPetTypeException.class)
    public ResponseEntity<ErrorResponse> handleInvalidPetType(InvalidPetTypeException ex) {
        logger.warn("Invalid pet type requested: {}", ex.getMessage());
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(new ErrorResponse(
                        HttpStatus.BAD_REQUEST.value(),
                        "Invalid pet type",
                        ex.getMessage()
                ));
    }

    /**
     * Handle generic exceptions (500 Internal Server Error)
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex) {
        logger.error("Unexpected error occurred", ex);
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse(
                        HttpStatus.INTERNAL_SERVER_ERROR.value(),
                        "Internal server error",
                        "An unexpected error occurred. Please try again later."
                ));
    }
}
