// LocalStorage utilities for MVP (will be replaced with Supabase)

const STORAGE_KEYS = {
  USERS: 'slp_users',
  CURRENT_USER: 'slp_current_user',
  LISTINGS: 'slp_listings',
  INQUIRIES: 'slp_inquiries',
  SUBSCRIPTIONS: 'slp_subscriptions',
  READINESS_SCORES: 'slp_readiness_scores',
} as const

// Types
export interface User {
  id: string
  email: string
  password: string
  name: string
  role: 'seller' | 'buyer' | 'admin'
  companyName?: string
  phone?: string
  createdAt: string
  subscriptionTier?: 'starter' | 'professional' | 'enterprise'
  subscriptionStatus?: 'active' | 'cancelled' | 'expired'
}

export interface Listing {
  id: string
  sellerId: string
  title: string
  teaser: string
  description: string
  category: string
  askingPrice: number
  revenue: number
  cashFlow: number
  location: {
    city: string
    province: string
    country: 'CA' | 'US'
  }
  confidential: boolean
  businessName?: string
  address?: string
  yearEstablished?: number
  employees?: number
  reasonForSelling?: string
  highlights: string[]
  images: string[]
  status: 'draft' | 'pending' | 'active' | 'sold' | 'archived'
  createdAt: string
  updatedAt: string
  views: number
  inquiries: number
}

export interface Inquiry {
  id: string
  listingId: string
  buyerId: string
  sellerId: string
  message: string
  buyerName: string
  buyerEmail: string
  buyerPhone?: string
  status: 'new' | 'read' | 'replied' | 'archived'
  createdAt: string
  replies: InquiryReply[]
  response?: string
  respondedAt?: string
}

export interface InquiryReply {
  id: string
  senderId: string
  senderRole: 'buyer' | 'seller'
  message: string
  createdAt: string
}

export interface ReadinessScore {
  id: string
  userId: string
  listingId?: string
  score: number
  answers: Record<string, number | string>
  breakdown: {
    category: string
    score: number
    maxScore: number
    feedback: string
  }[]
  recommendations: string[]
  createdAt: string
}

// Storage helpers
function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

// User operations
export function getUsers(): User[] {
  return getFromStorage<User[]>(STORAGE_KEYS.USERS, [])
}

export function getUserById(id: string): User | undefined {
  return getUsers().find(u => u.id === id)
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase())
}

export function createUser(user: Omit<User, 'id' | 'createdAt'>): User {
  const users = getUsers()
  const newUser: User = {
    ...user,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  setToStorage(STORAGE_KEYS.USERS, users)
  return newUser
}

export function updateUser(id: string, updates: Partial<User>): User | undefined {
  const users = getUsers()
  const index = users.findIndex(u => u.id === id)
  if (index === -1) return undefined
  users[index] = { ...users[index], ...updates }
  setToStorage(STORAGE_KEYS.USERS, users)
  return users[index]
}

export function getCurrentUser(): User | null {
  return getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null)
}

export function setCurrentUser(user: User | null): void {
  setToStorage(STORAGE_KEYS.CURRENT_USER, user)
}

// Listing operations
export function getListings(): Listing[] {
  return getFromStorage<Listing[]>(STORAGE_KEYS.LISTINGS, [])
}

export function getListingById(id: string): Listing | undefined {
  return getListings().find(l => l.id === id)
}

export function getListingsBySeller(sellerId: string): Listing[] {
  return getListings().filter(l => l.sellerId === sellerId)
}

export function getActiveListings(): Listing[] {
  return getListings().filter(l => l.status === 'active')
}

export function createListing(listing: Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'inquiries'>): Listing {
  const listings = getListings()
  const newListing: Listing = {
    ...listing,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 0,
    inquiries: 0,
  }
  listings.push(newListing)
  setToStorage(STORAGE_KEYS.LISTINGS, listings)
  return newListing
}

