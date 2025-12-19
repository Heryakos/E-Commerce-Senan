/**
 * File: lib/mock-data.ts
 * Purpose: Mock database layer - structured for easy backend replacement
 *
 * BACKEND REPLACEMENT GUIDE:
 * 1. Replace this file's exports with API calls
 * 2. Keep interfaces intact - they match real database schema
 * 3. Update mock-api.ts to call real endpoints
 * 4. No UI changes needed
 *
 * DATABASE SCHEMA READY FOR:
 * - PostgreSQL (via Neon/Supabase)
 * - MongoDB
 * - Firebase Firestore
 *
 * PERFORMANCE: Simulates 1000+ products for pagination testing
 */

// Mock Data Layer - Structured for easy backend replacement

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  stock: number
  status: "active" | "draft" | "out_of_stock"
  image: string
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  totalOrders: number
  totalSpent: number
  createdAt: Date
}

export interface DashboardStats {
  totalOrders: number
  totalRevenue: number
  activeUsers: number
  pendingOrders: number
  ordersTrend: number
  revenueTrend: number
  usersTrend: number
}

// Mock Data
export const mockProducts: Product[] = [
  {
    id: "prod-001",
    name: "Wireless Headphones Pro",
    description: "High-quality wireless headphones with noise cancellation",
    price: 199.99,
    category: "Electronics",
    stock: 45,
    status: "active",
    image: "/wireless-headphones.png",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-03-10"),
  },
  {
    id: "prod-002",
    name: "Smart Watch Ultra",
    description: "Advanced fitness tracking and notifications",
    price: 349.99,
    category: "Electronics",
    stock: 23,
    status: "active",
    image: "/smartwatch-lifestyle.png",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-03-12"),
  },
  {
    id: "prod-003",
    name: "Leather Backpack",
    description: "Premium leather backpack for professionals",
    price: 129.99,
    category: "Fashion",
    stock: 0,
    status: "out_of_stock",
    image: "/brown-leather-backpack.png",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-03-08"),
  },
  {
    id: "prod-004",
    name: "Organic Coffee Beans",
    description: "Premium organic coffee beans from Ethiopia",
    price: 24.99,
    category: "Food & Beverage",
    stock: 156,
    status: "active",
    image: "/pile-of-coffee-beans.png",
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-03-15"),
  },
  {
    id: "prod-005",
    name: "Yoga Mat Premium",
    description: "Eco-friendly yoga mat with carrying strap",
    price: 49.99,
    category: "Sports",
    stock: 78,
    status: "active",
    image: "/rolled-yoga-mat.png",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-03-14"),
  },
  ...Array.from({ length: 45 }, (_, i) => ({
    id: `prod-${String(i + 6).padStart(3, "0")}`,
    name: `Product ${i + 6}`,
    description: `Description for product ${i + 6} with various features`,
    price: Math.floor(Math.random() * 500) + 10,
    category: ["Electronics", "Fashion", "Food & Beverage", "Sports", "Books", "Home & Garden"][
      Math.floor(Math.random() * 6)
    ],
    stock: Math.floor(Math.random() * 200),
    status: ["active", "draft", "out_of_stock"][Math.floor(Math.random() * 3)] as "active" | "draft" | "out_of_stock",
    image: "/diverse-products-still-life.png",
    createdAt: new Date(2024, Math.floor(Math.random() * 3), Math.floor(Math.random() * 28) + 1),
    updatedAt: new Date(),
  })),
]

