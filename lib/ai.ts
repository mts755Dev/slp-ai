// AI utilities for listing generation (mock implementation for MVP)
// Will be replaced with actual OpenAI/Anthropic API calls

export interface ListingInput {
  businessType: string
  industry: string
  location: string
  askingPrice: number
  revenue: number
  cashFlow: number
  yearEstablished?: number
  employees?: number
  reasonForSelling?: string
  uniqueFeatures?: string
  targetBuyer?: string
  highlights?: string[]
}

export interface GeneratedListing {
  title: string
  teaser: string
  description: string
  highlights: string[]
}

// Mock AI generation - in production, this would call OpenAI/Anthropic API
export async function generateListingContent(input: ListingInput): Promise<GeneratedListing> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  const { businessType, industry, location, askingPrice, revenue, cashFlow, yearEstablished, employees, reasonForSelling, uniqueFeatures, targetBuyer } = input
  
  // Generate dynamic title
  const titles = [
    `Established ${businessType} in ${location} - Turn-Key Opportunity`,
    `Profitable ${industry} Business with Strong Cash Flow`,
    `${businessType} for Sale - Prime ${location} Location`,
    `Well-Established ${businessType} with Loyal Customer Base`,
    `Growing ${industry} Business - Excellent Investment Opportunity`,
  ]
  const title = titles[Math.floor(Math.random() * titles.length)]
  
  // Generate teaser
  const cashFlowMultiple = (askingPrice / cashFlow).toFixed(1)
  const teasers = [
    `Exceptional ${businessType.toLowerCase()} opportunity in ${location} with ${cashFlowMultiple}x cash flow multiple. Established reputation and trained team in place.`,
    `Turn-key ${industry.toLowerCase()} business generating strong returns. Ideal for owner-operator or investor seeking immediate cash flow.`,
    `Prime ${location} ${businessType.toLowerCase()} with consistent revenue and growth potential. Perfect for experienced operator or first-time buyer.`,
  ]
  const teaser = teasers[Math.floor(Math.random() * teasers.length)]
  
  // Generate description
  const yearsInBusiness = yearEstablished ? new Date().getFullYear() - yearEstablished : 5
  
  let description = `This exceptional ${businessType.toLowerCase()} represents a rare opportunity to acquire an established ${industry.toLowerCase()} business in ${location}.

**Business Overview**
Operating for ${yearsInBusiness}+ years, this business has built a strong reputation in the local market. ${employees ? `With a team of ${employees} trained employees ready to support the transition, ` : ''}the business is well-positioned for continued success under new ownership.

**Financial Performance**
- Annual Revenue: $${revenue.toLocaleString()}
- Cash Flow: $${cashFlow.toLocaleString()}
- Asking Price: $${askingPrice.toLocaleString()}
- Multiple: ${cashFlowMultiple}x discretionary earnings

**Key Highlights**
${uniqueFeatures ? `${uniqueFeatures}\n\n` : ''}The business benefits from:
- Established customer base with repeat business
- Proven operational systems and processes
- Strong supplier relationships
- Modern equipment and infrastructure

**Growth Opportunities**
There are significant opportunities to grow this business through:
- Expanded marketing and digital presence
- New product/service offerings
- Additional locations or territories
- Strategic partnerships

${reasonForSelling ? `**Reason for Sale**\n${reasonForSelling}\n\n` : ''}${targetBuyer ? `**Ideal Buyer Profile**\n${targetBuyer}` : '**Ideal Buyer Profile**\nThis opportunity is perfect for an experienced operator or entrepreneur looking to acquire a profitable, established business with immediate cash flow and growth potential.'}`

  // Generate highlights
  const allHighlights = [
    'Established Customer Base',
    'Strong Cash Flow',
    'Trained Team in Place',
    'Growth Potential',
    'Prime Location',
    'Modern Equipment',
    'Proven Systems',
    'Recurring Revenue',
    'Low Competition',
    'Turnkey Operation',
    'Strong Reputation',
    'Loyal Customers',
  ]
  
  // Select 4 random highlights
  const shuffled = allHighlights.sort(() => 0.5 - Math.random())
  const highlights = input.highlights?.length ? input.highlights : shuffled.slice(0, 4)
  
  return {
    title,
    teaser,
    description,
    highlights,
  }
}

// Deal Readiness Score calculation
export interface ReadinessQuestion {
  id: string
  category: string
  question: string
  type: 'scale' | 'yesno' | 'select'
  options?: string[]
  weight: number
  maxScore: number
}

