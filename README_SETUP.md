# Fantasy Sports App - Setup Guide

A complete Dream11-inspired Fantasy Sports application built with React, TypeScript, Tailwind CSS v4, and Vite.

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn or pnpm

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

   The app will open automatically at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
fantasy-sports-app/
├── components/           # All React components
│   ├── ui/              # ShadCN UI components
│   ├── figma/           # Figma-specific components
│   └── *.tsx            # Feature components
├── styles/              # Global styles and Tailwind CSS
│   └── globals.css      # Tailwind v4 configuration
├── App.tsx              # Main application component
├── main.tsx             # React entry point
├── index.html           # HTML entry point
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## 🎨 Features

- ✅ Complete user authentication (Login/Register)
- ✅ Dynamic home page with live matches
- ✅ Team creation with validation rules
- ✅ Captain/Vice-captain selection
- ✅ Contest management system
- ✅ Wallet system (Deposit/Withdraw/Convert)
- ✅ Live match predictions
- ✅ Refer & Earn system (10 USDT + 10% first deposit + 20% lifetime earnings)
- ✅ Complete settings screens
- ✅ International legality screen
- ✅ Up to 22 teams per match
- ✅ 2% withdrawal processing fee
- ✅ USDT currency format

## 🎯 Technology Stack

- **Framework:** React 18.2
- **Build Tool:** Vite 5
- **Language:** TypeScript 5.2
- **Styling:** Tailwind CSS v4
- **UI Components:** ShadCN UI
- **Icons:** Lucide React
- **Animations:** Motion (Framer Motion)
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod

## 🎨 Color Scheme

- **Primary Red:** #e63946
- **Orange:** #f77f00
- **Gold:** #fcbf49
- **Success Green:** #009C1A
- **Dark Background:** #1a1a2e
- **Darker Background:** #0f0f1e

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔑 Test Credentials

**Demo User:**
- Email: demo@fantasy11.com
- Password: demo123

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Design

The app is fully responsive and works on:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1920px+)

## 🛠️ Development Tips

1. **Hot Module Replacement (HMR)** is enabled - changes reflect instantly
2. **TypeScript** provides full type safety
3. **ESLint** is configured for code quality
4. **Tailwind CSS v4** uses CSS variables for theming
5. **LocalStorage** is used for data persistence (no backend required)

## 📦 Key Dependencies

- `react` & `react-dom` - UI framework
- `lucide-react` - Icon library
- `motion` - Animations
- `recharts` - Charts and graphs
- `sonner` - Toast notifications
- `react-hook-form` - Form handling
- `zod` - Schema validation

## 🎓 Getting Started

1. Start the dev server with `npm run dev`
2. Navigate to `http://localhost:3000`
3. Register a new account or use demo credentials
4. Explore the app features
5. Create teams, join contests, and test all features

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Kill process on port 3000
npx kill-port 3000
# Or change port in vite.config.ts
```

**Module not found errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Tailwind styles not working:**
```bash
# Ensure Tailwind v4 plugin is properly configured
# Check styles/globals.css is imported in main.tsx
```

## 📄 License

This project is private and proprietary.

## 🤝 Support

For issues or questions, check the documentation files:
- `FEATURES.md` - Complete feature list
- `USER_JOURNEY.md` - User flow documentation
- `ARCHITECTURE.md` - Technical architecture
- `QUICK_START.md` - Quick start guide

---

Built with ❤️ using React + Vite + Tailwind CSS v4
