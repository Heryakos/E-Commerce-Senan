"use client"

import { useEffect, useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { mockApi } from "@/lib/mock-api"
import type { DashboardStats, Order } from "@/lib/mock-data"
import { ArrowUp, ArrowDown, DollarSign, ShoppingCart, Users, Package, RefreshCw, Filter } from "lucide-react"
import { ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from "recharts"
import { ExportMenu } from "@/components/export-menu"
import { exportDashboardToCSV, exportDashboardToPDF, exportDashboardToPPTX } from "@/lib/export-utils"
import { useToast } from "@/hooks/use-toast"

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [ordersData, setOrdersData] = useState<any[]>([])
  const [revenueData, setRevenueData] = useState<any[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [dateRange, setDateRange] = useState("7d")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentFilter, setPaymentFilter] = useState("all")
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  /**
   * Fetches dashboard data from mock API
   * Simulates real network latency
   * Replace with: Promise.all([
   *   fetch('/api/dashboard/stats'),
   *   fetch('/api/dashboard/orders-chart'),
   *   fetch('/api/dashboard/revenue-chart')
   * ])
   */
  const fetchData = async () => {
    try {
      const [statsData, ordersChartData, revenueChartData, ordersData] = await Promise.all([
        mockApi.getDashboardStats(),
        mockApi.getOrdersChartData(),
        mockApi.getRevenueChartData(),
        mockApi.getOrders(),
      ])
      setStats(statsData)
      setOrdersData(ordersChartData)
      setRevenueData(revenueChartData)
      setOrders(ordersData.data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchData()
  }

  const handleExportPDF = () => {
    if (stats && orders.length > 0) {
      exportDashboardToPDF(stats, orders)
      toast({
        title: "Export Started",
        description: "PDF report is being generated...",
      })
    }
  }

  const handleExportPPTX = () => {
    if (stats && orders.length > 0) {
      exportDashboardToPPTX(stats, orders)
      toast({
        title: "Export Started",
        description: "PowerPoint export is being prepared...",
      })
    }
  }

  const handleExportCSV = () => {
    if (stats && orders.length > 0) {
      exportDashboardToCSV(stats, orders)
      toast({
        title: "Export Complete",
        description: "CSV file has been downloaded",
      })
    }
  }

  const filteredStats = useMemo(() => {
    if (!stats) return null
    // In real implementation, this would filter based on selected criteria
    // For mock, we return the same stats
    return stats
  }, [stats, dateRange, categoryFilter, statusFilter, paymentFilter])

  // Loading skeleton with shimmer effect
  if (loading || !stats) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          {/* Responsive grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="h-4 w-24 bg-muted rounded" />
                  <div className="h-4 w-4 bg-muted rounded" />
                </CardHeader>
                <CardContent>
                  <div className="h-8 w-32 bg-muted rounded mb-2" />
                  <div className="h-3 w-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DashboardLayout>
    )
  }

  // KPI card configuration
  const statCards = [
    {
      title: "Total Revenue",
      value: `$${filteredStats?.totalRevenue.toLocaleString()}`,
      trend: filteredStats?.revenueTrend || 0,
      icon: DollarSign,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-50 dark:bg-emerald-950",
    },
    {
      title: "Total Orders",
      value: filteredStats?.totalOrders.toLocaleString(),
      trend: filteredStats?.ordersTrend || 0,
      icon: ShoppingCart,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "Active Users",
      value: filteredStats?.activeUsers.toLocaleString(),
      trend: filteredStats?.usersTrend || 0,
      icon: Users,
      iconColor: "text-violet-500",
      bgColor: "bg-violet-50 dark:bg-violet-950",
    },
    {
      title: "Pending Orders",
      value: filteredStats?.pendingOrders.toString(),
      trend: 0,
      icon: Package,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your store overview.</p>
          </div>
          <div className="flex gap-2">
            <ExportMenu onExportPDF={handleExportPDF} onExportPPTX={handleExportPPTX} onExportCSV={handleExportCSV} />
            <Button onClick={handleRefresh} disabled={refreshing} variant="outline" className="gap-2 bg-transparent">
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        <Card className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-950 dark:to-cyan-950 border-emerald-200 dark:border-emerald-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Analytics Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="food">Food & Beverage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Order Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Payment Type</label>
                <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Payments</SelectItem>
                    <SelectItem value="chapa">Chapa</SelectItem>
                    <SelectItem value="telebirr">Telebirr</SelectItem>
                    <SelectItem value="santim">Santim Pay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards - Responsive grid with hover effects and enhanced styling */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon
            const isPositive = stat.trend > 0
            const TrendIcon = isPositive ? ArrowUp : ArrowDown

            return (
              <Card
                key={stat.title}
                className="transition-all hover:shadow-lg hover:scale-[1.02] border-2 hover:border-primary/50"
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-xl ${stat.bgColor}`}>
                    <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  {stat.trend !== 0 && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
                      <TrendIcon className={`h-3 w-3 ${isPositive ? "text-emerald-500" : "text-red-500"}`} />
                      <span className={isPositive ? "text-emerald-500" : "text-red-500"}>{Math.abs(stat.trend)}%</span>
                      <span>from last month</span>
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="transition-all hover:shadow-lg border-2 hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Orders Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={ordersData}>
                  <defs>
                    <linearGradient id="orderGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="orders"
                    stroke="hsl(var(--primary))"
                    fill="url(#orderGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg border-2 hover:border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Revenue Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      color: "hsl(var(--card-foreground))",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    fill="url(#revenueGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
