package com.henson.petstore.shared.repository;

import com.henson.petstore.shared.model.Pet;
import com.henson.petstore.shared.model.PetType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Pet Repository
 * 
 * Provides database access methods for Pet entities.
 * Supports finding all pets or filtering by pet type.
 */
@Repository
public interface PetRepository extends JpaRepository<Pet, Integer> {

    /**
     * Find all pets by their type
     * @param petType the pet type to filter by
     * @return list of pets matching the type
     */
    List<Pet> findByPetType(PetType petType);

    /**
     * Find all pets by type name (case-insensitive)
     * @param typeName the name of the pet type
     * @return list of pets matching the type name
     */
    List<Pet> findByPetType_NameIgnoreCase(String typeName);
}
