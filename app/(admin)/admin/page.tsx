"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Users, 
  FileText, 
  MessageSquare, 
  DollarSign,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getUsers, getListings, getInquiries, type User, type Listing } from '@/lib/storage'
import { formatCurrency, formatDate } from '@/lib/utils'

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [listings, setListings] = useState<Listing[]>([])
  const [inquiriesCount, setInquiriesCount] = useState(0)
  
  useEffect(() => {
    setUsers(getUsers())
    setListings(getListings())
    setInquiriesCount(getInquiries().length)
  }, [])
  
  const stats = [
    { 
      label: 'Total Users', 
      value: users.length, 
      icon: Users,
      change: '+12%',
      trend: 'up',
    },
    { 
      label: 'Active Listings', 
      value: listings.filter(l => l.status === 'active').length, 
      icon: FileText,
      change: '+8%',
      trend: 'up',
    },
    { 
      label: 'Total Inquiries', 
      value: inquiriesCount, 
      icon: MessageSquare,
      change: '+23%',
      trend: 'up',
    },
    { 
      label: 'Total Value Listed', 
      value: formatCurrency(listings.reduce((acc, l) => acc + l.askingPrice, 0)),
      icon: DollarSign,
      change: '+15%',
      trend: 'up',
    },
  ]
  
  const recentUsers = users.slice(-5).reverse()
  const recentListings = listings.slice(-5).reverse()
  
  return (
    <div className="space-y-8">
      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-navy-100 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-navy-700" />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl font-display font-bold text-navy-900">
                  {stat.value}
                </div>
                <div className="text-sm text-navy-600">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Recent activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent users */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Users</CardTitle>
            <Link href="/admin/users">
              <Badge variant="secondary" className="cursor-pointer">
                View all
                <ArrowRight className="h-3 w-3 ml-1" />
              </Badge>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div 
                  key={user.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-navy-50 transition-colors"
                >
                  <div className="h-10 w-10 rounded-full bg-navy-100 flex items-center justify-center">
                    <span className="font-medium text-navy-700 text-sm">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-navy-900 truncate">{user.name}</p>
                    <p className="text-sm text-navy-500 truncate">{user.email}</p>
                  </div>
                  <Badge variant={
                    user.role === 'admin' ? 'gold' : 
                    user.role === 'seller' ? 'default' : 
                    'secondary'
                  }>
                    {user.role}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Recent listings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Listings</CardTitle>
            <Link href="/admin/listings">
              <Badge variant="secondary" className="cursor-pointer">
                View all
                <ArrowRight className="h-3 w-3 ml-1" />
              </Badge>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentListings.map((listing) => (
                <div 
                  key={listing.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-navy-50 transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-navy-100 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-navy-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-navy-900 truncate">{listing.title}</p>
                    <p className="text-sm text-navy-500">
                      {formatCurrency(listing.askingPrice)} · {listing.location.city}
                    </p>
                  </div>
                  <Badge variant={
                    listing.status === 'active' ? 'success' : 
                    listing.status === 'pending' ? 'gold' : 
                    'secondary'
                  }>
                    {listing.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
