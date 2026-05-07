---
feature: "Pet Browsing Only"
date: 2026-05-07
status: "generated"
---

# Tasks: Pet Browsing Only

**Input**: Design documents from `specs/001-pet-browsing-only/`  
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/api-pet-browsing.md, contracts/react-components.md  
**Tech Stack**: Java 17+ (Spring Boot 3.x) | React 18+ | PostgreSQL 13+ | Tailwind + MUI | JUnit 5 + Mockito | Jest + React Testing Library  
**API Base Path**: `/henson/api/v1`  
**Java Package**: `com.henson.petstore`  

---

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Task can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this belongs to: US1 (Browse), US2 (Filter), US3 (Detail)
- **File Paths**: Exact locations for implementation and tests

---

## Executive Summary

- **Total Tasks**: 47
- **Setup Phase**: 5 tasks
- **Foundational Phase**: 8 tasks  
- **User Story 1 (Browse)**: 11 tasks (backend: 6, frontend: 5)
- **User Story 2 (Filter)**: 12 tasks (backend: 5, frontend: 7)
- **User Story 3 (Detail)**: 8 tasks (backend: 3, frontend: 5)
- **Polish & Deployment**: 3 tasks

**MVP Scope**: Complete User Story 1 (Browse Catalog) — Tasks T001 through T020

**Parallel Opportunities**: 
- T006–T008: Frontend setup tasks can run while backend setup proceeds
- T014–T016: All three Java model/repository/service layers are independent for browsing
- T018–T020: React component implementations can proceed in parallel
- T026–T027: Filter service and React state management are independent
- T029–T033: Detail view components are independent of browse/filter

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and Git workflow  
**Estimated Duration**: 1–2 hours  
**Prerequisites**: None  
**Checkpoint**: Project skeleton ready for foundational work

- [ ] T001 Create repository root structure with `backend/`, `frontend/`, `deployment/` directories
- [ ] T002 [P] Initialize backend Maven project with Spring Boot 3.x parent POM at `backend/pom.xml` with dependencies: spring-boot-starter-web, spring-boot-starter-data-jpa, postgresql 42.6+, flyway-core 9.x, junit-jupiter, mockito-core 5.x
- [ ] T003 [P] Initialize frontend Node.js project with React 18+ at `frontend/package.json`
- [ ] T004 [P] Configure IDE settings: `.editorconfig`, `.gitignore` (Java + Node patterns)
- [ ] T005 Create initial commit with empty project structure

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can start  
**Estimated Duration**: 3–4 hours  
**⚠️ CRITICAL**: No user story work can begin until this phase is 100% complete  

### Backend Foundation

- [ ] T006 Create Flyway migration script `backend/src/main/resources/db/migration/V1__Initial_pet_catalog.sql` with `pet_types` and `pets` tables, indexes, and seed data
- [ ] T007 [P] Configure Spring Boot application entry point at `backend/src/main/java/com/henson/petstore/Application.java` with PostgreSQL datasource
- [ ] T008 [P] Create Spring Boot configuration class at `backend/src/main/java/com/henson/petstore/config/DatabaseConfig.java` for JPA and Flyway
- [ ] T009 [P] Setup base packages and exception handling in `backend/src/main/java/com/henson/petstore/shared/exception/PetStoreException.java`

### Frontend Foundation

- [ ] T010 [P] Configure React development environment: `frontend/.env` with API proxy, `vite.config.ts` or `react-scripts` build config
- [ ] T011 [P] Setup React Router at `frontend/src/App.tsx` with routes for `/`, `/pets/:id`
- [ ] T012 [P] Configure Tailwind CSS and MUI in `frontend/package.json` and `frontend/tailwind.config.js`
- [ ] T013 Create API service client at `frontend/src/services/petService.ts` with base HTTP method `fetchFromApi()`

**Checkpoint**: Foundation ready — database migrations, Spring Boot app structure, React router, and API client are all in place. User story implementation can now begin in parallel.

---

## Phase 3: User Story 1 — Browse Pet Catalog (Priority: P1) 🎯 MVP