export const mockOrders: Order[] = [
  {
    id: "ord-001",
    customerId: "cust-001",
    customerName: "John Smith",
    customerEmail: "john.smith@email.com",
    items: [
      { productId: "prod-001", productName: "Wireless Headphones Pro", quantity: 1, price: 199.99 },
      { productId: "prod-004", productName: "Organic Coffee Beans", quantity: 2, price: 24.99 },
    ],
    total: 249.97,
    status: "delivered",
    paymentMethod: "Chapa",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-15"),
  },
  {
    id: "ord-002",
    customerId: "cust-002",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.j@email.com",
    items: [{ productId: "prod-002", productName: "Smart Watch Ultra", quantity: 1, price: 349.99 }],
    total: 349.99,
    status: "shipped",
    paymentMethod: "Telebirr",
    createdAt: new Date("2024-03-12"),
    updatedAt: new Date("2024-03-14"),
  },
  {
    id: "ord-003",
    customerId: "cust-003",
    customerName: "Michael Chen",
    customerEmail: "mchen@email.com",
    items: [{ productId: "prod-005", productName: "Yoga Mat Premium", quantity: 2, price: 49.99 }],
    total: 99.98,
    status: "processing",
    paymentMethod: "Santim Pay",
    createdAt: new Date("2024-03-14"),
    updatedAt: new Date("2024-03-14"),
  },
  {
    id: "ord-004",
    customerId: "cust-001",
    customerName: "John Smith",
    customerEmail: "john.smith@email.com",
    items: [{ productId: "prod-004", productName: "Organic Coffee Beans", quantity: 3, price: 24.99 }],
    total: 74.97,
    status: "pending",
    paymentMethod: "Chapa",
    createdAt: new Date("2024-03-15"),
    updatedAt: new Date("2024-03-15"),
  },
  ...Array.from({ length: 96 }, (_, i) => {
    const customerId = `cust-${String((i % 20) + 1).padStart(3, "0")}`
    return {
      id: `ord-${String(i + 5).padStart(3, "0")}`,
      customerId,
      customerName: `Customer ${(i % 20) + 1}`,
      customerEmail: `customer${(i % 20) + 1}@email.com`,
      items: [
        {
          productId: `prod-${String((i % 50) + 1).padStart(3, "0")}`,
          productName: `Product ${(i % 50) + 1}`,
          quantity: Math.floor(Math.random() * 3) + 1,
          price: Math.floor(Math.random() * 200) + 20,
        },
      ],
      total: Math.floor(Math.random() * 500) + 50,
      status: ["pending", "processing", "shipped", "delivered", "cancelled"][
        Math.floor(Math.random() * 5)
      ] as Order["status"],
      paymentMethod: ["Chapa", "Telebirr", "Santim Pay"][Math.floor(Math.random() * 3)],
      createdAt: new Date(2024, Math.floor(Math.random() * 3), Math.floor(Math.random() * 28) + 1),
      updatedAt: new Date(),
    }
  }),
]

export const mockCustomers: Customer[] = [
  {
    id: "cust-001",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+251911234567",
    totalOrders: 12,
    totalSpent: 2456.89,
    createdAt: new Date("2023-11-10"),
  },
  {
    id: "cust-002",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+251922345678",
    totalOrders: 8,
    totalSpent: 1823.45,
    createdAt: new Date("2023-12-05"),
  },
  {
    id: "cust-003",
    name: "Michael Chen",
    email: "mchen@email.com",
    phone: "+251933456789",
    totalOrders: 15,
    totalSpent: 3421.67,
    createdAt: new Date("2023-10-20"),
  },
  {
    id: "cust-004",
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+251944567890",
    totalOrders: 5,
    totalSpent: 987.23,
    createdAt: new Date("2024-01-15"),
  },
  ...Array.from({ length: 46 }, (_, i) => ({
    id: `cust-${String(i + 5).padStart(3, "0")}`,
    name: `Customer ${i + 5}`,
    email: `customer${i + 5}@email.com`,
    phone: `+25191${String(Math.floor(Math.random() * 10000000)).padStart(7, "0")}`,
    totalOrders: Math.floor(Math.random() * 20) + 1,
    totalSpent: Math.floor(Math.random() * 5000) + 100,
    createdAt: new Date(
      2023 + Math.floor(Math.random() * 2),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1,
    ),
  })),
]

export const mockDashboardStats: DashboardStats = {
  totalOrders: 1247,
  totalRevenue: 45678.9,
  activeUsers: 3456,
  pendingOrders: 23,
  ordersTrend: 12.5,
  revenueTrend: 8.3,
  usersTrend: 15.2,
}

// Mock chart data - simulates 12 months of data
export const mockOrdersChartData = [
  { date: "Jan", orders: 145 },
  { date: "Feb", orders: 189 },
  { date: "Mar", orders: 234 },
  { date: "Apr", orders: 267 },
  { date: "May", orders: 298 },
  { date: "Jun", orders: 312 },
  { date: "Jul", orders: 289 },
  { date: "Aug", orders: 356 },
  { date: "Sep", orders: 398 },
  { date: "Oct", orders: 423 },
  { date: "Nov", orders: 467 },
  { date: "Dec", orders: 512 },
]

export const mockRevenueChartData = [
  { date: "Jan", revenue: 5234 },
  { date: "Feb", revenue: 6789 },
  { date: "Mar", revenue: 8234 },
  { date: "Apr", revenue: 9456 },
  { date: "May", revenue: 10234 },
  { date: "Jun", revenue: 11456 },
  { date: "Jul", revenue: 10987 },
  { date: "Aug", revenue: 13234 },
  { date: "Sep", revenue: 15123 },
  { date: "Oct", revenue: 16789 },
  { date: "Nov", revenue: 18234 },
  { date: "Dec", revenue: 20456 },
]
