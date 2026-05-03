import { NextResponse } from 'next/server'
import prisma from '../../../../lib/prisma'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-mvp'

export async function GET(req) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        quotes: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado.' }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Profile API Error:', error)
    return NextResponse.json({ error: 'Erro ao buscar perfil: ' + error.message }, { status: 500 })
  }
}

export async function PUT(req) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    const { name, email } = await req.json()

    const updatedUser = await prisma.user.update({
      where: { id: decoded.userId },
      data: { name, email }
    })

    return NextResponse.json({ message: 'Perfil atualizado!', user: updatedUser })
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar perfil.' }, { status: 500 })
  }
}
