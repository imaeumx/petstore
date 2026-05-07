# Pet Store Deployment Guide - Render.com

This guide provides step-by-step instructions for deploying the Pet Store application to Render.com free tier services.

## Prerequisites

- GitHub account with the petstore repository
- Render.com account (free tier is sufficient)
- PostgreSQL database provisioned on Render

## Architecture Overview

The deployment consists of three services on Render.com:
1. **PostgreSQL Database** (free tier, 90-day auto-pause)
2. **Backend Service** - Spring Boot API (free tier web service)
3. **Frontend Service** - React SPA (free tier static site)

## Step 1: Provision PostgreSQL Database

1. **Create PostgreSQL Database**
   - Go to Render Dashboard → Databases → Create
   - Select PostgreSQL
   - Name: `petstore-db`
   - Region: Your preferred region (same as services for best performance)
   - Instance Type: Free
   - PostgreSQL Version: 13
   - Click Create Database

2. **Note Database Credentials**
   - Once created, copy the following from the database info page:
     - `Host`: (e.g., `dpg-xxx.postgres.render.com`)
     - `Port`: `5432`
     - `Database`: `petstore`
     - `Username`: (e.g., `petstore_user`)
     - `Password`: (displayed in database info)

3. **Initialize Database Schema**
   - Connect to the database using psql or a client
   - Run the SQL from `backend/src/main/resources/db/migration/V1__Initial_pet_catalog.sql`
   - Verify tables and seed data are created

## Step 2: Deploy Backend Service

1. **Create Web Service**
   - Go to Render Dashboard → Services → Create
   - Select Web Service
   - Connect GitHub account and select petstore repository
   - Configure service:
     - **Name**: `petstore-backend`
     - **Region**: Same as database
     - **Branch**: `001-pet-browsing-only` (or main)
     - **Root Directory**: `backend`
     - **Runtime**: Java (auto-detected)
     - **Build Command**: `mvn clean package -DskipTests`
     - **Start Command**: `java -jar target/petstore-backend-0.1.0-SNAPSHOT.jar`

2. **Add Environment Variables**
   - After creating service, go to Environment section
   - Add the following variables:
     ```
     SPRING_DATASOURCE_URL=jdbc:postgresql://[HOST]:5432/petstore
     SPRING_DATASOURCE_USERNAME=[USERNAME]
     SPRING_DATASOURCE_PASSWORD=[PASSWORD]
     SPRING_JPA_HIBERNATE_DDL_AUTO=validate
     SPRING_FLYWAY_ENABLED=false
     ```
   - Replace `[HOST]`, `[USERNAME]`, and `[PASSWORD]` with actual values
   - Note: Set `spring.flyway.enabled=false` since schema is already created

3. **Deploy**
   - Click Deploy
   - Wait for build and deployment to complete (5-10 minutes)
   - Copy the backend URL (e.g., `https://petstore-backend.onrender.com`)

## Step 3: Deploy Frontend Service

1. **Create Static Site**
   - Go to Render Dashboard → Static Sites → Create
   - Connect GitHub account and select petstore repository
   - Configure site:
     - **Name**: `petstore-frontend`
     - **Region**: Same as backend
     - **Branch**: `001-pet-browsing-only` (or main)
     - **Build Command**: `cd frontend && npm install && npm run build`
     - **Publish Directory**: `frontend/dist`

2. **Add Environment Variable**
   - Before deploying, go to Build & Deploy → Environment
   - Add environment variable:
     ```
     VITE_API_BASE_URL=https://petstore-backend.onrender.com/henson/api/v1
     ```
   - Replace with actual backend URL from Step 2

3. **Deploy**
   - Click Deploy
   - Wait for build and deployment to complete (3-5 minutes)
   - Copy the frontend URL (e.g., `https://petstore-frontend.onrender.com`)

## Step 4: Verification

1. **Test Backend API**
   ```bash
   curl https://petstore-backend.onrender.com/henson/api/v1/pets
   ```
   - Should return JSON array of pets

2. **Test Frontend**
   - Open `https://petstore-frontend.onrender.com` in browser
   - Should display Pet Catalog page
   - Try filtering by pet type
   - Click on a pet to view details

3. **Check Logs**
   - Backend logs: Render Dashboard → petstore-backend → Logs
   - Frontend logs: Render Dashboard → petstore-frontend → Deploy Log

## Troubleshooting

### Backend Deployment Fails

**Issue**: Build fails with Maven errors
- **Solution**: Ensure `pom.xml` is in the root of the repository
- Check that Java version is 17+
- Verify Maven cache is not corrupted: clear cache in Render settings

**Issue**: Application starts but returns 502/503
- **Solution**: Check database connection in logs
- Verify environment variables are set correctly
- Ensure PostgreSQL database is running (not paused)

### Frontend Shows Blank Page

**Issue**: Frontend loads but shows blank page
- **Solution**: Check browser console for errors
- Verify API base URL in environment variables
- Check that backend service is accessible

**Issue**: CORS errors
- **Solution**: Backend CORS is configured to allow all origins
- Check browser console for specific error messages
- Verify both services are accessible from browser

### Database Connection Issues

**Issue**: "Connection refused" or timeout
- **Solution**: Check that database is running (free tier pauses after 7 days)
- Wake up database: perform any query to restart it
- Verify credentials match exactly
- Check firewall rules in Render PostgreSQL settings

## Monitoring & Maintenance

### Enable Auto-Restart
- Go to service settings → Deploy Hooks
- Configure health checks to restart failed services

### Database Backup
- Render free tier stores backups for 7 days
- Export critical data regularly using `pg_dump`

### View Logs
- **Real-time logs**: Render Dashboard → Service → Logs
- **Error logs**: Check Recent Events for deployment failures

### Scaling Considerations
For production use (beyond MVP):
1. Upgrade to paid tier for persistent database
2. Add caching layer (Redis) for better performance
3. Implement CDN for static assets
4. Add monitoring and alerting

## Redeployment

To redeploy after code changes:

1. **Automatic**: Enable auto-deploy in Render service settings
   - Any push to selected branch triggers automatic deployment

2. **Manual**: Go to service → Deploy History → Manual Deploy
   - Click "Deploy latest commit"

## Cleanup

To remove services and avoid charges:

1. Go to each service (backend, frontend, database)
2. Click Settings → Danger Zone → Delete Service
3. Confirm deletion

Note: Free tier services are free but may be paused after inactivity.

## Support

For deployment issues:
- Check Render documentation: https://render.com/docs
- Review application logs in Render Dashboard
- Check GitHub Actions for build logs (if applicable)
