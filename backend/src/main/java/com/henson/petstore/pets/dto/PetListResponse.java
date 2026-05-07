package com.henson.petstore.pets.dto;

import java.util.List;

/**
 * Pet List Response DTO
 * 
 * Wraps a list of PetResponse objects for the API response.
 */
public class PetListResponse {
    private List<PetResponse> pets;

    // Constructors
    public PetListResponse() {
    }

    public PetListResponse(List<PetResponse> pets) {
        this.pets = pets;
    }

    // Getters and Setters
    public List<PetResponse> getPets() {
        return pets;
    }

    public void setPets(List<PetResponse> pets) {
        this.pets = pets;
    }
}
