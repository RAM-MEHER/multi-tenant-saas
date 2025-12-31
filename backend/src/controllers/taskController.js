import pool from '../config/db.js';

// API 16: Create Task
export const createTask = async (req, res) => {
  const { projectId } = req.params;
  const { title, description, assignedTo, priority, dueDate } = req.body;
  const { tenantId } = req.user;

  try {
    // 1. Verify Project belongs to Tenant
    const projectCheck = await pool.query(
      'SELECT id FROM projects WHERE id = $1 AND tenant_id = $2',
      [projectId, tenantId]
    );

    if (projectCheck.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // 2. Create Task
    // Note: We explicitly save tenant_id for faster queries later
    const newTask = await pool.query(
      `INSERT INTO tasks (project_id, tenant_id, title, description, assigned_to, priority, due_date) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [projectId, tenantId, title, description, assignedTo, priority || 'medium', dueDate]
    );

    res.status(201).json({
      success: true,
      data: newTask.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// API 17: List Tasks for a Project
export const getProjectTasks = async (req, res) => {
  const { projectId } = req.params;
  const { tenantId } = req.user;

  try {
    // Verify project access implicitly by adding tenant_id to WHERE clause
    const tasks = await pool.query(
      `SELECT t.*, u.full_name as assigned_user_name 
       FROM tasks t
       LEFT JOIN users u ON t.assigned_to = u.id
       WHERE t.project_id = $1 AND t.tenant_id = $2
       ORDER BY t.created_at DESC`,
      [projectId, tenantId]
    );

    res.json({
      success: true,
      data: {
        tasks: tasks.rows,
        total: tasks.rowCount
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// API 18: Update Task Status
export const updateTaskStatus = async (req, res) => {
  const { taskId } = req.params;
  const { status } = req.body;
  const { tenantId } = req.user;

  try {
    const updatedTask = await pool.query(
      `UPDATE tasks 
       SET status = $1, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 AND tenant_id = $3 
       RETURNING *`,
      [status, taskId, tenantId]
    );

    if (updatedTask.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({
      success: true,
      data: updatedTask.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};