/**
 * File: app/dashboard/settings/page.tsx
 * Purpose: Settings page for store configuration
 * Features:
 * - Store information management
 * - Payment provider configuration (Chapa, Santim Pay, Telebirr)
 * - Feature toggles (maintenance, payments, notifications)
 * - Theme selection (Light/Dark/System)
 *
 * RESPONSIVE TESTING:
 * ✓ Mobile (360px): Stacked forms, full-width inputs
 * ✓ Tablet (768px): 2-column grid for form fields
 * ✓ Desktop (1280px+): Optimized layout
 *
 * Flutter equivalent: SettingsScreen with ListTile widgets
 */

"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { ThemeToggle } from "@/components/theme-toggle"
import { Store, CreditCard, Shield, Save, Palette } from "lucide-react"

export default function SettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  // Store Settings
  const [storeName, setStoreName] = useState("My E-Commerce Store")
  const [storeEmail, setStoreEmail] = useState("store@example.com")
  const [storePhone, setStorePhone] = useState("+251911234567")

  // Payment Settings - Ethiopian payment gateways
  const [chapaEnabled, setChapaEnabled] = useState(true)
  const [chapaKey, setChapaKey] = useState("mock-chapa-key-xxxxx")
  const [santimEnabled, setSantimEnabled] = useState(true)
  const [santimKey, setSantimKey] = useState("mock-santim-key-xxxxx")
  const [telebirrEnabled, setTelebirrEnabled] = useState(false)
  const [telebirrKey, setTelebirrKey] = useState("")

  // Feature Toggles
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [paymentsEnabled, setPaymentsEnabled] = useState(true)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  /**
   * Saves all settings to mock storage
   * Replace with: POST /api/settings
   */
  const handleSaveSettings = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Settings saved",
      description: "Your settings have been updated successfully",
    })

    setLoading(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your Senan store configuration and preferences</p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Appearance
              </CardTitle>
              <CardDescription>Customize the look and feel of your dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Theme</Label>
                  <div className="text-sm text-muted-foreground">Switch between light, dark, or system theme</div>
                </div>
                <ThemeToggle />
              </div>
            </CardContent>
          </Card>

          {/* Store Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                Store Information
              </CardTitle>
              <CardDescription>Configure your Senan store details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Enter store name"
                />
              </div>

              {/* Responsive grid: 1 column on mobile, 2 on tablet+ */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="storeEmail">Store Email</Label>
                  <Input
                    id="storeEmail"
                    type="email"
                    value={storeEmail}
                    onChange={(e) => setStoreEmail(e.target.value)}
                    placeholder="store@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storePhone">Store Phone</Label>
                  <Input
                    id="storePhone"
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                    placeholder="+251911234567"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Providers - Ethiopian gateways */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Providers
              </CardTitle>
              <CardDescription>Configure your payment gateways (Mock settings)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Chapa Payment Gateway */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="chapa" className="text-base">
                      Chapa
                    </Label>
                    <div className="text-sm text-muted-foreground">Ethiopian payment gateway</div>
                  </div>
                  <Switch checked={chapaEnabled} onCheckedChange={setChapaEnabled} id="chapa" />
                </div>
                {chapaEnabled && (
                  <div className="pl-6 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Label htmlFor="chapaKey">API Key</Label>
                    <Input
                      id="chapaKey"
                      type="password"
                      value={chapaKey}
                      onChange={(e) => setChapaKey(e.target.value)}
                      placeholder="Enter Chapa API key"
                    />
                  </div>
                )}
              </div>

              <Separator />

              {/* Santim Pay */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="santim" className="text-base">
                      Santim Pay
                    </Label>
                    <div className="text-sm text-muted-foreground">Digital payment solution</div>
                  </div>
                  <Switch checked={santimEnabled} onCheckedChange={setSantimEnabled} id="santim" />
                </div>
                {santimEnabled && (
                  <div className="pl-6 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Label htmlFor="santimKey">API Key</Label>
                    <Input
                      id="santimKey"
                      type="password"
                      value={santimKey}
                      onChange={(e) => setSantimKey(e.target.value)}
                      placeholder="Enter Santim Pay API key"
                    />
                  </div>
                )}
              </div>

              <Separator />

              {/* Telebirr */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="telebirr" className="text-base">
                      Telebirr
                    </Label>
                    <div className="text-sm text-muted-foreground">Mobile money platform</div>
                  </div>
                  <Switch checked={telebirrEnabled} onCheckedChange={setTelebirrEnabled} id="telebirr" />
                </div>
                {telebirrEnabled && (
                  <div className="pl-6 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Label htmlFor="telebirrKey">API Key</Label>
                    <Input
                      id="telebirrKey"
                      type="password"
                      value={telebirrKey}
                      onChange={(e) => setTelebirrKey(e.target.value)}
                      placeholder="Enter Telebirr API key"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Feature Toggles */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Feature Toggles
              </CardTitle>
              <CardDescription>Enable or disable platform features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="maintenance" className="text-base">
                    Maintenance Mode
                  </Label>
                  <div className="text-sm text-muted-foreground">
                    Put the store in maintenance mode to prevent customer access
                  </div>
                  {maintenanceMode && (
                    <div className="text-sm text-destructive font-medium mt-1">⚠️ Store is currently in maintenance</div>
                  )}
                </div>
                <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} id="maintenance" />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="payments" className="text-base">
                    Payments
                  </Label>
                  <div className="text-sm text-muted-foreground">Enable payment processing for orders</div>
                </div>
                <Switch checked={paymentsEnabled} onCheckedChange={setPaymentsEnabled} id="payments" />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications" className="text-base">
                    Push Notifications
                  </Label>
                  <div className="text-sm text-muted-foreground">Allow sending push notifications to customers</div>
                </div>
                <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} id="notifications" />
              </div>
            </CardContent>
          </Card>

          {/* Save Button - sticky on mobile */}
          <div className="flex justify-end sticky bottom-4 sm:static">
            <Button onClick={handleSaveSettings} disabled={loading} size="lg" className="shadow-lg sm:shadow-none">
              <Save className="w-4 h-4 mr-2" />
              {loading ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
