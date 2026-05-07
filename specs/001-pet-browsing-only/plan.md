# Implementation Plan: Pet Browsing Only

**Branch**: `001-pet-browsing-only` | **Date**: 2026-05-07 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-pet-browsing-only/spec.md`

## Summary

Pet Browsing Only is a browse-focused catalog feature that allows visitors to explore available pets by name, type, and detail without requiring account creation or checkout actions. The implementation uses a Spring Boot REST API, PostgreSQL for catalog persistence, and React with Tailwind + MUI for the frontend. The API exposes a public `/henson/api/v1/pets` endpoint for listing and filtering; the React client calls this endpoint and renders catalog and detail views. This feature is Render free-tier deployable and establishes the foundational browse pattern for future shopping features.

## Technical Context

**Language/Version**: Java 17+ (Spring Boot 3.x) backend, Node.js 18+ / React 18+ frontend  
**Primary Dependencies**: Spring Boot Web, Spring Data JPA, PostgreSQL Driver (backend); React, React Router, Tailwind CSS, MUI (frontend)  
**Storage**: PostgreSQL 13+  
**Testing**: JUnit 5 + Mockito (backend), Jest + React Testing Library (frontend)  
**Target Platform**: Linux container (Render free tier)  
**Project Type**: Web application (REST API + React SPA)  
**API Base Path**: `henson/api/v1` (e.g., `/henson/api/v1/pets`)  
**Java Package Root**: `com.henson.petstore`  
**Performance Goals**: Sub-200ms response for catalog list; <100MB container size on Render  
**Constraints**: Free-tier Render databases and compute only; no external APIs or paid managed services; stateless application ready for horizontal scaling  
**Scale/Scope**: MVP browse feature; assume 1000s of pets in catalog; no pagination initially required

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **Principle I. User Journeys First**: Feature is traceable to a visitor journey (browse catalog). Each story (browse, filter, detail) is independently testable and deliverable.

✅ **Principle II. Contract-First Full Stack**: API contract and React component contracts defined before implementation starts. API is source of truth; React is presentation layer; PostgreSQL holds catalog data.

✅ **Principle III. Test Evidence Before Merge**: API controllers, services, and repositories will have JUnit tests; React components will have Jest tests. No code merges without test coverage.

✅ **Principle IV. Safe Data and Order Integrity**: Catalog data is read-only for this feature (no write operations). Database schema uses explicit migrations. No payment/auth flows, so integrity risk is minimal.

✅ **Principle V. Observable, Simple, and Releasable**: Structured logging for API calls; simple CRUD pattern; deployable on Render free tier without cost overruns.

**Result**: ✅ All principles satisfied. No violations to document.

## Project Structure

### Documentation (this feature)

```text
specs/001-pet-browsing-only/
├── plan.md              # This file
├── research.md          # Phase 0: research findings (generated)
├── data-model.md        # Phase 1: data model design (generated)
├── quickstart.md        # Phase 1: setup and validation guide (generated)
├── contracts/           # Phase 1: API and component contracts (generated)
└── checklists/          # Quality checklists
```

### Source Code (repository root)

```text
backend/
├── src/main/java/com/henson/petstore/
│   ├── shared/
│   │   ├── model/          # Shared entities (Pet, PetType)
│   │   └── repository/     # Shared repository interfaces
│   ├── pets/               # Pet browsing endpoint module
│   │   ├── controller/     # PetController for /henson/api/v1/pets
│   │   ├── service/        # PetService business logic
│   │   ├── dto/            # Request/response DTOs
│   │   └── PetsModule.java # Module configuration
│   └── Application.java    # Spring Boot entry point
├── src/main/resources/
│   ├── application.properties
│   └── db/migration/       # Flyway migrations (pet catalog schema)
└── src/test/java/          # JUnit 5 + Mockito tests

frontend/
├── src/
│   ├── pages/           # PetBrowse, PetDetail pages
│   ├── components/      # PetCard, PetTypeFilter, CatalogList components
│   ├── services/        # API client (PetService)
│   ├── App.tsx          # React Router setup
│   └── index.tsx        # React entry point
├── public/              # Static assets
└── src/test/           # Jest + React Testing Library tests

deployment/
├── Dockerfile           # Render container build
├── docker-compose.yml   # Local dev setup
└── render.yaml          # Render free-tier configuration
```

**Structure Decision**: Web application with separate backend (Spring Boot REST API) and frontend (React SPA). Backend is organized by endpoint modules under `com.henson.petstore.*`, with shared models and repositories in `shared/`. All API endpoints use the base path `/henson/api/v1`. Frontend proxies this base path during dev; Render redirects in production. Backend listens on port 8080.


## Complexity Tracking

No violations to constitution. No complexity exceptions needed.

---

## Phase 0: Research (In Progress)

**Task**: Resolve any unknowns in Technical Context and gather best practices for:
- Spring Boot best practices for Render free-tier deployment
- PostgreSQL schema design for catalog data
- React + Tailwind + MUI best practices for e-commerce browsing UX

**Output**: `research.md` with findings and decisions.

---

## Phase 1: Design & Contracts (Planned)

**Task**: Generate design artifacts:
- Entity data model: `Pet` and `PetType` entities with relationships and validation
- API contracts: `/api/pets` GET endpoint schema and response format
- React component contracts: `<PetCard>`, `<PetTypeFilter>`, `<CatalogList>` props and behavior
- Setup guide: `quickstart.md` for local development and validation

**Output**: `data-model.md`, `contracts/` directory, `quickstart.md`

---

## Phase 2: Tasks (Not Included)

Task generation happens via `/speckit.tasks` command and is not part of this planning phase.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
