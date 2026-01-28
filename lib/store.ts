import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Listing, Inquiry, ReadinessScore } from './storage'
import * as storage from './storage'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  register: (data: Omit<User, 'id' | 'createdAt'>) => { success: boolean; error?: string; user?: User }
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: (email: string, password: string) => {
        const user = storage.getUserByEmail(email)
        if (!user) {
          return { success: false, error: 'User not found' }
        }
        if (user.password !== password) {
          return { success: false, error: 'Invalid password' }
        }
        set({ user, isAuthenticated: true })
        storage.setCurrentUser(user)
        return { success: true }
      },
      
      register: (data) => {
        const existing = storage.getUserByEmail(data.email)
        if (existing) {
          return { success: false, error: 'Email already registered' }
        }
        const user = storage.createUser(data)
        set({ user, isAuthenticated: true })
        storage.setCurrentUser(user)
        return { success: true, user }
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false })
        storage.setCurrentUser(null)
      },
      
      updateProfile: (updates) => {
        const { user } = get()
        if (!user) return
        const updatedUser = storage.updateUser(user.id, updates)
        if (updatedUser) {
          set({ user: updatedUser })
          storage.setCurrentUser(updatedUser)
        }
      },
    }),
    {
      name: 'slp-auth',
    }
  )
)

interface ListingState {
  listings: Listing[]
  loading: boolean
  fetchListings: () => void
  createListing: (data: Omit<Listing, 'id' | 'createdAt' | 'updatedAt' | 'views' | 'inquiries'>) => Listing
  updateListing: (id: string, updates: Partial<Listing>) => void
  deleteListing: (id: string) => void
  incrementViews: (id: string) => void
}

export const useListingStore = create<ListingState>((set, get) => ({
  listings: [],
  loading: false,
  
  fetchListings: () => {
    set({ loading: true })
    const listings = storage.getListings()
    set({ listings, loading: false })
  },
  
  createListing: (data) => {
    const listing = storage.createListing(data)
    set({ listings: [...get().listings, listing] })
    return listing
  },
  
  updateListing: (id, updates) => {
    storage.updateListing(id, updates)
    set({
      listings: get().listings.map(l => 
        l.id === id ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l
      )
    })
  },
  
  deleteListing: (id) => {
    storage.deleteListing(id)
    set({ listings: get().listings.filter(l => l.id !== id) })
  },
  
  incrementViews: (id) => {
    const listing = get().listings.find(l => l.id === id)
    if (listing) {
      storage.updateListing(id, { views: listing.views + 1 })
      set({
        listings: get().listings.map(l => 
          l.id === id ? { ...l, views: l.views + 1 } : l
        )
      })
    }
  },
}))

interface InquiryState {
  inquiries: Inquiry[]
  fetchInquiries: () => void
  createInquiry: (data: Omit<Inquiry, 'id' | 'createdAt' | 'replies'>) => Inquiry
  updateInquiry: (id: string, updates: Partial<Inquiry>) => void
  addReply: (inquiryId: string, reply: { senderId: string; senderRole: 'buyer' | 'seller'; message: string }) => void
}

export const useInquiryStore = create<InquiryState>((set, get) => ({
  inquiries: [],
  
  fetchInquiries: () => {
    const inquiries = storage.getInquiries()
    set({ inquiries })
  },
  
  createInquiry: (data) => {
    const inquiry = storage.createInquiry(data)
    set({ inquiries: [...get().inquiries, inquiry] })
    return inquiry
  },
  
  updateInquiry: (id, updates) => {
    storage.updateInquiry(id, updates)
    set({
      inquiries: get().inquiries.map(i => 
        i.id === id ? { ...i, ...updates } : i
      )
    })
  },
  
  addReply: (inquiryId, reply) => {
    const updated = storage.addReplyToInquiry(inquiryId, reply)
    if (updated) {
      set({
        inquiries: get().inquiries.map(i => 
          i.id === inquiryId ? updated : i
        )
      })
    }
  },
}))

interface ReadinessState {
  scores: ReadinessScore[]
  fetchScores: (userId: string) => void
  createScore: (data: Omit<ReadinessScore, 'id' | 'createdAt'>) => ReadinessScore
}

export const useReadinessStore = create<ReadinessState>((set, get) => ({
  scores: [],
  
  fetchScores: (userId) => {
    const scores = storage.getReadinessScoresByUser(userId)
    set({ scores })
  },
  
  createScore: (data) => {
    const score = storage.createReadinessScore(data)
    set({ scores: [...get().scores, score] })
    return score
  },
}))
