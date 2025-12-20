import fs from 'fs/promises';
import path from 'path';
import pool from '../config/database';

const schemaPath = path.join(__dirname, 'schema.sql');

async function runMigrations() {
  console.log('Starting database migration...');

  try {
    // Read and execute the schema file
    const schema = await fs.readFile(schemaPath, 'utf8');
    
    // Execute each statement separately
    const statements = schema
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    const client = await pool.connect();
    
    try {
      // Start transaction
      await client.query('BEGIN');
      
      // Execute each SQL statement
      for (const statement of statements) {
        if (statement) {
          await client.query(statement);
        }
      }
      
      // Commit transaction
      await client.query('COMMIT');
      
      console.log('✅ Database migration completed successfully');
      
      // Verify tables were created
      const tables = await client.query(`
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_type = 'BASE TABLE'
      `);
      
      console.log('📊 Created tables:', tables.rows.map(row => row.table_name));
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

// Run migrations if this file is executed directly
if (require.main === module) {
  runMigrations();
}

export default runMigrations;