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

export async function POST(req: NextRequest) {
  try {
    const { folderName, parentPath } = await req.json()

    if (!folderName || !folderName.trim()) {
      return NextResponse.json({ error: 'Folder name is required' }, { status: 400 })
    }

    const connection = await pool.getConnection()

    const [result] = await connection.execute(
      'INSERT INTO folders (user_id, folder_name, parent_path, created_at) VALUES (?, ?, ?, NOW())',
      [1, folderName, parentPath || '/'] // Replace 1 with actual user_id from session
    )

    connection.release()

    return NextResponse.json({
      success: true,
      folderId: (result as any).insertId,
    })
  } catch (error) {
    console.error('Error creating folder:', error)
    return NextResponse.json({ error: 'Failed to create folder' }, { status: 500 })
  }
}
