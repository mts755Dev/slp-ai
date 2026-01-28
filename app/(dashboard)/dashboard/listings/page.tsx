"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Plus, 
  FileText, 
  Eye, 
  MessageSquare, 
  MoreVertical,
  Edit,
  Trash2,
  ExternalLink,
  Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { useAuthStore, useListingStore } from '@/lib/store'
import { getListingsBySeller, type Listing } from '@/lib/storage'
import { formatCurrency, formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

// Category images for listings
const categoryImages: Record<string, string> = {
  'Food & Beverage': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80',
  'Professional Services': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80',
  'Automotive': 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=400&q=80',
  'Retail': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80',
  'Healthcare': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80',
  'Technology': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
  'Manufacturing': 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&q=80',
  'Construction': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80',
  'default': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80',
}

export default function ListingsPage() {
  const { user } = useAuthStore()
  const { deleteListing } = useListingStore()
  const [listings, setListings] = useState<Listing[]>([])
  const [deleteId, setDeleteId] = useState<string | null>(null)
  
  useEffect(() => {
    if (user) {
      setListings(getListingsBySeller(user.id))
    }
  }, [user])
  
  const handleDelete = () => {
    if (deleteId) {
      deleteListing(deleteId)
      setListings(listings.filter(l => l.id !== deleteId))
      toast({
        title: 'Listing deleted',
        description: 'Your listing has been removed.',
      })
      setDeleteId(null)
    }
  }
  
  const getStatusBadge = (status: Listing['status']) => {
    const variants: Record<Listing['status'], { variant: 'default' | 'secondary' | 'success' | 'gold' | 'destructive', label: string }> = {
      draft: { variant: 'secondary', label: 'Draft' },
      pending: { variant: 'gold', label: 'Pending Review' },
      active: { variant: 'success', label: 'Active' },
      sold: { variant: 'default', label: 'Sold' },
      archived: { variant: 'secondary', label: 'Archived' },
    }
    const { variant, label } = variants[status]
    return <Badge variant={variant}>{label}</Badge>
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-navy-900">My Listings</h1>
          <p className="text-navy-600 mt-1">
            Manage your business listings
          </p>
        </div>
        <Link href="/dashboard/listings/new">
          <Button variant="gold">
            <Plus className="h-4 w-4 mr-2" />
            Create Listing
          </Button>
        </Link>
      </div>
      
      {/* Listings grid */}
      {listings.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <FileText className="h-12 w-12 text-navy-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-navy-900 mb-2">No listings yet</h3>
            <p className="text-navy-600 mb-6 max-w-md mx-auto">
              Create your first listing to start attracting potential buyers for your business.
            </p>
            <Link href="/dashboard/listings/new">
              <Button variant="gold">
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Listing
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {listings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="card-premium card-premium-hover">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Listing image */}
                    <div className="h-24 w-24 lg:h-20 lg:w-20 rounded-lg overflow-hidden shrink-0 relative">
                      <Image
                        src={categoryImages[listing.category] || categoryImages['default']}
                        alt={listing.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    
                    {/* Listing info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusBadge(listing.status)}
                        {listing.confidential && (
                          <Badge variant="goldOutline" className="gap-1">
                            <Shield className="h-3 w-3" />
                            Confidential
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-navy-900 truncate">
                        {listing.title}
                      </h3>
                      <p className="text-sm text-navy-600 truncate">
                        {listing.location.city}, {listing.location.province} · {listing.category}
                      </p>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-6 lg:gap-8">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-navy-900">
                          {formatCurrency(listing.askingPrice)}
                        </div>
                        <div className="text-xs text-navy-500">Asking Price</div>
                      </div>
                      <div className="text-center hidden sm:block">
                        <div className="flex items-center justify-center gap-1 text-lg font-semibold text-navy-900">
                          <Eye className="h-4 w-4" />
                          {listing.views}
                        </div>
                        <div className="text-xs text-navy-500">Views</div>
                      </div>
                      <div className="text-center hidden sm:block">
                        <div className="flex items-center justify-center gap-1 text-lg font-semibold text-navy-900">
                          <MessageSquare className="h-4 w-4" />
                          {listing.inquiries}
                        </div>
                        <div className="text-xs text-navy-500">Inquiries</div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Link href={`/dashboard/listings/${listing.id}`}>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </Link>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/listings/${listing.id}`} target="_blank">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Public Listing
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => setDeleteId(listing.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                  
                  {/* Updated date */}
                  <div className="mt-4 pt-4 border-t border-navy-100 text-xs text-navy-500">
                    Last updated {formatDate(listing.updatedAt)}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
      
      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Listing</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this listing? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
