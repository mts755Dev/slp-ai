import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt="Modern office space"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-navy-900/70" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-white max-w-md">
            <Link href="/" className="inline-flex items-center gap-3 mb-8">
              <div className="h-12 w-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <span className="text-gold-500 font-display font-bold text-2xl">S</span>
              </div>
              <span className="font-display text-3xl font-semibold">SLP</span>
            </Link>
            <h2 className="text-2xl font-display font-semibold mb-4">
              Canada's Premier Business Marketplace
            </h2>
            <p className="text-navy-200">
              AI-powered listings, secure buyer connections, and expert tools 
              to help you achieve the best outcome for your business sale.
            </p>
          </div>
        </div>
        {/* Back to home button - Desktop */}
        <Link 
          href="/" 
          className="absolute top-6 left-6 inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
      
      {/* Right side - Form */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Mobile header */}
        <header className="lg:hidden py-6 px-4 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-navy-900 flex items-center justify-center">
              <span className="text-gold-500 font-display font-bold text-lg">S</span>
            </div>
            <span className="font-display text-xl font-semibold text-navy-900">SLP</span>
          </Link>
          <Link 
            href="/" 
            className="inline-flex items-center gap-1.5 text-navy-600 hover:text-navy-900 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </header>
        
        {/* Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="py-6 px-4 text-center text-sm text-navy-500">
          <p>© {new Date().getFullYear()} SLP Inc. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
