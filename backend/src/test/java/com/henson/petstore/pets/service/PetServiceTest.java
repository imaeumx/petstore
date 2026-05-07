package com.henson.petstore.pets.service;

import com.henson.petstore.pets.dto.PetDetailResponse;
import com.henson.petstore.pets.dto.PetResponse;
import com.henson.petstore.shared.model.Pet;
import com.henson.petstore.shared.model.PetType;
import com.henson.petstore.shared.repository.PetRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * PetService Unit Tests
 */
@ExtendWith(MockitoExtension.class)
class PetServiceTest {

    @Mock
    private PetRepository petRepository;

    private PetService petService;

    @BeforeEach
    void setUp() {
        petService = new PetService(petRepository);
    }

    private Pet createTestPet(Long id, String name, String typeName) {
        PetType type = new PetType();
        type.setId(1L);
        type.setName(typeName);

        Pet pet = new Pet();
        pet.setId(id);
        pet.setName(name);
        pet.setPetType(type);
        pet.setCreatedAt(LocalDateTime.now());
        return pet;
    }

    @Test
    void testGetAllPets() {
        // Arrange
        Pet pet1 = createTestPet(1L, "Buddy", "dogs");
        Pet pet2 = createTestPet(2L, "Whiskers", "cats");
        when(petRepository.findAll()).thenReturn(List.of(pet1, pet2));

        // Act
        List<PetResponse> result = petService.getAllPets();

        // Assert
        assertEquals(2, result.size());
        assertEquals("Buddy", result.get(0).getName());
        assertEquals("dogs", result.get(0).getType());
        verify(petRepository, times(1)).findAll();
    }

    @Test
    void testGetAllPets_EmptyList() {
        // Arrange
        when(petRepository.findAll()).thenReturn(List.of());

        // Act
        List<PetResponse> result = petService.getAllPets();

        // Assert
        assertTrue(result.isEmpty());
        verify(petRepository, times(1)).findAll();
    }

    @Test
    void testGetPetsByType() {
        // Arrange
        Pet pet = createTestPet(1L, "Buddy", "dogs");
        when(petRepository.findByPetType_NameIgnoreCase("dogs")).thenReturn(List.of(pet));

        // Act
        List<PetResponse> result = petService.getPetsByType("dogs");

        // Assert
        assertEquals(1, result.size());
        assertEquals("Buddy", result.get(0).getName());
        assertEquals("dogs", result.get(0).getType());
        verify(petRepository, times(1)).findByPetType_NameIgnoreCase("dogs");
    }

    @Test
    void testGetPetsByType_NoResults() {
        // Arrange
        when(petRepository.findByPetType_NameIgnoreCase("hamsters")).thenReturn(List.of());

        // Act
        List<PetResponse> result = petService.getPetsByType("hamsters");

        // Assert
        assertTrue(result.isEmpty());
        verify(petRepository, times(1)).findByPetType_NameIgnoreCase("hamsters");
    }

    @Test
    void testGetPetById() {
        // Arrange
        Pet pet = createTestPet(1L, "Buddy", "dogs");
        when(petRepository.findById(1L)).thenReturn(Optional.of(pet));

        // Act
        PetResponse result = petService.getPetById(1L);

        // Assert
        assertNotNull(result);
        assertEquals("Buddy", result.getName());
        assertEquals("dogs", result.getType());
        verify(petRepository, times(1)).findById(1L);
    }

    @Test
    void testGetPetById_NotFound() {
        // Arrange
        when(petRepository.findById(999L)).thenReturn(Optional.empty());

        // Act
        PetResponse result = petService.getPetById(999L);

        // Assert
        assertNull(result);
        verify(petRepository, times(1)).findById(999L);
    }

    @Test
    void testGetPetDetailById() {
        // Arrange
        Pet pet = createTestPet(1L, "Buddy", "dogs");
        pet.setSummary("A friendly dog");
        pet.setDescription("Buddy is a great companion");
        when(petRepository.findById(1L)).thenReturn(Optional.of(pet));

        // Act
        PetDetailResponse result = petService.getPetDetailById(1L);

        // Assert
        assertNotNull(result);
        assertEquals("Buddy", result.getName());
        assertEquals("dogs", result.getType());
        assertEquals("A friendly dog", result.getSummary());
        assertEquals("Buddy is a great companion", result.getDescription());
        verify(petRepository, times(1)).findById(1L);
    }

    @Test
    void testGetPetDetailById_NotFound() {
        // Arrange
        when(petRepository.findById(999L)).thenReturn(Optional.empty());

        // Act
        PetDetailResponse result = petService.getPetDetailById(999L);

        // Assert
        assertNull(result);
        verify(petRepository, times(1)).findById(999L);
    }
}
