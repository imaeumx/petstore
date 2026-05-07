package com.henson.petstore.pets.service;

import com.henson.petstore.pets.exception.InvalidPetTypeException;
import com.henson.petstore.shared.model.PetType;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/**
 * Pet Type Service
 * 
 * Handles validation and management of pet types.
 */
@Service
public class PetTypeService {

    // Valid pet types
    private static final Set<String> VALID_PET_TYPES = new HashSet<>(
            Arrays.asList("dogs", "cats", "birds", "reptiles", "fishes")
    );

    /**
     * Validate if a pet type name is valid
     * @param typeName the type name to validate
     * @throws InvalidPetTypeException if type is invalid
     */
    public void validatePetType(String typeName) {
        if (typeName == null || typeName.isBlank() ||
            !VALID_PET_TYPES.contains(typeName.toLowerCase())) {
            throw new InvalidPetTypeException(typeName);
        }
    }

    /**
     * Get all valid pet type names
     * @return set of valid pet type names
     */
    public Set<String> getValidPetTypes() {
        return new HashSet<>(VALID_PET_TYPES);
    }
}
