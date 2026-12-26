# Noob Cafe Dongargaon — Website Prototype

Multi-page interactive web prototype built for **Noob Cafe Dongargaon** (`@noob.cafe`, Shani Mandir Road, near Lalli Traders, Dongargaon, Chhattisgarh).

## Highlights

- **5 Dedicated Routes:** Home (`/`), Interactive Digital Menu (`/menu`), The Vibe & Lighting Toggle (`/vibe`), Founder Story & 3D Student Pass (`/story`), and Visit, Delivery & Printable Table QR Kit (`/visit`).
- **Complete 32-Item Menu (`₹15–₹150`):** All 9 categories with square dish photos, live category/budget/search filters, Quick Squad Combos, and per-item `+ Extra Cheese (₹20)` add-ons.
- **Direct WhatsApp Ordering Bag:** Supports Dine-In, Takeaway/Parcel (`+₹10`), and Dongargaon Home Delivery with a `10–15%` Student Discount estimator, generating a pre-formatted WhatsApp order to `8085226486`.
- **Table QR & Google Review Kit:** Live scannable QR code standee preview toggling between the Digital Menu and Google Reviews.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **React Router v7**
- **Motion (`motion/react`) + GSAP (`ScrollTrigger`) + Lenis**
- **`lucide-react` & `qrcode.react`**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Ready to deploy on Vercel out of the box via `vercel.json`.
