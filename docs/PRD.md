# User Personas

## 1. Super Admin

**Role Description:**  
The Super Admin is a system-level administrator with full access to all tenants and system resources. This role is responsible for the overall health and performance of the SaaS platform and acts as the ultimate authority in configuration, monitoring, and compliance enforcement. The Super Admin can view, modify, and manage data across all tenants, but must ensure tenant isolation and security policies are enforced.

**Key Responsibilities:**

- Manage tenants and users across all organizations, including onboarding new tenants and deactivating inactive ones.
- Monitor system-wide statistics, performance metrics, and audit logs to detect anomalies or potential issues.
- Update tenant subscription plans, billing configurations, and enforce usage limits according to plan tiers.
- Oversee global settings and configurations that affect all tenants, such as authentication methods, RBAC policies, and system-wide notifications.
- Handle escalations from Tenant Admins or End Users regarding technical or operational issues.

**Main Goals:**

- Ensure smooth and uninterrupted operation of the SaaS platform.
- Maintain data security, compliance, and tenant isolation at all times.
- Optimize system performance and resource allocation across tenants.

**Pain Points:**

- Managing a large number of tenants efficiently without manual overhead.
- Enforcing subscription limits and preventing overuse of resources.
- Balancing platform-wide updates without disrupting tenant operations.
- Monitoring potential security breaches or non-compliance events across multiple tenants.

---

## 2. Tenant Admin

**Role Description:**  
The Tenant Admin is responsible for managing a single organization or tenant. This role ensures that the team members within the organization have appropriate access to resources and that projects are executed efficiently. Tenant Admins act as the bridge between the Super Admin and End Users, enforcing policies at the tenant level.

**Key Responsibilities:**

- Manage users within their tenant, including creating accounts, assigning roles, and revoking access when needed.
- Create, assign, and monitor projects and tasks, ensuring deadlines are met.
- Track team activity and project progress via dashboards, reports, and analytics.
- Configure tenant-specific settings such as notification preferences, project templates, and integrations with third-party tools.
- Ensure compliance with subscription limits and organizational policies.

**Main Goals:**

- Efficiently manage their organization’s workflow and resources.
- Maintain clear visibility of all ongoing projects, tasks, and team member performance.
- Enable smooth collaboration within their organization while keeping data secure.

**Pain Points:**

- Ensuring users do not exceed subscription or resource limits.
- Managing conflicting priorities and task assignments among team members.
- Limited visibility into system-wide issues that could affect the tenant.
- Need for automation to reduce manual oversight and repetitive tasks.

---

## 3. End User

**Role Description:**  
The End User is a regular team member who interacts primarily with tasks and projects assigned to them. This role focuses on executing work efficiently and collaborating with other team members while adhering to organizational policies and limitations.

**Key Responsibilities:**

- Complete assigned tasks within deadlines and update progress regularly.
- Track project progress and provide feedback to the Tenant Admin.
- Collaborate with team members via project management tools, commenting, and notifications.
- Ensure data entered is accurate and up to date for reporting and analytics purposes.

**Main Goals:**

- Efficiently manage personal work and meet deadlines.
- Collaborate effectively with team members to achieve project goals.
- Maintain clear communication regarding task progress and challenges.

**Pain Points:**

- Limited permissions prevent access to certain project or organizational data.
- Lack of visibility into tasks assigned to other teams or tenants.
- Dependency on Tenant Admin for role changes, task reassignment, or access to additional resources.
- Potential frustration if the platform does not provide intuitive tracking or notification mechanisms.
---
---

# 2. Functional Requirements (15+)

## Auth Module

- **FR-001:** The system shall allow tenant registration with a unique subdomain.  
- **FR-002:** The system shall allow users to log in with email, password, and tenant subdomain.  
- **FR-003:** The system shall enforce JWT-based authentication for protected endpoints.  

## Tenant Module

- **FR-004:** The system shall allow super_admin to view all tenants.  
- **FR-005:** The system shall allow tenant_admin to update tenant name.  
- **FR-006:** The system shall enforce subscription limits for tenants.  

## User Module

- **FR-007:** The system shall allow tenant_admin to create users within their tenant.  
- **FR-008:** The system shall allow users to update their own profile.  
- **FR-009:** The system shall allow tenant_admin to activate/deactivate users.  

## Project Module

- **FR-010:** The system shall allow tenant_admin or project creator to create projects.  
- **FR-011:** The system shall allow updating project details by authorized users.  
- **FR-012:** The system shall allow deleting projects by authorized users.  

## Task Module

- **FR-013:** The system shall allow creating tasks under a project.  
- **FR-014:** The system shall allow updating task details and status.  
- **FR-015:** The system shall allow assigning tasks to users within the same tenant.  

## Additional Requirements

- **FR-016:** The system shall log all important actions in audit_logs.  
- **FR-017:** The system shall provide a dashboard with tenant-specific stats.  
---
---
# 3. Non-Functional Requirements (5+)

- **NFR-001 (Performance):** API response time shall be < 200ms for 90% of requests.  
- **NFR-002 (Security):** All passwords shall be hashed, JWT tokens expire in 24 hours.  
- **NFR-003 (Scalability):** The system shall support at least 100 concurrent users.  
- **NFR-004 (Availability):** The system shall target 99% uptime.  
- **NFR-005 (Usability):** The frontend shall be mobile-responsive and user-friendly.  
---
---
