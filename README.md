# AI Blog Module

An autonomous, config-driven blog engine for Next.js sites.

## Features
- 🤖 **AI-Powered**: Supports **OpenAI**, **Anthropic**, and **Google Gemini** (BYOK).
- 📅 **Scheduled**: Recurring schedules with minute-level precision for granular control.
- 🏟️ **SEO Ready**: Intelligent **Sitemap** and **RSS feed** generation.
- 🤝 **Strategic**: RSS-based competitor analysis to avoid topic overlap and insert backlinks.
- 🧩 **Modular**: Drop-in integration for Next.js with lazy-loaded service initialization.
- 📄 **Config-Only**: Managed entirely via `aiBlog.config.ts`.

## Project Structure
- `/packages/ai-blog-module`: The core NPM package.
- `/apps/example-site`: A reference Next.js integration.

## Quick Start (Integration)

1. **Install the package**:
   ```bash
   npm install @ai-blog/module
   ```

2. **Create your config (`aiBlog.config.ts`)**:
   Refer to the [example config](apps/example-site/aiBlog.config.ts).

3. **Mount the blog routes**:
   Create `app/blog/[[...slug]]/page.tsx` and use the provided components.

4. **Add API routes**:
   Create `app/api/blog/[...route]/route.ts` using `createHandlers`.

5. **Set Environment Variables**:
   ```env
   OPENAI_API_KEY=your_key_here
   ```

## Development
To run the example site locally:
```bash
# In the root
npm install
cd packages/ai-blog-module && npm run build
cd ../../apps/example-site && npm run dev
```

## Documentation
Check the [walkthrough](.gemini/antigravity/brain/58637fc6-3865-4f77-beb6-3b615e4dc6cb/walkthrough.md) for detailed implementation notes.
