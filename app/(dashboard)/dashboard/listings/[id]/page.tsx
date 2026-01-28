"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Save, 
  Trash2, 
  Eye, 
  Shield,
  Loader2,
  AlertCircle,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { getListingById, updateListing, deleteListing, type Listing } from '@/lib/storage'
import { useAuthStore } from '@/lib/store'
import { businessCategories, canadianProvinces } from '@/lib/ai'
import { formatCurrency, formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

export default function EditListingPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuthStore()
  
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    teaser: '',
    description: '',
    category: '',
    askingPrice: '',
    revenue: '',
    cashFlow: '',
    city: '',
    province: '',
    yearEstablished: '',
    employees: '',
    reasonForSelling: '',
    confidential: false,
    status: 'draft' as 'draft' | 'active' | 'pending' | 'sold' | 'archived',
  })
  
  useEffect(() => {
    if (params.id) {
      const found = getListingById(params.id as string)
      if (found) {
        setListing(found)
        setFormData({
          title: found.title,
          teaser: found.teaser,
          description: found.description,
          category: found.category,
          askingPrice: found.askingPrice.toString(),
          revenue: found.revenue.toString(),
          cashFlow: found.cashFlow.toString(),
          city: found.location.city,
          province: found.location.province,
          yearEstablished: found.yearEstablished?.toString() || '',
          employees: found.employees?.toString() || '',
          reasonForSelling: found.reasonForSelling || '',
          confidential: found.confidential,
          status: found.status,
        })
      }
      setLoading(false)
    }
  }, [params.id])
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleSave = async () => {
    if (!listing) return
    
    setSaving(true)
    
    try {
      updateListing(listing.id, {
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
          country: listing.location.country,
        },
        yearEstablished: formData.yearEstablished ? Number(formData.yearEstablished) : undefined,
        employees: formData.employees ? Number(formData.employees) : undefined,
        reasonForSelling: formData.reasonForSelling,
        confidential: formData.confidential,
        status: formData.status,
      })
      
      toast({
        title: 'Changes saved',
        description: 'Your listing has been updated.',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not save changes. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }
  
  const handleDelete = () => {
    if (!listing) return
    
    deleteListing(listing.id)
    toast({
      title: 'Listing deleted',
      description: 'Your listing has been permanently deleted.',
      variant: 'success',
    })
    router.push('/dashboard/listings')
  }
  
  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900" />
      </div>
    )
  }
  
  if (!listing) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-navy-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-navy-900 mb-2">Listing Not Found</h2>
            <p className="text-navy-600 mb-6">
              This listing may have been deleted or you don't have permission to edit it.
            </p>
            <Link href="/dashboard/listings">
              <Button>Back to Listings</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Button variant="ghost" onClick={() => router.back()} className="mb-2">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-display font-bold text-navy-900">Edit Listing</h1>
          <p className="text-navy-600 mt-1 flex items-center gap-2">
            Last updated: {formatDate(listing.updatedAt)}
            <Badge variant={listing.status === 'active' ? 'success' : 'secondary'}>
              {listing.status}
            </Badge>
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/listings/${listing.id}`} target="_blank">
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </Link>
          <Button variant="gold" onClick={handleSave} disabled={saving}>
            {saving ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-display font-bold text-navy-900">{listing.views}</div>
            <div className="text-sm text-navy-500">Total Views</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-display font-bold text-navy-900">{listing.inquiries}</div>
            <div className="text-sm text-navy-500">Inquiries</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-display font-bold text-navy-900">
              {formatDate(listing.createdAt)}
            </div>
            <div className="text-sm text-navy-500">Listed</div>
          </CardContent>
        </Card>
      </div>
      
      {/* Main form */}
      <Card>
        <CardHeader>
          <CardTitle>Listing Details</CardTitle>
          <CardDescription>Edit your listing information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Title and teaser */}
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="teaser">Teaser</Label>
            <Textarea
              id="teaser"
              name="teaser"
              value={formData.teaser}
              onChange={handleChange}
              className="mt-1"
              rows={2}
            />
            <p className="text-xs text-navy-500 mt-1">
              This appears in search results. Keep it under 200 characters.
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
              rows={10}
            />
          </div>
          
          <Separator />
          
          {/* Category and location */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <Select 
                value={formData.category} 
                onValueChange={(v) => setFormData({ ...formData, category: v })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {businessCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(v) => setFormData({ ...formData, status: v as typeof formData.status })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending Review</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Province</Label>
              <Select 
                value={formData.province} 
                onValueChange={(v) => setFormData({ ...formData, province: v })}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {canadianProvinces.map((prov) => (
                    <SelectItem key={prov.code} value={prov.code}>{prov.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Separator />
          
          {/* Financial info */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="askingPrice">Asking Price (CAD)</Label>
              <Input
                id="askingPrice"
                name="askingPrice"
                type="number"
                value={formData.askingPrice}
                onChange={handleChange}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="revenue">Annual Revenue (CAD)</Label>
              <Input
                id="revenue"
                name="revenue"
                type="number"
                value={formData.revenue}
                onChange={handleChange}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="cashFlow">Annual Cash Flow (CAD)</Label>
              <Input
                id="cashFlow"
                name="cashFlow"
                type="number"
                value={formData.cashFlow}
                onChange={handleChange}
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="yearEstablished">Year Established</Label>
              <Input
                id="yearEstablished"
                name="yearEstablished"
                type="number"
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
                value={formData.employees}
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
              value={formData.reasonForSelling}
              onChange={handleChange}
              className="mt-1"
              rows={2}
            />
          </div>
          
          <Separator />
          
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
        </CardContent>
      </Card>
      
      {/* Danger zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions for this listing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-navy-900">Delete Listing</h3>
              <p className="text-sm text-navy-600">
                Permanently delete this listing and all associated data.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="text-red-600 hover:bg-red-50 border-red-200"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Delete confirmation dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Listing</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this listing? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 justify-end mt-4">
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete Listing
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
