# ShopHub E-Commerce Store

A modern, full-featured e-commerce store built with React, TypeScript, and Supabase.

## Features

- **Product Catalog**: Browse products by category with search and filtering
- **Product Details**: Detailed product pages with images, pricing, and descriptions
- **User Authentication**: Register, login, and manage your account
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Complete checkout with shipping and payment
- **Order History**: View past orders and order details
- **Admin Dashboard**: Manage products, orders, and users
- **Responsive Design**: Mobile-first, works on all devices
- **Modern UI**: Beautiful, professional design with smooth animations

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. The Supabase credentials are pre-configured in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser

### Building for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, Layout
│   └── ui/              # Reusable UI components
├── context/             # React contexts (Auth, Cart)
├── lib/                 # API functions, Supabase client
├── pages/
│   ├── admin/           # Admin dashboard pages
│   ├── HomePage.tsx
│   ├── ProductsPage.tsx
│   ├── ProductDetailsPage.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── ProfilePage.tsx
│   └── OrdersPage.tsx
├── types/               # TypeScript types
├── App.tsx              # Main app with routing
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## User Roles

### Regular User
- Browse products
- Add to cart
- Checkout
- View order history
- Manage profile

### Admin User
- All user features plus:
- Access admin dashboard
- Add/edit/delete products
- Manage all orders
- View user list
- Update order status

## Database Schema

- **categories**: Product categories
- **products**: Product catalog
- **profiles**: User profiles (extends auth.users)
- **cart_items**: Shopping cart items
- **orders**: Customer orders
- **order_items**: Order line items

All tables have Row Level Security (RLS) enabled for data protection.

## Sample Data

The database includes sample data:
- 5 product categories
- 12 products with images and details

## License

MIT