export const readinessQuestions: ReadinessQuestion[] = [
  // Financial Documentation (25 points)
  {
    id: 'financial_statements',
    category: 'Financial Documentation',
    question: 'Do you have at least 3 years of complete financial statements (P&L, Balance Sheet)?',
    type: 'yesno',
    weight: 1,
    maxScore: 10,
  },
  {
    id: 'tax_returns',
    category: 'Financial Documentation',
    question: 'Are your business tax returns up to date and available for review?',
    type: 'yesno',
    weight: 1,
    maxScore: 8,
  },
  {
    id: 'cash_flow_clarity',
    category: 'Financial Documentation',
    question: 'How well can you document and explain your actual cash flow (including add-backs)?',
    type: 'scale',
    weight: 1,
    maxScore: 7,
  },
  
  // Operations & Systems (25 points)
  {
    id: 'documented_processes',
    category: 'Operations & Systems',
    question: 'Do you have documented standard operating procedures (SOPs) for key business processes?',
    type: 'scale',
    weight: 1,
    maxScore: 8,
  },
  {
    id: 'owner_dependency',
    category: 'Operations & Systems',
    question: 'How dependent is the business on you (the owner) for daily operations?',
    type: 'scale',
    weight: 1,
    maxScore: 10,
  },
  {
    id: 'key_employees',
    category: 'Operations & Systems',
    question: 'Do you have trained key employees who can manage operations during transition?',
    type: 'yesno',
    weight: 1,
    maxScore: 7,
  },
  
  // Legal & Compliance (20 points)
  {
    id: 'legal_structure',
    category: 'Legal & Compliance',
    question: 'Is your business legally structured properly (corporation, partnerships documented)?',
    type: 'yesno',
    weight: 1,
    maxScore: 7,
  },
  {
    id: 'contracts_transferable',
    category: 'Legal & Compliance',
    question: 'Are your key contracts (leases, suppliers, customers) transferable or assignable?',
    type: 'scale',
    weight: 1,
    maxScore: 8,
  },
  {
    id: 'ip_protected',
    category: 'Legal & Compliance',
    question: 'Are your intellectual property and trade secrets properly protected?',
    type: 'scale',
    weight: 1,
    maxScore: 5,
  },
  
  // Market Position (15 points)
  {
    id: 'customer_concentration',
    category: 'Market Position',
    question: 'How diversified is your customer base? (No single customer >20% revenue)',
    type: 'scale',
    weight: 1,
    maxScore: 7,
  },
  {
    id: 'competitive_advantage',
    category: 'Market Position',
    question: 'Do you have clear competitive advantages that are transferable to a new owner?',
    type: 'scale',
    weight: 1,
    maxScore: 8,
  },
  
  // Transition Readiness (15 points)
  {
    id: 'transition_plan',
    category: 'Transition Readiness',
    question: 'Do you have a transition plan and are you willing to provide training/support?',
    type: 'scale',
    weight: 1,
    maxScore: 8,
  },
  {
    id: 'realistic_timeline',
    category: 'Transition Readiness',
    question: 'Do you have a realistic timeline for the sale (6-12 months typical)?',
    type: 'yesno',
    weight: 1,
    maxScore: 7,
  },
]

export interface ReadinessResult {
  score: number
  maxScore: number
  percentage: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  breakdown: {
    category: string
    score: number
    maxScore: number
    percentage: number
    feedback: string
  }[]
  recommendations: string[]
}

