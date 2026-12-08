# Academic ERP – Course Management System

A full-stack Academic ERP application developed as part of the **Enterprise Software Development (ESD) Mini Project – Use Case 2.3: Course Update/Delete**.

The application provides a centralized platform for managing academic courses, with Google OAuth 2.0 authentication and Role-Based Access Control (RBAC) for administrators and normal users.

---

## 1. Project Overview

The Academic ERP Course Management System allows authorized administrators to create, view, update and delete academic courses.

Normal users can view, search and filter available courses but cannot modify course information.

The application is developed using:

- **Frontend:** React, TypeScript and Vite
- **Backend:** Java 21 and Spring Boot
- **Database:** PostgreSQL
- **ORM:** Spring Data JPA and Hibernate
- **Authentication:** Google OAuth 2.0
- **Security:** Spring Security

The system follows a three-layer application architecture consisting of the Presentation Layer, Application Layer and Database Layer.

---

## 2. Features

### Authentication and Authorization

- Google OAuth 2.0 authentication.
- Role-Based Access Control (RBAC).
- Two application roles:
  - **Admin:** Full course management permissions.
  - **Normal User:** Read-only course access.
- Spring Security session-based authentication.
- CSRF protection for state-changing requests.
- Logout confirmation popup.
- Secure POST-based logout with CSRF token validation.
- Backend-enforced role permissions.

### Course Management

- Create new academic courses.
- View all available courses.
- Retrieve individual courses.
- Update existing course information.
- Delete courses with confirmation.
- Search courses by course code or course name.
- Filter courses by academic year and term.
- Manage course prerequisite relationships.
- Maintain prerequisite relationship integrity during course deletion.

### Dashboard

- Academic ERP dashboard.
- Course statistics.
- Academic year and term statistics.
- Role-specific interface.
- Responsive user interface.
- Admin-only course management controls.

### User Interface

- Responsive Google sign-in page.
- Desktop, tablet and mobile layouts.
- Google sign-in integration.
- Logout confirmation popup.
- Dashboard with role-specific controls.

### Backend

- RESTful APIs using Spring Boot.
- PostgreSQL database integration.
- Spring Data JPA repositories.
- Hibernate ORM.
- Input validation.
- Centralized exception handling.
- Appropriate HTTP status codes.
- Transactional database operations where required.
- Course prerequisite relationship cleanup during deletion.

---

## 3. Technology Stack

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

---

## 4. Application Architecture

The application follows a three-layer architecture.

### 4.1 Presentation Layer

**Technology:** React and TypeScript

Responsibilities:

- Provides the user interface.
- Displays the course management dashboard.
- Handles user interactions.
- Provides course creation, update and deletion interfaces.
- Communicates with backend REST APIs through Axios.
- Displays role-specific controls.

### 4.2 Application Layer

**Technology:** Java and Spring Boot

Responsibilities:

- Exposes RESTful API endpoints.
- Implements course management business logic.
- Processes incoming requests.
- Performs input validation.
- Handles authentication and authorization.
- Communicates with PostgreSQL through Spring Data JPA repositories.
- Handles application exceptions.

### 4.3 Database Layer

**Technology:** PostgreSQL

Responsibilities:

- Stores academic course information.
- Maintains course prerequisite relationships.
- Enforces relational data integrity.
- Provides persistent storage for application data.

### Architecture Flow

```text
             USER
              |
              v
      REACT FRONTEND
       (TypeScript)
              |
              | REST APIs
              | Axios
              v
      SPRING BOOT BACKEND
              |
       SPRING SECURITY
       Google OAuth / RBAC
              |
              v
       SERVICE LAYER
        Business Logic
              |
              v
      REPOSITORY LAYER
     Spring Data JPA
              |
              v
         HIBERNATE
             ORM
              |
              v
        POSTGRESQL
        DATABASE
```

---

## 5. Database Design

The application uses PostgreSQL as its relational database management system.

**Database name:** `course_management`

**ORM:** Hibernate through Spring Data JPA.

The database design supports course information management and prerequisite relationships between courses.

### 5.1 Database Tables

The documented database design includes the following tables:

| Table | Description |
|---|---|
| `course` | Stores academic course information. |
| `course_prerequisite` | Stores prerequisite relationships between courses. |

### 5.2 Course Table

The `course` table stores the main academic course information.

Its primary key is `course_id`, which uniquely identifies each course.

The course information includes attributes such as course code, course name, academic year and term, as implemented in the application.

### 5.3 Course Prerequisite Table

The `course_prerequisite` table maintains prerequisite relationships between courses.

It connects course records using foreign-key references to the `course` table.

The relationship is self-referential because both the course and its prerequisite are records from the same course table.

Conceptually:

```text
                 COURSE
                    |
          ---------------------
          |                   |
          v                   v
     COURSE_ID         PREREQUISITE
          |                   |
          ---------+----------
                   |
                   v
          COURSE_PREREQUISITE
```

A course can have multiple prerequisites, and a course can act as a prerequisite for multiple other courses.

### 5.4 Primary Keys and Foreign Keys

