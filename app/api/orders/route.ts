/**
 * File: app/api/orders/route.ts
 * Purpose: Mock API route for orders
 * Simulates real backend API endpoint
 */

import { NextResponse } from "next/server"
import { mockOrders } from "@/lib/mock-data"

/**
 * GET /api/orders
 * Fetches all orders
 *
 * TODO: Replace with real database query:
 * const orders = await db.query('SELECT * FROM orders ORDER BY created_at DESC')
 */
export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json(mockOrders)
}
