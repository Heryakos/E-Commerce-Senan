/**
 * File: app/login/page.tsx
 * Purpose: Admin login page with mock authentication
 * Features:
 * - Mock Firebase Auth (any email + 6+ char password)
 * - Form validation
 * - Loading states
 * - Error handling with toasts
 * - Responsive design
 *
 * BACKEND REPLACEMENT:
 * Replace mockAuth.signIn with:
 * - Firebase: signInWithEmailAndPassword(auth, email, password)
 * - Custom JWT: fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
 *
 * RESPONSIVE TESTING:
 * ✓ Mobile (360px): Full-width card, stacked form
 * ✓ Tablet (768px): Centered card
 * ✓ Desktop (1280px+): Centered card with max-width
 *
 * Flutter equivalent: LoginScreen with Form and TextFormField widgets
 */

"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { mockAuth } from "@/lib/mock-auth"
import { Eye, EyeOff } from "lucide-react"
import Image from "next/image"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  /**
   * Handles login form submission
   * Currently uses mock authentication
   * Replace with real auth: Firebase, Auth0, or custom JWT
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Mock authentication - accepts any email with 6+ char password
      await mockAuth.signIn(email, password)

      toast({
        title: "Login successful",
        description: "Welcome back!",
      })
      router.push("/dashboard")
    } catch (err) {
      setError("Invalid password, please try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        {/* Woman illustration replacing monkey emoji */}
        <div className="flex justify-center mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="relative w-48 h-48 rounded-full overflow-hidden">
            <Image
              src="/images/image.png"
              alt="Welcome illustration"
              width={192}
              height={192}
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-3 text-foreground animate-in fade-in slide-in-from-top-5 duration-500 delay-100">
          Enter Password
        </h1>

        {/* Subtitle */}
        <p className="text-center text-muted-foreground mb-8 px-4 animate-in fade-in slide-in-from-top-6 duration-500 delay-150">
          You have Two-Step Verification enabled, so your account is protected with an additional password.
        </p>

        {/* Password form */}
        <form
          onSubmit={handleLogin}
          className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200"
        >
          <div className="space-y-3">
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="admin@ecommerce.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                disabled={loading}
                className="h-14 px-4 text-lg rounded-2xl border-2 transition-all border-border focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete="current-password"
                disabled={loading}
                className={`h-14 px-4 pr-12 text-lg rounded-2xl border-2 transition-all ${
                  error
                    ? "border-destructive focus:border-destructive focus:ring-destructive"
                    : "border-border focus:border-primary focus:ring-primary"
                }`}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "password-error" : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Error message */}
            {error && (
              <p
                id="password-error"
                className="text-sm text-destructive animate-in fade-in slide-in-from-top-1 duration-300"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-14 text-lg font-semibold rounded-2xl bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
            disabled={loading}
          >
            {loading ? "Verifying..." : "NEXT"}
          </Button>

          {/* Demo info */}
          <div className="mt-6 p-4 rounded-2xl bg-muted/50 border border-border">
            <div className="text-center text-sm">
              <p className="font-medium text-foreground mb-1">Demo Mode</p>
              <p className="text-muted-foreground">Password: admin123 (or any 6+ characters)</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
