package com.henson.petstore.pets.controller;

import com.henson.petstore.pets.dto.PetDetailResponse;
import com.henson.petstore.pets.dto.PetListResponse;
import com.henson.petstore.pets.service.PetService;
import com.henson.petstore.pets.service.PetTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Pet Controller
 * 
 * REST API endpoints for pet catalog browsing and detail views.
 * Base path: /henson/api/v1
 */
@RestController
@RequestMapping("/henson/api/v1/pets")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PetController {

    private final PetService petService;
    private final PetTypeService petTypeService;

    @Autowired
    public PetController(PetService petService, PetTypeService petTypeService) {
        this.petService = petService;
        this.petTypeService = petTypeService;
    }

    /**
     * GET /henson/api/v1/pets
     * Retrieve all pets or filter by type
     *
     * @param type optional query parameter to filter by pet type (e.g., 'dogs', 'cats')
     * @return 200 OK with list of pets, or empty list if no pets found
     * @throws InvalidPetTypeException if type parameter is provided but invalid
     */
    @GetMapping
    public ResponseEntity<PetListResponse> getPets(
            @RequestParam(value = "type", required = false) String type) {

        if (type != null && !type.isBlank()) {
            // Validate the pet type
            petTypeService.validatePetType(type);
            return ResponseEntity.ok(
                    new PetListResponse(petService.getPetsByType(type))
            );
        } else {
            return ResponseEntity.ok(
                    new PetListResponse(petService.getAllPets())
            );
        }
    }

    /**
     * GET /henson/api/v1/pets/{id}
     * Retrieve detailed information for a single pet
     *
     * @param id the pet ID
     * @return 200 OK with full pet details, or 404 Not Found if pet does not exist
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getPetById(@PathVariable Long id) {
        PetDetailResponse pet = petService.getPetDetailById(id);
        if (pet == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(pet);
    }
}
