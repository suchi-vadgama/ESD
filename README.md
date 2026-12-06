# Academic ERP – Course Management System

A full-stack Academic ERP application developed as part of the Enterprise Software Development (ESD) Mini Project.

The application provides a centralized interface for managing academic courses, with Google OAuth authentication and Role-Based Access Control (RBAC) for administrators and normal users.

## Project Overview

The Course Management System allows authorized administrators to create, view, update, and delete academic courses. Normal users can view and search available courses but cannot modify course information.

The application uses React with TypeScript for the frontend, Spring Boot for the backend, and PostgreSQL for database management.

## Features

### Authentication and Authorization
- Google OAuth 2.0 authentication.
- Role-Based Access Control (RBAC).
- Two application roles:
  - **Admin:** Full course management permissions.
  - **Normal User:** Read-only course access.
- Spring Security session-based authentication.
- CSRF protection for state-changing requests.

### Course Management
- Create new academic courses.
- View all available courses.
- Update existing course information.
- Delete courses with confirmation.
- Search courses by course code or course name.
- Filter courses by academic year and term.

### Dashboard
- Professional Academic ERP dashboard.
- Course statistics.
- Academic year and term statistics.
- Role-specific interface.
- Responsive layout.
- Admin-only course management controls.

### Backend
- RESTful APIs using Spring Boot.
- PostgreSQL database integration.
- Input validation.
- Centralized exception handling.
- Appropriate HTTP status codes.
- Course prerequisite relationship cleanup during deletion.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Java 21, Spring Boot |
| Security | Spring Security, Google OAuth 2.0 |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| API Communication | Axios, REST APIs |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## Application Architecture

The application follows a three-layer architecture:

1. **Presentation Layer:** React and TypeScript provide the user interface.
2. **Application Layer:** Spring Boot handles business logic, REST APIs, authentication, and authorization.
3. **Database Layer:** PostgreSQL stores course information and prerequisite relationships.

React communicates with Spring Boot through REST APIs. Spring Security handles authentication and authorization before requests reach the application.

## Project Structure

```text
Project_2.3_course_management/
│
├── backend/
│   └── course-management/
│       ├── src/
│       │   └── main/
│       │       ├── java/com/esd/course_management/
│       │       │   ├── controller/
│       │       │   ├── entity/
│       │       │   ├── repository/
│       │       │   ├── service/
│       │       │   └── security/
│       │       └── resources/
│       │           └── application.properties
│       │
│       ├── .env
│       └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── types/
    │   ├── App.tsx
    │   └── App.css
    │
    ├── package.json
    └── vite.config.ts
```

## Prerequisites

Install the following software before running the application:

- Java Development Kit (JDK) 21.
- Apache Maven.
- Node.js and npm.
- PostgreSQL.
- Git.
- Google account for OAuth authentication.

## Download and Installation

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project:

```bash
cd ESD/Project_2.3_course_management
```

### 2. Create the PostgreSQL database

Open PostgreSQL and execute:

```sql
CREATE DATABASE course_management;
```

### 3. Configure backend environment variables

Navigate to:

```text
backend/course-management/
```

Create a `.env` file beside `pom.xml`.

Add the following configuration:

```env
DB_URL=jdbc:postgresql://localhost:5432/course_management
DB_USERNAME=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD

GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
```

Replace the placeholder values with your own credentials.

**Security note:** Never commit your actual `.env` file or expose your Google OAuth client secret.

### 4. Configure Google OAuth

Create a Google OAuth 2.0 Web Application client in Google Cloud Console.

Configure the authorized redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

Configure the Admin and Normal User email addresses in the backend's `GoogleOidcUserService.java`.

Only the configured, verified Google accounts should receive application roles.

### 5. Run the Spring Boot backend

Open a terminal:

```bash
cd backend/course-management
```

Run:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 6. Run the React frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

The frontend uses the Vite development proxy to communicate with the Spring Boot backend.

## Application Usage

### Admin

1. Open the React application.
2. Select Sign in with Google.
3. Log in using the configured Admin Google account.
4. Access the Course Management dashboard.
5. Create, view, update, and delete courses.
6. Search and filter courses.

### Normal User

1. Open the React application.
2. Select Sign in with Google.
3. Log in using the configured Normal User Google account.
4. View available courses.
5. Search and filter courses.

Normal Users cannot create, update, or delete courses. These permissions are enforced by Spring Security on the backend.

## REST API Endpoints

Base URL:

```text
http://localhost:8080
```

| HTTP Method | Endpoint | Description | Permission |
|---|---|---|---|
| GET | `/api/me` | Get logged-in user information | Authenticated |
| GET | `/api/courses` | Retrieve all courses | Admin, User |
| GET | `/api/courses/{id}` | Retrieve course by ID | Admin, User |
| POST | `/api/courses` | Create a course | Admin |
| PUT | `/api/courses/{id}` | Update a course | Admin |
| PATCH | `/api/courses/{id}` | Partially update a course | Admin |
| DELETE | `/api/courses/{id}` | Delete a course | Admin |
| GET | `/api/csrf` | Retrieve CSRF token | Authenticated |

## Security

The application implements:

- Google OAuth 2.0 login.
- Verified email-based role assignment.
- Spring Security authorization rules.
- CSRF protection for state-changing operations.
- Backend-enforced role permissions.
- Environment-based credential configuration.
- Validation and exception handling.

Frontend role-based controls improve the user experience, while the backend remains responsible for enforcing access permissions.

## Demonstration Video

A demonstration video covering the following features will be added:

- Application overview.
- Google OAuth login.
- Admin dashboard.
- Normal User dashboard.
- Course creation.
- Course updating.
- Course deletion.
- Search and filtering.
- Role-Based Access Control.

**Video:** Coming soon.

## Screenshots

Application screenshots will be added here.

Suggested screenshots:

- Login page.
- Admin dashboard.
- Normal User dashboard.
- Course management table.
- Add Course form.
- Edit Course form.

## Future Improvements

- Improved dashboard analytics.
- Advanced course filtering.
- Course prerequisite management interface.
- Additional academic ERP modules.
- Automated backend and frontend testing.

## Author

Developed as part of the Enterprise Software Development Mini Project.

**Project:** Academic ERP – Course Management System

**Branch:** Project 2.3 – Course Update/Delete

---

*This project is developed for academic and educational purposes.*