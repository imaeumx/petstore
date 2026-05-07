# Quickstart: Pet Browsing Only

**Date**: 2026-05-07  
**API Base Path**: `/henson/api/v1`  
**Java Package**: `com.henson.petstore`  
**Purpose**: Setup, develop, test, and validate the pet browsing feature locally and on Render.

---

## Part 1: Local Development Setup

### Prerequisites

- **Java 17+** (for Spring Boot)
- **Node.js 18+** (for React)
- **PostgreSQL 13+** (local or Docker)
- **Git** (for version control)
- **Docker** (optional, for PostgreSQL container)

### Step 1: Clone and Enter Project

```bash
cd ~/projects
git clone https://github.com/petstore/petstore.git
cd petstore
git checkout 001-pet-browsing-only
```

### Step 2: Setup PostgreSQL

**Option A: Docker (Recommended)**

```bash
docker run --name henson-petstore-db \
  -e POSTGRES_DB=petstore \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  -d postgres:13
```

**Option B: Local Install**

```bash
# macOS with Homebrew
brew install postgresql
brew services start postgresql

# Linux (Ubuntu/Debian)
sudo apt-get install postgresql
sudo systemctl start postgresql
```

### Step 3: Setup Backend

```bash
cd backend

# Create application.properties with local DB config
cat > src/main/resources/application.properties << 'EOF'
spring.datasource.url=jdbc:postgresql://localhost:5432/petstore
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL13Dialect
logging.level.root=INFO
logging.level.com.petstore=DEBUG
EOF

# Build and run
./mvnw spring-boot:run
```

Backend starts on `http://localhost:8080`

### Step 4: Setup Frontend

In a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create .env for development
cat > .env << 'EOF'
REACT_APP_API_URL=http://localhost:8080/henson/api/v1
EOF

# Start dev server
npm start
```

Frontend starts on `http://localhost:3000`

### Step 5: Seed Catalog Data

In a new terminal:

```bash
psql postgresql://postgres:password@localhost:5432/petstore << 'EOF'
INSERT INTO pet_types (name) VALUES 
  ('dogs'), ('cats'), ('birds'), ('reptiles'), ('fishes');

INSERT INTO pets (name, type_id, summary, description, image_url) VALUES
  ('Buddy', 1, 'Friendly Golden Retriever', 'A loyal and energetic golden retriever that loves to play fetch and swim.', 'https://via.placeholder.com/300x200?text=Buddy'),
  ('Whiskers', 2, 'Playful Orange Tabby', 'A curious and affectionate tabby cat that enjoys interactive play.', 'https://via.placeholder.com/300x200?text=Whiskers'),
  ('Tweety', 3, 'Cheerful Canary', 'A bright and singing canary with beautiful plumage.', 'https://via.placeholder.com/300x200?text=Tweety'),
  ('Scales', 4, 'Bearded Dragon', 'A calm and gentle bearded dragon that is perfect for handling.', 'https://via.placeholder.com/300x200?text=Scales'),
  ('Bubbles', 5, 'Colorful Goldfish', 'A cheerful and active goldfish that brings joy to any aquarium.', 'https://via.placeholder.com/300x200?text=Bubbles');
EOF
```

### Step 6: Verify the Feature Works

1. Open `http://localhost:3000` in a browser
2. Verify the catalog shows 5 pets
3. Click the type filter dropdown and select "dogs"
4. Verify only Buddy is shown
5. Click the Buddy card to open the detail view
6. Verify full details are visible
7. Click the back button to return to catalog

---

## Part 2: Manual Testing

### Test Cases

#### Test 1: Load Catalog
- **Steps**: Open `http://localhost:3000`
- **Expected**: Catalog page loads with title "Pet Catalog", filter dropdown, and 5 pet cards visible
- **Pass/Fail**: ___

#### Test 2: Filter by Type
- **Steps**: 
  1. Select "Dogs" from filter dropdown
  2. Wait 1-2 seconds
- **Expected**: Catalog updates to show only 1 pet (Buddy)
- **Pass/Fail**: ___

#### Test 3: Clear Filter
- **Steps**:
  1. After filtering to "Dogs", click filter and select "All Pets"
- **Expected**: All 5 pets are shown again
- **Pass/Fail**: ___

#### Test 4: Open Detail View
- **Steps**:
  1. From catalog, click any pet card
- **Expected**: Detail page loads with full pet description, image, and back button
- **Pass/Fail**: ___

#### Test 5: Return from Detail
- **Steps**:
  1. On detail page, click back button
