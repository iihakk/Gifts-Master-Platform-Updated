"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/protected-route"
import { Checkbox } from "@/components/ui/checkbox"

export default function PreferencesPage() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [preferences, setPreferences] = useState({
    interests: [] as string[],
    budget: "medium",
    occasions: [] as string[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const interestOptions = ["Technology", "Fashion", "Sports", "Books", "Travel", "Cooking", "Art", "Music"]
  const occasionOptions = ["Birthday", "Anniversary", "Holiday", "Graduation", "Wedding", "Thank You"]

  const toggleInterest = (interest: string) => {
    setPreferences((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const toggleOccasion = (occasion: string) => {
    setPreferences((prev) => ({
      ...prev,
      occasions: prev.occasions.includes(occasion)
        ? prev.occasions.filter((o) => o !== occasion)
        : [...prev.occasions, occasion],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate saving preferences
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/receiver-dashboard")
    }, 1000)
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Set Your Preferences</p>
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
          <div className="mb-8 animate-in">
            <h2 className="text-4xl font-bold text-foreground mb-2">Welcome, {user?.name}!</h2>
            <p className="text-lg text-muted-foreground">
              Help us understand your gift preferences so we can recommend the perfect gifts for you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Interests Section */}
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-6">What are your interests?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {interestOptions.map((interest) => (
                  <label
                    key={interest}
                    className="flex items-center space-x-3 p-3 rounded-lg border-2 border-border hover:border-primary/50 cursor-pointer transition-all duration-300"
                  >
                    <Checkbox
                      checked={preferences.interests.includes(interest)}
                      onCheckedChange={() => toggleInterest(interest)}
                      className="w-5 h-5"
                    />
                    <span className="text-foreground font-medium">{interest}</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Budget Section */}
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Preferred Budget Range</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: "low", label: "Under $50", emoji: "💰" },
                  { value: "medium", label: "$50 - $150", emoji: "💵" },
                  { value: "high", label: "$150+", emoji: "💎" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                      preferences.budget === option.value
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="budget"
                      value={option.value}
                      checked={preferences.budget === option.value}
                      onChange={(e) => setPreferences((prev) => ({ ...prev, budget: e.target.value }))}
                      className="sr-only"
                    />
                    <div className="text-2xl mb-2">{option.emoji}</div>
                    <div className="font-medium text-foreground">{option.label}</div>
                  </label>
                ))}
              </div>
            </Card>

            {/* Occasions Section */}
            <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Occasions you celebrate</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {occasionOptions.map((occasion) => (
                  <label
                    key={occasion}
                    className="flex items-center space-x-3 p-3 rounded-lg border-2 border-border hover:border-accent/50 cursor-pointer transition-all duration-300"
                  >
                    <Checkbox
                      checked={preferences.occasions.includes(occasion)}
                      onCheckedChange={() => toggleOccasion(occasion)}
                      className="w-5 h-5"
                    />
                    <span className="text-foreground font-medium">{occasion}</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 h-12 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all duration-300 text-white font-medium"
              >
                {isSubmitting ? "Saving Preferences..." : "Save Preferences"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()} className="px-8 h-12">
                Back
              </Button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  )
}
