"use client"

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useAuthStore } from '@/lib/store'
import { toast } from '@/components/ui/use-toast'
import { initializeDemoData } from '@/lib/storage'

const sellerBenefits = [
  'AI-powered listing builder',
  'Deal Readiness Score',
  'Secure buyer communications',
  'Professional dashboard',
]

const buyerBenefits = [
  'Browse all listings',
  'Save favorite businesses',
  'Direct seller contact',
  'Investment tracking',
]

function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get('role') as 'seller' | 'buyer' | null
  
  const { register } = useAuthStore()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: defaultRole || 'seller' as 'seller' | 'buyer',
    companyName: '',
    phone: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: 'Passwords don\'t match',
        description: 'Please make sure your passwords match.',
        variant: 'destructive',
      })
      return
    }
    
    if (formData.password.length < 6) {
      toast({
        title: 'Password too short',
        description: 'Password must be at least 6 characters.',
        variant: 'destructive',
      })
      return
    }
    
    setLoading(true)
    
    // Ensure demo data exists
    initializeDemoData()
    
    const result = register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      companyName: formData.companyName || undefined,
      phone: formData.phone || undefined,
      subscriptionTier: formData.role === 'seller' ? 'starter' : undefined,
      subscriptionStatus: formData.role === 'seller' ? 'active' : undefined,
    })
    
    if (result.success) {
      toast({
        title: 'Account created!',
        description: 'Welcome to SLP. Let\'s get started.',
        variant: 'success',
      })
      router.push(formData.role === 'seller' ? '/dashboard' : '/listings')
    } else {
      toast({
        title: 'Registration failed',
        description: result.error || 'Could not create account.',
        variant: 'destructive',
      })
    }
    
    setLoading(false)
  }
  
  const benefits = formData.role === 'seller' ? sellerBenefits : buyerBenefits
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl"
    >
      <div className="grid md:grid-cols-5 gap-8">
        {/* Benefits sidebar */}
        <div className="md:col-span-2 hidden md:block">
          <div className="sticky top-8">
            <h2 className="text-2xl font-display font-bold text-navy-900 mb-4">
              {formData.role === 'seller' ? 'Sell with Confidence' : 'Find Your Next Business'}
            </h2>
            <p className="text-navy-600 mb-6">
              {formData.role === 'seller' 
                ? 'Join thousands of successful business owners on Canada\'s premier marketplace.'
                : 'Access quality listings and connect directly with motivated sellers.'
              }
            </p>
            <ul className="space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="text-navy-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Registration form */}
        <div className="md:col-span-3">
          <Card className="shadow-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">Create Your Account</CardTitle>
              <CardDescription>
                Start your journey on Canada's premier business marketplace
              </CardDescription>
            </CardHeader>
            
            <CardContent className="pt-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Role Selection */}
                <div>
                  <Label className="mb-3 block">I want to...</Label>
                  <RadioGroup
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value as 'seller' | 'buyer' })}
                    className="grid grid-cols-2 gap-4"
                  >
                    <label
                      className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.role === 'seller'
                          ? 'border-gold-500 bg-gold-50'
                          : 'border-navy-200 hover:border-navy-300'
                      }`}
                    >
                      <RadioGroupItem value="seller" id="seller" />
                      <div>
                        <div className="font-medium text-navy-900">Sell a Business</div>
                        <div className="text-sm text-navy-500">List and sell your business</div>
                      </div>
                    </label>
                    <label
                      className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.role === 'buyer'
                          ? 'border-gold-500 bg-gold-50'
                          : 'border-navy-200 hover:border-navy-300'
                      }`}
                    >
                      <RadioGroupItem value="buyer" id="buyer" />
                      <div>
                        <div className="font-medium text-navy-900">Buy a Business</div>
                        <div className="text-sm text-navy-500">Browse and acquire</div>
                      </div>
                    </label>
                  </RadioGroup>
                </div>
                
                {/* Name */}
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                {/* Email */}
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                {/* Company Name (optional for sellers) */}
                {formData.role === 'seller' && (
                  <div>
                    <Label htmlFor="companyName">Company Name (optional)</Label>
                    <div className="relative mt-1">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                      <Input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="Your Company Inc."
                        value={formData.companyName}
                        onChange={handleChange}
                        className="pl-10"
                      />
                    </div>
                  </div>
                )}
                
                {/* Phone (optional) */}
                <div>
                  <Label htmlFor="phone">Phone (optional)</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="416-555-1234"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                {/* Password */}
                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                
                {/* Confirm Password */}
                <div>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <p className="text-xs text-navy-500">
                  By creating an account, you agree to our{' '}
                  <Link href="/coming-soon?feature=terms" className="text-navy-700 hover:underline">Terms of Service</Link>
                  {' '}and{' '}
                  <Link href="/coming-soon?feature=privacy" className="text-navy-700 hover:underline">Privacy Policy</Link>.
                </p>
                
                <Button type="submit" className="w-full" variant="gold" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create Account'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
              
              <p className="mt-6 text-center text-sm text-navy-600">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-gold-600 hover:text-gold-700">
                  Sign in
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}

function LoadingFallback() {
  return (
    <div className="w-full max-w-4xl">
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 hidden md:block">
          <div className="animate-pulse">
            <div className="h-8 bg-navy-100 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-navy-100 rounded w-full mb-2"></div>
            <div className="h-4 bg-navy-100 rounded w-2/3"></div>
          </div>
        </div>
        <div className="md:col-span-3">
          <Card className="shadow-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">Create Your Account</CardTitle>
              <CardDescription>
                Start your journey on Canada's premier business marketplace
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-4 animate-pulse">
                <div className="h-20 bg-navy-100 rounded"></div>
                <div className="h-10 bg-navy-100 rounded"></div>
                <div className="h-10 bg-navy-100 rounded"></div>
                <div className="h-10 bg-navy-100 rounded"></div>
                <div className="h-10 bg-gold-100 rounded"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <RegisterForm />
    </Suspense>
  )
}