- **Expected**: Catalog page reappears in its previous state (same filter applied if any)
- **Pass/Fail**: ___

#### Test 6: Error Handling
- **Steps**:
  1. Stop the backend (Ctrl+C in backend terminal)
  2. On frontend, try to filter or refresh
- **Expected**: Error message appears (not white screen); can recover by restarting backend
- **Pass/Fail**: ___

---

## Part 3: Automated Tests

### Backend Unit Tests

```bash
cd backend
./mvnw test
```

Expected test files:
- `src/test/java/com/henson/petstore/pets/controller/PetControllerTest.java` — controller contract tests
- `src/test/java/com/henson/petstore/pets/service/PetServiceTest.java` — service logic tests
- `src/test/java/com/henson/petstore/shared/repository/PetRepositoryTest.java` — repository tests

### Frontend Unit Tests

```bash
cd frontend
npm test
```

Expected test files:
- `src/components/__tests__/PetCard.test.tsx` — card component tests
- `src/components/__tests__/PetTypeFilter.test.tsx` — filter control tests
- `src/pages/__tests__/PetBrowse.test.tsx` — page integration tests

---

## Part 4: Deployment to Render

### Prerequisites
- Render account (free tier)
- GitHub repository pushed

### Step 1: Create PostgreSQL Database

1. Log in to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "PostgreSQL"
3. Name: `henson-petstore-db`
4. PostgreSQL Version: 13
5. Region: Choose nearest
6. Create Database
7. Copy connection string: `postgresql://...`

### Step 2: Deploy Backend

1. Click "New" → "Web Service"
2. Connect GitHub repository
3. Name: `henson-petstore-backend`
4. Environment: `Docker`
5. Build Command: `./mvnw clean package -DskipTests`
6. Start Command: `java -jar target/*.jar`
7. Add Environment Variables:
   - `SPRING_DATASOURCE_URL`: (paste PostgreSQL connection string from Step 1)
   - `SPRING_DATASOURCE_USERNAME`: (from Render DB)
   - `SPRING_DATASOURCE_PASSWORD`: (from Render DB)
8. Deploy

### Step 3: Deploy Frontend

1. Click "New" → "Static Site"
2. Connect GitHub repository
3. Name: `henson-petstore-frontend`
4. Publish Directory: `frontend/build`
5. Build Command: `cd frontend && npm install && npm run build`
6. Add Environment Variable:
   - `REACT_APP_API_URL`: `https://henson-petstore-backend.onrender.com/henson/api/v1`
7. Deploy

### Step 4: Update Backend API Proxy (if needed)

If frontend and backend are on different Render URLs, backend may need CORS configuration:

```java
// backend/src/main/java/com/henson/petstore/config/CorsConfig.java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/henson/api/v1/**")
            .allowedOrigins("https://henson-petstore-frontend.onrender.com")
            .allowedMethods("GET")
            .allowCredentials(false)
            .maxAge(3600);
    }
}
```

### Step 5: Verify Deployed Feature

1. Open `https://henson-petstore-frontend.onrender.com`
2. Verify catalog loads with pets
3. Verify filter works
4. Verify detail view works

---

## Part 5: Validation Checklist

- [ ] Local backend starts without errors
- [ ] Local frontend starts without errors
- [ ] Catalog page loads and displays pets
- [ ] Pet type filter updates results correctly
- [ ] Detail view opens and shows full information
- [ ] Back navigation works
- [ ] Error handling is graceful
- [ ] All unit tests pass
- [ ] Deployed on Render
- [ ] Deployed feature is accessible and functional
- [ ] API response times are < 200ms
- [ ] No console errors in browser DevTools

---

## Troubleshooting

### Backend won't start
- Check Java version: `java -version` (should be 17+)
- Check PostgreSQL is running: `psql -c "\l"` (should list databases)
- Check DB connection string in `application.properties`
- Check logs: `./mvnw spring-boot:run` shows detailed errors

### Frontend won't start
- Check Node version: `node -v` (should be 18+)
- Check npm packages: `rm -rf node_modules && npm install`
- Check port 3000 is not in use: `lsof -i :3000`

### API returns 404
- Verify backend is running on `http://localhost:8080`
- Verify endpoint: `curl http://localhost:8080/henson/api/v1/pets`
- Check CORS configuration if frontend is on different port/domain

### No pets in catalog
- Verify seed data was inserted: `psql postgresql://postgres:password@localhost:5432/petstore -c "SELECT * FROM pets;"`
- Check backend logs for database errors
- Verify migrations ran: `SELECT * FROM flyway_schema_history;`
