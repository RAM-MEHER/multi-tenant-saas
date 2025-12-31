# API Documentation

## Authentication
### Register Tenant
* **Endpoint:** `POST /api/auth/register-tenant`
* **Body:** `{ "tenantName": "Acme", "subdomain": "acme", "adminEmail": "admin@acme.com", "adminPassword": "123", "adminFullName": "Admin" }`
* **Response:** `{ "success": true, "message": "Tenant registered successfully" }`

### Login
* **Endpoint:** `POST /api/auth/login`
* **Body:** `{ "email": "admin@acme.com", "password": "123", "tenantSubdomain": "acme" }`
* **Response:** `{ "success": true, "token": "eyJhbGci...", "user": { ... } }`

### Get Current User
* **Endpoint:** `GET /api/auth/me`
* **Headers:** `Authorization: Bearer <token>`
* **Response:** `{ "success": true, "user": { ... } }`

## Projects
### Get All Projects
* **Endpoint:** `GET /api/projects`
* **Headers:** `Authorization: Bearer <token>`
* **Response:** `{ "success": true, "projects": [ ... ] }`

### Create Project
* **Endpoint:** `POST /api/projects`
* **Headers:** `Authorization: Bearer <token>`
* **Body:** `{ "name": "New Website", "description": "Redesign" }`
* **Response:** `{ "success": true, "project": { ... } }`

## Tasks
### Get Tasks for Project
* **Endpoint:** `GET /api/projects/:projectId/tasks`
* **Headers:** `Authorization: Bearer <token>`
* **Response:** `{ "success": true, "tasks": [ ... ] }`

### Create Task
* **Endpoint:** `POST /api/projects/:projectId/tasks`
* **Headers:** `Authorization: Bearer <token>`
* **Body:** `{ "title": "Fix Header", "status": "Todo", "assignedTo": "uuid" }`
* **Response:** `{ "success": true, "task": { ... } }`

### Update Task Status
* **Endpoint:** `PATCH /api/tasks/:taskId/status`
* **Headers:** `Authorization: Bearer <token>`
* **Body:** `{ "status": "In Progress" }`
* **Response:** `{ "success": true, "task": { ... } }`

## Users (Tenant Admin Only)
### List Users
* **Endpoint:** `GET /api/tenants/:tenantId/users`
* **Headers:** `Authorization: Bearer <token>`

### Add User
* **Endpoint:** `POST /api/tenants/:tenantId/users`
* **Headers:** `Authorization: Bearer <token>`
* **Body:** `{ "email": "emp@acme.com", "password": "123", "fullName": "Employee", "role": "user" }`