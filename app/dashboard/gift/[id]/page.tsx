"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

const MOCK_GIFTS: Record<string, any> = {
  "1": {
    id: "1",
    name: "Wireless Earbuds",
    category: "Technology",
    price: 79.99,
    description: "Premium noise-cancelling wireless earbuds with 30-hour battery life",
    emoji: "🎧",
    interests: ["Technology", "Music"],
    features: ["Active Noise Cancellation", "30-hour battery", "Wireless charging", "Water resistant"],
    rating: 4.8,
    reviews: 324,
  },
  "2": {
    id: "2",
    name: "Coffee Maker",
    category: "Home",
    price: 89.99,
    description: "Smart coffee maker with app control and scheduling",
    emoji: "☕",
    interests: ["Cooking", "Home"],
    features: ["App control", "Programmable", "Thermal carafe", "Auto-shutoff"],
    rating: 4.6,
    reviews: 156,
  },
  "3": {
    id: "3",
    name: "Yoga Mat",
    category: "Fitness",
    price: 49.99,
    description: "Premium non-slip yoga mat with carrying strap",
    emoji: "🧘",
    interests: ["Sports", "Fitness"],
    features: ["Non-slip surface", "6mm thickness", "Eco-friendly", "Carrying strap"],
    rating: 4.7,
    reviews: 289,
  },
}

export default function GiftDetailPage({ params }: { params: { id: string } }) {
  const { signOut } = useAuth()
  const router = useRouter()
  const gift = MOCK_GIFTS[params.id]
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAddToCart = () => {
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  if (!gift) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
          <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="hover:bg-destructive/10 hover:text-destructive bg-transparent"
              >
                Sign Out
              </Button>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <p className="text-muted-foreground">Gift not found</p>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="hover:bg-destructive/10 hover:text-destructive bg-transparent"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link href="/dashboard/search" className="mb-8 inline-block">
            <Button variant="outline">Back to Search</Button>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in">
            {/* Gift Image */}
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm flex items-center justify-center h-96">
              <div className="text-9xl">{gift.emoji}</div>
            </Card>

            {/* Gift Details */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{gift.category}</p>
                <h1 className="text-4xl font-bold text-foreground mb-4">{gift.name}</h1>
                <p className="text-lg text-muted-foreground mb-4">{gift.description}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(gift.rating) ? "text-yellow-400" : "text-gray-300"}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {gift.rating} ({gift.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <Card className="p-6 border-0 bg-primary/5 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Price</p>
                <p className="text-4xl font-bold text-primary">${gift.price.toFixed(2)}</p>
              </Card>

              {/* Features */}
              <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-foreground mb-4">Features</h3>
                <ul className="space-y-2">
                  {gift.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Interests */}
              <div className="flex flex-wrap gap-2">
                {gift.interests.map((interest: string) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button 
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                >
                  Add to Cart
                </Button>
                <Button variant="outline" className="flex-1 h-12 bg-transparent">
                  Save for Later
                </Button>
              </div>
              
              {/* Success Message */}
              {showSuccess && (
                <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-lg border border-green-300 animate-in fade-in duration-300">
                  ✓ Added to cart successfully! (Demo mode)
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