**Goal**: Visitors can open the catalog and see available pets with name, type, image, and summary without filtering  
**Independent Test**: Open catalog, confirm all 5 seed pets are visible in a grid layout with proper styling  
**Story Points**: 13  
**Dependencies**: Phase 2 (Foundation)

### Backend Implementation for US1

- [ ] T014 [P] [US1] Create Pet entity model at `backend/src/main/java/com/henson/petstore/shared/model/Pet.java` with @Entity, JPA annotations, all fields (id, name, type_id, summary, description, image_url)
- [ ] T015 [P] [US1] Create PetType entity model at `backend/src/main/java/com/henson/petstore/shared/model/PetType.java` with @Entity, one-to-many relationship to Pet
- [ ] T016 [P] [US1] Create PetRepository interface at `backend/src/main/java/com/henson/petstore/shared/repository/PetRepository.java` extending JpaRepository with `findAll()` method
- [ ] T017 [P] [US1] Create PetDTO and PetListResponse at `backend/src/main/java/com/henson/petstore/pets/dto/` for API response serialization
- [ ] T018 [US1] Create PetService class at `backend/src/main/java/com/henson/petstore/pets/service/PetService.java` with `getAllPets()` method that returns all pets from repository
- [ ] T019 [US1] Create PetController with GET `/henson/api/v1/pets` endpoint at `backend/src/main/java/com/henson/petstore/pets/controller/PetController.java` that calls PetService and returns 200 with PetListResponse

**Backend Tests for US1**

- [ ] T020 [P] [US1] Write PetRepository JUnit test at `backend/src/test/java/com/henson/petstore/shared/repository/PetRepositoryTest.java` — mock DB, verify `findAll()` returns all pets
- [ ] T021 [P] [US1] Write PetService unit test at `backend/src/test/java/com/henson/petstore/pets/service/PetServiceTest.java` with Mockito — verify `getAllPets()` calls repository and returns DTO list
- [ ] T022 [US1] Write PetController integration test at `backend/src/test/java/com/henson/petstore/pets/controller/PetControllerTest.java` — mock MVC, verify GET `/henson/api/v1/pets` returns 200 and correct JSON structure
- [ ] T023 [US1] Write API contract test at `backend/src/test/java/com/henson/petstore/contracts/PetBrowsingContractTest.java` — verify response schema matches spec (id, name, type, summary, description, image_url fields)

### Frontend Implementation for US1

- [ ] T024 [P] [US1] Create PetBrowse page component at `frontend/src/pages/PetBrowse.tsx` — fetches pets on mount from `/henson/api/v1/pets`, manages loading/error state, renders CatalogList
- [ ] T025 [P] [US1] Create CatalogList container at `frontend/src/components/CatalogList.tsx` — receives pets array, renders responsive Tailwind grid (md:grid-cols-2, lg:grid-cols-3), handles empty state
- [ ] T026 [P] [US1] Create PetCard component at `frontend/src/components/PetCard.tsx` — MUI Card with pet image, name, type badge, summary; navigates to detail on click; handles missing image/summary gracefully
- [ ] T027 [P] [US1] Create PetTypeFilter placeholder at `frontend/src/components/PetTypeFilter.tsx` — stub component for future filtering (render but no functionality in US1)
- [ ] T028 [US1] Integrate components in App.tsx — route `/` to PetBrowse, setup navigation links

**Frontend Tests for US1**

- [ ] T029 [P] [US1] Write PetBrowse component test at `frontend/src/pages/__tests__/PetBrowse.test.tsx` — mock API call, verify component fetches and renders pets on mount
- [ ] T030 [P] [US1] Write CatalogList component test at `frontend/src/components/__tests__/CatalogList.test.tsx` — verify grid renders correct number of cards, empty state when no pets
- [ ] T031 [P] [US1] Write PetCard component test at `frontend/src/components/__tests__/PetCard.test.tsx` — verify card displays pet name, type, image, summary; handles missing data
- [ ] T032 [US1] Manual end-to-end test: Start both backend and frontend locally, navigate to `/`, verify 5 pets load and display correctly

