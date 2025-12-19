"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  ShoppingBag,
  Shield,
  Zap,
  Users,
  TrendingUp,
  BarChart3,
  Menu,
  X,
  ShoppingCart,
  CreditCard,
  Lock,
  Headphones,
  CheckCircle2,
  Package,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-emerald-50/30 dark:to-emerald-950/20">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-card/80 backdrop-blur-xl shadow-lg border-b border-border" : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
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
              <span className="font-bold text-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Senan
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="/#testimonials"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Testimonials
              </Link>
              <ThemeToggle />
              <Link href="/login">
                <Button variant="outline" className="rounded-full border-2 bg-transparent">
                  Login
                </Button>
              </Link>
              <Link href="/login">
                <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/30">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-xl"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border animate-in slide-in-from-top-5 duration-300">
              <div className="flex flex-col gap-4">
                <Link
                  href="/#features"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Features
                </Link>
                <Link
                  href="/about"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/#testimonials"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Testimonials
                </Link>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full rounded-full border-2 bg-transparent">
                    Login
                  </Button>
                </Link>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/30">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50 border border-emerald-200 dark:border-emerald-800">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Enterprise E-Commerce Platform
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Power Your Business with{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Senan
                </span>
              </h1>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                The complete e-commerce solution for modern businesses. Manage products, track orders, and grow your
                sales with our powerful admin platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/login">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto rounded-full text-lg px-8 py-6 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-transform"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto rounded-full text-lg px-8 py-6 border-2 hover:bg-accent bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                    50k+
                  </div>
                  <div className="text-sm text-muted-foreground">Products</div>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                    100k+
                  </div>
                  <div className="text-sm text-muted-foreground">Orders</div>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                    99.9%
                  </div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-border">
                <Image
                  src="/images/photo-2025-12-19-11-17-13.jpg"
                  alt="Senan E-Commerce Platform"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card border-2 border-border rounded-2xl p-4 shadow-xl animate-in slide-in-from-bottom-4 duration-700 delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Revenue Growth</div>
                    <div className="text-xl font-bold">+45% This Month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg font-semibold">Secure Ethiopian Payments</h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-70 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-cyan-950/30 border border-emerald-200 dark:border-emerald-800">
                <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                <span className="font-bold text-lg bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Chapa
                </span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 border border-cyan-200 dark:border-cyan-800">
                <CreditCard className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                <span className="font-bold text-lg bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                  Telebirr
                </span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-50 to-violet-50 dark:from-blue-950/30 dark:to-violet-950/30 border border-blue-200 dark:border-blue-800">
                <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                  Santim Pay
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50 border border-emerald-200 dark:border-emerald-800">
              <ShoppingBag className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Complete E-Commerce Solution
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Platform for{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Stores & Customers
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Manage products, orders, and payments while customers shop securely online. All-in-one platform for
              sellers and buyers.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Admin Dashboard Side */}
            <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/50 dark:to-purple-950/50 border border-violet-200 dark:border-violet-800 mb-4">
                  <BarChart3 className="w-4 h-4 text-violet-500" />
                  <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">Admin Dashboard</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Powerful Management Tools</h3>
                <p className="text-muted-foreground mb-6">
                  Complete control over your e-commerce operations with real-time insights and automation.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border-2 border-border shadow-2xl hover:shadow-emerald-500/20 transition-shadow">
                <Image
                  src="/images/photo-2025-12-19-11-17-13.jpg"
                  alt="Admin Dashboard"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>

              <div className="grid gap-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-violet-500/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Inventory Management</h4>
                    <p className="text-sm text-muted-foreground">Track products, stock levels, and automated alerts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-violet-500/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Analytics & Reports</h4>
                    <p className="text-sm text-muted-foreground">Real-time sales data and export to PDF/PowerPoint</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-violet-500/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Multi-Role Access</h4>
                    <p className="text-sm text-muted-foreground">Admins, managers, sellers with granular permissions</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Storefront Side */}
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/50 dark:to-cyan-950/50 border border-emerald-200 dark:border-emerald-800 mb-4">
                  <ShoppingCart className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    Customer Storefront
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Beautiful Shopping Experience</h3>
                <p className="text-muted-foreground mb-6">
                  Customers enjoy a seamless, secure shopping journey from browse to checkout.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden border-2 border-border shadow-2xl hover:shadow-cyan-500/20 transition-shadow bg-gradient-to-br from-emerald-50/50 to-cyan-50/50 dark:from-emerald-950/20 dark:to-cyan-950/20">
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <h4 className="font-semibold text-lg">Product Catalog</h4>
                      <ShoppingBag className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-square rounded-2xl bg-gradient-to-br from-emerald-100 to-cyan-100 dark:from-emerald-900/30 dark:to-cyan-900/30 border-2 border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
                        <ShoppingBag className="w-12 h-12 text-emerald-500/50" />
                      </div>
                      <div className="aspect-square rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/30 dark:to-blue-900/30 border-2 border-cyan-200 dark:border-cyan-800 flex items-center justify-center">
                        <Package className="w-12 h-12 text-cyan-500/50" />
                      </div>
                    </div>
                    <Button className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600">
                      Browse Products
                    </Button>
                  </div>
                </div>

                <div className="rounded-3xl overflow-hidden border-2 border-border shadow-2xl hover:shadow-cyan-500/20 transition-shadow bg-gradient-to-br from-cyan-50/50 to-blue-50/50 dark:from-cyan-950/20 dark:to-blue-950/20">
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <h4 className="font-semibold text-lg">Shopping Cart</h4>
                      <ShoppingCart className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Wireless Headphones</p>
                          <p className="text-xs text-muted-foreground">Qty: 1</p>
                        </div>
                        <p className="font-bold">$89</p>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Smart Watch</p>
                          <p className="text-xs text-muted-foreground">Qty: 1</p>
                        </div>
                        <p className="font-bold">$199</p>
                      </div>
                    </div>
                    <Button className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                      Proceed to Checkout
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-emerald-500/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Easy Checkout</h4>
                    <p className="text-sm text-muted-foreground">
                      One-click payment with Chapa, Telebirr, or Santim Pay
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border hover:border-emerald-500/50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Secure Transactions</h4>
                    <p className="text-sm text-muted-foreground">256-bit SSL encryption for all payments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">256-bit SSL</p>
                <p className="text-xs text-muted-foreground">Encryption</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">PCI</p>
                <p className="text-xs text-muted-foreground">Compliant</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">24/7 Support</p>
                <p className="text-xs text-muted-foreground">Always Available</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">99.9% Uptime</p>
                <p className="text-xs text-muted-foreground">Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32 bg-gradient-to-b from-transparent to-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Succeed
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Built for scale, designed for simplicity. All the tools you need in one powerful platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Secure Payments",
                description: "Integrated with Chapa, Telebirr, and Santim Pay for secure Ethiopian payment processing.",
                color: "from-emerald-500 to-cyan-500",
              },
              {
                icon: Zap,
                title: "Real-time Inventory",
                description: "Track stock levels in real-time with automatic updates and low-stock alerts.",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: ShoppingBag,
                title: "Fast Delivery",
                description: "Streamlined order management with automated tracking and delivery notifications.",
                color: "from-blue-500 to-violet-500",
              },
              {
                icon: Users,
                title: "Multi-Role Access",
                description: "Granular permissions for admins, managers, sellers, and customer support teams.",
                color: "from-violet-500 to-purple-500",
              },
              {
                icon: BarChart3,
                title: "Export & Reporting",
                description: "Generate professional reports in PDF, PowerPoint, and CSV formats with one click.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: TrendingUp,
                title: "High Scalability",
                description: "Built to handle 1M+ users and 100k+ concurrent requests with optimized performance.",
                color: "from-pink-500 to-emerald-500",
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="group relative p-8 rounded-3xl bg-card border-2 border-border hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Loved by{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Businesses
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what our customers have to say about their experience with Senan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Store Owner, Fashion Hub",
                content:
                  "Senan transformed our business. The inventory management is seamless and the payment integration made checkout a breeze for our customers.",
                image: "/images/photo-2025-12-19-11-17-10.jpg",
              },
              {
                name: "Michael Chen",
                role: "CEO, Tech Gadgets",
                content:
                  "The real-time analytics and reporting features helped us make data-driven decisions. Revenue increased by 45% in just three months!",
                image: "/professional-man-portrait.png",
              },
              {
                name: "Aisha Mohammed",
                role: "Manager, Home Essentials",
                content:
                  "Multi-role access control is perfect for our team. Everyone has the right permissions and we can track all activities seamlessly.",
                image: "/professional-woman-portrait.png",
              },
            ].map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="p-8 rounded-3xl bg-card border-2 border-border hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-gradient-to-r from-emerald-500 to-cyan-500">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed italic">&ldquo;{testimonial.content}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-cyan-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-10" />
            <div className="relative p-12 lg:p-20 text-center space-y-8">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Ready to{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Transform
                </span>{" "}
                Your Business?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Join thousands of businesses already using Senan to manage their e-commerce operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto rounded-full text-lg px-12 py-6 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-transform"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10">
                  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <rect width="64" height="64" rx="16" fill="url(#gradient2)" />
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
                      <linearGradient id="gradient2" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#10b981" />
                        <stop offset="1" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Senan
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Enterprise e-commerce platform for modern businesses.</p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/#features"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#testimonials"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Testimonials
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-muted hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center transition-all hover:scale-110 group"
                >
                  <span className="group-hover:text-white transition-colors">𝕏</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-muted hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center transition-all hover:scale-110 group"
                >
                  <span className="group-hover:text-white transition-colors">in</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-muted hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center transition-all hover:scale-110 group"
                >
                  <span className="group-hover:text-white transition-colors">⚡</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">© 2025 Senan E-Commerce Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
