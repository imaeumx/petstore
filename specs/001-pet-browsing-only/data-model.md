# Data Model: Pet Browsing Only

**Date**: 2026-05-07  
**Entities**: Pet, PetType  
**Relationships**: Pet → PetType (many-to-one)

## Entities

### PetType

A catalog category representing pet species groupings.

**Attributes**:
- `id` (Primary Key): Integer, auto-incremented
- `name` (Required, Unique): String (50 chars max) — one of: `dogs`, `cats`, `birds`, `reptiles`, `fishes`

**Validation**:
- Name must be non-empty and unique within the table.

**State Transitions**:
- PetType records are immutable for this feature (reference data).

**Database**: 
```sql
CREATE TABLE pet_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

### Pet

A catalog item representing an animal available for browsing.

**Attributes**:
- `id` (Primary Key): Integer, auto-incremented
- `name` (Required): String (100 chars max) — e.g., "Buddy", "Whiskers"
- `type_id` (Required, Foreign Key): Integer referencing `pet_types.id`
- `summary` (Optional): String (255 chars max) — brief one-line description
- `description` (Optional): Text — full details
- `image_url` (Optional): String (255 chars max) — URL to pet image
- `created_at` (Auto): Timestamp, default NOW()

**Validation**:
- `name` is required and non-empty.
- `type_id` must exist in `pet_types` table (foreign key constraint).
- `summary` and `description` may be NULL; if missing, UI renders gracefully (Constitution Principle IV).
- `image_url` may be NULL; if missing, UI shows placeholder.

**State Transitions**:
- Pets are read-only for this feature (no create/update/delete from this story).
- Future shopping features may modify inventory state.

**Database**:
```sql
CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type_id INTEGER NOT NULL REFERENCES pet_types(id) ON DELETE RESTRICT,
  summary VARCHAR(255),
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_pets_type_id ON pets(type_id);
```

---

## Relationships

**Pet → PetType (Many-to-One)**:
- A pet belongs to exactly one pet type.
- A pet type may have zero or more pets.
- Foreign key constraint ensures referential integrity (Constitution Principle IV).
- Deleting a pet type is restricted if pets exist with that type.

---

## Data Flow

1. **Catalog Load**: React calls `GET /henson/api/v1/pets` → backend fetches all pets with eager-loaded pet_type from DB → returns JSON array
2. **Filter by Type**: React calls `GET /henson/api/v1/pets?type=dogs` → backend filters pets by type name → returns matching subset
3. **Detail View**: React renders full pet details from client-side state (no additional API call needed for detail view)

---

## Seed Data

For local dev and testing, seed the following into PostgreSQL:

```sql
INSERT INTO pet_types (name) VALUES ('dogs'), ('cats'), ('birds'), ('reptiles'), ('fishes');

INSERT INTO pets (name, type_id, summary, description, image_url) VALUES
('Buddy', 1, 'Friendly Golden Retriever', 'A loyal and energetic golden retriever...', 'https://example.com/buddy.jpg'),
('Whiskers', 2, 'Playful Orange Tabby', 'A curious and affectionate tabby cat...', 'https://example.com/whiskers.jpg'),
('Tweety', 3, 'Cheerful Canary', 'A bright and singing canary...', 'https://example.com/tweety.jpg'),
('Scales', 4, 'Bearded Dragon', 'A calm and gentle bearded dragon...', 'https://example.com/scales.jpg'),
('Bubbles', 5, 'Colorful Goldfish', 'A cheerful and active goldfish...', 'https://example.com/bubbles.jpg');
```

---

## Migration Strategy

Use Flyway for schema versioning:

**File**: `backend/src/main/resources/db/migration/V1__Initial_pet_catalog.sql`

```sql
CREATE TABLE pet_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type_id INTEGER NOT NULL REFERENCES pet_types(id) ON DELETE RESTRICT,
  summary VARCHAR(255),
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_pets_type_id ON pets(type_id);

-- Seed initial pet types
INSERT INTO pet_types (name) VALUES ('dogs'), ('cats'), ('birds'), ('reptiles'), ('fishes');
```

This migration runs automatically on Spring Boot startup.

---

## Java Package Organization

The backend is organized by endpoint modules under `com.henson.petstore.*`:

```
com.henson.petstore
├── shared/
│   ├── model/
│   │   ├── Pet.java
│   │   └── PetType.java
│   ├── repository/
│   │   ├── PetRepository.java
│   │   └── PetTypeRepository.java
│   └── config/
│       ├── CorsConfig.java
│       └── PersistenceConfig.java
├── pets/
│   ├── controller/
│   │   └── PetController.java
│   ├── service/
│   │   ├── PetService.java
│   │   └── PetTypeService.java
│   ├── dto/
│   │   ├── PetResponse.java
│   │   ├── PetListResponse.java
│   │   └── PetFilterRequest.java
│   └── PetsModule.java
└── Application.java
```

**Rationale**: Each endpoint (e.g., `/henson/api/v1/pets`) is a module containing its controller, service, and DTOs. Shared models and repositories live in `shared/` for reuse by other future endpoints (e.g., orders, admin, etc.).
