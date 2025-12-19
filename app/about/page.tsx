"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, Heart, Users, TrendingUp, Shield } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-emerald-50/30 dark:to-emerald-950/20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl shadow-lg border-b border-border">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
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

            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Home
              </Link>
              <ThemeToggle />
              <Link href="/login">
                <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/30">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              About{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">Senan</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              We're building the future of e-commerce management for Ethiopian businesses and beyond. Our mission is to
              empower entrepreneurs with enterprise-grade tools that scale.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To democratize e-commerce technology by providing world-class tools that help businesses of all sizes compete globally.",
                color: "from-emerald-500 to-cyan-500",
              },
              {
                icon: Eye,
                title: "Our Vision",
                description:
                  "A future where every Ethiopian entrepreneur has access to the same powerful e-commerce infrastructure as Fortune 500 companies.",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Heart,
                title: "Our Values",
                description:
                  "Innovation, integrity, and customer success. We believe in building lasting relationships through exceptional product experiences.",
                color: "from-blue-500 to-violet-500",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl bg-card border-2 border-border hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Built for{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Ethiopia
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Senan was born from a simple observation: Ethiopian businesses needed modern e-commerce tools that
                actually work with local payment systems and understand the unique challenges of the market.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We've integrated Chapa, Telebirr, and Santim Pay natively, designed for the Ethiopian internet
                infrastructure, and built a platform that scales from small shops to enterprise operations.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, thousands of businesses trust Senan to manage millions of dollars in transactions, serving
                customers across Ethiopia and beyond.
              </p>
            </div>

            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-border">
                <Image
                  src="/images/photo-2025-12-19-11-17-04.jpg"
                  alt="Senan Platform Features"
                  width={600}
                  height={800}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950/30 dark:to-cyan-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                value: "5,000+",
                label: "Active Businesses",
                color: "from-emerald-500 to-cyan-500",
              },
              {
                icon: TrendingUp,
                value: "₦2.5B+",
                label: "Transactions Processed",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Shield,
                value: "99.9%",
                label: "Platform Uptime",
                color: "from-blue-500 to-violet-500",
              },
              {
                icon: Target,
                value: "24/7",
                label: "Customer Support",
                color: "from-violet-500 to-emerald-500",
              },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-8 rounded-3xl bg-card border-2 border-border hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-500 to-cyan-500 p-12 lg:p-20 text-center space-y-8">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">Ready to Join Us?</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Start your journey with Senan today and transform how you manage your e-commerce business.
            </p>
            <Link href="/login">
              <Button
                size="lg"
                variant="secondary"
                className="rounded-full text-lg px-12 py-6 bg-white text-emerald-600 hover:bg-white/90 shadow-2xl hover:scale-105 transition-transform"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">© 2025 Senan E-Commerce Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
