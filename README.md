# Dr Cristiano Ronaldo - Premium Medical Website

A world-class premium medical website built with Next.js 14, Tailwind CSS, and Framer Motion, featuring a glassmorphism design aesthetic.

## Features

- 🎨 **Premium Glassmorphism Design** - Ultra-clean, modern aesthetic with glass morphism effects
- ⚡ **Next.js 14 App Router** - Latest Next.js features with server components
- 🎭 **Framer Motion Animations** - Smooth, professional animations throughout
- 📱 **Fully Responsive** - Mobile, tablet, desktop, and ultra-wide support
- ♿ **Accessible** - WCAG compliant with ARIA labels and keyboard navigation
- 🔍 **SEO Optimized** - Meta tags, OpenGraph, and Schema.org structured data
- 🎯 **Performance Optimized** - Fast load times and smooth 60fps animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Font**: Inter (Google Fonts)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky glassmorphism navbar
│   │   └── Footer.tsx       # Premium footer
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section with parallax
│   │   ├── TrustStats.tsx   # Animated statistics cards
│   │   ├── About.tsx        # Doctor biography
│   │   ├── Specializations.tsx  # Medical specializations grid
│   │   ├── Treatments.tsx   # Treatments accordion
│   │   ├── Education.tsx    # Medical education blog
│   │   ├── Facilities.tsx   # Facilities image grid
│   │   ├── Testimonials.tsx # Patient testimonials carousel
│   │   ├── Appointment.tsx  # Booking form
│   │   └── FAQ.tsx          # FAQ accordion
│   └── ui/
│       ├── Button.tsx       # Reusable button component
│       ├── GlassCard.tsx    # Glassmorphism card component
│       └── AnimatedCounter.tsx  # Animated number counter
└── public/
    └── image/               # Image assets directory
```


## Sections

1. **Hero** - High-impact introduction with parallax scrolling
2. **Trust Stats** - Animated statistics showcasing experience
3. **About** - Doctor biography and credentials
4. **Specializations** - Medical expertise areas
5. **Treatments** - Available procedures and treatments
6. **Education** - Medical education and awareness
7. **Facilities** - State-of-the-art equipment and facilities
8. **Testimonials** - Patient reviews and success stories
9. **Appointment** - Online booking form
10. **FAQ** - Frequently asked questions

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  medical: {
    // Your custom color palette
  },
}
```

### Images

Add your images to `/public/image/` directory and update component image sources.

### Content

Update content in each section component located in `components/sections/`.

## Performance

- All animations run at 60fps
- Images are optimized with Next.js Image component
- Lazy loading for sections below the fold
- Minimal bundle size with tree-shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved © 2025 Dr Cristiano Ronaldo
