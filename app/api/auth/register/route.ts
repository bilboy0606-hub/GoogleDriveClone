import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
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
    const { username, email, password } = await req.json()

    if (!username || !email || !password) {
      return NextResponse.json(
        { message: 'All fields required' },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const folderName = `${username}_${Date.now()}`

    const connection = await pool.getConnection()

    try {
      const [result] = await connection.execute(
        'INSERT INTO users (username, email, password, folder_name) VALUES (?, ?, ?, ?)',
        [username, email, hashedPassword, folderName]
      )

      connection.release()

      const response = NextResponse.json(
        { success: true, userId: (result as any).insertId },
        { status: 201 }
      )

      response.cookies.set('sessionId', (result as any).insertId.toString(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      })

      return response
    } catch (dbError: any) {
      connection.release()
      if (dbError.code === 'ER_DUP_ENTRY') {
        return NextResponse.json(
          { message: 'Email or username already exists' },
          { status: 409 }
        )
      }
      throw dbError
    }
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