**Checkpoint**: User Story 1 is fully functional — catalog loads, all pets display with proper layout and styling. Ready for manual validation and deployment testing.

---

## Phase 4: User Story 2 — Filter by Pet Type (Priority: P2)

**Goal**: Visitors can select a pet type from a dropdown and see only pets of that type  
**Independent Test**: Select "Dogs" from filter, verify only Buddy is shown; select "All", verify all 5 return  
**Story Points**: 8  
**Dependencies**: Phase 2 (Foundation) + Phase 3 (US1)

### Backend Implementation for US2

- [ ] T033 [US2] Extend PetRepository with `findByPetType_Name(String typeName)` method at `backend/src/main/java/com/henson/petstore/shared/repository/PetRepository.java`
- [ ] T034 [P] [US2] Extend PetService with `getPetsByType(String typeName)` method at `backend/src/main/java/com/henson/petstore/pets/service/PetService.java` — validates type exists, returns filtered pets or throws exception for invalid type
- [ ] T035 [P] [US2] Add query parameter `type` to PetController GET endpoint at `backend/src/main/java/com/henson/petstore/pets/controller/PetController.java` — when present, calls `getPetsByType()` instead of `getAllPets()`
- [ ] T036 [US2] Add validation for invalid pet types at `backend/src/main/java/com/henson/petstore/pets/service/PetService.java` — throw 400 Bad Request with helpful error message listing valid types

**Backend Tests for US2**

- [ ] T037 [P] [US2] Write PetRepository test for type filtering at `backend/src/test/java/com/henson/petstore/shared/repository/PetRepositoryTest.java` — verify `findByPetType_Name("dogs")` returns only 1 pet
- [ ] T038 [P] [US2] Write PetService test for `getPetsByType()` at `backend/src/test/java/com/henson/petstore/pets/service/PetServiceTest.java` — test valid type, invalid type, empty results
- [ ] T039 [US2] Write PetController test for type query parameter at `backend/src/test/java/com/henson/petstore/pets/controller/PetControllerTest.java` — verify `GET /henson/api/v1/pets?type=dogs` returns 200 with 1 pet, `?type=invalid` returns 400

### Frontend Implementation for US2

- [ ] T040 [P] [US2] Implement PetTypeFilter component at `frontend/src/components/PetTypeFilter.tsx` — renders select dropdown with options (All Pets, Dogs, Cats, Birds, Reptiles, Fishes); calls `onTypeChange()` callback on selection
- [ ] T041 [P] [US2] Extend PetBrowse state to track `selectedType` and re-fetch on type change at `frontend/src/pages/PetBrowse.tsx` — update query param in URL, pass type to API call
- [ ] T042 [P] [US2] Update PetBrowse API call to include `?type=` query param when filter is active at `frontend/src/services/petService.ts`
- [ ] T043 [P] [US2] Add URL query param synchronization to PetBrowse — read `?type=` on mount and set initial filter state
- [ ] T044 [US2] Update CatalogList empty state message to show selected type at `frontend/src/components/CatalogList.tsx` — e.g., "No pets available for type 'dogs'"

**Frontend Tests for US2**

- [ ] T045 [P] [US2] Write PetTypeFilter component test at `frontend/src/components/__tests__/PetTypeFilter.test.tsx` — verify all options render, callback fires with correct value on selection
- [ ] T046 [P] [US2] Write PetBrowse filtering integration test at `frontend/src/pages/__tests__/PetBrowse.test.tsx` — mock API, test filter change triggers re-fetch with updated query param
- [ ] T047 [US2] Manual end-to-end test: Start both services, filter to each type, verify only matching pets display; select "All", verify all pets return

**Checkpoint**: User Stories 1 & 2 are fully functional — browse and type filtering both work. Catalog can handle empty results and type changes. Ready for User Story 3.

---

## Phase 5: User Story 3 — View Pet Details (Priority: P3)

**Goal**: Visitors can click a pet card to open a detail view with full pet information  
**Independent Test**: Click a pet card, open detail page, verify full description displays; click back button, return to catalog with filter state preserved  
**Story Points**: 5  
**Dependencies**: Phase 2 (Foundation) + Phase 3 (US1) + Phase 4 (US2)

