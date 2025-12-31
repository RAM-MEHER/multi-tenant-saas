import express from 'express';
import { createProject, getProjects } from '../controllers/projectController.js';
import { createTask, getProjectTasks } from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// 1. Projects
router.post('/', protect, createProject);
router.get('/', protect, getProjects);

// 2. Tasks Nested under Projects
// POST /api/projects/:projectId/tasks
router.post('/:projectId/tasks', protect, createTask);
router.get('/:projectId/tasks', protect, getProjectTasks);

export default router;