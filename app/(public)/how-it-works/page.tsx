"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { 
  ArrowRight, 
  FileEdit, 
  Users, 
  MessageSquare, 
  Briefcase,
  Shield,
  Sparkles,
  TrendingUp,
  Search,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const sellerSteps = [
  {
    icon: FileEdit,
    title: 'Create Your Listing',
    description: 'Use our AI-powered listing builder to create a professional, compelling listing in minutes. Simply answer a few questions about your business, and our AI will generate polished copy that attracts serious buyers.',
    features: ['AI-generated descriptions', 'Professional formatting', 'Confidential mode option'],
  },
  {
    icon: TrendingUp,
    title: 'Get Your Deal Readiness Score',
    description: 'Complete our comprehensive assessment to understand how prepared your business is for sale. Get actionable recommendations to increase your chances of a successful exit.',
    features: ['Comprehensive evaluation', 'Category breakdown', 'Improvement recommendations'],
  },
  {
    icon: MessageSquare,
    title: 'Receive Qualified Inquiries',
    description: 'Our platform pre-qualifies buyers so you only spend time with serious prospects. Manage all communications through our secure messaging system.',
    features: ['Buyer verification', 'Secure messaging', 'Inquiry management'],
  },
  {
    icon: Briefcase,
    title: 'Close the Deal',
    description: 'Work with your selected buyer to negotiate terms, conduct due diligence, and complete the transaction. Our platform supports you through every step.',
    features: ['Document sharing', 'Timeline tracking', 'Expert support'],
  },
]

const buyerSteps = [
  {
    icon: Search,
    title: 'Browse Listings',
    description: 'Search our extensive database of businesses for sale across Canada. Filter by industry, location, price range, and more to find the perfect opportunity.',
  },
  {
    icon: Shield,
    title: 'Verify Your Profile',
    description: 'Complete our buyer verification process to gain access to confidential listings and connect directly with motivated sellers.',
  },
  {
    icon: MessageSquare,
    title: 'Send Inquiries',
    description: 'Express your interest in businesses that match your criteria. Our secure messaging system protects both parties throughout the process.',
  },
  {
    icon: Briefcase,
    title: 'Acquire Your Business',
    description: 'Work with the seller to conduct due diligence, negotiate terms, and complete your acquisition with confidence.',
  },
]

const benefits = [
  {
    title: 'Save Time',
    description: 'AI-powered tools automate the tedious parts of listing creation and buyer communication.',
    stat: '75%',
    statLabel: 'less time creating listings',
  },
  {
    title: 'Reach More Buyers',
    description: 'Our platform connects you with thousands of qualified, actively searching buyers across Canada.',
    stat: '15K+',
    statLabel: 'active buyers',
  },
  {
    title: 'Sell Faster',
    description: 'Well-prepared listings with our Deal Readiness Score sell significantly faster than average.',
    stat: '120',
    statLabel: 'avg. days to sell',
  },
]

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
            alt="Business meeting"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="gold" className="mb-6">How It Works</Badge>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
              Your Path to a Successful Business Sale
            </h1>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              Whether you're selling or buying, our platform makes the process 
              simple, secure, and successful.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* For Sellers */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">For Sellers</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
              Sell Your Business with Confidence
            </h2>
            <p className="mt-4 text-lg text-navy-600 max-w-2xl mx-auto">
              Our step-by-step process guides you from listing creation to closing the deal.
            </p>
          </div>
          
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-navy-100 hidden lg:block" />
            
            <div className="space-y-12">
              {sellerSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1">
                    <Card className="card-premium">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="h-14 w-14 rounded-2xl bg-gold-50 flex items-center justify-center">
                            <step.icon className="h-7 w-7 text-gold-600" />
                          </div>
                          <div>
                            <Badge variant="outline" className="mb-1">Step {index + 1}</Badge>
                            <h3 className="text-xl font-display font-semibold text-navy-900">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-navy-600 mb-4">{step.description}</p>
                        <ul className="space-y-2">
                          {step.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-sm text-navy-700">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Center dot */}
                  <div className="hidden lg:flex h-12 w-12 rounded-full bg-navy-900 text-white items-center justify-center font-display font-bold text-lg z-10">
                    {index + 1}
                  </div>
                  
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/register?role=seller">
              <Button variant="gold" size="lg">
                Start Selling Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Benefits */}
      <section className="py-20 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-gold-500 mb-2">
                  {benefit.stat}
                </div>
                <div className="text-sm text-navy-400 mb-4">{benefit.statLabel}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-navy-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* For Buyers */}
      <section className="py-20 bg-navy-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">For Buyers</Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900">
              Find Your Perfect Business
            </h2>
            <p className="mt-4 text-lg text-navy-600 max-w-2xl mx-auto">
              Our platform makes it easy to discover, evaluate, and acquire businesses 
              that match your investment criteria.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {buyerSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full card-premium card-premium-hover">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-xl bg-navy-900 text-white flex items-center justify-center font-display font-bold text-lg mb-4">
                      {index + 1}
                    </div>
                    <div className="h-10 w-10 rounded-lg bg-navy-50 flex items-center justify-center mb-4">
                      <step.icon className="h-5 w-5 text-navy-700" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-navy-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-navy-600">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/listings">
              <Button variant="outline" size="lg">
                Browse Listings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* AI Features */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="gold" className="mb-4">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-900 mb-4">
                Let AI Do the Heavy Lifting
              </h2>
              <p className="text-lg text-navy-600 mb-6">
                Our AI-powered tools help you create professional listings in minutes, 
                not hours. Simply provide basic information about your business, and 
                our AI will generate compelling copy that attracts buyers.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Professional listing descriptions',
                  'Compelling headlines and teasers',
                  'Highlight suggestions',
                  'SEO-optimized content',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    <span className="text-navy-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register?role=seller">
                <Button variant="gold">
                  Try AI Listing Builder
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-gold-100 to-navy-100 rounded-3xl blur-2xl opacity-50" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
                  alt="Team working on laptop"
                  width={600}
                  height={400}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80"
            alt="Briefcase"
            fill
            sizes="100vw"
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-navy-300 mb-8">
            Join thousands of business owners and buyers on Canada's premier marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?role=seller">
              <Button variant="gold" size="lg">
                List Your Business
              </Button>
            </Link>
            <Link href="/register?role=buyer">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                Register as Buyer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
