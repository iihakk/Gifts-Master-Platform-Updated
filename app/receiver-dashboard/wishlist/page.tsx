"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

export default function WishlistPage() {
  const { receiverProfile, addWishlistItem, removeWishlistItem, signOut } = useAuth()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    link: "",
    priority: "medium" as "low" | "medium" | "high",
  })

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.price) {
      addWishlistItem({
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        link: formData.link,
        priority: formData.priority,
      })
      setFormData({
        name: "",
        description: "",
        price: "",
        link: "",
        priority: "medium",
      })
      setShowForm(false)
    }
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">My Wishlist</p>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header Section */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-2">My Wishlist</h2>
              <p className="text-lg text-muted-foreground">Add items you'd love to receive as gifts</p>
            </div>
            <Link href="/receiver-dashboard">
              <Button variant="outline">Back</Button>
            </Link>
          </div>

          {/* Add Item Form */}
          {showForm && (
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm mb-8 animate-in">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Add Wishlist Item</h3>
              <form onSubmit={handleAddItem} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Item Name</label>
                    <Input
                      type="text"
                      placeholder="e.g., Wireless Headphones"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Price</label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <Input
                    type="text"
                    placeholder="Brief description of the item"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="h-11 bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Link (Optional)</label>
                  <Input
                    type="url"
                    placeholder="https://example.com/product"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="h-11 bg-secondary/50 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 h-11 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                  >
                    Add Item
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1 h-11">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Add Button */}
          {!showForm && (
            <Button
              onClick={() => setShowForm(true)}
              className="mb-8 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
            >
              Add Item to Wishlist
            </Button>
          )}

          {/* Wishlist Items */}
          <div className="space-y-4">
            {receiverProfile?.wishlist && receiverProfile.wishlist.length > 0 ? (
              receiverProfile.wishlist.map((item) => (
                <Card
                  key={item.id}
                  className="p-6 border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.priority === "high"
                              ? "bg-destructive/10 text-destructive"
                              : item.priority === "medium"
                                ? "bg-primary/10 text-primary"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)} Priority
                        </span>
                      </div>
                      {item.description && <p className="text-muted-foreground mb-2">{item.description}</p>}
                      <p className="text-lg font-semibold text-foreground mb-2">${item.price.toFixed(2)}</p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 text-sm font-medium"
                        >
                          View Product
                        </a>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => removeWishlistItem(item.id)}
                      className="hover:bg-destructive/10 hover:text-destructive bg-transparent"
                    >
                      Remove
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 border-0 bg-white/80 backdrop-blur-sm text-center">
                <p className="text-muted-foreground mb-4">No items in your wishlist yet</p>
                <p className="text-sm text-muted-foreground">Add items to help gift givers choose the perfect gift!</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
