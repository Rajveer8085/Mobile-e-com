# Static assets (`public/`)

Anything in this folder is served from the **site root**. A file at
`public/images/brand/logo.png` is available at the URL `/images/brand/logo.png`.

## How to use an image
```tsx
import Image from 'next/image';

<Image src="/images/brand/logo.png" alt="CoverKart" width={120} height={32} />
```
- Use a **root-relative path** starting with `/` (NOT `/public/...`).
- Local files in `public/` do **not** need to be added to `next.config.mjs`
  `remotePatterns` — that list is only for **external** image URLs.

## Folders
- `images/brand/` — logo, hero, banners, og-image, favicon, etc.
- `images/products/` — local product photos (optional).

## Product images: important
Product images shown on the storefront come from the **database** (set in the
admin panel) and are stored as URLs. Two ways to provide them:

1. **Hosted URL / CDN (recommended for real products):** upload to Cloudinary,
   Supabase Storage, S3, etc. and paste the full `https://…` URL in the admin
   product form. These show correctly in **both** the storefront and admin.
   (Add the host to `remotePatterns` in both apps' `next.config.mjs`.)
2. **Local file:** drop a file in `frontend/public/images/products/` and use the
   path `/images/products/your-file.jpg`. Note this only resolves on the
   **storefront** (port 3000), not inside the admin preview, because each app
   serves its own `public/` folder.
