"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"
import { useState, useEffect } from "react"

interface RecentSearch {
  id: string
  query: string
  timestamp: number
}

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("recentSearches")
    if (stored) {
      setRecentSearches(JSON.parse(stored))
    }
  }, [])

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Demo Banner */}
        <div className="bg-gradient-to-r from-primary to-accent text-white text-center py-2 px-4">
          <p className="text-sm font-medium">🎁 Demo Mode - All actions are simulated for presentation purposes</p>
        </div>
        
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Giver Dashboard</p>
            </div>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Section */}
          <div className="mb-12 animate-in">
            <h2 className="text-4xl font-bold text-foreground mb-2">Welcome, {user?.name}!</h2>
            <p className="text-lg text-muted-foreground">Ready to find the perfect gift?</p>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Find Gift Card */}
            <Link href="/dashboard/search">
              <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm h-full">
                <div className="mb-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                  🎁
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Find a Gift</h3>
                <p className="text-muted-foreground mb-4">Get AI-powered recommendations for your recipient</p>
                <Button className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg">
                  Start Searching
                </Button>
              </Card>
            </Link>

            {/* Auto-Gift Card */}
            <Link href="/dashboard/auto-gift">
              <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm h-full">
                <div className="mb-4 w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                  ⚡
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Auto-Gift</h3>
                <p className="text-muted-foreground mb-4">Set up automatic gifting for recurring occasions</p>
                <Button variant="outline" className="w-full hover:bg-accent/10 hover:text-accent bg-transparent">
                  Configure
                </Button>
              </Card>
            </Link>

            {/* Anonymous Gift Card */}
            <Link href="/dashboard/anonymous">
              <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm h-full">
                <div className="mb-4 w-12 h-12 bg-gradient-to-br from-primary/60 to-accent/60 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                  🤫
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Anonymous Gift</h3>
                <p className="text-muted-foreground mb-4">Send a gift without revealing your identity</p>
                <Button variant="outline" className="w-full hover:bg-primary/10 hover:text-primary bg-transparent">
                  Send Anonymously
                </Button>
              </Card>
            </Link>
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Recent Searches</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentSearches.slice(0, 4).map((search) => (
                  <Link key={search.id} href={`/dashboard/search?q=${encodeURIComponent(search.query)}`}>
                    <div className="p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer">
                      <p className="font-medium text-foreground truncate">{search.query}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(search.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {/* AI Recommendations */}
          <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Trending Gifts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Wireless Earbuds", category: "Tech", price: "$79.99" },
                { name: "Coffee Maker", category: "Home", price: "$89.99" },
                { name: "Yoga Mat", category: "Fitness", price: "$49.99" },
              ].map((gift, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-full h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg mb-4 flex items-center justify-center text-3xl">
                    {idx === 0 ? "🎧" : idx === 1 ? "☕" : "🧘"}
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{gift.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{gift.category}</p>
                  <p className="text-lg font-bold text-primary mb-3">{gift.price}</p>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg text-sm">
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
