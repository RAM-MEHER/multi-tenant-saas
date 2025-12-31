-- 1. Create a Super Admin (No Tenant ID)
INSERT INTO users (id, tenant_id, email, password_hash, full_name, role)
VALUES (
    gen_random_uuid(), 
    NULL, 
    'superadmin@system.com', 
    '$2b$10$EpWa/3e5.a/7e2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1', -- Password: password123
    'Super Admin', 
    'super_admin'
)
ON CONFLICT (email) DO NOTHING;

-- 2. Create a Demo Tenant
INSERT INTO tenants (id, name, subdomain, status, subscription_plan)
VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', -- Hardcoded ID
    'Demo Company', 
    'demo', 
    'active', 
    'pro'
)
ON CONFLICT (subdomain) DO NOTHING;

-- 3. Create a Tenant Admin for Demo Company
INSERT INTO users (tenant_id, email, password_hash, full_name, role)
VALUES (
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', -- Matches the ID above
    'admin@demo.com', 
    '$2b$10$EpWa/3e5.a/7e2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1', -- Password: password123
    'Demo Admin', 
    'tenant_admin'
)
ON CONFLICT (email) DO NOTHING;