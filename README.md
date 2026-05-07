# Pet Store - Pet Browsing MVP

A modern e-commerce web application for browsing and viewing pet catalog details. Built with Spring Boot backend and React frontend.

## Features

- **Browse Pets**: View all available pets in a responsive grid layout
- **Filter by Type**: Filter pets by category (dogs, cats, birds, reptiles, fishes)
- **Pet Details**: View comprehensive information about each pet including images, descriptions, and metadata
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Type Validation**: API validates pet types and returns appropriate error messages

## Tech Stack

### Backend
- **Java 17** with Spring Boot 3.1.5
- **Spring Data JPA** for data persistence
- **PostgreSQL 13+** database
- **Flyway** for database migrations
- **Maven** for build management
- **JUnit 5** & **Mockito** for testing

### Frontend
- **React 18.2** with TypeScript
- **Vite 5.0** build tool
- **React Router 6.20** for navigation
- **Tailwind CSS 3.3** + **Material-UI 5.14** for styling
- **Jest** & **React Testing Library** for testing

### Deployment
- **Docker** containerization for both backend and frontend
- **Docker Compose** for local orchestration
- **Render.com** for cloud deployment (free tier)

## Project Structure

```
petstore/
├── backend/                          # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/henson/petstore/
│   │   │   │   ├── shared/          # Shared entities, repos, config
│   │   │   │   └── pets/            # Pet endpoints, services, DTOs
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── db/migration/    # Flyway SQL migrations
│   │   └── test/                    # Unit tests
│   ├── pom.xml                      # Maven dependencies
│   └── Dockerfile                   # Multi-stage Docker build
│
├── frontend/                         # React application
│   ├── src/
│   │   ├── pages/                   # Page components
│   │   ├── components/              # Reusable UI components
│   │   ├── services/                # API client
│   │   ├── App.tsx                  # Router config
│   │   └── main.tsx                 # Entry point
│   ├── package.json                 # NPM dependencies
│   ├── vite.config.ts               # Vite build config
│   ├── tsconfig.json                # TypeScript config
│   └── Dockerfile                   # Multi-stage Docker build
│
├── docker-compose.yml               # Local dev orchestration
├── deployment/                      # Render deployment configs
└── specs/001-pet-browsing-only/     # Specification documents
```

## Getting Started

### Local Development (Without Docker)

#### Prerequisites
- Java 17+
- Node.js 20+
- PostgreSQL 13+

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Ensure PostgreSQL is running locally
# Create database
createdb petstore -U postgres

# Build the project
mvn clean package

# Run the application
mvn spring-boot:run
```

Backend will be available at `http://localhost:8080`

#### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Local Development (With Docker)

#### Prerequisites
- Docker
- Docker Compose

#### Quick Start

```bash
# From project root
docker-compose up -d

# Wait for services to be healthy (check logs)
docker-compose logs -f
```

Services will be available at:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080/henson/api/v1`
- PostgreSQL: `localhost:5432`

#### Stopping Services

```bash
docker-compose down
```

## API Endpoints

### Base URL
```
/henson/api/v1
```

### List Pets
```
GET /pets
GET /pets?type=dogs
```

Response:
```json
{
  "pets": [
    {
      "id": 1,
      "name": "Buddy",
      "type": "dogs",
      "summary": "A friendly dog",
      "description": "Buddy is a great companion...",
      "image_url": "https://example.com/buddy.jpg"
    }
  ]
}
```

### Get Pet Details
```
GET /pets/{id}
```

Response:
```json
{
  "id": 1,
  "name": "Buddy",
  "type": "dogs",
  "summary": "A friendly dog",
  "description": "Buddy is a great companion...",
  "image_url": "https://example.com/buddy.jpg",
  "created_at": "2024-01-01T12:00:00"
}
```

### Error Responses

#### Invalid Pet Type (400)
```json
{
  "status": 400,
  "message": "Invalid pet type",
  "detail": "Invalid pet type: 'hamster'. Valid types are: dogs, cats, birds, reptiles, fishes"
}
```

#### Pet Not Found (404)
```
404 Not Found
```

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
mvn test

# Run with coverage report
mvn test jacoco:report

# View coverage
open target/site/jacoco/index.html
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

## Building for Production

### Backend Production Build

```bash
cd backend

# Build JAR
mvn clean package

# Build Docker image
docker build -t petstore-backend:latest .

# Run container
docker run -e SPRING_DATASOURCE_URL=jdbc:postgresql://host:5432/petstore \
           -e SPRING_DATASOURCE_USERNAME=postgres \
           -e SPRING_DATASOURCE_PASSWORD=password \
           -p 8080:8080 \
           petstore-backend:latest
```

### Frontend Production Build

```bash
cd frontend

# Build optimized bundle
npm run build

# Build Docker image
docker build -t petstore-frontend:latest .

# Run container
docker run -p 3000:3000 petstore-frontend:latest
```

## Environment Variables

### Backend (application.properties)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/petstore
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL13Dialect
spring.flyway.enabled=true
logging.level.com.henson.petstore=DEBUG
```

### Frontend (.env)

```
VITE_API_BASE_URL=/henson/api/v1
VITE_APP_NAME=Pet Store
NODE_ENV=development
```

## Database Schema

### pet_types table
```sql
CREATE TABLE pet_types (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### pets table
```sql
CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type_id INTEGER NOT NULL REFERENCES pet_types(id) ON DELETE RESTRICT,
  summary VARCHAR(255),
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deployment to Render.com

### Prerequisites
- GitHub repository with code pushed
- Render.com free account

### Backend Deployment

1. Create new Web Service on Render
2. Connect GitHub repository
3. Configure build command: `mvn clean package -DskipTests`
4. Configure start command: `java -jar target/*.jar`
5. Add environment variables:
   - `SPRING_DATASOURCE_URL`: PostgreSQL connection string
   - `SPRING_DATASOURCE_USERNAME`: Database user
   - `SPRING_DATASOURCE_PASSWORD`: Database password

### Frontend Deployment

1. Create new Static Site on Render
2. Connect GitHub repository
3. Configure build command: `cd frontend && npm install && npm run build`
4. Configure publish directory: `frontend/dist`

## Contributing

1. Create a feature branch
2. Make changes following the project conventions
3. Run tests to ensure no regressions
4. Commit with clear messages
5. Create a pull request for review

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, please create an issue in the repository.
