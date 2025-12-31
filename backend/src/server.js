
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import tenantRoutes from './routes/tenantRoutes.js';
import projectRoutes from './routes/projectRoutes.js'; // <-- Import
import taskRoutes from './routes/taskRoutes.js';       // <-- Import

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/projects', projectRoutes); // <-- Add
app.use('/api/tasks', taskRoutes);       // <-- Add

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', database: 'connected' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});