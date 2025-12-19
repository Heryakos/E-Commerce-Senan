"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Bell, Send, History } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

interface Notification {
  id: string
  title: string
  message: string
  sentAt: Date
}

export default function NotificationsPage() {
  const { toast } = useToast()
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState<Notification[]>([])

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate sending notification using Firebase Admin SDK or FCM REST API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      sentAt: new Date(),
    }

    setHistory([newNotification, ...history])

    toast({
      title: "Notification sent",
      description: `Notification "${title}" has been sent to all users`,
    })

    setTitle("")
    setMessage("")
    setLoading(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Send push notifications to your users</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Send Notification Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Send Notification
              </CardTitle>
              <CardDescription>Broadcast a message to all users</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendNotification} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter notification title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter notification message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <div className="p-4 rounded-lg bg-muted/50 border-l-4 border-primary">
                  <div className="text-sm font-medium mb-1">Preview</div>
                  <div className="text-sm">
                    <div className="font-medium">{title || "Notification title"}</div>
                    <div className="text-muted-foreground">{message || "Notification message"}</div>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? "Sending..." : "Send Notification"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Notification History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Recent Notifications
              </CardTitle>
              <CardDescription>Previously sent notifications</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>No notifications sent yet</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {history.map((notification) => (
                    <div key={notification.id} className="p-4 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-medium">{notification.title}</div>
                        <Badge variant="secondary">Sent</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                      <div className="text-xs text-muted-foreground">
                        {format(notification.sentAt, "MMM d, yyyy HH:mm")}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
