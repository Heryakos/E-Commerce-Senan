/**
 * File: app/api/customers/route.ts
 * Purpose: Mock API route for customers
 * Simulates real backend API endpoint
 */

import { NextResponse } from "next/server"
import { mockCustomers } from "@/lib/mock-data"

/**
 * GET /api/customers
 * Fetches all customers
 *
 * TODO: Replace with real database query:
 * const customers = await db.query('SELECT * FROM customers ORDER BY created_at DESC')
 */
export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return NextResponse.json(mockCustomers)
}
