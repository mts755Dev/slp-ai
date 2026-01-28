"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle2, HelpCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { subscriptionPlans } from '@/lib/ai'

const faqs = [
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes, you can change your plan at any time. Upgrades take effect immediately, and downgrades take effect at the start of your next billing cycle.',
  },
  {
    question: 'Is there a contract or commitment?',
    answer: 'No long-term contracts. All plans are month-to-month and you can cancel anytime without penalty.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express) and bank transfers for Enterprise plans.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee for all new subscriptions. If you\'re not satisfied, contact us for a full refund.',
  },
  {
    question: 'What happens to my listings if I cancel?',
    answer: 'Your listings will be set to "draft" status and won\'t be visible to buyers. You can reactivate them by re-subscribing.',
  },
  {
    question: 'Do you offer discounts for annual billing?',
    answer: 'Yes! Save 20% when you choose annual billing. Contact our sales team for custom enterprise pricing.',
  },
]

const comparisonFeatures = [
  { feature: 'Active Listings', starter: '1', professional: '5', enterprise: 'Unlimited' },
  { feature: 'AI Listing Generations', starter: '2/month', professional: '10/month', enterprise: 'Unlimited' },
  { feature: 'Deal Readiness Score', starter: false, professional: true, enterprise: true },
  { feature: 'Featured Listings', starter: '0', professional: '1', enterprise: '5' },
  { feature: 'Analytics Dashboard', starter: 'Basic', professional: 'Advanced', enterprise: 'Advanced + API' },
  { feature: 'Support', starter: 'Email', professional: 'Priority Email', enterprise: 'Dedicated Manager' },
  { feature: 'Confidential Mode', starter: true, professional: true, enterprise: true },
  { feature: 'Inquiry Management', starter: true, professional: true, enterprise: true },
  { feature: 'White-Label Reports', starter: false, professional: false, enterprise: true },
  { feature: 'API Access', starter: false, professional: false, enterprise: true },
]

export default function PricingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1920&q=80"
            alt="Modern office"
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
            <Badge variant="gold" className="mb-6">Simple Pricing</Badge>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
              Plans That Fit Your Business
            </h1>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">
              No hidden fees. No surprises. Choose the plan that works for you 
              and start connecting with buyers today.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto -mt-32">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card className={`h-full ${plan.popular ? 'border-2 border-gold-500 shadow-xl scale-105' : 'shadow-lg'}`}>
                  {plan.popular && (
                    <Badge variant="gold" className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-5xl font-display font-bold text-navy-900">
                        ${plan.price}
                      </span>
                      <span className="text-navy-500">/{plan.interval}</span>
                    </div>
                    <p className="text-sm text-navy-500 mt-2">
                      Billed monthly in {plan.currency}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-navy-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/register?role=seller">
                      <Button 
                        variant={plan.popular ? 'gold' : 'outline'} 
                        className="w-full"
                        size="lg"
                      >
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center text-sm text-navy-500 mt-8">
            All prices in CAD. Save 20% with annual billing.
          </p>
        </div>
      </section>
      
      {/* Feature Comparison */}
      <section className="py-20 bg-navy-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-navy-900">
              Compare Plans
            </h2>
            <p className="mt-2 text-navy-600">
              See exactly what's included in each plan
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-sm border border-navy-100">
              <thead>
                <tr className="border-b border-navy-100">
                  <th className="text-left p-4 font-semibold text-navy-900">Feature</th>
                  <th className="text-center p-4 font-semibold text-navy-900">Starter</th>
                  <th className="text-center p-4 font-semibold text-navy-900 bg-gold-50">Professional</th>
                  <th className="text-center p-4 font-semibold text-navy-900">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr key={row.feature} className={index % 2 === 0 ? 'bg-navy-50/50' : ''}>
                    <td className="p-4 text-navy-700">{row.feature}</td>
                    <td className="p-4 text-center">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-navy-300">—</span>
                        )
                      ) : (
                        <span className="text-navy-700">{row.starter}</span>
                      )}
                    </td>
                    <td className="p-4 text-center bg-gold-50/50">
                      {typeof row.professional === 'boolean' ? (
                        row.professional ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-navy-300">—</span>
                        )
                      ) : (
                        <span className="text-navy-700 font-medium">{row.professional}</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-navy-300">—</span>
                        )
                      ) : (
                        <span className="text-navy-700">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      
      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <HelpCircle className="h-3 w-3 mr-1" />
              FAQs
            </Badge>
            <h2 className="text-3xl font-display font-bold text-navy-900">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-navy-900 mb-2">{faq.question}</h3>
                    <p className="text-navy-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1920&q=80"
            alt="Business success"
            fill
            sizes="100vw"
            className="object-cover opacity-15"
          />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-navy-300 mb-8">
            Our team is here to help you choose the right plan for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/coming-soon?feature=contact">
              <Button variant="gold" size="lg">
                Contact Sales
              </Button>
            </Link>
            <Link href="/register?role=seller">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
