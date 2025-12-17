/**
 * File: components/dashboard-layout.tsx
 * Purpose: Main admin dashboard layout with responsive sidebar
 * Features:
 * - Collapsible sidebar on mobile/tablet
 * - Theme toggle in header
 * - Protected route authentication check
 * - Navigation with active state
 *
 * Responsive Breakpoints:
 * - Mobile (< 768px): Drawer sidebar
 * - Tablet (768px - 1024px): Collapsible sidebar
 * - Desktop (> 1024px): Fixed sidebar
 *
 * Flutter equivalent: Scaffold with Drawer/NavigationRail
 */

"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { mockAuth } from "@/lib/mock-auth"
import { useToast } from "@/hooks/use-toast"
import { LayoutDashboard, Package, ShoppingCart, Users, Bell, Settings, LogOut, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle" // Declare the ThemeToggle component

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Products", href: "/dashboard/products", icon: Package },
  { title: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { title: "Customers", href: "/dashboard/customers", icon: Users },
  { title: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()

  // Check authentication on mount
  useEffect(() => {
    const user = mockAuth.getCurrentUser()
    if (!user) {
      router.push("/login")
    }
  }, [router])

  const handleLogout = async () => {
    await mockAuth.signOut()
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    })
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop - only visible on mobile when sidebar open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar - transforms off-screen on mobile, fixed on desktop */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border transition-transform duration-300 lg:translate-x-0 shadow-xl lg:shadow-none",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-20 px-6 border-b border-border">
            <Link href="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect width="64" height="64" rx="16" fill="url(#gradient)" />
                  <path
                    d="M20 38C20 36.8954 20.8954 36 22 36H42C43.1046 36 44 36.8954 44 38C44 39.1046 43.1046 40 42 40H22C20.8954 40 20 39.1046 20 38Z"
                    fill="white"
                  />
                  <path
                    d="M28 28C28 26.8954 28.8954 26 30 26H42C43.1046 26 44 26.8954 44 28C44 29.1046 43.1046 30 42 30H30C28.8954 30 28 29.1046 28 28Z"
                    fill="white"
                  />
                  <path
                    d="M22 18C20.8954 18 20 18.8954 20 20C20 21.1046 20.8954 22 22 22H42C43.1046 22 44 21.1046 44 20C44 18.8954 43.1046 18 42 18H22Z"
                    fill="white"
                  />
                  <circle cx="24" cy="28" r="2" fill="white" />
                  <circle cx="24" cy="38" r="2" fill="white" />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#10b981" />
                      <stop offset="1" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Senan
              </span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-xl"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation - Flutter equivalent: NavigationRail/Drawer items */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto" role="navigation">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]",
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30"
                      : "text-foreground hover:bg-accent/10 hover:text-accent-foreground",
                  )}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center w-9 h-9 rounded-xl transition-colors",
                      isActive ? "bg-white/20" : "bg-muted",
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {item.title}
                </Link>
              )
            })}
          </nav>

          {/* User section - Flutter equivalent: UserAccountsDrawerHeader */}
          <div className="p-4 border-t border-border">
            <Button
              variant="ghost"
              className="w-full justify-start gap-4 rounded-2xl px-4 py-3 hover:bg-destructive/10 hover:text-destructive transition-all hover:scale-[1.02]"
              onClick={handleLogout}
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-muted">
                <LogOut className="w-5 h-5" />
              </div>
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content - shifts when sidebar is visible on desktop */}
      <div className="lg:pl-64">
        {/* Header - sticky with backdrop blur for modern feel */}
        <header className="sticky top-0 z-30 h-20 border-b border-border bg-card/80 backdrop-blur-xl supports-[backdrop-filter]:bg-card/60 shadow-sm">
          <div className="flex items-center justify-between h-full px-4 lg:px-8">
            {/* Mobile menu button - hidden on desktop */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-xl"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-4 ml-auto">
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950 dark:to-cyan-950 border border-emerald-200 dark:border-emerald-800">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Senan Admin
                </span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Page content with responsive padding */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6">{children}</main>
      </div>
    </div>
  )
}
