# 🛍️ Madaba Local Marketplace - سوق مادبا للمنتجات المحلية

![Madaba Marketplace](https://imgix.cosmicjs.com/a74a99e0-a2e5-11f0-bba7-d56988718db7-photo-1535632066927-ab7c9ab60908-1759776766808.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A beautiful, bilingual e-commerce marketplace connecting talented women artisans from Madaba, Jordan with customers worldwide. This platform showcases handmade crafts, food products, home décor, and traditional items.

## ✨ Features

- 🌍 **Bilingual Interface**: Full Arabic and English support with RTL/LTR text direction
- 🛍️ **Product Showcase**: Beautiful grid layout with high-quality product images
- 👩‍🎨 **Vendor Profiles**: Dedicated pages for each artisan with contact information
- 🏷️ **Category Filtering**: Browse products by Handicrafts, Food Products, Home Décor
- ⭐ **Featured Products**: Highlight special items on the homepage
- 📱 **Mobile-First Design**: Responsive layout optimized for all devices
- 🔍 **SEO Optimized**: Proper meta tags and structured data
- 📞 **Direct Contact**: Easy phone contact with vendors
- 📦 **Stock Management**: Real-time inventory tracking

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68e40f35260d9dd939d1c15b&clone_repository=68e41128260d9dd939d1c187)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "إنشاء منصة سوق إلكتروني (Marketplace) تربط نساء مادبا اللواتي يصنعن منتجات محلية (حِرف، أطعمة، ملابس، تحف…) بالمشترين في الأردن وربما العالم، بحيث يتمكنّ من:
> 
> بيع منتجاتهن بسهولة عبر الإنترنت.
> 
> إدارة المتجر والطلبات من الهاتف.
> 
> تسويق منتجاتهن دون الحاجة إلى معرفة تقنية متقدمة."

### Code Generation Prompt

> "Based on the content model I created for "إنشاء منصة سوق إلكتروني (Marketplace) تربط نساء مادبا اللواتي يصنعن منتجات محلية (حِرف، أطعمة، ملابس، تحف…) بالمشترين في الأردن وربما العالم، بحيث يتمكنّ من:
> 
> بيع منتجاتهن بسهولة عبر الإنترنت.
> 
> إدارة المتجر والطلبات من الهاتف.
> 
> تسويق منتجاتهن دون الحاجة إلى معورفة تقنية متقدمة.", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict typing
- **Styling**: Tailwind CSS with custom theme
- **CMS**: Cosmic headless CMS
- **Font**: Inter for clean, modern typography
- **Image Optimization**: imgix for fast, responsive images
- **Runtime**: Bun for fast package management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun installed
- A Cosmic account with your marketplace bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching Products with Category and Vendor Data

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all products with nested category and vendor data
const response = await cosmic.objects
  .find({
    type: 'products'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1) // Include nested objects

const products = response.objects
```

### Filtering Products by Category

```typescript
// Get products in a specific category
const response = await cosmic.objects
  .find({
    type: 'products',
    'metadata.category': categoryId
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Getting Featured Products

```typescript
// Get only featured products
const response = await cosmic.objects
  .find({
    type: 'products',
    'metadata.featured_product': true
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## 🔗 Cosmic CMS Integration

This application uses three main object types from your Cosmic bucket:

### Products
- **product_name**: Bilingual product name
- **description**: Detailed product description
- **price**: Price in JOD
- **product_images**: Multiple product photos
- **category**: Linked category object
- **vendor**: Linked vendor object
- **in_stock**: Availability status
- **featured_product**: Featured flag

### Vendors
- **vendor_name**: Artisan name in Arabic
- **bio**: Vendor biography
- **profile_image**: Vendor photo
- **phone_number**: Contact number
- **location**: Madaba location
- **active_status**: Account status

### Categories
- **category_name**: Bilingual category name
- **description**: Category description
- **category_icon**: Emoji icon

## 🌐 Deployment Options

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy!

## 📱 Mobile Optimization

The application is fully responsive with:
- Mobile-first CSS approach
- Touch-friendly buttons and navigation
- Optimized images for mobile bandwidth
- Fast loading times on 3G/4G networks

## 🌍 RTL Support

Full right-to-left text support for Arabic:
- Automatic text direction switching
- Mirrored layouts for RTL
- Proper Arabic typography

## 📄 License

MIT License - feel free to use this template for your own marketplace projects!

<!-- README_END -->