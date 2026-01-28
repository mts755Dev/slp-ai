"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Search, 
  MoreVertical, 
  ExternalLink, 
  CheckCircle2,
  XCircle,
  Eye,
  Shield,
  Trash2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getListings, updateListing, type Listing } from '@/lib/storage'
import { formatCurrency, formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/use-toast'

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [filteredListings, setFilteredListings] = useState<Listing[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  
  useEffect(() => {
    const allListings = getListings()
    setListings(allListings)
    setFilteredListings(allListings)
  }, [])
  
  useEffect(() => {
    let filtered = [...listings]
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(l => 
        l.title.toLowerCase().includes(query) ||
        l.category.toLowerCase().includes(query) ||
        l.location.city.toLowerCase().includes(query)
      )
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(l => l.status === statusFilter)
    }
    
    setFilteredListings(filtered)
  }, [listings, searchQuery, statusFilter])
  
  const handleStatusChange = (listingId: string, status: Listing['status']) => {
    updateListing(listingId, { status })
    setListings(listings.map(l => l.id === listingId ? { ...l, status } : l))
    toast({
      title: 'Status updated',
      description: `Listing status changed to ${status}.`,
    })
  }
  
  const getStatusBadge = (status: Listing['status']) => {
    const variants: Record<Listing['status'], { variant: 'success' | 'gold' | 'secondary' | 'default' | 'destructive', label: string }> = {
      active: { variant: 'success', label: 'Active' },
      pending: { variant: 'gold', label: 'Pending' },
      draft: { variant: 'secondary', label: 'Draft' },
      sold: { variant: 'default', label: 'Sold' },
      archived: { variant: 'destructive', label: 'Archived' },
    }
    const { variant, label } = variants[status]
    return <Badge variant={variant}>{label}</Badge>
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-navy-900">Listings</h1>
        <p className="text-navy-600 mt-1">Manage and moderate business listings</p>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
          <Input
            placeholder="Search listings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="sold">Sold</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Listings table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-navy-100">
                  <th className="text-left p-4 font-medium text-navy-700">Listing</th>
                  <th className="text-left p-4 font-medium text-navy-700">Category</th>
                  <th className="text-left p-4 font-medium text-navy-700">Price</th>
                  <th className="text-left p-4 font-medium text-navy-700">Status</th>
                  <th className="text-left p-4 font-medium text-navy-700">Stats</th>
                  <th className="text-right p-4 font-medium text-navy-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredListings.map((listing, index) => (
                  <motion.tr
                    key={listing.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-navy-50 hover:bg-navy-50/50"
                  >
                    <td className="p-4">
                      <div className="max-w-xs">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-navy-900 truncate">{listing.title}</p>
                          {listing.confidential && (
                            <Shield className="h-4 w-4 text-gold-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-navy-500 truncate">
                          {listing.location.city}, {listing.location.province}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline">{listing.category}</Badge>
                    </td>
                    <td className="p-4 font-medium text-navy-900">
                      {formatCurrency(listing.askingPrice)}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(listing.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4 text-sm text-navy-600">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {listing.views}
                        </span>
                        <span>{listing.inquiries} inquiries</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <Link href={`/listings/${listing.id}`} target="_blank">
                          <Button variant="ghost" size="icon">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {listing.status !== 'active' && (
                              <DropdownMenuItem onClick={() => handleStatusChange(listing.id, 'active')}>
                                <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-500" />
                                Approve
                              </DropdownMenuItem>
                            )}
                            {listing.status === 'active' && (
                              <DropdownMenuItem onClick={() => handleStatusChange(listing.id, 'archived')}>
                                <XCircle className="h-4 w-4 mr-2 text-red-500" />
                                Unpublish
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleStatusChange(listing.id, 'archived')}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Archive
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredListings.length === 0 && (
            <div className="text-center py-12">
              <p className="text-navy-600">No listings found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
