import { AiBlogConfig } from '../config/schema';
import { StorageAdapter } from '../core/types';

export class SEOManager {
    private config: AiBlogConfig;
    private storage: StorageAdapter;

    constructor(config: AiBlogConfig, storage: StorageAdapter) {
        this.config = config;
        this.storage = storage;
    }

    async generateSitemap(): Promise<string> {
        const posts = await this.storage.listPosts();
        const baseUrl = this.config.blog.baseUrl;
        const basePath = this.config.blog.basePath || '/blog';

        const urls = [
            `${baseUrl}${basePath}`,
            ...posts.map(post => `${baseUrl}${basePath}/${post.slug}`)
        ];

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(url => `
  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`;

        return sitemap;
    }

    async generateRSS(): Promise<string> {
        const posts = await this.storage.listPosts();
        const baseUrl = this.config.blog.baseUrl;
        const basePath = this.config.blog.basePath || '/blog';

        const items = posts.slice(0, 20).map(post => `
    <item>
      <title>${post.title}</title>
      <link>${baseUrl}${basePath}/${post.slug}</link>
      <description>${post.excerpt}</description>
      <pubDate>${new Date(post.publishedAt || post.createdAt || new Date()).toUTCString()}</pubDate>
      <guid>${baseUrl}${basePath}/${post.slug}</guid>
    </item>`).join('');

        const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${this.config.blog.siteName}</title>
    <link>${baseUrl}${basePath}</link>
    <description>Latest posts from ${this.config.blog.siteName}</description>
    ${items}
  </channel>
</rss>`;

        return rss;
    }
}
