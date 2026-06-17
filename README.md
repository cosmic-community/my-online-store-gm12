# My Online Store

![App Preview](https://imgix.cosmicjs.com/d9ca4ac0-6a2a-11f1-8dfe-457508ece1b8-autopilot-photo-1534438327276-14e5300c3a48-1781686770018.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A premium, futuristic 3D-interactive e-commerce experience for a sports gallery brand. Built with Next.js 16, React Three Fiber, Framer Motion, and Tailwind CSS, powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎨 Futuristic dark theme with glassmorphism effects and neon accents
- 🌐 Interactive 3D hero section using React Three Fiber with floating particles
- 🛍️ Dynamic product catalog with advanced filtering (category, price, rating, color)
- ⭐ Customer reviews with star ratings
- 🏷️ 3D category cards with hover lift effects
- 🔍 Search and sorting functionality
- 📱 Fully responsive design for desktop, tablet, and mobile
- ✨ Smooth page transitions and micro-interactions powered by Framer Motion
- 🛒 Animated cart drawer with persistent state
- 📰 Newsletter signup section

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a326182cb5ebdc34732f9ef&clone_repository=6a326304cb5ebdc34732fa16)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: Create a modern, premium 3D interactive e-commerce website for a sports gallery brand. Design Style: Futuristic and luxury aesthetic inspired by Apple, Tesla, and Nike. Dark theme with glassmorphism effects. Smooth gradients, subtle neon accents, and premium typography. Fully responsive for desktop, tablet, and mobile. 3D Features: Interactive 3D hero section using Three.js or React Three Fiber. Rotating 3D product models that users can drag, zoom, and inspect. Mouse-following parallax effects. Smooth page transitions and micro-interactions. Floating particles and ambient lighting effects. Scroll-triggered 3D animations. Pages: Home, Shop, Product Details, Cart & Checkout, User Dashboard. Technical Requirements: Use Next.js, React, Tailwind CSS, Framer Motion, and React Three Fiber. Goal: Create a visually stunning, award-worthy website that feels like an immersive 3D shopping experience while remaining fast, intuitive, and conversion-focused."

### Code Generation Prompt

> "Build a Next.js application for an online business called 'My Online Store'. Create a modern, premium 3D interactive e-commerce website for a sports gallery brand with a futuristic luxury aesthetic, dark theme with glassmorphism, interactive 3D hero, featured products carousel, 3D category cards, customer reviews, newsletter signup, shop with advanced filters and search, and animated cart drawer. Use Next.js, React, Tailwind CSS, Framer Motion, and React Three Fiber."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) - React framework with App Router
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - 3D rendering
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS
- [TypeScript](https://www.typescriptlang.org) - Type safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing categories, products, and reviews

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (provided automatically in the Cosmic dashboard):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all products with related categories
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single product
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'product-slug' })
  .depth(1)
```

## Cosmic CMS Integration

This application uses three Cosmic object types:

- **Categories** — name, description, category_image, accent_color
- **Products** — name, description, price, sale_price, featured_image, gallery, inventory_status, stock_quantity, available_sizes, available_colors, category, featured_product, model_file
- **Reviews** — reviewer_name, rating, review_title, review_content, product

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to include related objects.

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Add your environment variables
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Add environment variables in site settings
3. Deploy

<!-- README_END -->