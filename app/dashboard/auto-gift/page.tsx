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

const GIFT_CATEGORIES = ["Technology", "Home", "Fitness", "Books", "Travel", "Cooking", "Fashion", "Sports"]

export default function AutoGiftPage() {
  const { user, autoGifts, addAutoGift, removeAutoGift, updateAutoGift, signOut } = useAuth()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientEmail: "",
    giftCategory: "Technology",
    frequency: "monthly" as "monthly" | "quarterly" | "annually",
    budget: "50",
  })

  const handleAddAutoGift = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.recipientName && formData.recipientEmail) {
      const nextDate = new Date()
      if (formData.frequency === "monthly") {
        nextDate.setMonth(nextDate.getMonth() + 1)
      } else if (formData.frequency === "quarterly") {
        nextDate.setMonth(nextDate.getMonth() + 3)
      } else {
        nextDate.setFullYear(nextDate.getFullYear() + 1)
      }

      addAutoGift({
        id: Math.random().toString(36).substr(2, 9),
        recipientName: formData.recipientName,
        recipientEmail: formData.recipientEmail,
        giftCategory: formData.giftCategory,
        frequency: formData.frequency,
        budget: Number.parseFloat(formData.budget),
        nextGiftDate: nextDate.toISOString().split("T")[0],
        isActive: true,
        createdAt: Date.now(),
      })

      setFormData({
        recipientName: "",
        recipientEmail: "",
        giftCategory: "Technology",
        frequency: "monthly",
        budget: "50",
      })
      setShowForm(false)
    }
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  const getFrequencyLabel = (frequency: string) => {
    return frequency.charAt(0).toUpperCase() + frequency.slice(1)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Auto-Gifting</p>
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
              <h2 className="text-4xl font-bold text-foreground mb-2">Auto-Gifting</h2>
              <p className="text-lg text-muted-foreground">Never forget a birthday or special occasion again</p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">Back</Button>
            </Link>
          </div>

          {/* Add Auto-Gift Form */}
          {showForm && (
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm mb-8 animate-in">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Set Up Auto-Gift</h3>
              <form onSubmit={handleAddAutoGift} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Recipient Name</label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.recipientName}
                      onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Recipient Email</label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.recipientEmail}
                      onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                      required
                      className="h-11 bg-secondary/50 border-border"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Gift Category</label>
                    <select
                      value={formData.giftCategory}
                      onChange={(e) => setFormData({ ...formData, giftCategory: e.target.value })}
                      className="w-full h-11 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                    >
                      {GIFT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Frequency</label>
                    <select
                      value={formData.frequency}
                      onChange={(e) => setFormData({ ...formData, frequency: e.target.value as any })}
                      className="w-full h-11 px-3 rounded-lg border border-border bg-secondary/50 text-foreground"
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="annually">Annually</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Budget per Gift</label>
                  <Input
                    type="number"
                    placeholder="50.00"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    required
                    className="h-11 bg-secondary/50 border-border"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 h-11 bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                  >
                    Create Auto-Gift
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
              Set Up New Auto-Gift
            </Button>
          )}

          {/* Auto-Gifts List */}
          <div className="space-y-4">
            {autoGifts.length > 0 ? (
              autoGifts.map((autoGift) => (
                <Card
                  key={autoGift.id}
                  className="p-6 border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-1">{autoGift.recipientName}</h3>
                      <p className="text-sm text-muted-foreground">{autoGift.recipientEmail}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        autoGift.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {autoGift.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Category</p>
                      <p className="font-medium text-foreground">{autoGift.giftCategory}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Frequency</p>
                      <p className="font-medium text-foreground">{getFrequencyLabel(autoGift.frequency)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Budget</p>
                      <p className="font-medium text-foreground">${autoGift.budget.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Next Gift</p>
                      <p className="font-medium text-foreground">{autoGift.nextGiftDate}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => updateAutoGift(autoGift.id, { isActive: !autoGift.isActive })}
                      className="flex-1 bg-transparent hover:bg-primary/10 hover:text-primary"
                    >
                      {autoGift.isActive ? "Pause" : "Resume"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => removeAutoGift(autoGift.id)}
                      className="flex-1 hover:bg-destructive/10 hover:text-destructive bg-transparent"
                    >
                      Remove
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 border-0 bg-white/80 backdrop-blur-sm text-center">
                <p className="text-muted-foreground mb-4">No auto-gifts set up yet</p>
                <p className="text-sm text-muted-foreground">
                  Create your first auto-gift to never forget a special occasion
                </p>
              </Card>
            )}
          </div>

          {/* Info Section */}
          <Card className="p-8 border-0 bg-primary/5 rounded-lg mt-12">
            <h3 className="text-lg font-semibold text-foreground mb-4">How Auto-Gifting Works</h3>
            <ul className="space-y-3 text-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">1.</span>
                <span>Set up an auto-gift with recipient details and preferences</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">2.</span>
                <span>We'll remind you before each scheduled gift date</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">3.</span>
                <span>Get AI-powered recommendations based on their preferences</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">4.</span>
                <span>Complete the purchase and we'll handle the rest</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
