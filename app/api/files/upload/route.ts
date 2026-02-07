import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'
import fs from 'fs/promises'
import path from 'path'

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
    const formData = await req.formData()
    const file = formData.get('file') as File
    const folder = formData.get('folder') as string

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const filename = `${Date.now()}_${file.name}`
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')

    // Create upload directory if it doesn't exist
    await fs.mkdir(uploadDir, { recursive: true })

    const filepath = path.join(uploadDir, filename)
    await fs.writeFile(filepath, buffer)

    const connection = await pool.getConnection()

    await connection.execute(
      'INSERT INTO files (user_id, file_name, file_path, file_size, mime_type, folder, uploaded_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [1, file.name, `/uploads/${filename}`, file.size, file.type, folder || '/']
    )

    connection.release()

    return NextResponse.json({
      success: true,
      filename,
      size: file.size,
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
  }
}
