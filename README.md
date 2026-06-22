# CoverKart — Mobile Cover E-commerce

A production-shaped, senior-level e-commerce platform for selling mobile covers & cases.

- **Storefront** (`/frontend`) — Next.js 15 App Router, **SSR/ISR** for catalog & product pages (great LCP/SEO), **Redux Toolkit + RTK Query** for cart/auth/checkout (great INP). Clean white theme, minimal animation, fully mobile-responsive.
- **Admin panel** (`/admin`) — Next.js 15, product/category CRUD and order management.
- **API** (`/backend`) — Node + Express + **PostgreSQL** via Prisma. JWT auth, Zod validation, COD checkout.
- **Shared types** (`/packages/shared`) — one source of truth for API types across all apps.

## Architecture at a glance

```
mob-E-com/
├── packages/shared   # shared TypeScript API types
├── backend           # Express + Prisma + Postgres  (port 4000)
├── frontend          # Next.js storefront           (port 3000)
└── admin             # Next.js admin panel          (port 3001)
```

### Why this satisfies the SSR / SEO / Core Web Vitals goals
- **LCP / SEO**: Home, `/products`, `/categories/[slug]`, and `/products/[slug]` are **React Server Components** — HTML is rendered on the server with `generateMetadata`, canonical URLs, Open Graph, **JSON-LD Product** structured data, plus `sitemap.xml` and `robots.txt`. Images use `next/image` with `priority` on the hero/first row; the font is self-hosted via `next/font` (no layout shift).
- **INP**: Client interactivity (cart, search, quantity, checkout) is handled by Redux Toolkit / RTK Query — small, isolated client components, not a giant client tree.
- **Data freshness**: catalog pages use ISR (`revalidate`) so they stay cached *and* fresh.

---

## Prerequisites
- Node.js ≥ 20
- A local PostgreSQL database (create one named `mobcover`, or edit `DATABASE_URL`)

## 1. Install
```bash
npm install            # installs all workspaces from the repo root
```

## 2. Configure environment
```bash
# Backend
cp backend/.env.example backend/.env
#  -> set DATABASE_URL to your local Postgres, and set the two JWT secrets
#     node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

# Frontend
cp frontend/.env.example frontend/.env

# Admin
cp admin/.env.example admin/.env
```

> On Windows PowerShell use `Copy-Item backend/.env.example backend/.env` etc.

## 3. Set up the database
```bash
npm run db:migrate     # creates tables (Prisma migrate)
npm run db:seed        # seeds categories, 12 sample covers, and an admin user
```
Seed creates an admin login (from `backend/.env`):
- **email:** `admin@mobcover.test`
- **password:** `admin12345`

## 4. Run everything
```bash
npm run dev            # backend + frontend + admin together (via concurrently)
```
Or run individually:
```bash
npm run dev:backend    # http://localhost:4000/api/v1
npm run dev:frontend   # http://localhost:3000
npm run dev:admin      # http://localhost:3001  (log in with the seed admin)
```

Useful:
```bash
npm run db:studio      # open Prisma Studio to inspect data
```

---

## API overview (`/api/v1`)
| Method | Route | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | – | Create customer account |
| POST | `/auth/login` | – | Login (customer or admin) |
| POST | `/auth/refresh` | – | Exchange refresh token |
| GET | `/auth/me` | user | Current user |
| GET | `/products` | – | List/filter/sort/paginate products |
| GET | `/products/slug/:slug` | – | Product by slug (storefront) |
| GET/POST/PUT/DELETE | `/products...` | admin | Product CRUD |
| GET | `/categories` | – | List categories |
| POST/PUT/DELETE | `/categories...` | admin | Category CRUD |
| GET/PUT/POST/PATCH/DELETE | `/cart...` | user | Server cart |
| POST | `/orders/checkout` | user | Place COD order |
| GET | `/orders/mine` | user | My orders |
| GET | `/orders` | admin | All orders |
| PATCH | `/orders/:id/status` | admin | Update order status |

## Conventions
- **Money** is stored and transported as **integer paise**. Format only at display time.
- **Slugs** are unique and auto-generated from names.
- Order line items are **snapshotted** at purchase time so historical orders are stable.

## Extending later
- Payments: a `paymentMethod` enum + checkout flow is already in place — add Razorpay/Stripe by introducing a payment step before order creation.
- Image uploads: image URLs are stored today; swap in Cloudinary/S3 in the admin `ProductForm`.
- Reviews: a `Review` model exists; add endpoints + a product reviews UI.
