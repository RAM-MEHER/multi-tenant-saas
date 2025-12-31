import express from 'express';
import { addUser, getTenantUsers } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Routes for /api/tenants

// API 8: Add User (Only Tenant Admin)
router.post('/:tenantId/users', protect, authorize('tenant_admin', 'super_admin'), addUser);

// API 9: List Users (Any user in the tenant)
router.get('/:tenantId/users', protect, getTenantUsers);

export default router;