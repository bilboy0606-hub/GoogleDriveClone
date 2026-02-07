import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: '109.234.167.182',
  user: 'kota1639',
  password: '5LKQ-WA6b-FSz#',
  database: 'kota1639_drive',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const connection = await pool.getConnection()

    await connection.execute('DELETE FROM files WHERE id = ?', [params.id])

    connection.release()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting file:', error)
    return NextResponse.json({ error: 'Failed to delete file' }, { status: 500 })
  }
}