### Backend Implementation for US3

- [ ] T048 [P] [US3] Add GET `/henson/api/v1/pets/{id}` endpoint to PetController at `backend/src/main/java/com/henson/petstore/pets/controller/PetController.java` — fetch single pet by ID, return 200 with PetDTO or 404 if not found
- [ ] T049 [P] [US3] Extend PetService with `getPetById(Long id)` method at `backend/src/main/java/com/henson/petstore/pets/service/PetService.java` — returns pet or throws exception
- [ ] T050 [US3] Write integration test for detail endpoint at `backend/src/test/java/com/henson/petstore/pets/controller/PetControllerTest.java` — verify GET `/henson/api/v1/pets/1` returns 200 with correct pet, invalid ID returns 404

### Frontend Implementation for US3

- [ ] T051 [P] [US3] Create PetDetail page component at `frontend/src/pages/PetDetail.tsx` — extract pet ID from URL params, fetch full pet data from `/henson/api/v1/pets/{id}`, render full details (name, type, image, description); handle loading/error states
- [ ] T052 [P] [US3] Add back button to PetDetail that navigates to catalog and preserves filter state at `frontend/src/pages/PetDetail.tsx` — use React Router history or state passing
- [ ] T053 [P] [US3] Add route for `/pets/:id` in App.tsx at `frontend/src/App.tsx`
- [ ] T054 [P] [US3] Update PetCard component to navigate to `/pets/{pet.id}` on click (already done in US1, verify working)
- [ ] T055 [US3] Write PetDetail component test at `frontend/src/pages/__tests__/PetDetail.test.tsx` — mock route params, verify component fetches and renders pet details; test error state and missing data handling
- [ ] T056 [US3] Manual end-to-end test: Click a pet card, open detail page, verify all pet information visible; click back, verify catalog state and filter preserved

**Checkpoint**: All three user stories (Browse, Filter, Detail) are fully functional and testable independently. Feature is ready for integration testing and deployment.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Production readiness, monitoring, documentation  
**Estimated Duration**: 2–3 hours  
**Dependencies**: All user stories complete

- [ ] T057 [P] Setup structured logging in backend — add SLF4J loggers to PetService and PetController; log API calls, errors, performance metrics
- [ ] T058 [P] Add response caching headers to API endpoints — set `Cache-Control: max-age=300` for catalog endpoints
- [ ] T059 Verify all error responses include proper HTTP status codes and error messages — audit error handling across all endpoints and components
- [ ] T060 Document API endpoints in `specs/001-pet-browsing-only/API_DOCUMENTATION.md` — list all endpoints, query parameters, response schemas, example curl commands
- [ ] T061 Document React components in `frontend/src/components/COMPONENTS.md` — list all components, props, usage examples
- [ ] T062 Create deployment checklist and Render configuration in `deployment/DEPLOYMENT_GUIDE.md` — environment variables, database setup, container build, health checks
- [ ] T063 Verify Dockerfile and docker-compose.yml build and run locally without errors at `deployment/Dockerfile` and `deployment/docker-compose.yml`

**Checkpoint**: Feature is polished, documented, and ready for production deployment to Render.

---

## Dependency Graph & Execution Order

```
Phase 1 (Setup)
├─ T001–T005 (Sequence: must run in order)

Phase 2 (Foundation)
├─ T006–T009 (Backend Foundation - can run in parallel after T001–T005)
├─ T010–T013 (Frontend Foundation - can run in parallel after T001–T005)
│
Phase 3 (US1: Browse)
├─ T014–T019 (Backend - T016 depends on T015, T018 depends on T016)
├─ T020–T023 (Backend Tests - can run in parallel once backend code done)
├─ T024–T028 (Frontend - can run in parallel after foundation)
├─ T029–T032 (Frontend Tests - can run in parallel)
│
Phase 4 (US2: Filter)
├─ T033–T036 (Backend - depends on US1)
├─ T037–T039 (Backend Tests)
├─ T040–T044 (Frontend - depends on US1 frontend)
├─ T045–T047 (Frontend Tests)
│
Phase 5 (US3: Detail)
├─ T048–T050 (Backend - depends on US1 backend)
├─ T051–T056 (Frontend - depends on US1 & US2 frontend)
│
Phase 6 (Polish)
├─ T057–T063 (Independent, but requires all phases complete)
```

