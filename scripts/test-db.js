require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
pool.query('SELECT * FROM "user" LIMIT 1')
  .then(() => { console.log('User table exists'); process.exit(0); })
  .catch(e => { console.error('Error:', e.message); process.exit(1); });
