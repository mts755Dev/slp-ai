"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  FileText, 
  MessageSquare, 
  Eye, 
  TrendingUp,
  ArrowRight,
  Plus,
  Sparkles,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuthStore } from '@/lib/store'
import { getListingsBySeller, getInquiriesBySeller, type Listing, type Inquiry } from '@/lib/storage'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [listings, setListings] = useState<Listing[]>([])
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  
  useEffect(() => {
    if (user) {
      setListings(getListingsBySeller(user.id))
      setInquiries(getInquiriesBySeller(user.id))
    }
  }, [user])
  
  const activeListings = listings.filter(l => l.status === 'active')
  const totalViews = listings.reduce((acc, l) => acc + l.views, 0)
  const newInquiries = inquiries.filter(i => i.status === 'new')
  
  const stats = [
    { 
      label: 'Active Listings', 
      value: activeListings.length, 
      icon: FileText,
      href: '/dashboard/listings',
      change: '+1 this month',
    },
    { 
      label: 'Total Views', 
      value: totalViews, 
      icon: Eye,
      href: '/dashboard/listings',
      change: '+23% vs last week',
    },
    { 
      label: 'New Inquiries', 
      value: newInquiries.length, 
      icon: MessageSquare,
      href: '/dashboard/inquiries',
      change: '3 unread',
    },
    { 
      label: 'Deal Readiness', 
      value: '72%', 
      icon: TrendingUp,
      href: '/dashboard/readiness',
      change: 'Grade: B',
    },
  ]
  
  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-display font-bold text-navy-900">
          Welcome back, {user?.name.split(' ')[0]}!
        </h1>
        <p className="text-navy-600 mt-1">
          Here's what's happening with your listings today.
        </p>
      </motion.div>
      
      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={stat.href}>
              <Card className="card-premium card-premium-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center">
                      <stat.icon className="h-5 w-5 text-navy-700" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-navy-400" />
                  </div>
                  <div className="text-2xl font-display font-bold text-navy-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-navy-600">{stat.label}</div>
                  <div className="text-xs text-navy-400 mt-1">{stat.change}</div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
      
      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Create listing card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="h-full bg-navy-900 text-white overflow-hidden relative">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Analytics dashboard"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-20"
              />
            </div>
            <CardContent className="p-6 relative">
              <div className="h-12 w-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-gold-500" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">
                Create a New Listing
              </h3>
              <p className="text-navy-300 mb-6">
                Use our AI-powered builder to create a professional listing in minutes.
              </p>
              <Link href="/dashboard/listings/new">
                <Button variant="gold">
                  <Plus className="h-4 w-4 mr-2" />
                  New Listing
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Deal readiness card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-gold-600" />
                Deal Readiness Score
              </CardTitle>
              <CardDescription>
                How prepared is your business for sale?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl font-display font-bold text-navy-900">72%</div>
                <Badge variant="goldOutline">Grade B</Badge>
              </div>
              <Progress value={72} className="mb-4" />
              <div className="text-sm text-navy-600 mb-4">
                Improve your score to attract more serious buyers and achieve a better sale price.
              </div>
              <Link href="/dashboard/readiness">
                <Button variant="outline" className="w-full">
                  View Full Assessment
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Recent activity */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent listings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Listings</CardTitle>
            <Link href="/dashboard/listings">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {listings.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-10 w-10 text-navy-300 mx-auto mb-3" />
                <p className="text-navy-600 mb-4">No listings yet</p>
                <Link href="/dashboard/listings/new">
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    Create your first listing
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {listings.slice(0, 3).map((listing) => (
                  <Link 
                    key={listing.id} 
                    href={`/dashboard/listings/${listing.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-navy-50 transition-colors"
                  >
                    <div className="h-12 w-12 bg-navy-100 rounded-lg flex items-center justify-center shrink-0">
                      <FileText className="h-6 w-6 text-navy-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-navy-900 truncate">{listing.title}</p>
                      <p className="text-sm text-navy-500">
                        {formatCurrency(listing.askingPrice)} · {listing.views} views
                      </p>
                    </div>
                    <Badge 
                      variant={listing.status === 'active' ? 'success' : 'secondary'}
                    >
                      {listing.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Recent inquiries */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Inquiries</CardTitle>
            <Link href="/dashboard/inquiries">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {inquiries.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="h-10 w-10 text-navy-300 mx-auto mb-3" />
                <p className="text-navy-600">No inquiries yet</p>
                <p className="text-sm text-navy-500 mt-1">
                  Inquiries from interested buyers will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.slice(0, 3).map((inquiry) => (
                  <Link 
                    key={inquiry.id} 
                    href={`/dashboard/inquiries/${inquiry.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-navy-50 transition-colors"
                  >
                    <div className="h-12 w-12 bg-navy-100 rounded-full flex items-center justify-center shrink-0">
                      <span className="font-medium text-navy-700">
                        {inquiry.buyerName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-navy-900 truncate">{inquiry.buyerName}</p>
                      <p className="text-sm text-navy-500 truncate">{inquiry.message}</p>
                    </div>
                    {inquiry.status === 'new' && (
                      <Badge variant="gold">New</Badge>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Tips section */}
      {listings.length > 0 && (
        <Card className="border-gold-200 bg-gold-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-lg bg-gold-100 flex items-center justify-center shrink-0">
                <AlertCircle className="h-5 w-5 text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-navy-900 mb-1">Tip: Improve Your Listing</h3>
                <p className="text-sm text-navy-600">
                  Listings with complete financial information and detailed descriptions 
                  receive 3x more inquiries. Consider adding more details to your listings.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
