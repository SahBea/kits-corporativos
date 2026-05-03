import { NextResponse } from 'next/server'
import prisma from '../../../../lib/prisma'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-for-mvp'

async function checkAdmin() {
  const cookieStore = cookies()
  const token = cookieStore.get('auth_token')?.value
  if (!token) return false
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    return decoded.role === 'ADMIN'
  } catch {
    return false
  }
}

export async function GET() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  })
  return NextResponse.json(products)
}

export async function POST(req) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  const { name, description, price, imageUrl, categoryId } = await req.json()
  
  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      categoryId
    }
  })
  
  return NextResponse.json(product)
}

export async function PUT(req) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  const { id, name, description, price, imageUrl, categoryId } = await req.json()
  
  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      categoryId
    }
  })
  
  return NextResponse.json(product)
}

export async function DELETE(req) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  
  await prisma.product.delete({ where: { id } })
  
  return NextResponse.json({ message: 'Produto removido' })
}
