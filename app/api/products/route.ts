/**
 * File: app/api/products/route.ts
 * Purpose: Mock API route for products
 * Simulates real backend API endpoint
 *
 * This is a Next.js Route Handler (App Router)
 * Replace mock data with real database queries when ready
 */

import { NextResponse } from "next/server"
import { mockProducts } from "@/lib/mock-data"

/**
 * GET /api/products
 * Fetches all products
 *
 * TODO: Replace with real database query:
 * const products = await db.query('SELECT * FROM products')
 */
export async function GET() {
  // Simulate network delay for realistic UX
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json(mockProducts)
}

/**
 * POST /api/products
 * Creates a new product
 *
 * TODO: Replace with real database insert:
 * const result = await db.insert('products', body)
 */
export async function POST(request: Request) {
  const body = await request.json()

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const newProduct = {
    ...body,
    id: `prod-${Date.now()}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return NextResponse.json(newProduct)
}
