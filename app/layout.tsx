import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Senan - E-Commerce Admin Platform",
  description: "Enterprise-grade admin platform for managing your e-commerce business with Senan",
  generator: "Senan Platform",
  icons: {
    icon: [
      {
        url: "/senan-icon-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/senan-icon-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/senan-icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/senan-apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          {children}
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
