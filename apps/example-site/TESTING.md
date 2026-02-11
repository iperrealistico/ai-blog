# Testing Guide

## Prerequisites

- Node.js 18+
- npm

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your API keys. For basic build and E2E smoke tests, **no API keys are required** — they're only needed when running the AI generation endpoints.

## Commands

| Command | Description |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run test:ci` | Full CI pipeline (lint → typecheck → build → e2e) |

## E2E Test Suite

The Playwright suite in `tests/e2e/smoke.spec.ts` covers:

1. **Home page** — loads with 200, main content visible
2. **Blog index** — `/blog` returns 200
3. **404** — unknown path returns 404
4. **Sitemap API** — `/api/blog/sitemap` returns valid XML
5. **RSS API** — `/api/blog/rss` returns valid XML
6. **Unknown API route** — returns 404

Tests run against a real Next.js production server started automatically via Playwright's `webServer` config.

## Running Locally

```bash
# Full pipeline
npm run test:ci

# Just E2E (will build + start server automatically)
npm run test:e2e

# Quick validation (no E2E)
npm run lint && npm run typecheck && npm run build
```
