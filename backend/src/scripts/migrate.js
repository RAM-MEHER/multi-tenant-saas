import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrate = async () => {
  const client = await pool.connect();
  try {
    const migrationPath = path.join(__dirname, '../../../database/migrations');
    const seedPath = path.join(__dirname, '../../../database/seeds/seed_data.sql');

    // 1. Run Migrations
    if (fs.existsSync(migrationPath)) {
      const files = fs.readdirSync(migrationPath).sort();
      console.log('🚀 Starting Database Migration...');
      for (const file of files) {
        if (file.endsWith('.sql')) {
          const filePath = path.join(migrationPath, file);
          const sql = fs.readFileSync(filePath, 'utf8');
          console.log(`▶️  Executing: ${file}`);
          await client.query(sql);
        }
      }
    }

    // 2. Run Seeds (Check if users exist first to avoid duplicates)
    if (fs.existsSync(seedPath)) {
       const check = await client.query('SELECT count(*) FROM users');
       if (parseInt(check.rows[0].count) === 0) {
         console.log('🌱 Seeding Database...');
         const seedSql = fs.readFileSync(seedPath, 'utf8');
         await client.query(seedSql);
         console.log('✅ Seed data loaded.');
       } else {
         console.log('⚡ Database already seeded. Skipping.');
       }
    }
    
    console.log('✅ Initialization complete.');
  } catch (err) {
    console.error('❌ Migration/Seed failed:', err);
  } finally {
    client.release();
    pool.end();
  }
};

migrate();