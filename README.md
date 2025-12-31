# Multi-Tenant SaaS Platform (Project & Task Management)

## 📖 Project Description
A production-ready, multi-tenant SaaS application designed for organizations to manage teams, projects, and tasks efficiently. The platform ensures strict data isolation between tenants using a **Shared Database, Shared Schema** architecture. It features Role-Based Access Control (RBAC), subscription-based resource limits, and a fully Dockerized deployment pipeline.

**Target Audience:** Small to medium-sized businesses (SMBs) looking for an isolated, secure project management workspace.

---

## 🚀 Features
1.  **Multi-Tenancy:** Complete data isolation for every organization using `tenant_id` row-level security.
2.  **Secure Authentication:** JWT-based stateless authentication with secure password hashing (Bcrypt).
3.  **Role-Based Access Control (RBAC):** Three distinct roles:
    * **Super Admin:** Manages the entire platform.
    * **Tenant Admin:** Manages their specific organization and users.
    * **User:** Can only view assigned projects and tasks.
4.  **Project Management:** Create, update, and delete projects with subscription limit enforcement.
5.  **Task Management:** Kanban-style task tracking with status updates (Todo, In Progress, Done).
6.  **Subscription Plans:** Enforced limits on the number of users and projects per plan (Free, Pro, Enterprise).
7.  **Automated Onboarding:** Self-service registration flow that automatically provisions a new tenant.
8.  **Dockerized Deployment:** One-command setup for Database, Backend, and Frontend using Docker Compose.
9.  **Audit Logging:** Tracks critical security actions (e.g., user creation, project deletion).

---

## 🛠️ Technology Stack

### Frontend
* **Framework:** React.js (v18)
* **Build Tool:** Vite (v5)
* **Styling:** Tailwind CSS (v3)
* **Routing:** React Router DOM (v6)
* **State Management:** React Context API

### Backend
* **Runtime:** Node.js (v18)
* **Framework:** Express.js (v4)
* **ORM/Query Builder:** Native `pg` library (node-postgres)
* **Authentication:** JSON Web Token (JWT) & Bcrypt

### Database
* **Database:** PostgreSQL (v15)
* **Strategy:** Shared Database, Shared Schema (Tenant ID column)

### DevOps
* **Containerization:** Docker & Docker Compose
* **Web Server:** Nginx (Alpine)

---

## 🏗️ Architecture Overview

The application utilizes a **Shared Database, Shared Schema** architecture to maximize resource efficiency while maintaining logical isolation.

* **Request Flow:** Client -> Nginx (Reverse Proxy) -> Express API -> PostgreSQL.
* **Isolation:** Every table (except `tenants`) contains a `tenant_id` column.
* **Middleware:** A custom `authMiddleware` extracts the `tenant_id` from the JWT and injects it into every database query, preventing cross-tenant data leaks.

![Architecture Diagram](docs/images/system-architecture.jpeg)
*(Note: Replace the link above with your actual architecture diagram image)*

---

## 📦 Installation & Setup

### Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
* Git installed.

### Option 1: Docker Setup (Recommended)
This is the fastest way to run the application. It handles Migrations, Seeding, Backend, and Frontend automatically.

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/RAM-MEHER/saas-platform.git](https://github.com/RAM-MEHER/saas-platform.git)
    cd saas-platform
    ```

2.  **Start the Application**
    ```bash
    docker-compose up -d --build
    ```

3.  **Access the App**
    * **Frontend:** [http://localhost:3000](http://localhost:3000)
    * **Backend Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

4.  **Stop the Application**
    ```bash
    docker-compose down
    ```

### Option 2: Local Setup (Manual)
If you wish to run without Docker, follow these steps.

**1. Database Setup**
* Install PostgreSQL locally.
* Create a database named `saas_db`.
* Run the SQL scripts in `backend/database/migrations` in order.
* Run the seed file `backend/database/seeds/seed_data.sql`.

**2. Backend Setup**
```bash
cd backend
npm install
```
---

# Create a .env file (see Environment Variables section)
npm start

## 🔑 Environment Variables
| Variable | Purpose |
| :--- | :--- |
| `DB_HOST` | Database hostname (Service name: `database`) |
| `DB_PORT` | Database port (5432) |
| `DB_NAME` | Database name (`saas_db`) |
| `DB_USER` | Database user (`postgres`) |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | Secret key for signing tokens |
| `FRONTEND_URL`| Allowed Origin for CORS (`http://frontend:3000`) |

## 📡 API Documentation
See detailed documentation in [docs/API.md](./docs/API.md).