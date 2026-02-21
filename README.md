# WigsbyKisengi - Premium E-Commerce Wig Website

A luxury e-commerce platform for premium wigs built with Next.js, React, and Tailwind CSS.

## 🎯 Features

✨ **Luxury UI/UX Design**
- Premium serif typography (Prata font)
- Sophisticated color palette with rose-gold accents
- Smooth animations with Framer Motion
- Fully responsive design for mobile, tablet, and desktop

🛒 **Complete E-Commerce Functionality**
- Product catalog with filtering and sorting
- Detailed product pages with color/length selection
- Shopping cart with real-time updates
- Multi-step checkout flow
- Order confirmation

🏪 **Product Management**
- 8+ featured premium wig products
- Color and length variants
- Product ratings and reviews
- Collection categorization (Lace, Glueless, Premium)

💾 **State Management**
- Zustand for global shopping cart state
- Persistent cart storage using localStorage
- Real-time cart updates across all pages

📧 **User Experience**
- Toast notifications for user actions
- Mobile-friendly navigation
- Smooth page transitions
- Loading states and user feedback

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ or higher
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Set up environment variables** (Optional for demo)
```bash
# Create a .env.local file if needed for future integrations
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 📁 Project Structure

```
crown-and-mane/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout with header/footer
│   ├── page.tsx           # Homepage with hero section
│   ├── globals.css        # Global styles and animations
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Multi-step checkout
│   ├── products/          # Product listing and details
│   └── about/             # About us page
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header with cart icon
│   ├── Footer.tsx         # Footer with links
│   ├── Hero.tsx           # Homepage hero section
│   ├── CartIcon.tsx       # Cart badge icon
│   └── ProductCard.tsx    # Product card component
├── store/                 # Zustand state management
│   └── cartStore.ts       # Shopping cart store
├── data/                  # Mock product data
│   └── products.ts        # Product database
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── postcss.config.mjs     # PostCSS configuration
```

## 🎨 Design System

### Color Palette
- **Dark Gray**: #1a1a1a (Primary)
- **Cream**: #FAF8F3 (Background)
- **Rose Gold**: #D4A574 (Accent)
- **Coral**: #E85D56 (Highlight)
- **Light Gray**: #E8E8E8 (Secondary)

### Typography
- **Serif Font**: Prata (headings, brand)
- **Sans Font**: System default (body text)

### Spacing & Layout
- Container max-width: 7xl (80rem)
- Responsive grid system
- Mobile-first approach

## 🛠 Technology Stack

- **Framework**: Next.js 14
- **React**: 18.2
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **UI Feedback**: Sonner (Toast notifications)
- **Language**: TypeScript
- **Image Optimization**: Next.js Image component

## 📄 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero and featured products |
| `/products` | Product listing with filters and sorting |
| `/products/[id]` | Individual product detail page |
| `/cart` | Shopping cart review |
| `/checkout` | Multi-step checkout process |
| `/about` | Company information and values |

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 🎯 Future Enhancements

- [x] Responsive design
- [ ] Supabase integration for database
- [ ] User authentication and accounts
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Payment gateway integration (Stripe/Paypal)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Analytics and tracking

## 📱 Mobile Responsive

The website is fully responsive with optimized layouts for:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1280px and up

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Mobile touch-friendly interactions

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS
- Google Cloud
- Azure
- DigitalOcean

## 📝 License

This project is built for WigsbyKisengi - Premium Luxury Wigs

## 📞 Support

For questions or issues, please contact our support team.

---

**Built with ❤️ for luxury and style** | WigsbyKisengi 2026
