"use client"

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAuthStore } from '@/lib/store'
import { toast } from '@/components/ui/use-toast'
import { initializeDemoData } from '@/lib/storage'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') || '/dashboard'
  
  const { login } = useAuthStore()
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Ensure demo data exists
    initializeDemoData()
    
    const result = login(email, password)
    
    if (result.success) {
      toast({
        title: 'Welcome back!',
        description: 'You have successfully signed in.',
        variant: 'success',
      })
      router.push(redirectTo)
    } else {
      toast({
        title: 'Sign in failed',
        description: result.error || 'Invalid email or password.',
        variant: 'destructive',
      })
    }
    
    setLoading(false)
  }
  
  const handleDemoLogin = (role: 'seller' | 'buyer' | 'admin') => {
    initializeDemoData()
    
    const credentials = {
      seller: { email: 'seller@demo.ca', password: 'seller123' },
      buyer: { email: 'buyer@demo.ca', password: 'buyer123' },
      admin: { email: 'admin@slp.ca', password: 'admin123' },
    }
    
    const cred = credentials[role]
    const result = login(cred.email, cred.password)
    
    if (result.success) {
      toast({
        title: 'Welcome!',
        description: `Signed in as demo ${role}.`,
        variant: 'success',
      })
      
      const redirects = {
        seller: '/dashboard',
        buyer: '/listings',
        admin: '/admin',
      }
      router.push(redirects[role])
    }
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            
            <div className="flex items-center justify-between">
              <Link href="/coming-soon?feature=forgot-password" className="text-sm text-navy-600 hover:text-navy-900">
                Forgot password?
              </Link>
            </div>
            
            <Button type="submit" className="w-full" variant="gold" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
          
          <div className="mt-6">
            <Separator />
            <p className="text-center text-sm text-navy-500 -mt-3 bg-white px-2 inline-block relative left-1/2 -translate-x-1/2">
              Or try a demo account
            </p>
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDemoLogin('seller')}
            >
              Seller
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDemoLogin('buyer')}
            >
              Buyer
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDemoLogin('admin')}
            >
              Admin
            </Button>
          </div>
          
          <p className="mt-6 text-center text-sm text-navy-600">
            Don't have an account?{' '}
            <Link href="/register" className="font-medium text-gold-600 hover:text-gold-700">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function LoadingFallback() {
  return (
    <div className="w-full max-w-md">
      <Card className="shadow-xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="space-y-4 animate-pulse">
            <div className="h-10 bg-navy-100 rounded"></div>
            <div className="h-10 bg-navy-100 rounded"></div>
            <div className="h-10 bg-gold-100 rounded"></div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <LoginForm />
    </Suspense>
  )
}
