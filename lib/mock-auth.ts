/**
 * File: lib/mock-auth.ts
 * Purpose: Mock Firebase Auth service - simulates authentication
 *
 * CURRENT: Mock auth with any email + 6+ char password
 * REPLACE WITH: Real Firebase Auth or custom JWT auth
 *
 * Firebase Auth Replacement Example:
 * \`\`\`
 * import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
 * import { auth } from './firebase'
 *
 * signIn: (email, password) => {
 *   const userCredential = await signInWithEmailAndPassword(auth, email, password)
 *   return userCredential.user
 * }
 * \`\`\`
 *
 * Custom JWT Auth Replacement:
 * \`\`\`
 * signIn: async (email, password) => {
 *   const res = await fetch('/api/auth/login', {
 *     method: 'POST',
 *     body: JSON.stringify({ email, password })
 *   })
 *   const { token, user } = await res.json()
 *   localStorage.setItem('auth-token', token)
 *   return user
 * }
 * \`\`\`
 *
 * Flutter equivalent: firebase_auth package with same user model
 */

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "manager" | "seller" | "customer"
  permissions: string[]
}

const MOCK_USER: User = {
  id: "admin-001",
  email: "admin@ecommerce.com",
  name: "Admin User",
  role: "admin",
  permissions: ["all"],
}

// Mock auth state
let currentUser: User | null = null

export const mockAuth = {
  /**
   * Mock sign in - accepts any email with 6+ character password
   * Replace with real Firebase Auth or custom API call
   */
  signIn: async (email: string, password: string, role: User["role"] = "admin"): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email && password.length >= 6) {
      const permissions = {
        admin: ["all"],
        seller: ["products.create", "products.edit", "products.delete", "orders.view", "analytics.view"],
        customer: ["products.view", "orders.create", "orders.view"],
        manager: ["users.view", "users.edit", "analytics.view"],
      }

      currentUser = {
        id: `user-${Date.now()}`,
        email,
        name: email.split("@")[0],
        role,
        permissions: permissions[role],
      }
      localStorage.setItem("mock-auth-user", JSON.stringify(currentUser))
      return currentUser
    }

    throw new Error("Invalid credentials")
  },

  /**
   * Sign out and clear session
   * Replace with: auth.signOut() or fetch('/api/auth/logout')
   */
  signOut: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    currentUser = null
    localStorage.removeItem("mock-auth-user")
  },

  /**
   * Get current authenticated user
   * Checks memory first, then localStorage for persistence
   * Replace with: auth.currentUser or JWT token validation
   */
  getCurrentUser: (): User | null => {
    if (currentUser) return currentUser

    // Check localStorage for persisted session
    const stored = localStorage.getItem("mock-auth-user")
    if (stored) {
      currentUser = JSON.parse(stored)
      return currentUser
    }

    return null
  },
}
