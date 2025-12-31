import express from 'express';
import { updateTaskStatus } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// PATCH /api/tasks/:taskId/status
router.patch('/:taskId/status', protect, updateTaskStatus);

export default router;