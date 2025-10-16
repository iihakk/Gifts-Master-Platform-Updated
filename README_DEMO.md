# Gifts Master - Demo Mode

## 🎁 Overview
This is a fully functional demo of the Gifts Master platform, configured for presentation purposes with no authentication required and pre-populated demo data.

## ✨ Demo Features

### Auto-Login
- **No authentication required** - The app automatically logs you in as "Alex Demo"
- Skip all sign-up/sign-in flows

### Pre-Populated Demo Data
- **Auto-Gifts**: 2 sample auto-gift subscriptions for recurring occasions
- **Recent Searches**: 3 previous gift searches
- **Demo User**: Pre-configured giver account

### Available Demo Flows

1. **Gift Search**
   - Browse and filter gifts by category and price
   - View detailed gift information
   - Add items to cart (simulated)

2. **Auto-Gift Management**
   - View existing auto-gift subscriptions
   - Create new auto-gift schedules
   - Pause/resume or remove auto-gifts
   - All data persists in browser localStorage

3. **Anonymous Gifting**
   - 2-step process to send anonymous gifts
   - Recipient details → Gift selection → Checkout

## 🚀 How to Run

### Development Mode
```bash
# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📋 Demo Navigation

1. **Landing Page** (`/`)
   - Click "Try Demo" to jump directly to the dashboard
   - No sign-up required

2. **Dashboard** (`/dashboard`)
   - Main hub with quick actions
   - View trending gifts and recent searches
   - Access all platform features

3. **Gift Search** (`/dashboard/search`)
   - Search and filter through gift catalog
   - Click any gift to view details

4. **Gift Details** (`/dashboard/gift/[id]`)
   - Full product information
   - Add to cart functionality (shows success message)

5. **Auto-Gift** (`/dashboard/auto-gift`)
   - Manage recurring gift subscriptions
   - Create, pause, or remove auto-gifts

6. **Anonymous Gift** (`/dashboard/anonymous`)
   - Two-step wizard for anonymous gifting

## 🎨 Demo Mode Modifications

The following changes were made to enable demo mode:

1. **Auto-Login**: Auth context automatically creates a demo user on load
2. **Protected Routes**: Removed authentication checks
3. **Navigation**: All sign-in/sign-up buttons redirect to dashboard
4. **Demo Data**: Pre-populated with sample auto-gifts and searches
5. **Visual Indicators**: Demo mode banner on dashboard

## 💾 Data Persistence

All demo data is stored in browser localStorage:
- User profile
- Auto-gifts
- Recent searches

To reset the demo, simply clear your browser's localStorage or open in an incognito window.

## 🔧 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Components**: Radix UI + Custom Components
- **Styling**: Tailwind CSS
- **State Management**: React Context
- **TypeScript**: Full type safety

## 📱 Responsive Design

The demo is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

## ⚠️ Important Notes

- This is a **demo/prototype** - no real transactions occur
- All data is stored locally in the browser
- No backend API calls are made
- Perfect for presentations and concept demonstrations

## 🎯 Presentation Tips

1. Start from the landing page to show the full user experience
2. Demonstrate the gift search with filters
3. Show auto-gift creation and management
4. Walk through the anonymous gift flow
5. Highlight the responsive design on different screen sizes

---

**Ready to present!** 🚀

All authentication barriers removed, demo data loaded, and all features ready for demonstration.