export function updateListing(id: string, updates: Partial<Listing>): Listing | undefined {
  const listings = getListings()
  const index = listings.findIndex(l => l.id === id)
  if (index === -1) return undefined
  listings[index] = { 
    ...listings[index], 
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  setToStorage(STORAGE_KEYS.LISTINGS, listings)
  return listings[index]
}

export function deleteListing(id: string): boolean {
  const listings = getListings()
  const filtered = listings.filter(l => l.id !== id)
  if (filtered.length === listings.length) return false
  setToStorage(STORAGE_KEYS.LISTINGS, filtered)
  return true
}

// Inquiry operations
export function getInquiries(): Inquiry[] {
  return getFromStorage<Inquiry[]>(STORAGE_KEYS.INQUIRIES, [])
}

export function getInquiryById(id: string): Inquiry | undefined {
  return getInquiries().find(i => i.id === id)
}

export function getInquiriesByListing(listingId: string): Inquiry[] {
  return getInquiries().filter(i => i.listingId === listingId)
}

export function getInquiriesBySeller(sellerId: string): Inquiry[] {
  return getInquiries().filter(i => i.sellerId === sellerId)
}

export function getInquiriesByBuyer(buyerId: string): Inquiry[] {
  return getInquiries().filter(i => i.buyerId === buyerId)
}

export function createInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'replies'>): Inquiry {
  const inquiries = getInquiries()
  const newInquiry: Inquiry = {
    ...inquiry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    replies: [],
  }
  inquiries.push(newInquiry)
  setToStorage(STORAGE_KEYS.INQUIRIES, inquiries)
  
  // Update listing inquiry count
  const listing = getListingById(inquiry.listingId)
  if (listing) {
    updateListing(listing.id, { inquiries: listing.inquiries + 1 })
  }
  
  return newInquiry
}

export function updateInquiry(id: string, updates: Partial<Inquiry>): Inquiry | undefined {
  const inquiries = getInquiries()
  const index = inquiries.findIndex(i => i.id === id)
  if (index === -1) return undefined
  inquiries[index] = { ...inquiries[index], ...updates }
  setToStorage(STORAGE_KEYS.INQUIRIES, inquiries)
  return inquiries[index]
}