---

## Independent Test Checkpoints

### After Phase 2 (Foundation)
**Test**: Backend and frontend projects build without errors, Git repo initialized
```bash
cd backend && mvn clean compile
cd frontend && npm run build
```

### After Phase 3 (US1: Browse) ✅ MVP CHECKPOINT
**Test**: Catalog displays all 5 pets with correct styling and data
1. Start PostgreSQL with seed data
2. `cd backend && mvn spring-boot:run` (should see "Started Application" at port 8080)
3. `cd frontend && npm start` (should open http://localhost:3000)
4. Verify 5 pet cards are visible in a grid layout with images, names, types, summaries

### After Phase 4 (US2: Filter)
**Test**: Type filtering works end-to-end
1. From catalog, select "Dogs" — verify only Buddy displays
2. Select "Cats" — verify only Whiskers displays
3. Select "All Pets" — verify all 5 return
4. Verify URL query param changes (`?type=dogs`, etc.)

### After Phase 5 (US3: Detail)
**Test**: Detail view navigation and back button work
1. From catalog, click Buddy card → detail page opens
2. Verify full description, large image, name/type visible
3. Click "Back to Catalog" button — return to catalog
4. If you had a filter active (e.g., "Dogs"), verify it's still selected after back button

### After Phase 6 (Polish)
**Test**: Production deployment on Render
1. Build Docker image: `docker build -t petstore-app deployment/`
2. Push to Render registry and deploy
3. Verify app is accessible at `https://petstore.render.com/`
4. Test all three user stories on production URL

---

## MVP Scope Recommendation

**Minimum Viable Product** = **Phase 1 + Phase 2 + Phase 3**

- **Duration**: 8–12 hours of development
- **Tasks**: T001–T032 (32 tasks)
- **Deliverable**: Browse and display all pets in a catalog grid
- **Testing**: All 5 pet cards load, display, and link to detail view (stub)
- **Deployment**: Ready for alpha testing on Render

**Phase 4** (Filter) can be released in a follow-up sprint (2–3 hours).  
**Phase 5** (Detail) can be released as another increment (1.5–2 hours).

---

## Task Estimation Summary

| Phase | Tasks | Duration | Story Points |
|-------|-------|----------|--------------|
| Setup | T001–T005 | 1–2 hrs | 2 |
| Foundation | T006–T013 | 3–4 hrs | 3 |
| US1: Browse | T014–T032 | 5–8 hrs | 13 |
| US2: Filter | T033–T047 | 3–5 hrs | 8 |
| US3: Detail | T048–T056 | 2–3 hrs | 5 |
| Polish | T057–T063 | 2–3 hrs | 3 |
| **TOTAL** | **T001–T063** | **16–25 hrs** | **34** |

**Parallel Execution Potential**:  
- Foundation tasks (T006–T013) can run concurrently: -1 to -2 hrs
- US1 backend (T014–T023) and frontend (T024–T032) can run concurrently: -2 to -3 hrs
- Overall realistic timeline with parallelization: **12–18 hours**

---

## Format Validation Checklist

All tasks follow the required format:
- ✅ Checkbox present for all tasks (`- [ ]`)
- ✅ Task ID present (T001–T063)
- ✅ Parallelizable tasks marked with `[P]`
- ✅ Story label present for US tasks (`[US1]`, `[US2]`, `[US3]`)
- ✅ File paths included for all implementation tasks
- ✅ Tasks organized by phase (foundational before story phases)
- ✅ Dependencies documented
- ✅ Acceptance criteria clear (test sections)

---

**Generated**: 2026-05-07  
**Feature Branch**: `001-pet-browsing-only`  
**Status**: Ready for implementation  
**Next Step**: Begin Phase 1 (Setup) — run `T001` through `T005` sequentially
