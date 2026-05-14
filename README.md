# 🩸 RBTS Blood Management System

A full-stack web application for the **Rwanda Blood Transfusion Service (RBTS)** to manage blood donors, inventory, hospital requests, laboratory tests, and system users — with role-based access control, real-time analytics, and Docker support.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Run with Docker (Recommended)](#run-with-docker-recommended)
  - [Run Locally (Manual)](#run-locally-manual)
- [Default Credentials](#default-credentials)
- [API Endpoints](#api-endpoints)
- [Roles & Access Control](#roles--access-control)
- [Running Tests](#running-tests)
- [Docker Details](#docker-details)
- [Screenshots](#screenshots)

---

## Overview

The RBTS Blood Management System is designed to digitize and streamline blood bank operations in Rwanda. It provides a centralized platform for:

- Registering and tracking blood donors
- Managing blood unit inventory with expiry alerts
- Processing and approving hospital blood requests
- Recording laboratory test results for blood units
- Generating reports and analytics
- Managing system users with role-based access

---

## Features

| Module | Description |
|---|---|
| **Authentication** | JWT-based login/register with role-based access (Admin, Donor, Requester) |
| **Dashboard** | Real-time KPIs — total donors, available units, pending requests, critical alerts |
| **Donor Management** | Register donors with blood group, contact info, and donation history |
| **Blood Inventory** | Add/track blood units with expiry dates and stock status alerts |
| **Blood Requests** | Hospitals submit requests; admins approve or reject with notes |
| **Lab Tests** | Record HIV, Hepatitis B/C, Syphilis, Malaria test results per blood unit |
| **Reports & Analytics** | Donation trends, blood usage charts, blood group distribution, CSV export |
| **User Management** | Admin can view and manage all registered system users |
| **Activity Logs** | Track login/logout and key system events |

---

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.5** — REST API
- **Spring Security + JWT** — Authentication & authorization
- **Spring Data JPA + Hibernate** — ORM
- **PostgreSQL** — Production database
- **H2** — In-memory database for tests
- **Maven** — Build tool

### Frontend
- **React 18** — UI framework
- **Vite** — Build tool
- **React Router v6** — Client-side routing
- **Recharts** — Charts and analytics
- **Lucide React** — Icons

### Infrastructure
- **Docker & Docker Compose** — Containerization
- **Nginx** — Frontend static file serving + API reverse proxy
- **Git** — Version control

---

## Project Structure

```
Blood Management System/
├── backend/                        # Spring Boot REST API
│   ├── src/
│   │   ├── main/java/com/bloodmanagement/
│   │   │   ├── controller/         # REST controllers
│   │   │   ├── model/              # JPA entities
│   │   │   ├── repository/         # Spring Data repositories
│   │   │   └── service/            # Business logic
│   │   └── resources/
│   │       └── application.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                       # React + Vite SPA
│   ├── src/
│   │   ├── components/             # Layout, Sidebar, Topbar, ProtectedRoute
│   │   ├── context/                # AuthContext (JWT state)
│   │   └── pages/                  # All page components
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── diagrams/                       # UML diagrams
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

| Tool | Version |
|---|---|
| Docker Desktop | Latest |
| Git | Any |
| Java JDK | 17+ (for manual run) |
| Node.js | 18+ (for manual run) |
| PostgreSQL | 15+ (for manual run) |

---

### Run with Docker (Recommended)

This is the easiest way to run the full application with one command.

**1. Clone the repository**
```bash
git clone https://github.com/MBrianH/Blood-Management-System-project.git
cd Blood-Management-System-project
```

**2. Start all services**
```bash
docker-compose up --build
```

**3. Access the application**

| Service | URL |
|---|---|
| Frontend (React App) | http://localhost |
| Backend API | http://localhost:8081/api |
| PostgreSQL | localhost:5432 |

**4. Stop the application**
```bash
docker-compose down
```

To also remove the database volume:
```bash
docker-compose down -v
```

---

### Run Locally (Manual)

#### 1. Start PostgreSQL

Make sure PostgreSQL is running and create the database:
```sql
CREATE DATABASE blood_management;
```

#### 2. Run the Backend

```bash
cd backend
./mvnw spring-boot:run
```

The API will start on `http://localhost:8080`

#### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will start on `http://localhost:5173`

> **Note:** When running locally, the frontend Vite dev server proxies `/api` requests to `http://localhost:8080`. Make sure the backend is running first.

---

## Default Credentials

The system does not seed default users automatically. Register your first admin account via the Register page, then update the role to `admin` directly in the database:

```sql
UPDATE app_user SET role = 'admin' WHERE email = 'your@email.com';
```

Or use the register endpoint with role `admin`:

```json
{
  "name": "Admin User",
  "email": "admin@rbts.rw",
  "password": "Admin@2026",
  "role": "admin"
}
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

### Donors
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/donors` | List all donors |
| POST | `/api/donors` | Register a new donor |
| DELETE | `/api/donors/{id}` | Delete a donor |

### Blood Inventory
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/inventory` | List all blood units |
| GET | `/api/inventory/expiry-alerts` | Get units expiring within 7 days |
| POST | `/api/inventory` | Add a new blood unit |
| DELETE | `/api/inventory/{id}` | Delete a blood unit |

### Blood Requests
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/requests` | List all blood requests |
| POST | `/api/requests` | Submit a new request |
| PUT | `/api/requests/{id}/status` | Approve or reject a request |
| DELETE | `/api/requests/{id}` | Delete a request |

### Lab Tests
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/lab-tests` | List all lab tests |
| POST | `/api/lab-tests` | Record a new lab test |
| DELETE | `/api/lab-tests/{id}` | Delete a lab test |

### Users
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | List all users |
| DELETE | `/api/users/{id}` | Delete a user |

### Activity Logs
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activity-logs` | List all activity logs |
| POST | `/api/activity-logs` | Record an activity event |

---

## Roles & Access Control

| Role | Access |
|---|---|
| **admin** | Full access to all modules including user management |
| **donor** | Can view dashboard and their own donor profile |
| **requester** | Can submit blood requests and view request status |

Role enforcement is handled on the frontend via `ProtectedRoute` component using the JWT role claim.

---

## Running Tests

The project includes integration tests using Spring Boot Test, MockMvc, and H2 in-memory database.

```bash
cd backend
./mvnw test
```

### Test Cases Covered

| TC | Description |
|---|---|
| TC01 | Donor registration with valid details |
| TC02 | Login with correct credentials returns JWT token |
| TC03 | Login with wrong password returns 401 |
| TC04 | Login with empty fields returns 401 |
| TC05 | Donor role stored and returned correctly |
| TC06 | Requester role stored and returned correctly |
| TC07 | Donation appointment saved successfully |
| TC08 | Blood inventory unit added, stock count increases |
| TC09 | Blood units near expiry are flagged |
| TC10 | Blood request submitted and persisted |
| TC11 | Blood request status updated to Approved |
| TC12 | Blood request status updated to Rejected |
| TC13 | Lab test result recorded successfully |
| TC14 | Activity log entry created on login |
| TC15 | Duplicate email registration returns error |

---

## Docker Details

The application is fully containerized with three services:

### Services

| Container | Image | Port |
|---|---|---|
| `rbts_postgres` | postgres:15 | 5432 |
| `rbts_backend` | Custom (Maven + JRE 17 Alpine) | 8081 → 8080 |
| `rbts_frontend` | Custom (Node 20 + Nginx Alpine) | 80 |

### How it works

1. **PostgreSQL** starts first with a health check (`pg_isready`)
2. **Backend** waits for PostgreSQL to be healthy, then starts Spring Boot
3. **Frontend** (Nginx) serves the React build and proxies all `/api/` requests to the backend container

### Environment Variables (Backend)

| Variable | Default | Description |
|---|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/blood_management` | Database URL |
| `SPRING_DATASOURCE_USERNAME` | `postgres` | DB username |
| `SPRING_DATASOURCE_PASSWORD` | `admin` | DB password |
| `SPRING_JPA_HIBERNATE_DDL_AUTO` | `update` | Schema strategy |
| `JWT_SECRET` | `rbts-super-secret-key-...` | JWT signing key |
| `JWT_EXPIRATION` | `86400000` | Token expiry (ms) — 24 hours |

---

## Diagrams

UML and system diagrams are located in the `/diagrams` folder:

- Use Case Diagram
- Class Diagram
- Sequence Diagram
- Activity Diagram
- Component Diagram
- Functional Diagram

---

## License

This project was developed as part of an academic software engineering project for the Rwanda Blood Transfusion Service (RBTS).

---

*Built with ❤️ for Rwanda Blood Transfusion Service*
