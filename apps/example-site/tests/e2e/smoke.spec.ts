import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
    test('home page loads and has content', async ({ page }) => {
        const response = await page.goto('/');
        expect(response?.status()).toBe(200);

        // Default Next.js page has a heading prompting to edit page.tsx
        await expect(page.locator('main')).toBeVisible();
    });

    test('blog index loads and has renovated UI', async ({ page }) => {
        const response = await page.goto('/blog');
        expect(response?.status()).toBe(200);

        // Should have the big site name header
        await expect(page.locator('h1')).toContainText('My AI Tech Blog.');

        // Should have "More Stories" if there's more than 1 post (there is one "Hello AI Blog Module!")
        // Check for the Hero Post title.
        await expect(page.locator('h3').first()).toContainText('Hello AI Blog Module!');
    });

    test('post detail page has renovated UI', async ({ page }) => {
        await page.goto('/blog');
        const postLink = page.getByRole('link', { name: 'Hello AI Blog Module!' }).first();
        await postLink.click();
        await expect(page).toHaveURL(/\/blog\/hello-ai-blog/);

        // Should have the huge title
        await expect(page.locator('h1')).toContainText('Hello AI Blog Module!');
        // Should have "NEWS" as category (based on research earlier)
        await expect(page.locator('body')).toContainText(/news/i);
    });

    test('404 page renders for unknown path', async ({ page }) => {
        const response = await page.goto('/this-page-does-not-exist-12345');
        expect(response?.status()).toBe(404);
    });
});

test.describe('API Routes', () => {
    test('sitemap endpoint returns XML', async ({ request }) => {
        const response = await request.get('/api/blog/sitemap');
        expect(response.status()).toBe(200);

        const contentType = response.headers()['content-type'];
        expect(contentType).toContain('application/xml');

        const body = await response.text();
        expect(body).toContain('<?xml');
        expect(body).toContain('<urlset');
    });

    test('rss endpoint returns XML', async ({ request }) => {
        const response = await request.get('/api/blog/rss');
        expect(response.status()).toBe(200);

        const contentType = response.headers()['content-type'];
        expect(contentType).toContain('application/xml');

        const body = await response.text();
        expect(body).toContain('<?xml');
        expect(body).toContain('<rss');
    });

    test('unknown API route returns 404', async ({ request }) => {
        const response = await request.get('/api/blog/nonexistent');
        expect(response.status()).toBe(404);
    });
});
