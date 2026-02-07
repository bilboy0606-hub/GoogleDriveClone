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

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const path = searchParams.get('path') || '/'

    const connection = await pool.getConnection()

    // Get files
    const [files] = await connection.execute(
      'SELECT id, file_name as name, file_size as size, mime_type as mimeType, uploaded_at as createdAt, updated_at as updatedAt FROM files WHERE folder = ? LIMIT 100',
      [path]
    )

    // Get folders
    const [folders] = await connection.execute(
      'SELECT id, folder_name as name, parent_path as parentPath, created_at as createdAt FROM folders WHERE parent_path = ? LIMIT 100',
      [path]
    )

    connection.release()

    return NextResponse.json({
      files: files || [],
      folders: folders || [],
    })
  } catch (error) {
    console.error('Error fetching drive content:', error)
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 })
  }
}
