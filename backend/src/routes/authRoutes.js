import express from 'express';
import { registerTenant, login, getMe } from '../controllers/authController.js'; // Import getMe
import { protect } from '../middleware/authMiddleware.js'; // Import middleware

const router = express.Router();

router.post('/register-tenant', registerTenant);
router.post('/login', login);

// Protected Route: Only accessible with a valid Token
router.get('/me', protect, getMe);

export default router;