import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: '109.234.167.182',
  user: 'kota1639',
  password: '5LKQ-WA6b-FSz#',
  database: 'kota1639_drive',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
})

export async function query(sql: string, values?: any[]) {
  const connection = await pool.getConnection()
  try {
    const [results] = await connection.execute(sql, values || [])
    return results
  } finally {
    connection.release()
  }
}

export async function getConnection() {
  return pool.getConnection()
}
