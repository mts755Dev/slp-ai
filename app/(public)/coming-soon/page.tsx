"use client"

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Rocket, ArrowLeft, Bell, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/use-toast'

const featureNames: Record<string, string> = {
  'contact': 'Contact Us',
  'about': 'About Us',
  'careers': 'Careers',
  'press': 'Press',
  'privacy': 'Privacy Policy',
  'terms': 'Terms of Service',
  'cookies': 'Cookie Policy',
  'success-stories': 'Success Stories',
  'financing': 'Financing Options',
  'guides': 'Guides & Resources',
  'forgot-password': 'Password Recovery',
  'buyer': 'Buyer Dashboard',
  'settings': 'Account Settings',
  'deal-readiness': 'Deal Readiness Assessment',
  'notifications': 'Notifications',
  'analytics': 'Analytics Dashboard',
  'messages': 'Messages',
  'billing': 'Billing & Payments',
  'api': 'API Access',
  'default': 'This Feature',
}

function ComingSoonContent() {
  const searchParams = useSearchParams()
  const feature = searchParams.get('feature') || 'default'
  const featureName = featureNames[feature] || featureNames['default']
  
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      toast({
        title: "You're on the list!",
        description: "We'll notify you when this feature launches.",
        variant: 'success',
      })
    }
  }
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg w-full text-center"
      >
        <div className="mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
            className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-gold-100 mb-6"
          >
            <Rocket className="h-10 w-10 text-gold-600" />
          </motion.div>
          
          <Badge variant="gold" className="mb-4">Coming Soon</Badge>
          
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-900 mb-4">
            {featureName} is Coming Soon
          </h1>
          
          <p className="text-lg text-navy-600 mb-8">
            We're working hard to bring you this feature. 
            Subscribe to be notified when it launches!
          </p>
        </div>
        
        <Card className="mb-8">
          <CardContent className="p-6">
            {subscribed ? (
              <div className="text-center py-4">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                  <Bell className="h-6 w-6 text-emerald-600" />
                </div>
                <p className="font-medium text-navy-900">You're on the list!</p>
                <p className="text-sm text-navy-600 mt-1">
                  We'll email you when {featureName.toLowerCase()} is ready.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
                <Button type="submit" variant="gold">
                  Notify Me
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/listings">
            <Button variant="default">
              Browse Listings
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

function LoadingFallback() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full text-center">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-gold-100 mb-6">
          <Rocket className="h-10 w-10 text-gold-600" />
        </div>
        <div className="animate-pulse">
          <div className="h-8 bg-navy-100 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-4 bg-navy-100 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    </div>
  )
}

export default function ComingSoonPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <ComingSoonContent />
    </Suspense>
  )
}
