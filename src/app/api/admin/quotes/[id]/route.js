import { NextResponse } from 'next/server'
import prisma from '../../../../../lib/prisma'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-mvp'

export async function PATCH(req, { params }) {
  try {
    const { id } = params
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    
    const decoded = jwt.verify(token, JWT_SECRET)
    if (decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { status } = await req.json()
    
    const updatedQuote = await prisma.quote.update({
      where: { id },
      data: { status }
    })

    return NextResponse.json(updatedQuote)
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar status.' }, { status: 500 })
  }
}
