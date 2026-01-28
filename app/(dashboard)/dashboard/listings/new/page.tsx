"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Loader2,
  CheckCircle2,
  Shield,
  RefreshCw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuthStore, useListingStore } from '@/lib/store'
import { generateListingContent, businessCategories, canadianProvinces } from '@/lib/ai'
import { toast } from '@/components/ui/use-toast'

export default function NewListingPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { createListing } = useListingStore()
  
  const [step, setStep] = useState(1)
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  
  // Form data
  const [formData, setFormData] = useState({
    // Basic info
    businessType: '',
    category: '',
    city: '',
    province: '',
    country: 'CA' as 'CA' | 'US',
    
    // Financial
    askingPrice: '',
    revenue: '',
    cashFlow: '',
    
    // Business details
    yearEstablished: '',
    employees: '',
    reasonForSelling: '',
    uniqueFeatures: '',
    targetBuyer: '',
    
    // Generated content
    title: '',
    teaser: '',
    description: '',
    highlights: [] as string[],
    
    // Settings
    confidential: false,
    businessName: '',
    address: '',
  })
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleGenerate = async () => {
    if (!formData.businessType || !formData.category || !formData.askingPrice || !formData.revenue || !formData.cashFlow) {
      toast({
        title: 'Missing information',
        description: 'Please fill in all required fields before generating.',
        variant: 'destructive',
      })
      return
    }
    
    setGenerating(true)
    
    try {
      const generated = await generateListingContent({
        businessType: formData.businessType,
        industry: formData.category,
        location: `${formData.city}, ${formData.province}`,
        askingPrice: Number(formData.askingPrice),
        revenue: Number(formData.revenue),
        cashFlow: Number(formData.cashFlow),
        yearEstablished: formData.yearEstablished ? Number(formData.yearEstablished) : undefined,
        employees: formData.employees ? Number(formData.employees) : undefined,
        reasonForSelling: formData.reasonForSelling,
        uniqueFeatures: formData.uniqueFeatures,
        targetBuyer: formData.targetBuyer,
      })
      
      setFormData({
        ...formData,
        title: generated.title,
        teaser: generated.teaser,
        description: generated.description,
        highlights: generated.highlights,
      })
      
      toast({
        title: 'Content generated!',
        description: 'Review and edit the generated content as needed.',
        variant: 'success',
      })
      
      setStep(3)
    } catch (error) {
      toast({
        title: 'Generation failed',
        description: 'Could not generate content. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setGenerating(false)
    }
  }
  
  const handleSave = async (status: 'draft' | 'pending') => {
    if (!user) return
    
    setSaving(true)
    
    try {
      const listing = createListing({
        sellerId: user.id,
        title: formData.title,
        teaser: formData.teaser,
        description: formData.description,
        category: formData.category,
        askingPrice: Number(formData.askingPrice),
        revenue: Number(formData.revenue),
        cashFlow: Number(formData.cashFlow),
        location: {
          city: formData.city,
          province: formData.province,
          country: formData.country,
        },
        confidential: formData.confidential,
        businessName: formData.confidential ? undefined : formData.businessName,
        address: formData.confidential ? undefined : formData.address,
        yearEstablished: formData.yearEstablished ? Number(formData.yearEstablished) : undefined,
        employees: formData.employees ? Number(formData.employees) : undefined,
        reasonForSelling: formData.reasonForSelling,
        highlights: formData.highlights,
        images: [],
        status: status === 'pending' ? 'active' : 'draft', // Simulating immediate approval for MVP
      })
      
      toast({
        title: status === 'draft' ? 'Draft saved!' : 'Listing published!',
        description: status === 'draft' 
          ? 'Your listing has been saved as a draft.'
          : 'Your listing is now live and visible to buyers.',
        variant: 'success',
      })
      
      router.push('/dashboard/listings')
    } catch (error) {
      toast({
        title: 'Error saving listing',
        description: 'Could not save your listing. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-display font-bold text-navy-900">Create New Listing</h1>
        <p className="text-navy-600 mt-1">
          Use our AI-powered builder to create a professional listing
        </p>
      </div>
      
      {/* Progress steps */}
      <div className="flex items-center gap-4 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
              s < step 
                ? 'bg-emerald-500 text-white' 
                : s === step 
                  ? 'bg-navy-900 text-white' 
                  : 'bg-navy-100 text-navy-500'
            }`}>
              {s < step ? <CheckCircle2 className="h-5 w-5" /> : s}
            </div>
            {s < 4 && (
              <div className={`w-12 h-0.5 ${s < step ? 'bg-emerald-500' : 'bg-navy-100'}`} />
            )}
          </div>
        ))}
      </div>
      
      {/* Step 1: Basic Info */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Tell us about your business
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessType">Business Type *</Label>
                  <Input
                    id="businessType"
                    name="businessType"
                    placeholder="e.g., Coffee Shop, Auto Repair, Agency"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(v) => setFormData({ ...formData, category: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {businessCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    name="city"
                    placeholder="Toronto"
                    value={formData.city}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="province">Province *</Label>
                  <Select 
                    value={formData.province} 
                    onValueChange={(v) => setFormData({ ...formData, province: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {canadianProvinces.map((prov) => (
                        <SelectItem key={prov.code} value={prov.code}>{prov.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Select 
                    value={formData.country} 
                    onValueChange={(v) => setFormData({ ...formData, country: v as 'CA' | 'US' })}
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
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="yearEstablished">Year Established</Label>
                  <Input
                    id="yearEstablished"
                    name="yearEstablished"
                    type="number"
                    placeholder="2015"
                    value={formData.yearEstablished}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="employees">Number of Employees</Label>
                  <Input
                    id="employees"
                    name="employees"
                    type="number"
                    placeholder="5"
                    value={formData.employees}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => setStep(2)}>
                  Next: Financials
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
      
      {/* Step 2: Financials & Details */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Financial Information</CardTitle>
              <CardDescription>
                Provide key financial details for your listing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="askingPrice">Asking Price (CAD) *</Label>
                  <Input
                    id="askingPrice"
                    name="askingPrice"
                    type="number"
                    placeholder="250000"
                    value={formData.askingPrice}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="revenue">Annual Revenue (CAD) *</Label>
                  <Input
                    id="revenue"
                    name="revenue"
                    type="number"
                    placeholder="400000"
                    value={formData.revenue}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cashFlow">Annual Cash Flow (CAD) *</Label>
                  <Input
                    id="cashFlow"
                    name="cashFlow"
                    type="number"
                    placeholder="90000"
                    value={formData.cashFlow}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="reasonForSelling">Reason for Selling</Label>
                <Textarea
                  id="reasonForSelling"
                  name="reasonForSelling"
                  placeholder="e.g., Retirement, relocating, pursuing new opportunities..."
                  value={formData.reasonForSelling}
                  onChange={handleChange}
                  className="mt-1"
                  rows={2}
                />
              </div>
              
              <div>
                <Label htmlFor="uniqueFeatures">Unique Features & Highlights</Label>
                <Textarea
                  id="uniqueFeatures"
                  name="uniqueFeatures"
                  placeholder="What makes your business special? Prime location, loyal customers, unique products..."
                  value={formData.uniqueFeatures}
                  onChange={handleChange}
                  className="mt-1"
                  rows={3}
                />
              </div>
              
              <div>
                <Label htmlFor="targetBuyer">Ideal Buyer Profile</Label>
                <Textarea
                  id="targetBuyer"
                  name="targetBuyer"
                  placeholder="Who would be the perfect buyer? Industry experience, investment goals..."
                  value={formData.targetBuyer}
                  onChange={handleChange}
                  className="mt-1"
                  rows={2}
                />
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button onClick={handleGenerate} variant="gold" disabled={generating}>
                  {generating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate with AI
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
      
      {/* Step 3: Review & Edit Content */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Review Your Listing</CardTitle>
                  <CardDescription>
                    Edit the AI-generated content as needed
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleGenerate} disabled={generating}>
                  <RefreshCw className={`h-4 w-4 mr-2 ${generating ? 'animate-spin' : ''}`} />
                  Regenerate
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="title">Listing Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="teaser">Teaser (Short Description)</Label>
                <Textarea
                  id="teaser"
                  name="teaser"
                  value={formData.teaser}
                  onChange={handleChange}
                  className="mt-1"
                  rows={2}
                />
                <p className="text-xs text-navy-500 mt-1">
                  This appears in search results. Keep it compelling and under 200 characters.
                </p>
              </div>
              
              <div>
                <Label htmlFor="description">Full Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="mt-1"
                  rows={12}
                />
              </div>
              
              <div>
                <Label>Highlights</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.highlights.map((highlight, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button onClick={() => setStep(4)}>
                  Next: Settings
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
      
      {/* Step 4: Settings & Publish */}
      {step === 4 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Listing Settings</CardTitle>
              <CardDescription>
                Configure privacy and publish your listing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Confidential mode */}
              <div className="flex items-start gap-4 p-4 bg-navy-50 rounded-lg">
                <div className="h-10 w-10 rounded-lg bg-gold-100 flex items-center justify-center shrink-0">
                  <Shield className="h-5 w-5 text-gold-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-navy-900">Confidential Mode</h3>
                      <p className="text-sm text-navy-600">
                        Hide your business name and address until you approve a buyer
                      </p>
                    </div>
                    <Switch
                      checked={formData.confidential}
                      onCheckedChange={(checked) => setFormData({ ...formData, confidential: checked })}
                    />
                  </div>
                </div>
              </div>
              
              {!formData.confidential && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      name="businessName"
                      placeholder="Your Business Name"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      placeholder="123 Main St"
                      value={formData.address}
                      onChange={handleChange}
                      className="mt-1"
                    />
                  </div>
                </div>
              )}
              
              {/* Summary */}
              <div className="border rounded-lg p-4">
                <h3 className="font-medium text-navy-900 mb-3">Listing Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-navy-500">Category:</span>
                    <span className="ml-2 text-navy-900">{formData.category}</span>
                  </div>
                  <div>
                    <span className="text-navy-500">Location:</span>
                    <span className="ml-2 text-navy-900">{formData.city}, {formData.province}</span>
                  </div>
                  <div>
                    <span className="text-navy-500">Asking Price:</span>
                    <span className="ml-2 text-navy-900">${Number(formData.askingPrice).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-navy-500">Cash Flow:</span>
                    <span className="ml-2 text-navy-900">${Number(formData.cashFlow).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <Button variant="outline" onClick={() => setStep(3)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={() => handleSave('draft')}
                    disabled={saving}
                  >
                    Save as Draft
                  </Button>
                  <Button 
                    variant="gold" 
                    onClick={() => handleSave('pending')}
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      'Publish Listing'
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
