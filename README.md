# Aji Tio Kuswandhito — Portfolio

Personal portfolio for **Aji Tio Kuswandhito**, Senior Frontend Developer.

Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui.

## Features

- Minimal, premium single-page portfolio with case study routes
- Dark mode (system + manual toggle)
- Subtle fade/slide animations with reduced-motion support
- SEO: metadata, Open Graph, Twitter Card, sitemap, robots.txt
- Accessible navigation and focus states
- Vercel-ready production build

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # start production server
npm run lint     # eslint
```

## Customize

Update content in `src/lib/data.ts`:

- Name, email, social links, site URL
- About copy, experience, projects, skills

Replace `public/aji_tio_kuswandhito_cv.pdf` with your real résumé.

Set `siteConfig.url` to your production domain before deploy.

## Deploy on Vercel

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Deploy (defaults work — no extra config required)

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
- shadcn/ui
- next-themes
- next/font (Geist Mono)
