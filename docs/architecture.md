# Step 1.2: System Architecture Design

## Task 1.2.1: Architecture Document

**File Location:** `docs/architecture.md`  

---

## 1. System Architecture Diagram

**Description:**  
High-level architecture diagram showing the following components:

- **Client (Browser)**: Accesses the frontend application.
- **Frontend Application**: Handles UI rendering, API calls, routing, and role-based UI logic.
- **Backend API Server**: Handles authentication, authorization, business logic, tenant isolation.
- **Database**: Stores persistent data like tenants, users, projects, tasks, and audit logs.
- **Authentication Flow**: JWT-based authentication; tokens include `userId`, `tenantId`, and `role`.

**Diagram Placeholder:**  
Save diagram as: `docs/images/system-architecture.png`  

---
---

---

## 2. Database Schema Design

**Description:**  
Entity Relationship Diagram (ERD) showing all tables and relationships, highlighting foreign keys, indexes, and tenant isolation (`tenant_id` columns).

**Tables & Relationships:**

- **tenants**: 
  - Columns: `id` (PK), `name`, `subdomain`, `status`, `subscription_plan`, `max_users`, `max_projects`, `created_at`, `updated_at`  

- **users**: 
  - Columns: `id` (PK), `tenant_id` (FK → tenants.id), `email`, `password_hash`, `full_name`, `role`, `is_active`, `created_at`, `updated_at`  

- **projects**: 
  - Columns: `id` (PK), `tenant_id` (FK → tenants.id), `name`, `description`, `status`, `created_by` (FK → users.id), `created_at`, `updated_at`  

- **tasks**: 
  - Columns: `id` (PK), `project_id` (FK → projects.id), `tenant_id` (FK → tenants.id), `title`, `description`, `status`, `priority`, `assigned_to` (FK → users.id), `due_date`, `created_at`, `updated_at`  

- **audit_logs**: 
  - Columns: `id` (PK), `tenant_id` (FK → tenants.id), `user_id` (FK → users.id), `action`, `entity_type`, `entity_id`, `ip_address`, `created_at`  
  
**Relationships:**  

- One Tenant → Many Users  
- One Tenant → Many Projects  
- One Project → Many Tasks  
- Users → Tasks (assigned_to)  
- Audit logs → Tenant & User  

**Diagram Placeholder:**  
Save ERD as: `docs/images/database-erd.png`  

---
---

## 3. API Architecture

**Modules and Endpoints:**  

### Auth
| Endpoint | Method | Auth Required | Role Required | Description |
|----------|--------|---------------|---------------|-------------|
| /auth/register-tenant | POST | No | None | Register a new tenant |
| /auth/login | POST | No | None | User login |
| /auth/logout | POST | Yes | Any | User logout |
| /auth/current-user | GET | Yes | Any | Get logged-in user info |

### Tenants
| Endpoint | Method | Auth Required | Role Required | Description |
|----------|--------|---------------|---------------|-------------|
| /tenants | GET | Yes | Admin, SuperAdmin | List all tenants |
| /tenants/:id | GET | Yes | Admin, SuperAdmin | Get tenant details |
| /tenants/:id | PUT | Yes | SuperAdmin | Update tenant info |

### Users
| Endpoint | Method | Auth Required | Role Required | Description |
|----------|--------|---------------|---------------|-------------|
| /users | POST | Yes | Admin | Add user to tenant |
| /users | GET | Yes | Admin | List users in tenant |
| /users/:id | PUT | Yes | Admin | Update user info |
| /users/:id | DELETE | Yes | Admin | Delete user |

### Projects
| Endpoint | Method | Auth Required | Role Required | Description |
|----------|--------|---------------|---------------|-------------|
| /projects | POST | Yes | Admin, User | Create a project |
| /projects | GET | Yes | Admin, User | List projects |
| /projects/:id | PUT | Yes | Admin, User | Update project |
| /projects/:id | DELETE | Yes | Admin | Delete project |

### Tasks
| Endpoint | Method | Auth Required | Role Required | Description |
|----------|--------|---------------|---------------|-------------|
| /tasks | POST | Yes | Admin, User | Create task |
| /tasks | GET | Yes | Admin, User | List tasks |
| /tasks/:id | PUT | Yes | Admin, User | Update task |
| /tasks/:id/status | PATCH | Yes | Admin, User | Update task status |
| /tasks/:id | DELETE | Yes | Admin | Delete task |

---

**Notes:**  

- Authentication is required for most endpoints (except register & login).  
- Role-Based Access Control (RBAC) enforced on endpoints.  
- Tenant isolation enforced using `tenant_id` in all tables and queries.  
- Diagrams should be added in `docs/images/` as PNG files.

---
---