package com.henson.petstore.pets.service;

import com.henson.petstore.pets.dto.PetDetailResponse;
import com.henson.petstore.pets.dto.PetResponse;
import com.henson.petstore.shared.model.Pet;
import com.henson.petstore.shared.repository.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Pet Service
 * 
 * Business logic layer for pet-related operations.
 * Handles fetching all pets, filtering by type, and retrieving individual pet details.
 */
@Service
@Transactional(readOnly = true)
public class PetService {

    private final PetRepository petRepository;

    @Autowired
    public PetService(PetRepository petRepository) {
        this.petRepository = petRepository;
    }

    /**
     * Get all pets from the catalog
     * @return list of all pets as PetResponse DTOs
     */
    public List<PetResponse> getAllPets() {
        return petRepository.findAll().stream()
                .map(PetResponse::new)
                .collect(Collectors.toList());
    }

    /**
     * Get pets filtered by type name
     * @param typeName the name of the pet type (case-insensitive)
     * @return list of pets matching the type
     */
    public List<PetResponse> getPetsByType(String typeName) {
        return petRepository.findByPetType_NameIgnoreCase(typeName).stream()
                .map(PetResponse::new)
                .collect(Collectors.toList());
    }

    /**
     * Get a single pet by ID (for list/browse views)
     * @param id the pet ID
     * @return the pet as PetResponse DTO, or null if not found
     */
    public PetResponse getPetById(Integer id) {
        return petRepository.findById(id)
                .map(PetResponse::new)
                .orElse(null);
    }

    /**
     * Get full pet details by ID (for detail view)
     * @param id the pet ID
     * @return the pet with full details as PetDetailResponse DTO, or null if not found
     */
    public PetDetailResponse getPetDetailById(Integer id) {
        return petRepository.findById(id)
                .map(PetDetailResponse::new)
                .orElse(null);
    }
}
