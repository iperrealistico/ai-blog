import { AIProvider, StorageAdapter, Post, GenerateOptions } from '../core/types';

export class MockAIProvider implements AIProvider {
    async generateText(prompt: string, options?: GenerateOptions): Promise<string> {
        if (prompt.includes('Is the current topic too similar')) return 'UNIQUE';
        if (prompt.includes('Suggest a natural sentence')) return '[Mock Friend](https://friend.com)';
        return 'Mock content';
    }

    async generateObject<T>(prompt: string, schema: any, options?: GenerateOptions): Promise<T> {
        if (prompt.includes('Suggest a new, unique, and highly engaging article topic')) {
            return { title: 'Mock Topic', focus: 'Mock Focus' } as any;
        }
        if (prompt.includes('Write a full blog post')) {
            return {
                title: 'Mock Final Title',
                excerpt: 'Mock Excerpt',
                content: 'Mock Full Content',
                slug: 'mock-slug'
            } as any;
        }
        return {} as T;
    }
}

export class MockStorageAdapter implements StorageAdapter {
    posts: Post[] = [];
    async getPostBySlug(slug: string): Promise<Post | null> {
        return this.posts.find(p => p.slug === slug) || null;
    }
    async listPosts(): Promise<Post[]> {
        return this.posts;
    }
    async savePost(post: Post): Promise<Post> {
        this.posts.push(post);
        return post;
    }
    async getMemory(): Promise<string[]> {
        return this.posts.map(p => p.title);
    }
}
