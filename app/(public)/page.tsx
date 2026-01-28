"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Shield, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Search,
  Building2,
  CheckCircle2,
  Star,
  MapPin,
  DollarSign
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { initializeDemoData, getActiveListings, type Listing } from '@/lib/storage'
import { businessCategories, subscriptionPlans } from '@/lib/ai'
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

const stats = [
  { label: 'Businesses Listed', value: '2,500+' },
  { label: 'Successful Sales', value: '$850M+' },
  { label: 'Active Buyers', value: '15,000+' },
  { label: 'Avg. Days to Sell', value: '120' },
]

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Listings',
    description: 'Generate compelling, professional listing copy in seconds with our AI writing assistant.',
  },
  {
    icon: Shield,
    title: 'Confidential Mode',
    description: 'Protect your business identity until you\'re ready to engage with qualified buyers.',
  },
  {
    icon: TrendingUp,
    title: 'Deal Readiness Score',
    description: 'Know exactly how prepared your business is for sale with our comprehensive assessment.',
  },
  {
    icon: Users,
    title: 'Qualified Buyer Network',
    description: 'Connect with verified, serious buyers actively looking to acquire businesses like yours.',
  },
]

const testimonials = [
  {
    name: 'Michael Chen',
    role: 'Former Owner, Pacific Tech Solutions',
    content: 'The AI listing builder helped me create a professional listing in minutes. Sold within 90 days!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    name: 'Sarah Williams',
    role: 'Acquired 3 businesses via SLP',
    content: 'As a serial acquirer, SLP\'s confidential mode and quality listings make deal sourcing so much easier.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    name: 'David Thompson',
    role: 'Business Broker, GTA',
    content: 'The Deal Readiness Score helps my clients understand exactly what they need to prepare before listing.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
]

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [searchCategory, setSearchCategory] = useState('')
  
  useEffect(() => {
    initializeDemoData()
    setListings(getActiveListings().slice(0, 3))
  }, [])
  
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Modern business buildings"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="goldOutline" className="mb-6 px-4 py-1.5 text-sm">
                Canada's #1 Business Marketplace
              </Badge>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-navy-900 tracking-tight"
            >
              Sell Your Business{' '}
              <span className="relative inline-block">
                <span className="relative z-10">with Confidence</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 150 2 298 10" stroke="#d4a012" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-navy-600 max-w-2xl mx-auto"
            >
              AI-powered listings, secure buyer connections, and expert tools to help you 
              achieve the best outcome for your business sale.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/register?role=seller">
                <Button size="xl" variant="gold" className="w-full sm:w-auto group">
                  List Your Business
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/listings">
                <Button size="xl" variant="outline" className="w-full sm:w-auto">
                  Browse Listings
                </Button>
              </Link>
            </motion.div>
          </div>
          
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <Card className="shadow-lg border-navy-100">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400" />
                    <Input 
                      placeholder="Search businesses..." 
                      className="pl-10 h-12 border-0 bg-navy-50 focus-visible:ring-1"
                    />
                  </div>
                  <Select value={searchCategory} onValueChange={setSearchCategory}>
                    <SelectTrigger className="w-full sm:w-48 h-12 border-0 bg-navy-50">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {businessCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Link href={`/listings${searchCategory ? `?category=${encodeURIComponent(searchCategory)}` : ''}`}>
                    <Button size="lg" className="h-12 px-8">
                      Search
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="bg-navy-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-display font-bold text-gold-500">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-navy-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Platform Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
              Everything You Need to Sell Successfully
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Our platform combines AI technology with proven business sale strategies 
              to maximize your chances of a successful exit.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full card-premium card-premium-hover">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-xl bg-navy-50 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-gold-600" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-navy-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-navy-600 text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Listings */}
      <section className="py-20 lg:py-28 bg-navy-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <Badge variant="secondary" className="mb-4">Featured Opportunities</Badge>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
                Latest Listings
              </h2>
            </div>
            <Link href="/listings">
              <Button variant="outline" className="group">
                View All Listings
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/listings/${listing.id}`}>
                  <Card className="h-full card-premium card-premium-hover overflow-hidden">
                    <div className="h-48 bg-navy-100 relative">
                      <Image
                        src={categoryImages[listing.category] || categoryImages['default']}
                        alt={listing.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                      {listing.confidential && (
                        <Badge variant="gold" className="absolute top-4 left-4">
                          <Shield className="h-3 w-3 mr-1" />
                          Confidential
                        </Badge>
                      )}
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
                      <div className="flex items-center justify-between pt-4 border-t border-navy-100">
                        <div>
                          <div className="text-xs text-navy-500">Asking Price</div>
                          <div className="font-semibold text-navy-900">
                            {formatCurrency(listing.askingPrice)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-navy-500">Cash Flow</div>
                          <div className="font-semibold text-emerald-600">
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
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Simple Process</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
              How It Works
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Create Your Listing',
                description: 'Use our AI-powered builder to create a compelling listing in minutes, or work with our team.',
              },
              {
                step: '02',
                title: 'Connect with Buyers',
                description: 'Receive inquiries from qualified, verified buyers through our secure messaging platform.',
              },
              {
                step: '03',
                title: 'Close the Deal',
                description: 'Negotiate, conduct due diligence, and close your sale with confidence and support.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="text-6xl font-display font-bold text-navy-100 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-display font-semibold text-navy-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-navy-600">
                  {item.description}
                </p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <div className="h-0.5 w-1/2 bg-navy-100" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="gold" className="mb-4">Success Stories</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Trusted by Business Owners Across Canada
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-navy-800 border-navy-700">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                      ))}
                    </div>
                    <p className="text-navy-200 mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full overflow-hidden relative">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-sm text-navy-400">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Transparent Pricing</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
              Plans That Grow With Your Business
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Start free, upgrade as you need. No hidden fees, cancel anytime.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full relative ${plan.popular ? 'border-2 border-gold-500 shadow-lg' : ''}`}>
                  {plan.popular && (
                    <Badge variant="gold" className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-display font-semibold text-navy-900">
                      {plan.name}
                    </h3>
                    <div className="mt-4">
                      <span className="text-4xl font-display font-bold text-navy-900">
                        ${plan.price}
                      </span>
                      <span className="text-navy-500">/{plan.interval}</span>
                    </div>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-navy-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/register?role=seller" className="block mt-6">
                      <Button 
                        variant={plan.popular ? 'gold' : 'outline'} 
                        className="w-full"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/pricing" className="text-sm text-navy-600 hover:text-navy-900 underline underline-offset-4">
              View full pricing details →
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-navy-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-navy-900 overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80"
                alt="Business handshake"
                fill
                sizes="100vw"
                className="object-cover opacity-20"
              />
            </div>
            <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
                Ready to Sell Your Business?
              </h2>
              <p className="text-lg text-navy-300 max-w-2xl mx-auto mb-8">
                Join thousands of successful business owners who have trusted SLP 
                to connect them with qualified buyers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register?role=seller">
                  <Button size="xl" variant="gold" className="w-full sm:w-auto">
                    List Your Business Free
                  </Button>
                </Link>
                <Link href="/coming-soon?feature=deal-readiness">
                  <Button size="xl" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-navy-900">
                    Check Your Deal Readiness
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
