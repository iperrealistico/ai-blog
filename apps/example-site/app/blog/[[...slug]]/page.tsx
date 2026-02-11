import React from 'react';
import { notFound } from 'next/navigation';
import { BlogLayout, PostList, PostDetail } from '@/blog-module/ui/components';
import { FileStorageAdapter } from '@/blog-module/adapters/storage/file';
import { blogConfig } from '@/aiBlog.config';

import type { Metadata } from 'next';

const storage = new FileStorageAdapter('./data/blog');

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
    const { slug } = await params;
    if (!slug || slug.length === 0) {
        return {
            title: blogConfig.blog.siteName,
            description: `Welcome to ${blogConfig.blog.siteName}. A statically generated blog.`,
        };
    }

    if (slug[0] === 'category' && slug[1]) {
        return {
            title: `Category: ${slug[1]} | ${blogConfig.blog.siteName}`,
        };
    }

    const post = await storage.getPostBySlug(slug[0]);
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | ${blogConfig.blog.siteName}`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            publishedTime: post.createdAt ? new Date(post.createdAt).toISOString() : undefined,
            authors: [post.author || 'AI Assistant'],
            images: post.coverImage ? [post.coverImage] : [],
        },
    };
}

export default async function BlogPage({ params }: { params: Promise<{ slug?: string[] }> }) {
    const { slug } = await params;

    if (!slug || slug.length === 0) {
        const posts = await storage.listPosts();
        return (
            <BlogLayout config={blogConfig}>
                <PostList posts={posts} basePath="/blog" />
            </BlogLayout>
        );
    }

    // category filter
    if (slug[0] === 'category' && slug[1]) {
        const posts = await storage.listPosts({ category: slug[1] });
        return (
            <BlogLayout config={blogConfig}>
                <h2 className="text-2xl font-bold mb-8">Category: {slug[1]}</h2>
                <PostList posts={posts} basePath="/blog" />
            </BlogLayout>
        );
    }

    // post detail
    const post = await storage.getPostBySlug(slug[0]);
    if (!post) return notFound();

    return (
        <BlogLayout config={blogConfig} isPost={true}>
            <PostDetail post={post} />
        </BlogLayout>
    );
}
