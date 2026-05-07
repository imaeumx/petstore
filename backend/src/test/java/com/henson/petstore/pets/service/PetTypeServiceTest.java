package com.henson.petstore.pets.service;

import com.henson.petstore.pets.exception.InvalidPetTypeException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

/**
 * PetTypeService Unit Tests
 */
class PetTypeServiceTest {

    private PetTypeService petTypeService;

    @BeforeEach
    void setUp() {
        petTypeService = new PetTypeService();
    }

    @Test
    void testValidatePetType_WithValidType() {
        // Valid types should not throw
        assertDoesNotThrow(() -> petTypeService.validatePetType("dogs"));
        assertDoesNotThrow(() -> petTypeService.validatePetType("cats"));
        assertDoesNotThrow(() -> petTypeService.validatePetType("birds"));
        assertDoesNotThrow(() -> petTypeService.validatePetType("reptiles"));
        assertDoesNotThrow(() -> petTypeService.validatePetType("fishes"));
    }

    @Test
    void testValidatePetType_WithInvalidType() {
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType("hamsters"));
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType("snakes"));
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType("invalid"));
    }

    @Test
    void testValidatePetType_WithNull() {
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType(null));
    }

    @Test
    void testValidatePetType_WithBlank() {
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType(""));
        assertThrows(InvalidPetTypeException.class, () -> petTypeService.validatePetType("   "));
    }

    @Test
    void testGetValidPetTypes() {
        var types = petTypeService.getValidPetTypes();
        assertEquals(5, types.size());
        assertTrue(types.contains("dogs"));
        assertTrue(types.contains("cats"));
        assertTrue(types.contains("birds"));
        assertTrue(types.contains("reptiles"));
        assertTrue(types.contains("fishes"));
    }
}