export function addReplyToInquiry(inquiryId: string, reply: Omit<InquiryReply, 'id' | 'createdAt'>): Inquiry | undefined {
  const inquiries = getInquiries()
  const index = inquiries.findIndex(i => i.id === inquiryId)
  if (index === -1) return undefined
  
  const newReply: InquiryReply = {
    ...reply,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  
  inquiries[index].replies.push(newReply)
  inquiries[index].status = 'replied'
  setToStorage(STORAGE_KEYS.INQUIRIES, inquiries)
  return inquiries[index]
}

// Readiness Score operations
export function getReadinessScores(): ReadinessScore[] {
  return getFromStorage<ReadinessScore[]>(STORAGE_KEYS.READINESS_SCORES, [])
}

export function getReadinessScoresByUser(userId: string): ReadinessScore[] {
  return getReadinessScores().filter(s => s.userId === userId)
}

export function createReadinessScore(score: Omit<ReadinessScore, 'id' | 'createdAt'>): ReadinessScore {
  const scores = getReadinessScores()
  const newScore: ReadinessScore = {
    ...score,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  scores.push(newScore)
  setToStorage(STORAGE_KEYS.READINESS_SCORES, scores)
  return newScore
}

// Initialize demo data
export function initializeDemoData(): void {
  if (typeof window === 'undefined') return
  
  // Only initialize if no data exists
  if (getUsers().length > 0) return
  
  // Create demo admin
  createUser({
    email: 'admin@slp.ca',
    password: 'admin123',
    name: 'Platform Admin',
    role: 'admin',
  })
  
  // Create demo seller
  const seller = createUser({
    email: 'seller@demo.ca',
    password: 'seller123',
    name: 'John Smith',
    role: 'seller',
    companyName: 'Smith Business Brokers',
    phone: '416-555-0123',
    subscriptionTier: 'professional',
    subscriptionStatus: 'active',
  })
  
  // Create demo buyer
  createUser({
    email: 'buyer@demo.ca',
    password: 'buyer123',
    name: 'Jane Doe',
    role: 'buyer',
    phone: '604-555-0456',
  })
  
  // Create demo listings
  const demoListings: Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'inquiries'>[] = [
    {
      sellerId: seller.id,
      title: 'Established Coffee Shop in Downtown Toronto',
      teaser: 'Prime location café with loyal customer base and strong daily traffic. Perfect for passionate entrepreneur.',
      description: `This charming coffee shop has been serving the downtown Toronto community for over 8 years, building a loyal customer base and strong reputation for quality.

**Business Highlights:**
- Prime corner location with high foot traffic
- Recently renovated modern interior
- Established supplier relationships
- Trained staff willing to stay
- Strong morning rush business
- Catering contracts with local offices

**Equipment Includes:**
- Commercial espresso machine (La Marzocco)
- Industrial grinders and brewing equipment  
- Full commercial kitchen setup
- Modern POS system
- Outdoor patio furniture

**Growth Opportunities:**
- Extended evening hours
- Expanded food menu
- Mobile app ordering
- Corporate catering expansion`,
      category: 'Food & Beverage',
      askingPrice: 275000,
      revenue: 420000,
      cashFlow: 95000,
      location: {
        city: 'Toronto',
        province: 'ON',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Urban Brew Coffee Co.',
      yearEstablished: 2016,
      employees: 6,
      reasonForSelling: 'Owner relocating for family reasons',
      highlights: ['Prime Location', 'Loyal Customer Base', 'Modern Equipment', 'Trained Staff'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Profitable Digital Marketing Agency - Remote Ready',
      teaser: 'Fully remote digital agency with recurring revenue and established client roster. Turnkey operation.',
      description: `Well-established digital marketing agency with a strong portfolio of retainer clients and proven systems for service delivery.

**Business Model:**
- 85% recurring revenue from retainer clients
- Fully remote team of 4 specialists
- Proprietary client onboarding process
- Established project management systems

**Services Offered:**
- SEO and content marketing
- Paid advertising (Google, Meta)
- Social media management
- Website development
- Email marketing automation

**Key Metrics:**
- Average client lifetime: 2.4 years
- Client retention rate: 92%
- Strong referral pipeline
- Minimal owner involvement (10 hrs/week)`,
      category: 'Professional Services',
      askingPrice: 450000,
      revenue: 680000,
      cashFlow: 185000,
      location: {
        city: 'Vancouver',
        province: 'BC',
        country: 'CA',
      },
      confidential: true,
      yearEstablished: 2019,
      employees: 4,
      reasonForSelling: 'Owner pursuing new venture',
      highlights: ['Recurring Revenue', 'Remote Operation', 'High Margins', 'Trained Team'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Auto Detailing Business with Fleet Contracts',
      teaser: 'Mobile and fixed-location detailing with B2B contracts. Strong growth trajectory.',
      description: `Established auto detailing business serving both retail and commercial clients across the Greater Calgary area.

**Business Overview:**
- Fixed location with 4 detail bays
- 2 fully equipped mobile units
- Fleet contracts with 5 major companies
- Ceramic coating certified

**Revenue Mix:**
- 60% B2B fleet contracts
- 40% retail customers
- Growing ceramic coating segment

**Assets Included:**
- Leasehold improvements
- All equipment and supplies
- Mobile units (2 vans)
- Customer database
- Fleet contracts (transferable)`,
      category: 'Automotive',
      askingPrice: 185000,
      revenue: 310000,
      cashFlow: 78000,
      location: {
        city: 'Calgary',
        province: 'AB',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Crystal Clear Detailing',
      yearEstablished: 2020,
      employees: 5,
      reasonForSelling: 'Health reasons',
      highlights: ['Fleet Contracts', 'Mobile + Fixed Location', 'Growing Market', 'Trained Staff'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Boutique Fitness Studio - Premium Clientele',
      teaser: 'High-end boutique fitness studio with loyal membership base and prime downtown location.',
      description: `Upscale boutique fitness studio specializing in personalized training and small group classes in an affluent neighborhood.

**Business Highlights:**
- 200+ active members paying premium rates
- State-of-the-art equipment (recently upgraded)
- Prime retail location with street visibility
- Strong brand recognition locally
- Recurring membership revenue model

**Services Offered:**
- Personal training sessions
- Small group fitness classes
- Nutrition coaching
- Corporate wellness programs

**Financials:**
- 78% membership retention rate
- Average member value: $2,400/year
- Consistent month-over-month growth`,
      category: 'Healthcare',
      askingPrice: 325000,
      revenue: 480000,
      cashFlow: 120000,
      location: {
        city: 'Montreal',
        province: 'QC',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Elite Fitness Studio',
      yearEstablished: 2018,
      employees: 8,
      reasonForSelling: 'Relocating to another province',
      highlights: ['Premium Clientele', 'Recurring Revenue', 'Prime Location', 'Modern Equipment'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'E-commerce Brand - Outdoor & Camping Gear',
      teaser: 'Profitable online store selling outdoor equipment with established supplier relationships and loyal customer base.',
      description: `Thriving e-commerce business specializing in outdoor and camping gear with a strong online presence and excellent supplier relationships.

**Business Overview:**
- Shopify-based store with custom theme
- 15,000+ email subscribers
- Active social media following (45K+)
- Amazon FBA integration
- Established supplier relationships in Asia

**Product Categories:**
- Camping tents and shelters
- Hiking and backpacking gear
- Outdoor cooking equipment
- Survival and emergency supplies

**Key Metrics:**
- Average order value: $185
- 35% repeat customer rate
- 4.8-star average product rating`,
      category: 'E-commerce',
      askingPrice: 220000,
      revenue: 520000,
      cashFlow: 95000,
      location: {
        city: 'Ottawa',
        province: 'ON',
        country: 'CA',
      },
      confidential: true,
      yearEstablished: 2020,
      employees: 2,
      reasonForSelling: 'Focusing on other business ventures',
      highlights: ['Strong Online Presence', 'Loyal Customers', 'Low Overhead', 'Growth Potential'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Commercial Cleaning Company - Government Contracts',
      teaser: 'Established cleaning company with lucrative government and corporate contracts. Recession-resistant business.',
      description: `Well-established commercial cleaning company with a diverse client portfolio including government facilities and major corporations.

**Contract Portfolio:**
- 3 government building contracts
- 8 corporate office clients
- 4 medical facility contracts
- All contracts transferable to new owner

**Business Strengths:**
- Consistent recurring revenue
- Long-term contract relationships
- Trained and reliable staff
- Modern equipment fleet
- Strong safety record

**Growth Opportunities:**
- Expand to additional government RFPs
- Add specialized cleaning services
- Geographic expansion possible`,
      category: 'Professional Services',
      askingPrice: 385000,
      revenue: 720000,
      cashFlow: 145000,
      location: {
        city: 'Edmonton',
        province: 'AB',
        country: 'CA',
      },
      confidential: false,
      businessName: 'ProClean Commercial Services',
      yearEstablished: 2015,
      employees: 22,
      reasonForSelling: 'Retirement',
      highlights: ['Government Contracts', 'Recurring Revenue', 'Trained Staff', 'Transferable Contracts'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Italian Restaurant - 25 Years Established',
      teaser: 'Beloved neighborhood Italian restaurant with excellent reputation and consistent profits for 25 years.',
      description: `Iconic Italian restaurant that has been a neighborhood staple for over 25 years, known for authentic cuisine and warm atmosphere.

**Restaurant Features:**
- 80-seat dining room capacity
- Private event space (20 seats)
- Full liquor license
- Outdoor patio (seasonal)
- Recently renovated kitchen

**Business Highlights:**
- Consistent 4.7-star rating on Google
- Strong catering business
- Established vendor relationships
- Trained kitchen and front-of-house staff
- Secret family recipes included

**Revenue Breakdown:**
- 70% dine-in service
- 20% takeout/delivery
- 10% catering and events`,
      category: 'Food & Beverage',
      askingPrice: 495000,
      revenue: 890000,
      cashFlow: 165000,
      location: {
        city: 'Winnipeg',
        province: 'MB',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Mama Rosa Italian Kitchen',
      yearEstablished: 1999,
      employees: 15,
      reasonForSelling: 'Owners retiring after 25 years',
      highlights: ['25 Years Established', 'Excellent Reputation', 'Full Liquor License', 'Trained Staff'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'HVAC Service Company - Residential & Commercial',
      teaser: 'Growing HVAC business with strong service contracts and excellent reputation in the community.',
      description: `Established HVAC company providing installation, repair, and maintenance services for residential and commercial clients.

**Service Offerings:**
- HVAC installation (residential & commercial)
- Repair and emergency services
- Preventive maintenance contracts
- Indoor air quality solutions
- Energy efficiency consulting

**Business Assets:**
- Fleet of 5 service vehicles
- Fully equipped warehouse
- Extensive parts inventory
- Service management software
- Customer database (2,000+)

**Key Strengths:**
- 150+ maintenance contracts
- 24/7 emergency service capability
- Factory-trained technicians
- Strong online reviews (4.9 stars)`,
      category: 'Construction',
      askingPrice: 550000,
      revenue: 980000,
      cashFlow: 195000,
      location: {
        city: 'Halifax',
        province: 'NS',
        country: 'CA',
      },
      confidential: true,
      yearEstablished: 2012,
      employees: 12,
      reasonForSelling: 'Partner buyout opportunity',
      highlights: ['Service Contracts', '24/7 Operations', 'Trained Technicians', 'Strong Reviews'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Pet Grooming & Daycare Franchise',
      teaser: 'Profitable pet care franchise with multiple revenue streams and growing customer base.',
      description: `Successful pet grooming and daycare franchise location with established customer base and multiple revenue streams.

**Services Offered:**
- Professional pet grooming
- Doggy daycare services
- Pet boarding (overnight)
- Retail pet supplies
- Self-service dog wash stations

**Franchise Benefits:**
- Recognized brand name
- Proven business systems
- Marketing support
- Ongoing training
- Purchasing power

**Performance Metrics:**
- 500+ regular customers
- Average ticket: $75
- 40% repeat monthly customers
- Growing boarding revenue`,
      category: 'Retail',
      askingPrice: 175000,
      revenue: 340000,
      cashFlow: 72000,
      location: {
        city: 'Victoria',
        province: 'BC',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Happy Paws Pet Spa',
      yearEstablished: 2021,
      employees: 6,
      reasonForSelling: 'Moving abroad',
      highlights: ['Franchise Support', 'Multiple Revenue Streams', 'Growing Industry', 'Loyal Customers'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Software Development Agency - SaaS Focus',
      teaser: 'Boutique software agency specializing in SaaS development with blue-chip client roster.',
      description: `Established software development agency with expertise in building SaaS products for enterprise clients.

**Core Competencies:**
- Custom SaaS application development
- Cloud architecture (AWS, Azure, GCP)
- Mobile app development (iOS/Android)
- AI/ML integration services
- DevOps and infrastructure

**Client Portfolio:**
- 5 enterprise clients on retainer
- 3 active SaaS products under development
- Strong referral network
- 90% client satisfaction rate

**Team Structure:**
- 8 senior developers
- 2 project managers
- 1 UI/UX designer
- Contractors as needed`,
      category: 'Technology',
      askingPrice: 850000,
      revenue: 1200000,
      cashFlow: 320000,
      location: {
        city: 'Toronto',
        province: 'ON',
        country: 'CA',
      },
      confidential: true,
      yearEstablished: 2017,
      employees: 11,
      reasonForSelling: 'Founder pursuing startup opportunity',
      highlights: ['Enterprise Clients', 'Recurring Revenue', 'Skilled Team', 'High Margins'],
      images: [],
      status: 'active',
    },
    {
      sellerId: seller.id,
      title: 'Landscaping & Snow Removal - Year-Round Revenue',
      teaser: 'Established landscaping company with snow removal contracts ensuring year-round cash flow.',
      description: `Full-service landscaping company with complementary snow removal business providing consistent year-round revenue.

**Summer Services:**
- Residential lawn maintenance
- Commercial property maintenance
- Landscape design and installation
- Irrigation system services
- Hardscaping projects

**Winter Services:**
- Commercial snow removal contracts
- Residential driveway clearing
- Salting and de-icing services
- 24/7 emergency response

**Business Assets:**
- Fleet: 4 trucks, 2 trailers
- Commercial mowers and equipment
- Snow plows and salt spreaders
- Client contracts (65+ accounts)`,
      category: 'Construction',
      askingPrice: 295000,
      revenue: 485000,
      cashFlow: 110000,
      location: {
        city: 'Saskatoon',
        province: 'SK',
        country: 'CA',
      },
      confidential: false,
      businessName: 'Four Seasons Property Care',
      yearEstablished: 2016,
      employees: 8,
      reasonForSelling: 'Owner pursuing different industry',
      highlights: ['Year-Round Revenue', 'Contract Clients', 'Equipment Included', 'Trained Crews'],
      images: [],
      status: 'active',
    },
  ]
  
  demoListings.forEach(listing => createListing(listing))
}
