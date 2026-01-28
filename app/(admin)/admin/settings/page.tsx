"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  Globe, 
  Mail, 
  Bell, 
  Shield, 
  Database,
  Save,
  RefreshCw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from '@/components/ui/use-toast'

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false)
  
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'SLP',
    siteDescription: "Canada's Premier Business Listing Platform",
    supportEmail: 'support@slp.ca',
    defaultCurrency: 'CAD',
    defaultCountry: 'CA',
  })
  
  const [moderationSettings, setModerationSettings] = useState({
    autoApproveListings: false,
    requireEmailVerification: true,
    maxListingsPerUser: 10,
    enableConfidentialMode: true,
  })
  
  const [notificationSettings, setNotificationSettings] = useState({
    emailNewUsers: true,
    emailNewListings: true,
    emailNewInquiries: false,
    weeklyReports: true,
  })
  
  const handleSave = async () => {
    setSaving(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast({
      title: 'Settings saved',
      description: 'Your changes have been saved successfully.',
      variant: 'success',
    })
    
    setSaving(false)
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900">Settings</h1>
          <p className="text-navy-600 mt-1">Manage platform configuration</p>
        </div>
        <Button variant="gold" onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
      
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="moderation">Moderation</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>
        
        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                General Settings
              </CardTitle>
              <CardDescription>
                Basic platform configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="siteName">Site Name</Label>
                  <Input
                    id="siteName"
                    value={generalSettings.siteName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="supportEmail">Support Email</Label>
                  <Input
                    id="supportEmail"
                    type="email"
                    value={generalSettings.supportEmail}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, supportEmail: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="siteDescription">Site Description</Label>
                <Input
                  id="siteDescription"
                  value={generalSettings.siteDescription}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, siteDescription: e.target.value })}
                  className="mt-1"
                />
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="defaultCurrency">Default Currency</Label>
                  <Select 
                    value={generalSettings.defaultCurrency}
                    onValueChange={(v) => setGeneralSettings({ ...generalSettings, defaultCurrency: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="defaultCountry">Default Country</Label>
                  <Select 
                    value={generalSettings.defaultCountry}
                    onValueChange={(v) => setGeneralSettings({ ...generalSettings, defaultCountry: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CA">Canada</SelectItem>
                      <SelectItem value="US">United States</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Moderation Settings */}
        <TabsContent value="moderation">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Moderation Settings
              </CardTitle>
              <CardDescription>
                Control how listings and users are moderated
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">Auto-approve Listings</h3>
                  <p className="text-sm text-navy-600">
                    Automatically approve new listings without manual review
                  </p>
                </div>
                <Switch
                  checked={moderationSettings.autoApproveListings}
                  onCheckedChange={(checked) => 
                    setModerationSettings({ ...moderationSettings, autoApproveListings: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">Require Email Verification</h3>
                  <p className="text-sm text-navy-600">
                    Users must verify their email before creating listings
                  </p>
                </div>
                <Switch
                  checked={moderationSettings.requireEmailVerification}
                  onCheckedChange={(checked) => 
                    setModerationSettings({ ...moderationSettings, requireEmailVerification: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">Enable Confidential Mode</h3>
                  <p className="text-sm text-navy-600">
                    Allow sellers to hide business details until approved
                  </p>
                </div>
                <Switch
                  checked={moderationSettings.enableConfidentialMode}
                  onCheckedChange={(checked) => 
                    setModerationSettings({ ...moderationSettings, enableConfidentialMode: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div>
                <Label htmlFor="maxListings">Maximum Listings per User (Free Plan)</Label>
                <Input
                  id="maxListings"
                  type="number"
                  value={moderationSettings.maxListingsPerUser}
                  onChange={(e) => setModerationSettings({ 
                    ...moderationSettings, 
                    maxListingsPerUser: parseInt(e.target.value) || 1 
                  })}
                  className="mt-1 w-32"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Admin Notifications
              </CardTitle>
              <CardDescription>
                Configure what notifications admins receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">New User Registrations</h3>
                  <p className="text-sm text-navy-600">
                    Get notified when new users sign up
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailNewUsers}
                  onCheckedChange={(checked) => 
                    setNotificationSettings({ ...notificationSettings, emailNewUsers: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">New Listings</h3>
                  <p className="text-sm text-navy-600">
                    Get notified when new listings are created
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailNewListings}
                  onCheckedChange={(checked) => 
                    setNotificationSettings({ ...notificationSettings, emailNewListings: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">New Inquiries</h3>
                  <p className="text-sm text-navy-600">
                    Get notified when buyers send inquiries
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailNewInquiries}
                  onCheckedChange={(checked) => 
                    setNotificationSettings({ ...notificationSettings, emailNewInquiries: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-navy-900">Weekly Reports</h3>
                  <p className="text-sm text-navy-600">
                    Receive weekly summary reports via email
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.weeklyReports}
                  onCheckedChange={(checked) => 
                    setNotificationSettings({ ...notificationSettings, weeklyReports: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Advanced Settings */}
        <TabsContent value="advanced">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Advanced Settings
              </CardTitle>
              <CardDescription>
                System maintenance and data management
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-navy-50 rounded-lg">
                <h3 className="font-medium text-navy-900 mb-2">Clear Demo Data</h3>
                <p className="text-sm text-navy-600 mb-4">
                  Remove all demo listings, users, and inquiries. This action cannot be undone.
                </p>
                <Button variant="destructive" size="sm">
                  Clear All Data
                </Button>
              </div>
              
              <div className="p-4 bg-navy-50 rounded-lg">
                <h3 className="font-medium text-navy-900 mb-2">Reset Demo Data</h3>
                <p className="text-sm text-navy-600 mb-4">
                  Restore the platform to its initial demo state with sample data.
                </p>
                <Button variant="outline" size="sm">
                  Reset to Demo
                </Button>
              </div>
              
              <div className="p-4 bg-navy-50 rounded-lg">
                <h3 className="font-medium text-navy-900 mb-2">Export Data</h3>
                <p className="text-sm text-navy-600 mb-4">
                  Download all platform data as a JSON file for backup purposes.
                </p>
                <Button variant="outline" size="sm">
                  Export JSON
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
