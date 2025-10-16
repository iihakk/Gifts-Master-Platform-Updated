"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

interface Gift {
  id: string
  name: string
  category: string
  price: number
  description: string
  emoji: string
  interests: string[]
}

const MOCK_GIFTS: Gift[] = [
  {
    id: "1",
    name: "Wireless Earbuds",
    category: "Technology",
    price: 79.99,
    description: "Premium noise-cancelling wireless earbuds",
    emoji: "🎧",
    interests: ["Technology", "Music"],
  },
  {
    id: "2",
    name: "Coffee Maker",
    category: "Home",
    price: 89.99,
    description: "Smart coffee maker with app control",
    emoji: "☕",
    interests: ["Cooking", "Home"],
  },
  {
    id: "3",
    name: "Yoga Mat",
    category: "Fitness",
    price: 49.99,
    description: "Premium non-slip yoga mat",
    emoji: "🧘",
    interests: ["Sports", "Fitness"],
  },
  {
    id: "4",
    name: "Book Set",
    category: "Books",
    price: 59.99,
    description: "Bestselling fiction trilogy",
    emoji: "📚",
    interests: ["Books", "Reading"],
  },
  {
    id: "5",
    name: "Travel Backpack",
    category: "Travel",
    price: 129.99,
    description: "Durable travel backpack with USB charging",
    emoji: "🎒",
    interests: ["Travel", "Adventure"],
  },
  {
    id: "6",
    name: "Cooking Knife Set",
    category: "Cooking",
    price: 99.99,
    description: "Professional chef knife set",
    emoji: "🔪",
    interests: ["Cooking", "Home"],
  },
]

export default function SearchPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [priceRange, setPriceRange] = useState("all")
  const [results, setResults] = useState<Gift[]>(MOCK_GIFTS)
  const [isSearching, setIsSearching] = useState(false)

  const categories = ["Technology", "Home", "Fitness", "Books", "Travel", "Cooking"]

  useEffect(() => {
    if (searchQuery) {
      performSearch()
    }
  }, [])

  const performSearch = () => {
    setIsSearching(true)
    setTimeout(() => {
      let filtered = MOCK_GIFTS

      // Filter by search query
      if (searchQuery) {
        filtered = filtered.filter(
          (gift) =>
            gift.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            gift.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            gift.interests.some((interest) => interest.toLowerCase().includes(searchQuery.toLowerCase())),
        )
      }

      // Filter by category
      if (selectedCategory) {
        filtered = filtered.filter((gift) => gift.category === selectedCategory)
      }

      // Filter by price range
      if (priceRange === "low") {
        filtered = filtered.filter((gift) => gift.price < 50)
      } else if (priceRange === "medium") {
        filtered = filtered.filter((gift) => gift.price >= 50 && gift.price < 100)
      } else if (priceRange === "high") {
        filtered = filtered.filter((gift) => gift.price >= 100)
      }

      setResults(filtered)
      setIsSearching(false)

      // Save search to recent searches
      if (searchQuery) {
        const recentSearches = JSON.parse(localStorage.getItem("recentSearches") || "[]")
        const newSearch = {
          id: Math.random().toString(36).substr(2, 9),
          query: searchQuery,
          timestamp: Date.now(),
        }
        const updated = [newSearch, ...recentSearches.filter((s: any) => s.query !== searchQuery)].slice(0, 10)
        localStorage.setItem("recentSearches", JSON.stringify(updated))
      }
    }, 500)
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Gift Search</p>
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
          {/* Back Button */}
          <Link href="/dashboard" className="mb-8 inline-block">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>

          {/* Search Section */}
          <div className="mb-12 animate-in">
            <h2 className="text-4xl font-bold text-foreground mb-8">Find the Perfect Gift</h2>

            {/* Search Bar */}
            <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm mb-8">
              <div className="flex gap-4 mb-6">
                <Input
                  type="text"
                  placeholder="Search by gift name, interest, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && performSearch()}
                  className="flex-1 h-12 bg-secondary/50 border-border"
                />
                <Button
                  onClick={performSearch}
                  disabled={isSearching}
                  className="h-12 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg px-8"
                >
                  {isSearching ? "Searching..." : "Search"}
                </Button>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value)
                      setSearchQuery("")
                    }}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Price Range</label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                  >
                    <option value="all">All Prices</option>
                    <option value="low">Under $50</option>
                    <option value="medium">$50 - $100</option>
                    <option value="high">$100+</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Results */}
            <div>
              <p className="text-sm text-muted-foreground mb-6">
                Found {results.length} gift{results.length !== 1 ? "s" : ""}
              </p>

              {results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((gift) => (
                    <Link key={gift.id} href={`/dashboard/gift/${gift.id}`}>
                      <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 cursor-pointer h-full group">
                        <div className="w-full h-40 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg mb-4 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                          {gift.emoji}
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{gift.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{gift.category}</p>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{gift.description}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-2xl font-bold text-primary">${gift.price.toFixed(2)}</p>
                          <Button className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg text-sm">
                            View
                          </Button>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <Card className="p-12 border-0 bg-white/80 backdrop-blur-sm text-center">
                  <p className="text-muted-foreground mb-4">No gifts found matching your criteria</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your filters or search terms</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
