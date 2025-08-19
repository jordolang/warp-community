# Warp Community

A modern, community-driven collection of Warp prompts, workflows, notebooks, and examples. Built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **🔍 Advanced Search & Filtering**: Find exactly what you need with powerful search and filtering capabilities
- **🌓 Dark/Light Mode**: Seamless theme switching with system preference detection
- **📱 Responsive Design**: Mobile-first design that works perfectly on all devices
- **♿ Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **⚡ Performance**: Optimized with Next.js 15, loading states, and error boundaries
- **📚 Documentation**: Integrated Fumadocs for comprehensive project documentation
- **🎨 Modern UI**: Beautiful interface built with shadcn/ui components

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Radix Icons + Hugeicons
- **Theming**: next-themes for dark/light mode
- **Notifications**: Sonner for toast notifications
- **Documentation**: Fumadocs framework
- **Development**: ESLint + TypeScript for code quality

## 📱 Pages & Features

### Landing Page
- Hero section with gradient text and call-to-actions
- Statistics showcase
- Feature highlights with icons
- Featured community objects
- Comprehensive footer with links

### Browse Page
- Advanced search functionality
- Type-based filtering (Prompts, Notebooks, Workflows, Folders)
- Tag-based filtering with popular tag suggestions
- Pagination with loading states
- Responsive grid layout

### Object Cards
- Type-specific icons and colors
- Author attribution and timestamps
- Tag display with overflow handling
- Direct links to Warp Drive
- Hover effects and animations

### Navigation
- Responsive navigation with mobile hamburger menu
- Theme toggle with smooth transitions
- Active page indicators
- Accessible keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jordolang/warp-community.git
cd warp-community
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Development Commands

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Deploy to Vercel

1. **One-Click Deploy**:
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/jordolang/warp-community)

2. **Manual Deployment**:
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel --prod
   ```

3. **Environment Variables**:
   Set these in your Vercel dashboard:
   ```
   NODE_ENV=production
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```

### Other Platforms

- **Netlify**: Use the build command `npm run build` and publish directory `.next`
- **Railway**: Connect your GitHub repo and deploy automatically
- **Docker**: Build with `docker build -t warp-community .`

### Build Optimization

The project is optimized for production with:
- **Next.js 15** with App Router
- **Turbopack** for fast development builds
- **Static generation** for optimal performance
- **Image optimization** with Next.js Image component
- **Bundle analysis** with `@next/bundle-analyzer`

## 🏗️ Project Structure

```
warp-community/
├── src/
│   ├── app/                    # Next.js 15 app router
│   │   ├── about/             # About page
│   │   ├── browse/            # Browse collection page
│   │   ├── submit/            # Submit contributions page
│   │   ├── layout.tsx         # Root layout with providers
│   │   └── page.tsx           # Landing page
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # shadcn/ui components
│   │   ├── error-boundary.tsx # Error boundary component
│   │   ├── filter-tabs.tsx    # Advanced filtering component
│   │   ├── navigation.tsx     # Responsive navigation
│   │   ├── search-bar.tsx     # Enhanced search component
│   │   ├── theme-provider.tsx # Theme context provider
│   │   ├── theme-toggle.tsx   # Dark/light mode toggle
│   │   └── warp-card.tsx      # Warp Drive object card
│   ├── lib/
│   │   └── utils.ts           # Utility functions
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── content/docs/              # Fumadocs documentation
│   ├── index.mdx             # Documentation home
│   └── contributing.mdx      # Contribution guidelines
├── public/examples/           # Example YAML files
│   ├── git-enhanced-status.yml
│   └── database-backup.yml
└── package.json
```

## 🤝 Contributing

We welcome contributions from the community! Please see our [Contributing Guidelines](./content/docs/contributing.mdx) for details on:

- Submitting Warp Drive objects
- Code contributions
- Documentation improvements
- Bug reports and feature requests

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Radix Icons](https://icons.radix-ui.com/) and [Hugeicons](https://hugeicons.com/)
- Documentation powered by [Fumadocs](https://fumadocs.vercel.app/)
- Inspired by the [Warp](https://warp.dev) terminal and community

---

**Note**: This project is not officially affiliated with Warp but is built with ❤️ by the community to enhance the Warp ecosystem.
