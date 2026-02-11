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

## Blog Renovation

The blog UI has been renovated to match the Vercel "Blog Starter Kit" patterns.

### Structure
- **Blog Listing**: Features a Hero Post (large featured post at the top) followed by a "More Stories" grid.
- **Post Detail**: Prominent title, author/date information above the cover image, and centered prose content.
- **Typography**: Uses the Geist font family for a clean, modern aesthetic.
- **Metadata**: Dynamic SEO metadata is generated for each post and listing page.

### Testing
To verify the blog functionality and UI, you can run the smoke tests:

```bash
npm run test:e2e
```

The smoke tests verify:
- Home page loading.
- Blog index renovated UI (Header, Hero Post).
- Post detail renovated UI (Title, Author).
- API routes (RSS, Sitemap).