- `course.course_id` identifies each course.
- The prerequisite relationship references course records through foreign keys.
- The prerequisite table maintains the association between the two course records.
- Relational constraints help maintain database integrity.

### 5.5 Entity Relationship Diagram

The ER diagram represents the relationship between the course and course prerequisite tables.

Add the ER diagram to the repository under:

`docs/database/er-diagram.png`

Display it here:

![Course Management ER Diagram](docs/database/er-diagram.png)

### 5.6 Database Design Considerations

- A generated course identifier is used as the stable primary key.
- Course prerequisite relationships use course identifiers rather than course codes.
- Updating a course code therefore does not change the identity of the course.
- Prerequisite relationships are maintained separately from the main course information.
- Related prerequisite records are cleaned up when a course is deleted.

---

## 6. JPA Entity Design

The backend uses Java Persistence API (JPA) through Hibernate to map Java objects to PostgreSQL database tables.

The entity classes represent the database structure and define how application data is persisted.

### 6.1 Course Entity

**File:** `entity/Course.java`

Responsibilities:

- Represents the course database table.
- Defines the course primary key.
- Maps course information to database columns.
- Represents course-related prerequisite associations.
- Provides the entity model used by the service and repository layers.

### 6.2 Course Prerequisite Entity

**File:** `entity/CoursePrerequisite.java`

Responsibilities:

- Represents the course prerequisite relationship.
- Maintains the association between a course and its prerequisite.
- Uses course references to establish relational mappings.
- Supports prerequisite persistence and cleanup operations.

### 6.3 JPA and Hibernate

JPA and Hibernate provide object-relational mapping between Java entities and PostgreSQL tables.

The persistence flow is:

```text
Java Entity
    |
    v
JPA Mapping
    |
    v
Hibernate ORM
    |
    v
SQL Operations
    |
    v
PostgreSQL
```

Benefits:

- Reduces manual SQL operations.
- Provides entity-based database interaction.
- Supports relational mapping.
- Simplifies persistence and retrieval.
- Supports transaction management.

---

## 7. Repository Layer

The repository layer is responsible for database access.

The project uses Spring Data JPA repositories to perform persistence operations without requiring repetitive database access code.

### 7.1 CourseRepository

**File:** `repository/CourseRepository.java`

Responsibilities:

- Save course records.
- Retrieve all courses.
- Retrieve a course by its identifier.
- Search courses using supported repository queries.
- Check course existence.
- Update existing course records.
- Delete course records.

### 7.2 CoursePrerequisiteRepository

**File:** `repository/CoursePrerequisiteRepository.java`

Responsibilities:

- Persist prerequisite relationships.
- Retrieve prerequisite associations.
- Delete prerequisite relationships associated with a course.
- Support relationship cleanup before course deletion.

### 7.3 Repository Architecture

```text
        CourseService
              |
              v
      CourseRepository
              |
              v
   CoursePrerequisiteRepository
              |
              v
       Spring Data JPA
              |
              v
          Hibernate
              |
              v
         PostgreSQL
```

The service layer uses repository interfaces to perform database operations.

This separation keeps business logic independent of database access implementation.

---

## 8. Course Deletion and Referential Integrity

One important database consideration is maintaining prerequisite relationship integrity during course deletion.

A course may be referenced as a prerequisite by other courses. Deleting a course without cleaning up its associated prerequisite relationships can cause foreign-key constraint violations.

The application therefore performs prerequisite relationship cleanup before deleting the course.

Conceptually, the operation is:

1. Identify prerequisite relationships associated with the course.
2. Remove relationships where the course is the main course.
3. Remove relationships where the course is the prerequisite.
4. Delete the course record.
5. Commit the database transaction.

This approach prevents orphaned prerequisite relationships and maintains database consistency.

---

## 9. Project Structure

```text
Project_2.3_course_management/
|
|-- backend/
|   |
|   |-- course-management/
|       |
|       |-- src/
|       |   |
|       |   |-- main/
|       |       |
|       |       |-- java/com/esd/course_management/
|       |       |   |
|       |       |   |-- controller/
|       |       |   |-- entity/
|       |       |   |-- repository/
|       |       |   |-- service/
|       |       |   |-- security/
|       |       |
|       |       |-- resources/
|       |           |-- application.properties
|       |
|       |-- .env.example
|       |-- pom.xml
|
|-- frontend/
|   |
|   |-- src/
|   |   |
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- types/
|   |   |-- App.tsx
|   |   |-- App.css
|   |
|   |-- package.json
|   |-- vite.config.ts
|
|-- docs/
|   |
|   |-- database/
|       |-- er-diagram.png
|       |-- database-schema.png
|       |-- persistence-architecture.png
|
|-- README.md
```

---

## 10. Prerequisites

Install the following software before running the application:

- Java Development Kit (JDK) 21.
- Apache Maven.
- Node.js and npm.
- PostgreSQL.
- Git.
- Google account for OAuth authentication.

---

## 11. Download and Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/suchi-vadgama/ESD.git
```

Navigate to the project:

```bash
cd ESD/Project_2.3_course_management
```

### Step 2: Create the PostgreSQL Database

Open PostgreSQL and execute:

```sql
CREATE DATABASE course_management;
```

### Step 3: Configure Backend Environment Variables

Navigate to:

```bash
cd backend/course-management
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

