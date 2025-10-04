import mysql from 'mysql2/promise';

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'tanmay1234',
  database: 'industry_academia_platform',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✓ MySQL Database connected successfully');
    connection.release();
  } catch (error) {
    console.error('✗ MySQL Database connection failed:', error.message);
    console.error('Please make sure:');
    console.error('1. MySQL server is running');
    console.error('2. Database "industry_academia_platform" exists');
    console.error('3. Username and password are correct');
  }
}

// Initialize database connection
testConnection();

export default pool;