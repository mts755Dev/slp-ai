import Link from 'next/link'
import { MapPin, Mail, Phone } from 'lucide-react'

const footerNavigation = {
  platform: [
    { name: 'Browse Listings', href: '/listings' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Deal Readiness Score', href: '/coming-soon?feature=deal-readiness' },
  ],
  sellers: [
    { name: 'List Your Business', href: '/register?role=seller' },
    { name: 'Seller Dashboard', href: '/dashboard' },
    { name: 'AI Listing Builder', href: '/dashboard/listings/new' },
    { name: 'Success Stories', href: '/coming-soon?feature=success-stories' },
  ],
  buyers: [
    { name: 'Find a Business', href: '/listings' },
    { name: 'Buyer Registration', href: '/register?role=buyer' },
    { name: 'Financing Options', href: '/coming-soon?feature=financing' },
    { name: 'Due Diligence Guide', href: '/coming-soon?feature=guides' },
  ],
  company: [
    { name: 'About Us', href: '/coming-soon?feature=about' },
    { name: 'Contact', href: '/coming-soon?feature=contact' },
    { name: 'Careers', href: '/coming-soon?feature=careers' },
    { name: 'Press', href: '/coming-soon?feature=press' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/coming-soon?feature=privacy' },
    { name: 'Terms of Service', href: '/coming-soon?feature=terms' },
    { name: 'Cookie Policy', href: '/coming-soon?feature=cookies' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            {/* Brand column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-gold-500 font-display font-bold text-xl">S</span>
                </div>
                <span className="font-display text-2xl font-semibold">SLP</span>
              </Link>
              <p className="mt-4 text-sm text-navy-300 max-w-xs">
                Canada's premier platform for buying and selling businesses. 
                AI-powered listings, secure communications, and expert support.
              </p>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-navy-300">
                  <MapPin className="h-4 w-4 text-gold-500" />
                  <span>Toronto, ON, Canada</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-navy-300">
                  <Mail className="h-4 w-4 text-gold-500" />
                  <a href="mailto:hello@slp.ca" className="hover:text-white transition-colors">
                    hello@slp.ca
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-navy-300">
                  <Phone className="h-4 w-4 text-gold-500" />
                  <a href="tel:+14165551234" className="hover:text-white transition-colors">
                    1-416-555-1234
                  </a>
                </div>
              </div>
            </div>
            
            {/* Navigation columns */}
            <div>
              <h3 className="text-sm font-semibold text-gold-500 uppercase tracking-wider">Platform</h3>
              <ul className="mt-4 space-y-3">
                {footerNavigation.platform.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-navy-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gold-500 uppercase tracking-wider">For Sellers</h3>
              <ul className="mt-4 space-y-3">
                {footerNavigation.sellers.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-navy-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gold-500 uppercase tracking-wider">For Buyers</h3>
              <ul className="mt-4 space-y-3">
                {footerNavigation.buyers.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-navy-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gold-500 uppercase tracking-wider">Company</h3>
              <ul className="mt-4 space-y-3">
                {footerNavigation.company.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-navy-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-navy-800 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-navy-400">
              © {new Date().getFullYear()} SLP Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerNavigation.legal.map((item) => (
                <Link 
                  key={item.name}
                  href={item.href} 
                  className="text-sm text-navy-400 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
