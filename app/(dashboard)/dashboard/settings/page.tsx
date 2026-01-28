"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Building2, Save, CreditCard, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuthStore } from '@/lib/store'
import { subscriptionPlans } from '@/lib/ai'
import { toast } from '@/components/ui/use-toast'

export default function SettingsPage() {
  const { user, updateProfile } = useAuthStore()
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    companyName: user?.companyName || '',
  })
  
  const [notifications, setNotifications] = useState({
    emailInquiries: true,
    emailUpdates: true,
    emailMarketing: false,
  })
  
  const [saving, setSaving] = useState(false)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleSave = async () => {
    setSaving(true)
    
    try {
      updateProfile({
        name: formData.name,
        phone: formData.phone,
        companyName: formData.companyName,
      })
      
      toast({
        title: 'Settings saved',
        description: 'Your profile has been updated.',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not save settings. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }
  
  const currentPlan = subscriptionPlans.find(p => p.id === user?.subscriptionTier) || subscriptionPlans[0]
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-navy-900">Settings</h1>
        <p className="text-navy-600 mt-1">Manage your account and preferences</p>
      </div>
      
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      disabled
                      className="pl-10 bg-navy-50"
                    />
                  </div>
                  <p className="text-xs text-navy-500 mt-1">
                    Contact support to change your email address
                  </p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="416-555-1234"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <div className="relative mt-1">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="Your Company Inc."
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="flex justify-end">
                <Button variant="gold" onClick={handleSave} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Subscription Tab */}
        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>Manage your subscription plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current plan */}
              <div className="flex items-center justify-between p-4 bg-navy-50 rounded-lg">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-navy-900">
                      {currentPlan.name} Plan
                    </span>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <p className="text-sm text-navy-600">
                    ${currentPlan.price}/{currentPlan.interval} · Renews on Feb 28, 2026
                  </p>
                </div>
                <Button 
                  variant="outline"
                  onClick={() => toast({
                    title: 'Coming Soon!',
                    description: 'Billing management will be available when Stripe integration is complete.',
                  })}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Manage Billing
                </Button>
              </div>
              
              {/* Plan features */}
              <div>
                <h3 className="font-medium text-navy-900 mb-3">Plan Features</h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {currentPlan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-navy-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <Separator />
              
              {/* Upgrade prompt */}
              {currentPlan.id !== 'enterprise' && (
                <div className="flex items-center justify-between p-4 border border-gold-200 bg-gold-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-navy-900">Need more features?</h3>
                    <p className="text-sm text-navy-600">
                      Upgrade to unlock more listings and AI generations.
                    </p>
                  </div>
                  <Button variant="gold" asChild>
                    <a href="/pricing">View Plans</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control how we contact you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-navy-100 flex items-center justify-center">
                      <Bell className="h-5 w-5 text-navy-700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-navy-900">New Inquiries</h3>
                      <p className="text-sm text-navy-600">
                        Get notified when buyers inquire about your listings
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.emailInquiries}
                    onCheckedChange={(checked) => 
                      setNotifications({ ...notifications, emailInquiries: checked })
                    }
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-navy-100 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-navy-700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-navy-900">Platform Updates</h3>
                      <p className="text-sm text-navy-600">
                        Important updates about your account and listings
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.emailUpdates}
                    onCheckedChange={(checked) => 
                      setNotifications({ ...notifications, emailUpdates: checked })
                    }
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-navy-100 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-navy-700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-navy-900">Marketing Emails</h3>
                      <p className="text-sm text-navy-600">
                        Tips, insights, and promotional content
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={notifications.emailMarketing}
                    onCheckedChange={(checked) => 
                      setNotifications({ ...notifications, emailMarketing: checked })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
