import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-mvp'

export async function POST(req) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Você precisa estar logado para solicitar um orçamento.' }, { status: 401 })
    }

    let decoded
    try {
      decoded = jwt.verify(token, JWT_SECRET)
    } catch (e) {
      return NextResponse.json({ error: 'Sessão inválida.' }, { status: 401 })
    }

    const { items } = await req.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Seu kit está vazio.' }, { status: 400 })
    }

    const newQuote = await prisma.quote.create({
      data: {
        userId: decoded.userId,
        items: JSON.stringify(items),
        status: 'PENDING'
      }
    })

    return NextResponse.json({ message: 'Orçamento enviado com sucesso!', quoteId: newQuote.id }, { status: 201 })
  } catch (error) {
    console.error('Error creating quote:', error)
    return NextResponse.json({ error: 'Erro interno ao criar orçamento.' }, { status: 500 })
  }
}

export async function GET(req) {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('auth_token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    
    const decoded = jwt.verify(token, JWT_SECRET)
    if (decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const quotes = await prisma.quote.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json({ quotes }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar orçamentos.' }, { status: 500 })
  }
}
