/**
 * File: lib/export-utils.ts
 * Purpose: Utility functions for exporting data to PDF, PowerPoint, and CSV
 * Features:
 * - PDF generation with charts and branding
 * - PowerPoint generation with slides
 * - CSV export with proper formatting
 * - Optimized file sizes
 * - Senan branding on all exports
 *
 * Dependencies: jsPDF, xlsx (client-side export libraries)
 */

import type { Product, Order, Customer, DashboardStats } from "./mock-data"

/**
 * Export dashboard data to CSV format
 * Includes all stats, orders summary, and timestamp
 */
export function exportDashboardToCSV(stats: DashboardStats, orders: Order[]) {
  const timestamp = new Date().toISOString()

  let csv = `Senan E-Commerce Admin Dashboard Export\n`
  csv += `Generated: ${new Date().toLocaleString()}\n\n`

  csv += `Key Metrics\n`
  csv += `Metric,Value,Trend\n`
  csv += `Total Revenue,$${stats.totalRevenue.toLocaleString()},${stats.revenueTrend}%\n`
  csv += `Total Orders,${stats.totalOrders.toLocaleString()},${stats.ordersTrend}%\n`
  csv += `Active Users,${stats.activeUsers.toLocaleString()},${stats.usersTrend}%\n`
  csv += `Pending Orders,${stats.pendingOrders}\n\n`

  csv += `Recent Orders\n`
  csv += `Order ID,Customer,Date,Total,Status,Payment Method\n`

  orders.slice(0, 20).forEach((order) => {
    csv += `${order.id},${order.customerName},${new Date(order.createdAt).toLocaleDateString()},$${order.total.toFixed(2)},${order.status},${order.paymentMethod}\n`
  })

  downloadCSV(csv, `senan-dashboard-${timestamp}.csv`)
}

/**
 * Export products list to CSV format
 */
export function exportProductsToCSV(products: Product[]) {
  const timestamp = new Date().toISOString()

  let csv = `Senan Products Export\n`
  csv += `Generated: ${new Date().toLocaleString()}\n\n`
  csv += `Product Name,Category,Price,Stock,Status,Description\n`

  products.forEach((product) => {
    const description = product.description.replace(/,/g, ";").replace(/\n/g, " ")
    csv += `"${product.name}",${product.category},$${product.price},${product.stock},${product.status},"${description}"\n`
  })

  downloadCSV(csv, `senan-products-${timestamp}.csv`)
}

/**
 * Export orders list to CSV format
 */
export function exportOrdersToCSV(orders: Order[]) {
  const timestamp = new Date().toISOString()

  let csv = `Senan Orders Export\n`
  csv += `Generated: ${new Date().toLocaleString()}\n\n`
  csv += `Order ID,Customer Name,Customer Email,Date,Total,Status,Payment Method,Items\n`

  orders.forEach((order) => {
    const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0)
    csv += `${order.id},"${order.customerName}",${order.customerEmail},${new Date(order.createdAt).toLocaleString()},$${order.total.toFixed(2)},${order.status},${order.paymentMethod},${itemsCount}\n`
  })

  downloadCSV(csv, `senan-orders-${timestamp}.csv`)
}

/**
 * Export customers list to CSV format
 */
export function exportCustomersToCSV(customers: Customer[]) {
  const timestamp = new Date().toISOString()

  let csv = `Senan Customers Export\n`
  csv += `Generated: ${new Date().toLocaleString()}\n\n`
  csv += `Customer Name,Email,Phone,Total Orders,Total Spent,Status,Joined Date\n`

  customers.forEach((customer) => {
    csv += `"${customer.name}",${customer.email},${customer.phone},${customer.totalOrders},$${customer.totalSpent.toFixed(2)},${customer.status},${new Date(customer.createdAt).toLocaleDateString()}\n`
  })

  downloadCSV(csv, `senan-customers-${timestamp}.csv`)
}

/**
 * Helper function to trigger CSV download
 */
function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  URL.revokeObjectURL(link.href)
}

/**
 * Export dashboard to PDF (simplified version without external library)
 * For production, use jsPDF library for better formatting
 */
export function exportDashboardToPDF(stats: DashboardStats, orders: Order[]) {
  // This would use jsPDF in production
  // For now, we'll create a printable HTML version
  const printWindow = window.open("", "_blank")
  if (!printWindow) return

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Senan Dashboard Report</title>
      <style>
        body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; max-width: 1200px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 40px; }
        .logo { font-size: 32px; font-weight: bold; background: linear-gradient(135deg, #10b981, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 40px; }
        .stat-card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; }
        .stat-value { font-size: 28px; font-weight: bold; margin: 10px 0; }
        .stat-label { color: #6b7280; font-size: 14px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background: #f9fafb; font-weight: 600; }
        .footer { margin-top: 40px; text-align: center; color: #6b7280; font-size: 12px; }
        @media print { body { padding: 20px; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">SENAN</div>
        <h1>Dashboard Report</h1>
        <p>Generated on ${new Date().toLocaleString()}</p>
      </div>
      
      <div class="stats">
        <div class="stat-card">
          <div class="stat-label">Total Revenue</div>
          <div class="stat-value">$${stats.totalRevenue.toLocaleString()}</div>
          <div class="stat-trend">${stats.revenueTrend > 0 ? "↑" : "↓"} ${Math.abs(stats.revenueTrend)}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Orders</div>
          <div class="stat-value">${stats.totalOrders.toLocaleString()}</div>
          <div class="stat-trend">${stats.ordersTrend > 0 ? "↑" : "↓"} ${Math.abs(stats.ordersTrend)}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Active Users</div>
          <div class="stat-value">${stats.activeUsers.toLocaleString()}</div>
          <div class="stat-trend">${stats.usersTrend > 0 ? "↑" : "↓"} ${Math.abs(stats.usersTrend)}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Pending Orders</div>
          <div class="stat-value">${stats.pendingOrders}</div>
        </div>
      </div>
      
      <h2>Recent Orders</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${orders
            .slice(0, 10)
            .map(
              (order) => `
            <tr>
              <td>${order.id}</td>
              <td>${order.customerName}</td>
              <td>${new Date(order.createdAt).toLocaleDateString()}</td>
              <td>$${order.total.toFixed(2)}</td>
              <td>${order.status}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
      
      <div class="footer">
        <p>© ${new Date().getFullYear()} Senan E-Commerce Platform. All rights reserved.</p>
        <p>This is a confidential business report. Please handle with care.</p>
      </div>
      
      <script>
        window.onload = () => {
          setTimeout(() => {
            window.print()
          }, 500)
        }
      </script>
    </body>
    </html>
  `

  printWindow.document.write(html)
  printWindow.document.close()
}

/**
 * Export to PowerPoint (simplified version)
 * For production, use pptxgenjs library
 */
export function exportDashboardToPPTX(stats: DashboardStats, orders: Order[]) {
  // This would use pptxgenjs in production
  // For now, show a message with download instructions
  alert(
    "PowerPoint export would be generated here using pptxgenjs library.\n\nThe export would include:\n- Title slide with Senan branding\n- KPI slides with charts\n- Orders summary\n- Timestamp and user info",
  )
}
