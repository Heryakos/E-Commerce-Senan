/**
 * File: lib/mock-api.ts
 * Purpose: Mock API layer - simulates backend REST API calls
 *
 * BACKEND REPLACEMENT:
 * Replace each function with real fetch() calls:
 *
 * Before (Mock):
 * getProducts: async () => {
 *   await delay()
 *   return products
 * }
 *
 * After (Real):
 * getProducts: async () => {
 *   const res = await fetch('/api/products')
 *   return res.json()
 * }
 *
 * SIMULATES:
 * - Network latency (300-800ms delays)
 * - CRUD operations with optimistic updates
 * - In-memory database (resets on refresh)
 *
 * READY FOR: REST API, GraphQL, or Firebase SDK
 * Flutter equivalent: http package with same endpoint structure
 */

import {
  mockProducts,
  mockOrders,
  mockCustomers,
  mockDashboardStats,
  mockOrdersChartData,
  mockRevenueChartData,
  type Product,
  type Order,
  type Customer,
  type DashboardStats,
} from "./mock-data"

/**
 * Simulates network delay for realistic UX
 * Random delay between 300-800ms
 */
const delay = (ms = Math.random() * 500 + 300) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for mock data (will reset on page refresh)
// Replace with real database operations
let products = [...mockProducts]
const orders = [...mockOrders]
const customers = [...mockCustomers]

export const api = {
  // === DASHBOARD APIs ===

  /**
   * Fetches dashboard KPI statistics
   * Replace with: GET /api/dashboard/stats
   */
  getDashboardStats: async (): Promise<DashboardStats> => {
    await delay()
    return mockDashboardStats
  },

  /**
   * Fetches orders chart data for trend visualization
   * Replace with: GET /api/dashboard/charts/orders
   */
  getOrdersChartData: async () => {
    await delay()
    return mockOrdersChartData
  },

  /**
   * Fetches revenue chart data for trend visualization
   * Replace with: GET /api/dashboard/charts/revenue
   */
  getRevenueChartData: async () => {
    await delay()
    return mockRevenueChartData
  },

  // === PRODUCT APIs ===

  /**
   * Fetches all products with optional filtering
   * Replace with: GET /api/products?search=...&category=...&status=...
   * Supports pagination: GET /api/products?page=1&limit=20
   */
  getProducts: async (): Promise<Product[]> => {
    await delay()
    return products
  },

  /**
   * Fetches single product by ID
   * Replace with: GET /api/products/:id
   */
  getProduct: async (id: string): Promise<Product | null> => {
    await delay()
    return products.find((p) => p.id === id) || null
  },

  /**
   * Creates new product
   * Replace with: POST /api/products
   * Body: { name, description, price, category, stock, status, image }
   */
  createProduct: async (product: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> => {
    await delay()
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    products.push(newProduct)
    return newProduct
  },

  /**
   * Updates existing product
   * Replace with: PATCH /api/products/:id
   * Body: Partial<Product>
   */
  updateProduct: async (id: string, updates: Partial<Product>): Promise<Product> => {
    await delay()
    const index = products.findIndex((p) => p.id === id)
    if (index === -1) throw new Error("Product not found")

    products[index] = {
      ...products[index],
      ...updates,
      updatedAt: new Date(),
    }
    return products[index]
  },

  /**
   * Deletes product by ID
   * Replace with: DELETE /api/products/:id
   */
  deleteProduct: async (id: string): Promise<void> => {
    await delay()
    products = products.filter((p) => p.id !== id)
  },

  // === ORDER APIs ===

  /**
   * Fetches all orders with optional filtering
   * Replace with: GET /api/orders?search=...&status=...
   * Supports pagination: GET /api/orders?page=1&limit=20
   */
  getOrders: async (): Promise<Order[]> => {
    await delay()
    return orders
  },

  /**
   * Fetches single order by ID with full details
   * Replace with: GET /api/orders/:id
   */
  getOrder: async (id: string): Promise<Order | null> => {
    await delay()
    return orders.find((o) => o.id === id) || null
  },

  /**
   * Updates order status (pending → processing → shipped → delivered)
   * Replace with: PATCH /api/orders/:id/status
   * Body: { status: "processing" | "shipped" | "delivered" | "cancelled" }
   */
  updateOrderStatus: async (id: string, status: Order["status"]): Promise<Order> => {
    await delay()
    const index = orders.findIndex((o) => o.id === id)
    if (index === -1) throw new Error("Order not found")

    orders[index] = {
      ...orders[index],
      status,
      updatedAt: new Date(),
    }
    return orders[index]
  },

  // === CUSTOMER APIs ===

  /**
   * Fetches all customers with optional search
   * Replace with: GET /api/customers?search=...
   * Supports pagination: GET /api/customers?page=1&limit=20
   */
  getCustomers: async (): Promise<Customer[]> => {
    await delay()
    return customers
  },

  /**
   * Fetches single customer by ID
   * Replace with: GET /api/customers/:id
   */
  getCustomer: async (id: string): Promise<Customer | null> => {
    await delay()
    return customers.find((c) => c.id === id) || null
  },

  /**
   * Fetches all orders for a specific customer
   * Replace with: GET /api/customers/:id/orders
   */
  getCustomerOrders: async (customerId: string): Promise<Order[]> => {
    await delay()
    return orders.filter((o) => o.customerId === customerId)
  },
}

// Legacy export for backwards compatibility
export const mockApi = api
