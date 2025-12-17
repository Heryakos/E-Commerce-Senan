"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { mockApi } from "@/lib/mock-api"
import type { Order } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"
import { format } from "date-fns"
import { Package, MapPin, CreditCard, Calendar } from "lucide-react"

interface OrderDetailDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  order: Order | null
  onUpdate: () => void
}

export function OrderDetailDialog({ open, onOpenChange, order, onUpdate }: OrderDetailDialogProps) {
  const { toast } = useToast()
  const [status, setStatus] = useState<Order["status"]>("pending")
  const [loading, setLoading] = useState(false)

  if (!order) return null

  const handleUpdateStatus = async () => {
    setLoading(true)
    try {
      await mockApi.updateOrderStatus(order.id, status)
      toast({
        title: "Order updated",
        description: `Order status changed to ${status}`,
      })
      onUpdate()
      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (orderStatus: Order["status"]) => {
    const variants = {
      pending: "secondary",
      processing: "default",
      shipped: "default",
      delivered: "default",
      cancelled: "destructive",
    } as const

    const labels = {
      pending: "Pending",
      processing: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
    }

    return <Badge variant={variants[orderStatus]}>{labels[orderStatus]}</Badge>
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Order Details</span>
            {getStatusBadge(order.status)}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 rounded-lg bg-muted">
                <Package className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Order ID</div>
                <div className="font-mono text-sm font-medium">{order.id}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 rounded-lg bg-muted">
                <Calendar className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Order Date</div>
                <div className="font-medium">{format(new Date(order.createdAt), "MMM d, yyyy HH:mm")}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 rounded-lg bg-muted">
                <MapPin className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Customer</div>
                <div className="font-medium">{order.customerName}</div>
                <div className="text-sm text-muted-foreground">{order.customerEmail}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 p-2 rounded-lg bg-muted">
                <CreditCard className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Payment Method</div>
                <div className="font-medium">{order.paymentMethod}</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Order Items */}
          <div>
            <h3 className="font-semibold mb-4">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex-1">
                    <div className="font-medium">{item.productName}</div>
                    <div className="text-sm text-muted-foreground">Quantity: {item.quantity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Order Total */}
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>

          <Separator />

          {/* Update Status */}
          <div className="space-y-3">
            <Label>Update Order Status</Label>
            <div className="flex gap-3">
              <Select value={status} onValueChange={(value: Order["status"]) => setStatus(value)}>
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleUpdateStatus} disabled={loading}>
                {loading ? "Updating..." : "Update"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
