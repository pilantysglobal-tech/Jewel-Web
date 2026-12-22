# Pilantys Jewel — Fine Jewelry E-Commerce Storefront

A full-stack luxury fine jewelry e-commerce storefront built with **Next.js 15 (App Router)**, **Tailwind CSS**, **Framer Motion**, **MongoDB / Mongoose**, **Firebase Auth**, and **Cloudflare Workers (OpenNext)**.

> **Made by Pilantys**

## Features

- **Luxury Storefront & Editorial Pages:** Responsive hero showcase, category carousels, looping H.264 showcase videos, About Us, Certificates, and policy pages.
- **Catalog & Filtering:** Multi-category browsing (`rings`, `bangles`, `bracelets`, `earrings`, `necklace`, `pendents`), metal/purity filters, sorting, and live currency conversion.
- **Product Detail & Variants:** Media gallery with zoom & video playback, purity/size/diamond-type selectors, itemized price breakdown, and wishlist/cart integration.
- **Cart, Checkout & Orders:** Persistent cart, PIN-code serviceability checks, coupon validation, Razorpay checkout support, and order history.
- **Admin Catalog Manager (`/admin/products`):** Google-authenticated admin dashboard for managing product details, pricing, and `live`/`inactive` status.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your own environment variables (`MONGODB_URI`, `JWT_SECRET`, `NEXT_PUBLIC_API_KEY`, Firebase keys, Razorpay keys, `ADMIN_EMAILS`).
3. Run the development server:
   ```bash
   npm run dev
   ```

## License & Attribution

All showcase images and videos in this repository are original AI-generated non-copyrighted placeholder media.

**Made by Pilantys**
