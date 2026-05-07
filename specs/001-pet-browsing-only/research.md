# Research: Pet Browsing Only

**Date**: 2026-05-07  
**Scope**: Spring Boot + Render free-tier deployment, PostgreSQL schema design, React + Tailwind + MUI UX

## Decision: Spring Boot + Render Free Tier

**Choice**: Use Spring Boot 3.x with embedded Tomcat on Render free-tier container service.

**Rationale**: 
- Render free tier includes one service (512 MB RAM, 0.5 CPU). Spring Boot apps fit easily with minimal configuration.
- Render provides managed PostgreSQL free tier (256 MB) suitable for catalog data.
- Spring Boot makes REST APIs trivial; no additional gateway needed.

**Alternatives Considered**:
- Serverless (AWS Lambda): Cold start overhead + per-invocation cost; overkill for browse feature.
- Lightweight frameworks (Quarkus, Micronaut): Faster startup but Spring Boot ecosystem is well-known.
- Chosen: Spring Boot for team velocity + ecosystem.

**Constraints**:
- Render free containers auto-sleep after 15 min inactivity; brief cold start expected.
- No horizontal scaling without paid tier; single instance suffices for MVP.
- Database: Render free PostgreSQL 13 with 256 MB storage; catalog data must be kept lean.

---

## Decision: PostgreSQL Catalog Schema

**Choice**: Simple normalized schema with `pets` and `pet_types` tables.

**Rationale**:
- Normalization avoids duplication; pet types are reference data (5 types).
- Foreign key from pets → pet_types enables efficient filtering.
- No complex joins needed for browse feature.

**Alternatives Considered**:
- Denormalized (all pet data in one table): Simpler but adds duplication and violates Constitution Principle IV.
- MongoDB: NoSQL overkill for small, structured catalog.
- Chosen: Standard PostgreSQL with migrations.

**Schema Outline**:
```sql
CREATE TABLE pet_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE -- dogs, cats, birds, reptiles, fishes
);

CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type_id INTEGER NOT NULL REFERENCES pet_types(id),
  summary TEXT,
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Decision: React + Tailwind + MUI Component Design

**Choice**: Use Tailwind for utility styling + MUI for pre-built components (Card, Button, Select, Grid).

**Rationale**:
- Tailwind provides fast iteration and consistency.
- MUI reduces boilerplate for complex components (e.g., filterable dropdowns).
- React Router handles navigation between catalog and detail views.

**Alternatives Considered**:
- Pure CSS: Verbose and error-prone for multi-browser consistency.
- Styled-components: Runtime overhead; Tailwind is faster.
- Bootstrap: Heavier than needed; MUI is more modern.
- Chosen: Tailwind + MUI for best productivity + appearance.

**Component Layout**:
- `<PetBrowse>` page: renders `<PetTypeFilter>` dropdown and `<CatalogList>`
- `<CatalogList>`: grid of `<PetCard>` components
- `<PetCard>`: MUI Card with pet name, type badge, image, summary
- `<PetDetail>` page: full pet description and back link

---

## Decision: API Contract Design

**Choice**: Single REST endpoint `/api/pets?type=dogs` for filtering.

**Rationale**:
- Simple query parameter filtering; no complex body payloads.
- Default response returns all pets if `type` is omitted.
- Response JSON is flat and cacheable.

**Alternatives Considered**:
- GraphQL: Overkill for simple browsing query.
- Multiple endpoints (/api/pets/dogs, /api/pets/cats, etc.): Verbose.
- Chosen: Single parameterized endpoint for simplicity.

**Endpoint**:
```
GET /henson/api/v1/pets?type=<pet_type_name> HTTP/1.1

Response (200 OK):
{
  "pets": [
    { "id": 1, "name": "Buddy", "type": "dogs", "summary": "...", "description": "...", "image_url": "..." },
    { "id": 2, "name": "Whiskers", "type": "cats", "summary": "...", "description": "...", "image_url": "..." }
  ]
}
```

---

## Best Practices Applied

1. **Caching**: Catalog data is mostly static; browser caching and Redis on backend (if Render Redis becomes available) can reduce load.
2. **Accessibility**: React will use semantic HTML (`<button>`, `<img alt="">`); MUI components are WCAG-compliant.
3. **Error Handling**: API returns 404 if type is invalid; React shows "no results" message.
4. **Responsive Design**: Tailwind breakpoints ensure mobile/tablet/desktop views work.
5. **Logging**: Spring Boot default logging + structured logs for errors; React console for dev debugging.

---

## Deployment Checklist

- [ ] Render: Create PostgreSQL free-tier database
- [ ] Render: Create container service for Spring Boot app
- [ ] Render: Set environment variables (DB connection string)
- [ ] Frontend: Deploy to Render static site or embed in backend static assets
- [ ] DNS: Point petstore domain to Render service
- [ ] Seed data: Load initial catalog into PostgreSQL
