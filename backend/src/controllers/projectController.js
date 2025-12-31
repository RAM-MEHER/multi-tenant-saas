import pool from '../config/db.js';

// API 12: Create Project
export const createProject = async (req, res) => {
  const { name, description, status } = req.body;
  const { tenantId, id: userId } = req.user; // Get from JWT

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Check Subscription Limits (Max Projects)
    const limitCheck = await client.query(
      `SELECT t.max_projects, COUNT(p.id) as current_projects 
       FROM tenants t 
       LEFT JOIN projects p ON t.id = p.tenant_id 
       WHERE t.id = $1 
       GROUP BY t.max_projects`,
      [tenantId]
    );

    const { max_projects, current_projects } = limitCheck.rows[0];

    if (parseInt(current_projects) >= max_projects) {
      await client.query('ROLLBACK');
      return res.status(403).json({ 
        success: false, 
        message: `Plan limit reached. Max projects allowed: ${max_projects}` 
      });
    }

    // 2. Create Project
    const newProject = await client.query(
      `INSERT INTO projects (tenant_id, name, description, status, created_by) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [tenantId, name, description, status || 'active', userId]
    );

    // 3. Log Action (Audit)
    await client.query(
      `INSERT INTO audit_logs (tenant_id, user_id, action, entity_type, entity_id)
       VALUES ($1, $2, 'CREATE_PROJECT', 'project', $3)`,
      [tenantId, userId, newProject.rows[0].id]
    );

    await client.query('COMMIT');

    res.status(201).json({
      success: true,
      data: newProject.rows[0]
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  } finally {
    client.release();
  }
};

// API 13: List Projects
export const getProjects = async (req, res) => {
  const { tenantId } = req.user;

  try {
    // We join with users to get the creator's name
    // We also count tasks for each project (subquery)
    const projects = await pool.query(
      `SELECT p.*, u.full_name as created_by_name,
       (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id) as task_count
       FROM projects p
       LEFT JOIN users u ON p.created_by = u.id
       WHERE p.tenant_id = $1
       ORDER BY p.created_at DESC`,
      [tenantId]
    );

    res.json({
      success: true,
      data: {
        projects: projects.rows,
        total: projects.rowCount
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};