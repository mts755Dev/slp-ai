"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  MapPin, 
  Building2, 
  Shield, 
  Calendar,
  Users,
  TrendingUp,
  MessageSquare,
  Share2,
  Heart,
  Eye,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { 
  getListingById, 
  updateListing,
  createInquiry,
  type Listing 
} from '@/lib/storage'
import { useAuthStore, useListingStore } from '@/lib/store'
import { formatCurrency, formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

// Category images for listings
const categoryImages: Record<string, string> = {
  'Food & Beverage': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80',
  'Professional Services': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
  'Automotive': 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=1200&q=80',
  'Retail': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
  'Healthcare': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80',
  'Technology': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
  'Manufacturing': 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200&q=80',
  'Construction': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  'default': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
}

export default function ListingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const { incrementViews } = useListingStore()
  
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [showInquiryModal, setShowInquiryModal] = useState(false)
  const [inquiryMessage, setInquiryMessage] = useState('')
  const [inquiryPhone, setInquiryPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  
  useEffect(() => {
    if (params.id) {
      const found = getListingById(params.id as string)
      if (found) {
        setListing(found)
        // Increment views
        updateListing(found.id, { views: found.views + 1 })
      }
      setLoading(false)
    }
  }, [params.id])
  
  const handleInquiry = async () => {
    if (!user || !listing) return
    
    if (!inquiryMessage.trim()) {
      toast({
        title: 'Message required',
        description: 'Please enter a message for the seller.',
        variant: 'destructive',
      })
      return
    }
    
    setSubmitting(true)
    
    try {
      createInquiry({
        listingId: listing.id,
        buyerId: user.id,
        sellerId: listing.sellerId,
        message: inquiryMessage,
        buyerName: user.name,
        buyerEmail: user.email,
        buyerPhone: inquiryPhone || undefined,
        status: 'new',
      })
      
      toast({
        title: 'Inquiry sent!',
        description: 'The seller will be notified and can respond through the platform.',
        variant: 'success',
      })
      
      setShowInquiryModal(false)
      setInquiryMessage('')
      setInquiryPhone('')
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send inquiry. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSubmitting(false)
    }
  }
  
  if (loading) {
    return (
      <div className="min-h-screen bg-navy-50/50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-900" />
      </div>
    )
  }
  
  if (!listing) {
    return (
      <div className="min-h-screen bg-navy-50/50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-navy-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-navy-900 mb-2">Listing Not Found</h2>
            <p className="text-navy-600 mb-6">
              This listing may have been removed or is no longer available.
            </p>
            <Link href="/listings">
              <Button>Browse Listings</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }
  
  const multiple = (listing.askingPrice / listing.cashFlow).toFixed(1)
  
  return (
    <div className="min-h-screen bg-navy-50/50">
      {/* Back button */}
      <div className="bg-white border-b border-navy-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/listings" className="inline-flex items-center text-sm text-navy-600 hover:text-navy-900">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Listings
          </Link>
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <Card className="overflow-hidden">
              <div className="h-64 sm:h-96 bg-navy-100 relative">
                <Image
                  src={categoryImages[listing.category] || categoryImages['default']}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                {listing.confidential && (
                  <Badge variant="gold" className="absolute top-4 left-4">
                    <Shield className="h-3 w-3 mr-1" />
                    Confidential Listing
                  </Badge>
                )}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    className="h-9 w-9 bg-white/90 backdrop-blur-sm hover:bg-white"
                    onClick={() => toast({
                      title: "Coming Soon!",
                      description: "Save Listing feature will be available soon.",
                    })}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    className="h-9 w-9 bg-white/90 backdrop-blur-sm hover:bg-white"
                    onClick={() => toast({
                      title: "Coming Soon!",
                      description: "Share feature will be available soon.",
                    })}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                    <Eye className="h-3 w-3 mr-1" />
                    {listing.views} views
                  </Badge>
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                    <Clock className="h-3 w-3 mr-1" />
                    Listed {formatDate(listing.createdAt)}
                  </Badge>
                </div>
              </div>
            </Card>
            
            {/* Title & Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Badge variant="outline" className="mb-3">{listing.category}</Badge>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-navy-900 mb-3">
                {listing.title}
              </h1>
              <div className="flex items-center gap-4 text-navy-600">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {listing.location.city}, {listing.location.province}, {listing.location.country}
                </span>
                {listing.yearEstablished && (
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Est. {listing.yearEstablished}
                  </span>
                )}
                {listing.employees && (
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {listing.employees} employees
                  </span>
                )}
              </div>
            </motion.div>
            
            {/* Highlights */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-navy-900 mb-4">Business Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {listing.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      <span className="text-navy-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Teaser */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-navy-900 mb-4">Overview</h2>
                <p className="text-navy-600 text-lg leading-relaxed">
                  {listing.teaser}
                </p>
              </CardContent>
            </Card>
            
            {/* Full Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-navy-900 mb-4">Business Description</h2>
                <div className="prose-listing whitespace-pre-wrap">
                  {listing.description.split('\n').map((paragraph, index) => {
                    if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                      return (
                        <h3 key={index} className="text-lg font-display font-semibold text-navy-900 mt-5 mb-2">
                          {paragraph.replace(/\*\*/g, '')}
                        </h3>
                      )
                    }
                    if (paragraph.startsWith('- ')) {
                      return (
                        <ul key={index} className="list-disc pl-6 mb-4 space-y-1">
                          <li className="text-navy-700">{paragraph.replace('- ', '')}</li>
                        </ul>
                      )
                    }
                    if (paragraph.trim()) {
                      return <p key={index} className="text-navy-700 mb-4">{paragraph}</p>
                    }
                    return null
                  })}
                </div>
              </CardContent>
            </Card>
            
            {/* Reason for Selling */}
            {listing.reasonForSelling && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-navy-900 mb-4">Reason for Selling</h2>
                  <p className="text-navy-600">{listing.reasonForSelling}</p>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Financial Summary */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-navy-100">
                  <span className="text-navy-600">Asking Price</span>
                  <span className="text-2xl font-display font-bold text-navy-900">
                    {formatCurrency(listing.askingPrice)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-navy-600">Revenue</span>
                  <span className="font-semibold text-navy-900">
                    {formatCurrency(listing.revenue)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-navy-600">Cash Flow</span>
                  <span className="font-semibold text-emerald-600">
                    {formatCurrency(listing.cashFlow)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-navy-600">Multiple</span>
                  <span className="font-semibold text-navy-900">{multiple}x</span>
                </div>
                
                <Separator />
                
                {/* CTA Buttons */}
                <div className="space-y-3 pt-2">
                  {isAuthenticated ? (
                    user?.role === 'seller' && user?.id === listing.sellerId ? (
                      <Link href={`/dashboard/listings/${listing.id}`}>
                        <Button className="w-full" variant="gold">
                          Edit Listing
                        </Button>
                      </Link>
                    ) : (
                      <Button 
                        className="w-full" 
                        variant="gold"
                        onClick={() => setShowInquiryModal(true)}
                      >
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Contact Seller
                      </Button>
                    )
                  ) : (
                    <Link href="/login">
                      <Button className="w-full" variant="gold">
                        Sign In to Inquire
                      </Button>
                    </Link>
                  )}
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => toast({
                      title: "Coming Soon!",
                      description: "Save Listing feature will be available soon.",
                      variant: "default",
                    })}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Save Listing
                  </Button>
                </div>
                
                {listing.confidential && (
                  <div className="bg-gold-50 rounded-lg p-4 mt-4">
                    <div className="flex items-start gap-2">
                      <Shield className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gold-800">Confidential Listing</p>
                        <p className="text-xs text-gold-700 mt-1">
                          Business name and address will be disclosed after signing an NDA.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Inquiry Modal */}
      <Dialog open={showInquiryModal} onOpenChange={setShowInquiryModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact Seller</DialogTitle>
            <DialogDescription>
              Send a message to express your interest in this business.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="message"
                placeholder="I'm interested in learning more about this business opportunity..."
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                rows={5}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="phone">Phone Number (optional)</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Your phone number for follow-up"
                value={inquiryPhone}
                onChange={(e) => setInquiryPhone(e.target.value)}
                className="mt-1"
              />
            </div>
            
            <div className="bg-navy-50 rounded-lg p-3">
              <p className="text-sm text-navy-600">
                Your contact information ({user?.email}) will be shared with the seller.
              </p>
            </div>
            
            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => setShowInquiryModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                variant="gold" 
                onClick={handleInquiry}
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? 'Sending...' : 'Send Inquiry'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
