import bcrypt from 'bcryptjs';
import pool from '../config/db.js';

// API 8: Add User to Tenant
export const addUser = async (req, res) => {
  const { tenantId } = req.params;
  const { email, password, fullName, role } = req.body;

  // Security Check: Ensure the logged-in user belongs to this tenant
  if (req.user.tenantId !== tenantId && req.user.role !== 'super_admin') {
    return res.status(403).json({ success: false, message: 'Not authorized for this tenant' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Check Subscription Limits
    // We count current users and compare with max_users
    const limitCheck = await client.query(
      `SELECT t.max_users, COUNT(u.id) as current_users 
       FROM tenants t 
       LEFT JOIN users u ON t.id = u.tenant_id 
       WHERE t.id = $1 
       GROUP BY t.max_users`,
      [tenantId]
    );

    const { max_users, current_users } = limitCheck.rows[0];

    if (parseInt(current_users) >= max_users) {
      await client.query('ROLLBACK');
      return res.status(403).json({ 
        success: false, 
        message: `Plan limit reached. Max users allowed: ${max_users}` 
      });
    }

    // 2. Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create User
    const newUser = await client.query(
      `INSERT INTO users (tenant_id, email, password_hash, full_name, role) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, email, full_name, role, created_at`,
      [tenantId, email, hashedPassword, fullName, role || 'user']
    );

    await client.query('COMMIT');

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser.rows[0]
    });

  } catch (error) {
    await client.query('ROLLBACK');
    // Check for duplicate email error (Postgres error code 23505)
    if (error.code === '23505') {
      return res.status(409).json({ success: false, message: 'Email already exists in this tenant' });
    }
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  } finally {
    client.release();
  }
};

// API 9: List Tenant Users
export const getTenantUsers = async (req, res) => {
  const { tenantId } = req.params;

  // Security Check
  if (req.user.tenantId !== tenantId && req.user.role !== 'super_admin') {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  try {
    const users = await pool.query(
      `SELECT id, email, full_name, role, is_active, created_at 
       FROM users 
       WHERE tenant_id = $1 
       ORDER BY created_at DESC`,
      [tenantId]
    );

    res.json({
      success: true,
      data: {
        users: users.rows,
        total: users.rowCount
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};