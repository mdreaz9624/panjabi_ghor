<<<<<<< HEAD
# Panjabi Ghor (PG): full storefront

Next.js 16 (App Router) + HeroUI v3 + Tailwind CSS v4 + Better Auth + MongoDB.
Green and red brand theme taken from the PG logo, responsive from 360px phones to wide desktops.

## Features
- Home with auto-sliding hero, categories, featured / new / discounted products, WhatsApp call to action
- Shop with category filter, search and sorting, product pages with size and quantity
- Cart and wishlist (saved in the browser), cash-on-delivery checkout, order tracking by order number + phone
- Sign up / sign in (email + password, optional Google) with Better Auth, account page with order history
- Admin panel (`/admin`): see orders, change status, add products. Only emails listed in `ADMIN_EMAILS`
- Prices are recalculated on the server when an order is placed, so the browser cannot change them
- Works without a database for browsing: demo products are shown until MongoDB is connected

## 1. Run locally
```bash
npm install
cp .env.example .env.local      # then fill in the values
npm run seed                    # optional: loads the demo products into MongoDB
npm run dev                     # http://localhost:3000
```
Generate the auth secret with `openssl rand -base64 32`.

## 2. MongoDB Atlas
Create a free cluster, add a database user, allow your IP (and `0.0.0.0/0` for Vercel), then copy the connection
string into `MONGODB_URI`. Collections (`user`, `session`, `account`, `products`, `orders`) are created automatically.

## 3. Make yourself admin
Put your email in `ADMIN_EMAILS`, then sign up on `/auth/signup` with the same email. An "Admin panel" button appears on `/account`.

## 4. Deploy on Vercel (your existing project)
1. Push this folder to GitHub and import it (or replace the code of `panjabi-ghor-clients`).
2. Add the environment variables from `.env.example` in Vercel > Settings > Environment Variables.
   Set `BETTER_AUTH_URL=https://panjabi-ghor-clients.vercel.app`.
3. Redeploy. If you use Google login, add `https://panjabi-ghor-clients.vercel.app/api/auth/callback/google` as an authorised redirect URI.

## Folder map
```
src/app            pages and API routes (shop, product, cart, checkout, auth, account, admin, api/*)
src/components     layout, home, shop, auth, admin, ui
src/lib            site config, mongodb, auth, cart, products, seed data
scripts/seed.ts    loads demo products
public/images      logo + product photos (WebP)
```

## Things to change
- `src/lib/site.ts`: opening hours (copied from your live site: Mon-Fri 8:00-18:00), delivery charges, banners, categories
- `src/lib/seed-data.ts`: demo product names, prices and descriptions are placeholders. Replace with real ones
- Add the shop's street address on `/stores` once you decide what to show (only the map link is used now)
- Add `og` image, product photos with multiple angles, and online payment (bKash / SSLCommerz) when ready

## Notes
This project was written without being able to run `npm install` or `next build` in my environment, so it has not been compiled.
Expect to fix small version or type differences on the first run (HeroUI v3 and Better Auth are moving quickly). The code only uses
HeroUI's `Button` plus its stylesheet; everything else is plain Tailwind, so there is little surface for breakage.
=======
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
Live Site : https://panjabi-ghor-clients.vercel.app
