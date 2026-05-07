package com.henson.petstore.pets.exception;

import com.henson.petstore.shared.exception.PetStoreException;

/**
 * Exception thrown when an invalid pet type is requested
 */
public class InvalidPetTypeException extends PetStoreException {

    public InvalidPetTypeException(String typeName) {
        super("Invalid pet type: '" + typeName + "'. Valid types are: dogs, cats, birds, reptiles, fishes");
    }

    public InvalidPetTypeException(String message, Throwable cause) {
        super(message, cause);
    }
}
