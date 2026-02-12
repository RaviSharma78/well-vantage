# Well Vantage API

A robust NestJS backend application for managing workouts, sessions, and bookings. This project uses Prisma with PostgreSQL and supports authentication via Google OAuth2 and JWT.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
  - [Option 1: Docker (Recommended)](#option-1-docker-recommended)
  - [Option 2: Manual Setup](#option-2-manual-setup)
- [API Documentation](#api-documentation)
  - [Authentication](#authentication)
  - [Endpoints](#endpoints)
- [Testing](#testing)

## Prerequisites

- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/) (for Docker setup)
- [Node.js](https://nodejs.org/) (v18+ recommended) (for manual setup)
- [PostgreSQL](https://www.postgresql.org/) (for manual setup without Docker)

## Environment Variables

Create a `.env` file in the root directory. You can use `.env.example` as a template.

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | The port the application runs on | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:password@localhost:5432/db_name` |
| `POSTGRES_USER` | Database user (for Docker) | `well_user` |
| `POSTGRES_PASSWORD` | Database password (for Docker) | `strongpassword123` |
| `POSTGRES_DB` | Database name (for Docker) | `well_vantage_db` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_jwt_secret` |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | `your_google_client_id` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | `your_google_client_secret` |
| `GOOGLE_CALLBACK_URL` | Google OAuth Redirect URL | `http://localhost:3000/auth/google/redirect` |

> **Note:** When using Docker, the `DATABASE_URL` is automatically constructed from the `POSTGRES_*` variables to connect to the internal postgres container.

## Running the Application

### Option 1: Docker (Recommended)

This method sets up both the API and the PostgreSQL database in containers.

1.  **Configure Environment**: Ensure your `.env` file is populated.
2.  **Start Services**:
    ```bash
    docker-compose up -d
    ```
    This command builds the application image and starts the containers in detached mode.
3.  **Verify**:
    The application will be available at `http://localhost:3000`.
    The database will be exposed on port `5433` (as defined in `docker-compose.yml`).

4.  **Stop Services**:
    ```bash
    docker-compose down
    ```

### Option 2: Manual Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Setup Database**:
    -   Ensure you have a PostgreSQL instance running.
    -   Update `DATABASE_URL` in `.env` to point to your local database.
    -   Run migrations:
        ```bash
        npx prisma migrate dev
        ```
3.  **Start Application**:
    ```bash
    # Development mode
    npm run start:dev

    # Production mode
    npm run build
    npm run start:prod
    ```

## API Documentation

### Authentication

Most endpoints are protected by JWT Authentication. You must include the token in the `Authorization` header:

```text
Authorization: Bearer <your_access_token>
```

### Endpoints

#### Auth
-   **GET `/auth/google`**: Initiates Google OAuth2 login flow.
-   **GET `/auth/google/redirect`**: Google OAuth2 callback. Returns user tokens.
-   **POST `/auth/refresh`**: Refresh access tokens.
    -   **Headers**: `Authorization: Bearer <refresh_token>`

#### User
-   **GET `/me`**: Get current user profile.
    -   **Auth**: Required

#### Workouts
-   **POST `/workouts`**: Create a new workout.
    -   **Auth**: Required
    -   **Body**:
        ```json
        {
          "title": "Full Body Output",
          "description": "A comprehensive workout",
          "days": [
            {
              "title": "Day 1 - Push",
              "dayNumber": 1,
              "exercises": [
                {
                  "name": "Bench Press",
                  "sets": 3,
                  "reps": "8-12",
                  "description": "Barbell bench press"
                }
              ]
            }
          ]
        }
        ```
-   **GET `/workouts`**: List all workouts for the user.
    -   **Auth**: Required
-   **DELETE `/workouts/:id`**: Delete a workout.
    -   **Auth**: Required

#### Sessions
-   **POST `/sessions`**: Create a training session.
    -   **Auth**: Required
    -   **Body**:
        ```json
        {
          "workoutId": "uuid-string",
          "name": "Morning Session",
          "startTime": "09:00",
          "endTime": "10:00",
          "date": "2023-10-27",
          "repeat": false, // If true, repeats weekly for 4 weeks (default logic)
          "endDate": "2023-11-27" // Optional, required if repeat is true
        }
        ```
-   **GET `/sessions/workout/:workoutId`**: Get sessions for a specific workout.
    -   **Auth**: Required

#### Booking
-   **POST `/client/booking`**: Book a session.
    -   **Auth**: Required
    -   **Body**:
        ```json
        {
          "sessionId": "uuid-string",
          "date": "2023-10-27",
          "time": "09:00"
        }
        ```

#### General
-   **GET `/`**: Health check. Returns "Hello World!".

## Testing

Run unit and integration tests using Jest.

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```
