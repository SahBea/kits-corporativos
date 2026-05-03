import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import prisma from '../../../../lib/prisma'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

export async function POST(req) {
  try {
    const { name, email, password, role } = await req.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Preencha todos os campos.' }, { status: 400 })
    }

    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json({ error: 'E-mail já está em uso.' }, { status: 400 })
    }

    const hashedPassword = bcrypt.hashSync(password, 10)

    // Check if it's the first user
    const userCount = await prisma.user.count()
    let finalRole = 'CLIENT'
    
    if (userCount === 0) {
      finalRole = 'ADMIN'
    } else if (role === 'ADMIN') {
      // Logic: Only existing admins can create other admins
      const cookieStore = cookies()
      const token = cookieStore.get('auth_token')?.value
      if (token) {
        try {
          const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-mvp'
          const decoded = jwt.verify(token, JWT_SECRET)
          if (decoded.role === 'ADMIN') {
            finalRole = 'ADMIN'
          }
        } catch (e) {
          // invalid token, stay CLIENT
        }
      }
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: finalRole
      }
    })

    return NextResponse.json({ message: 'Conta criada com sucesso!', userId: user.id }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Erro ao criar conta.' }, { status: 500 })
  }
}
