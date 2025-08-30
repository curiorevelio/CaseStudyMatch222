
import { Pool } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import { migrate } from 'drizzle-orm/neon-serverless/migrator';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL must be set');
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

async function main() {
  console.log('Running migrations...');
  
  try {
    // First ensure users table exists (create if it doesn't)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        full_name TEXT NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password TEXT NOT NULL,
        roles TEXT,
        core_industry TEXT,
        years_of_experience INTEGER,
        current_gpa_at_isb DECIMAL(3,1),
        feedback_score DECIMAL(3,1),
        created_at TIMESTAMP DEFAULT NOW() NOT NULL,
        modified_at TIMESTAMP DEFAULT NOW() NOT NULL
      );
    `);
    
    console.log('Users table created/verified successfully');
    
    // Create sessions table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS sessions (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        session_id TEXT NOT NULL UNIQUE,
        user_id VARCHAR REFERENCES users(id) ON DELETE CASCADE,
        data TEXT,
        expires_at TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL,
        modified_at TIMESTAMP DEFAULT NOW() NOT NULL
      );
    `);
    
    console.log('Sessions table created successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
