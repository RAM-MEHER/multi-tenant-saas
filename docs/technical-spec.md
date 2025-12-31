# Project Structure

This document outlines the file system organization for the Multi-Tenant SaaS Platform, covering the Root, Backend, and Frontend directories.

## 🌳 Root Directory (`multi-tenant-saas/`)
The root directory acts as the orchestrator for the entire application, containing deployment configurations and documentation.

```text
saas-platform/
├── backend/                 # Backend API source code
├── frontend/                # Frontend React application
├── db_data/                 # (Generated) Persisted Docker database volume
├── .gitignore               # Git ignore rules
├── docker-compose.yml       # Main Docker orchestration file
├── README.md                # Project documentation
└── submission.json          # Test credentials for evaluation
```
## Backend Structure (backend/)
The backend is built with Node.js and Express, following a modular MVC (Model-View-Controller) architecture.

```text

backend/
├── src/
│   ├── config/              # Configuration files
│   │   └── db.js            # Database connection pool (pg)
│   ├── controllers/         # Request logic & business rules
│   │   ├── authController.js    # Login, Register, Me
│   │   ├── projectController.js # CRUD for Projects
│   │   ├── taskController.js    # CRUD for Tasks
│   │   └── tenantController.js  # Tenant management
│   ├── middleware/          # Express middleware
│   │   ├── authMiddleware.js    # JWT verification & Tenant ID extraction
│   │   ├── roleMiddleware.js    # RBAC (Super Admin vs Tenant Admin)
│   │   └── errorMiddleware.js   # Global error handling
│   ├── routes/              # API Route definitions
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── taskRoutes.js
│   │   └── tenantRoutes.js
│   ├── utils/               # Helper utility functions
│   │   └── jwtUtils.js          # Token generation
│   └── server.js            # Entry point for the Express app
├── database/                # Database scripts
│   ├── migrations/          # SQL files for creating tables
│   │   ├── 001_create_tenants.sql
│   │   └── ...
│   └── seeds/               # Initial data population
│       └── seed_data.sql    # Default Super Admin & Demo Tenant
├── .env.example             # Template for environment variables
├── Dockerfile               # Docker build instructions for Backend
└── package.json             # Dependencies and scripts
```
### Key Folder Descriptions (Backend)
- src/controllers/: Contains the core logic for endpoints. It handles requests from routes, interacts with the database, and sends responses.

- src/middleware/: Functions that run before the controller. Crucial for security (validating JWTs) and multi-tenancy (injecting tenant_id into requests).

- src/routes/: Defines the API endpoints (e.g., POST /api/auth/login) and maps them to specific controllers.

- database/: Stores raw SQL files used to initialize the database structure (migrations) and populate it with test data (seeds) automatically on startup.




# Development Setup Guide

## Prerequisites

Before setting up the project, ensure the following tools and versions are installed on your system:

- **Node.js:** Version 18.x or higher (required for backend and frontend builds).  
- **Express.js:** Backend framework (installed via npm).  
- **React.js:** Frontend framework (installed via npm).  
- **Git:** Version control for cloning the repository and managing code.  
- **Docker:** For containerization of backend, frontend, and database services.  
- **Docker Compose:** To orchestrate multiple services easily.  
- **Postman / Insomnia:** For testing API endpoints.  
- **VS Code / WebStorm:** IDE with Node.js and React support.

---

## Environment Variables

Create a `.env` file in the root directory of the project with the following variables:

```env
# Backend
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
