import mysql from 'mysql2/promise';

// Pool koneksi database - mirip dengan Laravel DB facade
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'cobajs',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Helper function untuk query
export async function query(sql, params = []) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Database Error:', error);
    throw error;
  }
}

// Test koneksi DAN database
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    
    // Test apakah database bisa diakses dengan query sederhana
    await connection.query('SELECT 1');
    
    connection.release();
    return { 
      success: true, 
      message: `Koneksi ke database "${process.env.DB_NAME || 'cobajjs'}" berhasil!` 
    };
  } catch (error) {
    return { 
      success: false, 
      message: `Error: ${error.message}` 
    };
  }
}

export default pool;
