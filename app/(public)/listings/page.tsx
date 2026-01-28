"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  MapPin, 
  Building2, 
  Shield, 
  SlidersHorizontal,
  X,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { initializeDemoData, getActiveListings, type Listing } from '@/lib/storage'
import { businessCategories, canadianProvinces } from '@/lib/ai'
import { formatCurrency } from '@/lib/utils'

// Category images for listings
const categoryImages: Record<string, string> = {
  'Food & Beverage': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80',
  'Professional Services': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  'Automotive': 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80',
  'Retail': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  'Healthcare': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
  'Technology': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
  'Manufacturing': 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80',
  'Construction': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  'default': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
}

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [filteredListings, setFilteredListings] = useState<Listing[]>([])
  const [showFilters, setShowFilters] = useState(false)
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('')
  const [province, setProvince] = useState('')
  const [priceRange, setPriceRange] = useState([0, 1000000])
  const [showConfidential, setShowConfidential] = useState(true)
  const [sortBy, setSortBy] = useState('newest')
  
  useEffect(() => {
    initializeDemoData()
    const active = getActiveListings()
    setListings(active)
    setFilteredListings(active)
  }, [])
  
  useEffect(() => {
    let filtered = [...listings]
    
    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(l => 
        l.title.toLowerCase().includes(query) ||
        l.teaser.toLowerCase().includes(query) ||
        l.category.toLowerCase().includes(query) ||
        l.location.city.toLowerCase().includes(query)
      )
    }
    
    // Category filter
    if (category) {
      filtered = filtered.filter(l => l.category === category)
    }
    
    // Province filter
    if (province) {
      filtered = filtered.filter(l => l.location.province === province)
    }
    
    // Price range
    filtered = filtered.filter(l => 
      l.askingPrice >= priceRange[0] && l.askingPrice <= priceRange[1]
    )
    
    // Confidential filter
    if (!showConfidential) {
      filtered = filtered.filter(l => !l.confidential)
    }
    
    // Sort
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'price-low':
        filtered.sort((a, b) => a.askingPrice - b.askingPrice)
        break
      case 'price-high':
        filtered.sort((a, b) => b.askingPrice - a.askingPrice)
        break
      case 'cashflow':
        filtered.sort((a, b) => b.cashFlow - a.cashFlow)
        break
    }
    
    setFilteredListings(filtered)
  }, [listings, searchQuery, category, province, priceRange, showConfidential, sortBy])
  
  const clearFilters = () => {
    setSearchQuery('')
    setCategory('')
    setProvince('')
    setPriceRange([0, 1000000])
    setShowConfidential(true)
    setSortBy('newest')
  }
  
  const hasActiveFilters = searchQuery || category || province || priceRange[0] > 0 || priceRange[1] < 1000000 || !showConfidential
  
  return (
    <div className="min-h-screen bg-navy-50/50">
      {/* Header */}
      <section className="bg-white border-b border-navy-100 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-navy-900">
                Business Listings
              </h1>
              <p className="mt-1 text-navy-600">
                {filteredListings.length} businesses available across Canada
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400" />
                <Input 
                  placeholder="Search listings..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge variant="gold" className="ml-2 h-5 w-5 p-0 justify-center">!</Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-72 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-navy-900 flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filters
                  </h2>
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      Clear all
                    </Button>
                  )}
                </div>
                
                <div className="space-y-6">
                  {/* Category */}
                  <div>
                    <Label className="mb-2 block">Category</Label>
                  <Select value={category || "all"} onValueChange={(v) => setCategory(v === "all" ? "" : v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All categories</SelectItem>
                      {businessCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  </div>
                  
                  {/* Province */}
                  <div>
                    <Label className="mb-2 block">Province</Label>
                  <Select value={province || "all"} onValueChange={(v) => setProvince(v === "all" ? "" : v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All provinces" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All provinces</SelectItem>
                      {canadianProvinces.map((prov) => (
                        <SelectItem key={prov.code} value={prov.code}>{prov.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  </div>
                  
                  {/* Price Range */}
                  <div>
                    <Label className="mb-4 block">
                      Price Range: {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                    </Label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={0}
                      max={1000000}
                      step={25000}
                      className="mt-2"
                    />
                  </div>
                  
                  {/* Confidential */}
                  <div className="flex items-center gap-2">
                    <Checkbox 
                      id="confidential" 
                      checked={showConfidential}
                      onCheckedChange={(checked) => setShowConfidential(checked as boolean)}
                    />
                    <Label htmlFor="confidential" className="cursor-pointer">
                      Include confidential listings
                    </Label>
                  </div>
                  
                  {/* Sort */}
                  <div>
                    <Label className="mb-2 block">Sort by</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="cashflow">Highest Cash Flow</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button 
                  className="w-full mt-6 lg:hidden" 
                  onClick={() => setShowFilters(false)}
                >
                  Apply Filters
                </Button>
              </CardContent>
            </Card>
          </aside>
          
          {/* Listings Grid */}
          <div className="flex-1">
            {filteredListings.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Building2 className="h-12 w-12 text-navy-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">No listings found</h3>
                  <p className="text-navy-600 mb-4">
                    Try adjusting your filters or search query.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredListings.map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link href={`/listings/${listing.id}`}>
                      <Card className="h-full card-premium card-premium-hover overflow-hidden group">
                        <div className="h-48 bg-navy-100 relative overflow-hidden">
                          <Image
                            src={categoryImages[listing.category] || categoryImages['default']}
                            alt={listing.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/20 to-transparent" />
                          {listing.confidential && (
                            <Badge variant="gold" className="absolute top-4 left-4">
                              <Shield className="h-3 w-3 mr-1" />
                              Confidential
                            </Badge>
                          )}
                          <Badge variant="secondary" className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm">
                            {listing.category}
                          </Badge>
                        </div>
                        <CardContent className="p-5">
                          <div className="flex items-center gap-2 text-sm text-navy-500 mb-2">
                            <MapPin className="h-4 w-4" />
                            <span>{listing.location.city}, {listing.location.province}</span>
                          </div>
                          <h3 className="text-lg font-display font-semibold text-navy-900 mb-2 line-clamp-2">
                            {listing.title}
                          </h3>
                          <p className="text-sm text-navy-600 mb-4 line-clamp-2">
                            {listing.teaser}
                          </p>
                          
                          {/* Highlights */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {listing.highlights.slice(0, 3).map((highlight) => (
                              <Badge key={highlight} variant="outline" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                          
                          {/* Financials */}
                          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-navy-100">
                            <div>
                              <div className="text-xs text-navy-500">Asking</div>
                              <div className="font-semibold text-navy-900 text-sm">
                                {formatCurrency(listing.askingPrice)}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-navy-500">Revenue</div>
                              <div className="font-semibold text-navy-900 text-sm">
                                {formatCurrency(listing.revenue)}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-navy-500">Cash Flow</div>
                              <div className="font-semibold text-emerald-600 text-sm">
                                {formatCurrency(listing.cashFlow)}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
