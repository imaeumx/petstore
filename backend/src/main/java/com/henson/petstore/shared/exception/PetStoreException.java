package com.henson.petstore.shared.exception;

/**
 * Base exception class for Pet Store application.
 * 
 * All business logic exceptions in the Pet Store backend
 * inherit from this exception to provide consistent error
 * handling and logging across the application.
 */
public class PetStoreException extends RuntimeException {

    public PetStoreException(String message) {
        super(message);
    }

    public PetStoreException(String message, Throwable cause) {
        super(message, cause);
    }

    public PetStoreException(Throwable cause) {
        super(cause);
    }
}