Replace the placeholder values with your actual database and Google OAuth credentials.

**Security note:** Never commit your actual `.env` file or expose your Google OAuth client secret.

### Step 4: Configure Google OAuth

Create a Google OAuth 2.0 Web Application client in Google Cloud Console.

Configure the authorized redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

Configure the Admin and Normal User email addresses in the backend's `GoogleOidcUserService.java`.

Only the configured, verified Google accounts should receive application roles.

### Step 5: Run the Spring Boot Backend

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

### Step 6: Run the React Frontend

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

---

## 12. Application Usage

### Admin

1. Open the React application.
2. Select **Sign in with Google**.
3. Log in using the configured Admin Google account.
4. Access the Course Management dashboard.
5. Create, view, update and delete courses.
6. Search and filter courses.
7. Log out using the dashboard logout control.

### Normal User

1. Open the React application.
2. Select **Sign in with Google**.
3. Log in using the configured Normal User Google account.
4. View available courses.
5. Search and filter courses.

Normal users cannot create, update or delete courses.

These permissions are enforced by Spring Security on the backend, not just by hiding frontend controls.

---

## 13. REST API Endpoints

**Backend Base URL:**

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
| POST | `/logout` | Log out the current session | Authenticated |

All state-changing requests must follow the CSRF protection requirements configured in Spring Security.

---

## 14. Security Implementation

The application implements multiple security mechanisms.

### Google OAuth 2.0

- Google handles user authentication.
- Spring Security OAuth2 Login processes the authentication response.
- The application uses the configured OIDC user service to load user information.

### Role-Based Access Control

Two application roles are supported:

**ADMIN**
- Create courses.
- View courses.
- Update courses.
- Delete courses.

**USER**
- View courses.
- Search courses.
- Filter courses.

### CSRF Protection

CSRF protection remains enabled through Spring Security.

The application uses `CookieCsrfTokenRepository` to manage the CSRF token.

The React frontend obtains the token through:

```text
GET /api/csrf
```

For logout, the frontend sends:

```text
POST /logout
```

with the CSRF token in the `X-XSRF-TOKEN` request header.

### Logout Flow

1. User clicks Logout.
2. A confirmation popup appears.
3. Selecting Cancel keeps the session active.
4. Selecting OK obtains the CSRF token.
5. The frontend sends a POST logout request.
6. Spring Security invalidates the session.
7. The frontend returns to the React sign-in page.

### Additional Security

- Backend-enforced role permissions.
- Environment-based credential configuration.
- Input validation.
- Centralized exception handling.
- Session-based authentication.

Frontend role-based controls improve usability, while the backend remains responsible for enforcing access permissions.

---

## 15. Testing

The application should be tested for the following scenarios:

### Authentication Testing

- Successful Google authentication.
- Admin role assignment.
- Normal User role assignment.
- Unauthenticated access restrictions.
- Logout confirmation.
- Successful logout and session termination.

### Course Management Testing

- Create a course as Admin.
- Retrieve all courses.
- Retrieve an individual course.
- Update course information.
- Partially update course information.
- Delete a course.
- Verify that Normal User cannot modify courses.

### Database Testing

- Verify course persistence.
- Verify course retrieval.
- Verify prerequisite relationships.
- Verify prerequisite cleanup during course deletion.
- Verify database consistency after updates and deletions.

### Security Testing

- Verify Admin-only endpoints.
- Verify read-only access for Normal User.
- Verify CSRF-protected state-changing requests.
- Verify unauthenticated requests are restricted.

---

## 16. Screenshots

Application screenshots can be added in this section.

Suggested screenshots:

1. Responsive Google Login Page – Desktop.
```markdown
![Google login page](images/Login%20Page.png)
```
```markdown
![Google Sign In](images/Google%20Sign%20IN.png)
```
2. Logout Confirmation Popup.
```markdown
![Logout Confirmation](images/Confirm%20logout.png)
```
3. Admin Dashboard.
```markdown
![Admin Dashboard](images/Admin%20Course%20Management%20Dashboard.png)
```
4. Normal User Dashboard.
```markdown
![Normal User Dashboard](images/Normal%20user%20Dashboard.png)
```
5. Add Course Form.
```markdown
![Add Course Form](images/Add%20Courses%20Form.png)
```
6. Edit Course Form.
```markdown
![Edit Course Form](images/Edit%20Course%20Form.png)
```
7. Database ER Diagram.
```markdown
![ER Diagram](images/ER%20diagram.png)
```

---

## 17. Future Improvements

- Improved dashboard analytics.
- Advanced course filtering.
- Enhanced course prerequisite management interface.
- Additional academic ERP modules.
- Automated backend and frontend testing.
- Further accessibility improvements.

---

## 18. Author

Developed as part of the **Enterprise Software Development Mini Project**.

**Project:** Academic ERP – Course Management System

**Use Case:** 2.3 – Course Update/Delete

This project is developed for academic and educational purposes.
