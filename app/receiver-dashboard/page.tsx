"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProtectedRoute } from "@/components/protected-route"
import Link from "next/link"

export default function ReceiverDashboardPage() {
  const { user, receiverProfile, signOut, generateShareLink } = useAuth()
  const router = useRouter()

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  const handleShareProfile = () => {
    const link = generateShareLink()
    if (link) {
      navigator.clipboard.writeText(link)
      alert("Profile link copied to clipboard!")
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        {/* Header */}
        <div className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gifts Master</h1>
              <p className="text-sm text-muted-foreground">Receiver Dashboard</p>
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
            <p className="text-lg text-muted-foreground">
              Your gift preferences are set. Share your profile with gift givers!
            </p>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Share Profile Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm">
              <div className="mb-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                📤
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Share Your Profile</h3>
              <p className="text-muted-foreground mb-4">Send your gift preferences to friends and family</p>
              <Button
                onClick={handleShareProfile}
                className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
              >
                Generate Link
              </Button>
            </Card>

            {/* View Wishlist Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm">
              <div className="mb-4 w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                ❤️
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">My Wishlist</h3>
              <p className="text-muted-foreground mb-4">Manage your gift wishlist and preferences</p>
              <Link href="/receiver-dashboard/wishlist" className="block">
                <Button variant="outline" className="w-full hover:bg-accent/10 hover:text-accent bg-transparent">
                  View Wishlist
                </Button>
              </Link>
            </Card>

            {/* Edit Profile Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm">
              <div className="mb-4 w-12 h-12 bg-gradient-to-br from-primary/60 to-accent/60 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                ⚙️
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Edit Profile</h3>
              <p className="text-muted-foreground mb-4">Update your personal information and preferences</p>
              <Link href="/receiver-dashboard/edit-profile" className="block">
                <Button variant="outline" className="w-full hover:bg-primary/10 hover:text-primary bg-transparent">
                  Edit
                </Button>
              </Link>
            </Card>

            {/* View Preferences Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm">
              <div className="mb-4 w-12 h-12 bg-gradient-to-br from-accent/60 to-primary/60 rounded-lg flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform">
                🎯
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Preferences</h3>
              <p className="text-muted-foreground mb-4">View and update your gift preferences</p>
              <Link href="/preferences" className="block">
                <Button variant="outline" className="w-full hover:bg-accent/10 hover:text-accent bg-transparent">
                  View
                </Button>
              </Link>
            </Card>
          </div>

          {/* Profile Summary */}
          <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Your Profile Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Interests</p>
                <p className="text-lg font-semibold text-foreground">{receiverProfile?.interests.length || 0}</p>
              </div>
              <div className="p-4 bg-accent/5 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Budget Range</p>
                <p className="text-lg font-semibold text-foreground capitalize">{receiverProfile?.budget}</p>
              </div>
              <div className="p-4 bg-primary/5 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Wishlist Items</p>
                <p className="text-lg font-semibold text-foreground">{receiverProfile?.wishlist.length || 0}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