export function calculateReadinessScore(answers: Record<string, number>): ReadinessResult {
  const categories: Record<string, { score: number; maxScore: number }> = {}
  let totalScore = 0
  let maxTotalScore = 0
  
  for (const question of readinessQuestions) {
    const answer = answers[question.id] || 0
    let score = 0
    
    if (question.type === 'yesno') {
      score = answer === 1 ? question.maxScore : 0
    } else if (question.type === 'scale') {
      // Scale is 1-5, normalize to question maxScore
      score = Math.round((answer / 5) * question.maxScore)
    }
    
    if (!categories[question.category]) {
      categories[question.category] = { score: 0, maxScore: 0 }
    }
    categories[question.category].score += score
    categories[question.category].maxScore += question.maxScore
    totalScore += score
    maxTotalScore += question.maxScore
  }
  
  const percentage = Math.round((totalScore / maxTotalScore) * 100)
  
  let grade: 'A' | 'B' | 'C' | 'D' | 'F'
  if (percentage >= 85) grade = 'A'
  else if (percentage >= 70) grade = 'B'
  else if (percentage >= 55) grade = 'C'
  else if (percentage >= 40) grade = 'D'
  else grade = 'F'
  
  const feedbackMap: Record<string, { good: string; improve: string }> = {
    'Financial Documentation': {
      good: 'Excellent financial documentation will help attract serious buyers and support your asking price.',
      improve: 'Consider working with an accountant to prepare clean, comprehensive financial statements.',
    },
    'Operations & Systems': {
      good: 'Well-documented operations make your business more attractive and command higher valuations.',
      improve: 'Document key processes and reduce owner dependency to increase business value.',
    },
    'Legal & Compliance': {
      good: 'Strong legal foundation minimizes buyer concerns and speeds up due diligence.',
      improve: 'Review contracts and legal structure with an attorney before listing.',
    },
    'Market Position': {
      good: 'Strong market position and diversified revenue streams reduce buyer risk.',
      improve: 'Work on diversifying your customer base and documenting competitive advantages.',
    },
    'Transition Readiness': {
      good: 'Clear transition plan builds buyer confidence and supports deal completion.',
      improve: 'Develop a detailed transition plan and set realistic timeline expectations.',
    },
  }
  
  const breakdown = Object.entries(categories).map(([category, data]) => {
    const catPercentage = Math.round((data.score / data.maxScore) * 100)
    const feedback = catPercentage >= 70 
      ? feedbackMap[category].good 
      : feedbackMap[category].improve
    
    return {
      category,
      score: data.score,
      maxScore: data.maxScore,
      percentage: catPercentage,
      feedback,
    }
  })
  
  const recommendations: string[] = []
  
  if (percentage < 70) {
    recommendations.push('Consider working with a business broker to help prepare your business for sale.')
  }
  if (categories['Financial Documentation']?.score < categories['Financial Documentation']?.maxScore * 0.7) {
    recommendations.push('Prepare or update your financial statements and tax documentation.')
  }
  if (categories['Operations & Systems']?.score < categories['Operations & Systems']?.maxScore * 0.7) {
    recommendations.push('Document your standard operating procedures and train key employees.')
  }
  if (categories['Legal & Compliance']?.score < categories['Legal & Compliance']?.maxScore * 0.7) {
    recommendations.push('Review and update contracts, leases, and legal structure with an attorney.')
  }
  if (categories['Market Position']?.score < categories['Market Position']?.maxScore * 0.7) {
    recommendations.push('Work on diversifying your customer base and documenting competitive advantages.')
  }
  if (percentage >= 70) {
    recommendations.push('Your business is well-prepared for sale. Consider listing now to capitalize on market conditions.')
  }
  
  return {
    score: totalScore,
    maxScore: maxTotalScore,
    percentage,
    grade,
    breakdown,
    recommendations,
  }
}

// Subscription tiers
export const subscriptionPlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    currency: 'CAD',
    interval: 'month',
    features: [
      '1 Active Listing',
      'Basic Listing Analytics',
      'Email Support',
      'Standard Listing Visibility',
    ],
    limits: {
      activeListings: 1,
      aiGenerations: 2,
      featuredListings: 0,
    },
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 149,
    currency: 'CAD',
    interval: 'month',
    popular: true,
    features: [
      '5 Active Listings',
      'AI Listing Builder (10/mo)',
      'Deal Readiness Score',
      'Advanced Analytics',
      'Priority Support',
      'Featured Listing (1)',
    ],
    limits: {
      activeListings: 5,
      aiGenerations: 10,
      featuredListings: 1,
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 399,
    currency: 'CAD',
    interval: 'month',
    features: [
      'Unlimited Listings',
      'Unlimited AI Generations',
      'Multiple Deal Readiness Scores',
      'White-Label Reports',
      'Dedicated Account Manager',
      'Featured Listings (5)',
      'API Access',
    ],
    limits: {
      activeListings: -1,
      aiGenerations: -1,
      featuredListings: 5,
    },
  },
]

export const businessCategories = [
  'Food & Beverage',
  'Retail',
  'Professional Services',
  'Healthcare',
  'Technology',
  'Manufacturing',
  'Construction',
  'Transportation',
  'Real Estate',
  'Automotive',
  'Education',
  'Entertainment',
  'Agriculture',
  'Franchise',
  'E-commerce',
  'Other',
]

export const canadianProvinces = [
  { code: 'AB', name: 'Alberta' },
  { code: 'BC', name: 'British Columbia' },
  { code: 'MB', name: 'Manitoba' },
  { code: 'NB', name: 'New Brunswick' },
  { code: 'NL', name: 'Newfoundland and Labrador' },
  { code: 'NS', name: 'Nova Scotia' },
  { code: 'NT', name: 'Northwest Territories' },
  { code: 'NU', name: 'Nunavut' },
  { code: 'ON', name: 'Ontario' },
  { code: 'PE', name: 'Prince Edward Island' },
  { code: 'QC', name: 'Quebec' },
  { code: 'SK', name: 'Saskatchewan' },
  { code: 'YT', name: 'Yukon' },
]

export const usStates = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
]
