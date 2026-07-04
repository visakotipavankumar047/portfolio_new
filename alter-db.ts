import { config } from 'dotenv';
config({ path: '.env' });
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function main() {
  try {
    await pool.query(`ALTER TABLE public.services ADD COLUMN IF NOT EXISTS skill_category text;`);
    console.log("Successfully added skill_category column to services table.");
  } catch (error) {
    console.error("Error altering table:", error);
  } finally {
    process.exit(0);
  }
}

main();
