package com.henson.petstore.pets.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.henson.petstore.shared.model.Pet;
import java.time.LocalDateTime;

/**
 * Pet Detail Response DTO
 * 
 * Extended pet information for the detail view, including all optional fields
 * and metadata like creation timestamp.
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class PetDetailResponse {
    private Integer id;
    private String name;
    private String type;
    private String summary;
    private String description;
    private String image_url;
    private LocalDateTime created_at;

    // Constructors
    public PetDetailResponse() {
    }

    public PetDetailResponse(Pet pet) {
        this.id = pet.getId();
        this.name = pet.getName();
        this.type = pet.getPetType().getName();
        this.summary = pet.getSummary();
        this.description = pet.getDescription();
        this.image_url = pet.getImageUrl();
        this.created_at = pet.getCreatedAt();
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImage_url() {
        return image_url;
    }

    public void setImage_url(String image_url) {
        this.image_url = image_url;
    }

    public LocalDateTime getCreated_at() {
        return created_at;
    }

    public void setCreated_at(LocalDateTime created_at) {
        this.created_at = created_at;
    }
}
