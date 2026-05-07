# API Contract: Pet Browsing

**Date**: 2026-05-07  
**Service**: Petstore Backend (Spring Boot)  
**Endpoint**: `/api/pets`

## GET /henson/api/v1/pets

Retrieve a list of pets, optionally filtered by pet type.

### Request

```
GET /henson/api/v1/pets?type=<pet_type_name> HTTP/1.1
Host: petstore.render.com
Accept: application/json
```

**Query Parameters**:
- `type` (optional, string): Filter by pet type name (e.g., `dogs`, `cats`, `birds`, `reptiles`, `fishes`). If omitted, returns all pets.

### Response

**Success (200 OK)**:
```json
{
  "pets": [
    {
      "id": 1,
      "name": "Buddy",
      "type": "dogs",
      "summary": "Friendly Golden Retriever",
      "description": "A loyal and energetic golden retriever that loves to play fetch and swim.",
      "image_url": "https://example.com/pets/buddy.jpg"
    },
    {
      "id": 2,
      "name": "Whiskers",
      "type": "cats",
      "summary": "Playful Orange Tabby",
      "description": "A curious and affectionate tabby cat that enjoys interactive play.",
      "image_url": "https://example.com/pets/whiskers.jpg"
    }
  ]
}
```

**Success with Empty Results (200 OK)**:
```json
{
  "pets": []
}
```

**Error: Invalid Pet Type (400 Bad Request)**:
```json
{
  "error": "Invalid pet type: 'reptile'. Valid types are: dogs, cats, birds, reptiles, fishes"
}
```

**Error: Server Error (500 Internal Server Error)**:
```json
{
  "error": "An unexpected error occurred. Please try again later."
}
```

### Response Schema

- `pets` (array of objects):
  - `id` (integer): Unique pet identifier
  - `name` (string, 1-100 chars): Pet's name
  - `type` (string): Pet's type name (one of: dogs, cats, birds, reptiles, fishes)
  - `summary` (string or null, max 255 chars): One-line pet description
  - `description` (string or null): Full pet details
  - `image_url` (string or null, max 255 chars): URL to pet image

### Behavior

- Filters are case-insensitive for pet type names.
- If `type` is provided but invalid, returns 400 Bad Request.
- If no pets match the filter, returns 200 OK with empty `pets` array.
- Response is cacheable (Cache-Control: max-age=300 for 5 min).

### Implementation Notes

- Backend controller: `com.henson.petstore.pets.controller.PetController.getPets()`
- Service: `com.henson.petstore.pets.service.PetService.findByType()`
- Repository: `com.henson.petstore.shared.repository.PetRepository.findByPetType()`
- DTO: `com.henson.petstore.pets.dto.PetResponse`, `PetListResponse`
- Tests: Contract test + integration test in `src/test/java`
