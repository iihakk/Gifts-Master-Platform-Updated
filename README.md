# 🎁 Gifts Master - Demo Mode

A fully functional gifting platform prototype with AI-powered gift recommendations, auto-gifting subscriptions, and anonymous gift sending.

![Demo Mode](https://img.shields.io/badge/Mode-Demo-success)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Features

### For Givers
- 🔍 **Smart Gift Search** - Browse and filter gifts by category and price
- ⚡ **Auto-Gift Subscriptions** - Set up recurring gifts for special occasions
- 🤫 **Anonymous Gifting** - Send gifts without revealing your identity
- 📊 **Dashboard** - Track recent searches and trending gifts

### Demo Mode Enhancements
- 🚀 **No Authentication Required** - Jump straight into the platform
- 📦 **Pre-loaded Demo Data** - Auto-gifts and searches ready for presentation
- 💾 **Browser Storage** - All demo data persists locally
- 🎨 **Professional UI** - Built with Radix UI and Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or higher
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gifts-master-demo.git
cd gifts-master-demo

# Install dependencies
npm install
# or
pnpm install

# Run development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the demo.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📱 Demo Flow

1. **Landing Page** (`/`)
   - Click "Try Demo" to access the platform
   - No sign-up required

2. **Dashboard** (`/dashboard`)
   - View recent searches
   - Access quick actions
   - See trending gifts

3. **Gift Search** (`/dashboard/search`)
   - Search and filter gifts
   - View detailed product information
   - Add items to cart (simulated)

4. **Auto-Gift Management** (`/dashboard/auto-gift`)
   - Create recurring gift schedules
   - Manage existing auto-gifts
   - Pause or remove subscriptions

5. **Anonymous Gifting** (`/dashboard/anonymous`)
   - Two-step wizard for sending anonymous gifts

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **UI Components:** Radix UI
- **Styling:** Tailwind CSS
- **State Management:** React Context
- **Icons:** Lucide React

## 📂 Project Structure

```
gifts-master-demo/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard pages
│   ├── checkout/          # Checkout flow
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── ui/               # UI components (Radix)
│   └── ...               # Feature components
├── contexts/             # React contexts
│   └── auth-context.tsx  # Demo authentication
├── hooks/                # Custom React hooks
├── lib/                  # Utilities
├── public/               # Static assets
└── styles/               # Global styles
```

## 🎨 Key Features Explained

### Demo Mode
The application runs in demo mode with:
- Automatic login as "Alex Demo"
- Pre-populated auto-gift subscriptions
- Sample search history
- All actions simulated (no backend)

### Auto-Gifting
Set up recurring gift deliveries:
- Monthly, quarterly, or annual frequency
- Budget and category preferences
- Active/inactive status management

### Gift Search
Intelligent gift discovery:
- Category filtering (Tech, Home, Fitness, etc.)
- Price range filters
- Detailed product views
- Mock add-to-cart functionality

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/gifts-master-demo)

Or using Vercel CLI:

```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

## 🔧 Configuration

All demo data is configured in `/contexts/auth-context.tsx`:
- Demo user credentials
- Pre-loaded auto-gifts
- Sample search history

To customize, modify the `useEffect` hook in the auth context.

## 📝 Environment Variables

This demo doesn't require environment variables. For a production version, you would need:

```env
# Example for future implementation
NEXT_PUBLIC_API_URL=your_api_url
DATABASE_URL=your_database_url
```

## 🎯 Presentation Tips

1. Start from the landing page to show full UX
2. Demonstrate gift search with various filters
3. Show auto-gift creation and management
4. Walk through anonymous gift flow
5. Highlight responsive design on different devices

## 📄 License

This is a demo project for presentation purposes.

## 🤝 Contributing

This is a demo project. For a production version, contributions would be welcome via pull requests.

## 📧 Contact

For questions about this demo, please open an issue on GitHub.

---

**Note:** This is a demo/prototype application. All actions are simulated and no real transactions occur. Perfect for presentations, concept demonstrations, and UI/UX showcasing.
