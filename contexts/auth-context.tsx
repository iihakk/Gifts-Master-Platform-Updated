"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface User {
  id: string
  email: string
  name: string
  userType: "giver" | "receiver"
  bio?: string
  avatar?: string
}

export interface ReceiverProfile {
  userId: string
  interests: string[]
  budget: "low" | "medium" | "high"
  occasions: string[]
  wishlist: WishlistItem[]
  shareLink?: string
}

export interface WishlistItem {
  id: string
  name: string
  description: string
  price: number
  link?: string
  priority: "low" | "medium" | "high"
}

export interface AutoGift {
  id: string
  recipientName: string
  recipientEmail: string
  giftCategory: string
  frequency: "monthly" | "quarterly" | "annually"
  budget: number
  nextGiftDate: string
  isActive: boolean
  createdAt: number
}

interface AuthContextType {
  user: User | null
  receiverProfile: ReceiverProfile | null
  autoGifts: AutoGift[]
  isLoading: boolean
  signUp: (email: string, password: string, name: string, userType: "giver" | "receiver") => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => void
  updateProfile: (profile: Partial<User>) => void
  updateReceiverProfile: (profile: Partial<ReceiverProfile>) => void
  addWishlistItem: (item: WishlistItem) => void
  removeWishlistItem: (itemId: string) => void
  generateShareLink: () => string
  addAutoGift: (autoGift: AutoGift) => void
  updateAutoGift: (id: string, updates: Partial<AutoGift>) => void
  removeAutoGift: (id: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [receiverProfile, setReceiverProfile] = useState<ReceiverProfile | null>(null)
  const [autoGifts, setAutoGifts] = useState<AutoGift[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // DEMO MODE: Auto-login with demo user and pre-populate data
  useEffect(() => {
    // Create demo user (giver)
    const demoUser: User = {
      id: "demo-user-123",
      email: "ebram@giftsmaster.com",
      name: "Ebram Gadelrab",
      userType: "giver",
      avatar: "/ebram-photo.jpg",
    }
    
    // Create demo auto-gifts
    const demoAutoGifts: AutoGift[] = [
      {
        id: "auto-1",
        recipientName: "Sarah Johnson",
        recipientEmail: "sarah.j@example.com",
        giftCategory: "Coffee & Tea",
        frequency: "monthly",
        budget: 35,
        nextGiftDate: "2025-11-15",
        isActive: true,
        createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000, // 30 days ago
      },
      {
        id: "auto-2",
        recipientName: "Michael Chen",
        recipientEmail: "m.chen@example.com",
        giftCategory: "Books",
        frequency: "quarterly",
        budget: 50,
        nextGiftDate: "2025-12-01",
        isActive: true,
        createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000, // 60 days ago
      },
    ]
    
    // Create demo recent searches
    const demoSearches = [
      { id: "search-1", query: "birthday gift for mom", timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000 },
      { id: "search-2", query: "tech gadgets under $100", timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000 },
      { id: "search-3", query: "anniversary gifts for wife", timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000 },
    ]
    
    // Set demo data
    setUser(demoUser)
    setAutoGifts(demoAutoGifts)
    
    // Store in localStorage for persistence
    localStorage.setItem("user", JSON.stringify(demoUser))
    localStorage.setItem("autoGifts", JSON.stringify(demoAutoGifts))
    localStorage.setItem("recentSearches", JSON.stringify(demoSearches))
    
    setIsLoading(false)
  }, [])

  const signUp = async (email: string, password: string, name: string, userType: "giver" | "receiver") => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      userType,
    }
    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))

    // Create receiver profile if user type is receiver
    if (userType === "receiver") {
      const newProfile: ReceiverProfile = {
        userId: newUser.id,
        interests: [],
        budget: "medium",
        occasions: [],
        wishlist: [],
      }
      setReceiverProfile(newProfile)
      localStorage.setItem("receiverProfile", JSON.stringify(newProfile))
    }
  }

  const signIn = async (email: string, password: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split("@")[0],
      userType: "giver",
    }
    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
  }

  const signOut = () => {
    setUser(null)
    setReceiverProfile(null)
    setAutoGifts([])
    localStorage.removeItem("user")
    localStorage.removeItem("receiverProfile")
    localStorage.removeItem("autoGifts")
  }

  const updateProfile = (profile: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...profile }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  const updateReceiverProfile = (profile: Partial<ReceiverProfile>) => {
    if (receiverProfile) {
      const updatedProfile = { ...receiverProfile, ...profile }
      setReceiverProfile(updatedProfile)
      localStorage.setItem("receiverProfile", JSON.stringify(updatedProfile))
    }
  }

  const addWishlistItem = (item: WishlistItem) => {
    if (receiverProfile) {
      const updatedProfile = {
        ...receiverProfile,
        wishlist: [...receiverProfile.wishlist, item],
      }
      setReceiverProfile(updatedProfile)
      localStorage.setItem("receiverProfile", JSON.stringify(updatedProfile))
    }
  }

  const removeWishlistItem = (itemId: string) => {
    if (receiverProfile) {
      const updatedProfile = {
        ...receiverProfile,
        wishlist: receiverProfile.wishlist.filter((item) => item.id !== itemId),
      }
      setReceiverProfile(updatedProfile)
      localStorage.setItem("receiverProfile", JSON.stringify(updatedProfile))
    }
  }

  const generateShareLink = () => {
    if (receiverProfile && user) {
      const shareLink = `${window.location.origin}/receiver/${user.id}`
      const updatedProfile = { ...receiverProfile, shareLink }
      setReceiverProfile(updatedProfile)
      localStorage.setItem("receiverProfile", JSON.stringify(updatedProfile))
      return shareLink
    }
    return ""
  }

  const addAutoGift = (autoGift: AutoGift) => {
    const updated = [...autoGifts, autoGift]
    setAutoGifts(updated)
    localStorage.setItem("autoGifts", JSON.stringify(updated))
  }

  const updateAutoGift = (id: string, updates: Partial<AutoGift>) => {
    const updated = autoGifts.map((gift) => (gift.id === id ? { ...gift, ...updates } : gift))
    setAutoGifts(updated)
    localStorage.setItem("autoGifts", JSON.stringify(updated))
  }

  const removeAutoGift = (id: string) => {
    const updated = autoGifts.filter((gift) => gift.id !== id)
    setAutoGifts(updated)
    localStorage.setItem("autoGifts", JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        receiverProfile,
        autoGifts,
        isLoading,
        signUp,
        signIn,
        signOut,
        updateProfile,
        updateReceiverProfile,
        addWishlistItem,
        removeWishlistItem,
        generateShareLink,
        addAutoGift,
        updateAutoGift,
        removeAutoGift,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
