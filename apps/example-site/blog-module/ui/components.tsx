import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Post } from '../core/types';
import { AiBlogConfig } from '../config/schema';

export const BlogLayout = ({
  children,
  config,
  isPost = false
}: {
  children: React.ReactNode;
  config: AiBlogConfig;
  isPost?: boolean;
}) => {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-5">
        <header className="flex-col md:flex-row flex items-center md:justify-between mt-16 mb-16 md:mb-12">
          {isPost ? (
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight md:tracking-tighter leading-tight mb-20 mt-8">
              <Link href="/blog" className="hover:underline">{config.blog.siteName}.</Link>
            </h2>
          ) : (
            <>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight md:pr-8">
                {config.blog.siteName}.
              </h1>
              <h4 className="text-center md:text-left text-lg mt-5 md:pl-8">
                A statically generated blog example using{' '}
                <a
                  href="https://nextjs.org/"
                  className="underline hover:text-blue-600 duration-200 transition-colors"
                >
                  Next.js
                </a>
              </h4>
            </>
          )}
        </header>
        <main>{children}</main>
      </div>
      <footer className="bg-neutral-50 border-t border-neutral-200 mt-28">
        <div className="max-w-5xl mx-auto px-5">
          <div className="py-28 flex flex-col lg:flex-row items-center">
            <h3 className="text-4xl lg:text-[2.5rem] font-bold tracking-tighter leading-tight text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:w-1/2">
              Statically Generated with Next.js.
            </h3>
            <div className="flex flex-col lg:flex-row justify-center items-center lg:pl-4 lg:w-1/2">
              <a
                href="https://nextjs.org/docs"
                className="mx-3 bg-black hover:bg-white hover:text-black border border-black text-white font-bold py-3 px-12 lg:px-8 duration-200 transition-colors mb-6 lg:mb-0"
              >
                Read Documentation
              </a>
              <a
                href="https://github.com/vercel/next.js/tree/canary/examples/blog-starter"
                className="mx-3 font-bold hover:underline"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const CategoryBadge = ({ category }: { category: string }) => {
  return (
    <span className="inline-block bg-black text-white text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
      {category}
    </span>
  );
};

const PostPreview = ({ post, basePath }: { post: Post; basePath: string }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div>
        {post.coverImage && (
          <Link href={`${basePath}/${post.slug}`}>
            <Image
              src={post.coverImage}
              alt={post.title}
              width={1024}
              height={512}
              unoptimized
              className="w-full object-cover aspect-video"
            />
          </Link>
        )}
      </div>
      <div className="p-6">
        <CategoryBadge category={post.category} />
        <h3 className="text-3xl mb-3 leading-snug font-bold">
          <Link href={`${basePath}/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <div className="text-lg mb-4 text-gray-600">
          {post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          }) : ''}
        </div>
        <p className="text-lg leading-relaxed text-gray-700">
          {post.excerpt}
        </p>
      </div>
    </div>
  );
};

export const PostList = ({ posts, basePath }: { posts: Post[]; basePath: string }) => {
  if (posts.length === 0) return null;

  const heroPost = posts[0];
  const morePosts = posts.slice(1);

  return (
    <section>
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 mb-20 md:mb-28">
        <div>
          {heroPost.coverImage && (
            <Link href={`${basePath}/${heroPost.slug}`}>
              <Image
                src={heroPost.coverImage}
                alt={heroPost.title}
                width={1024}
                height={512}
                unoptimized
                className="w-full object-cover aspect-video"
              />
            </Link>
          )}
        </div>
        <div className="p-8 md:p-12">
          <div className="md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-8">
            <div>
              <CategoryBadge category={heroPost.category} />
              <h3 className="mb-4 text-4xl lg:text-6xl leading-tight font-bold">
                <Link href={`${basePath}/${heroPost.slug}`} className="hover:underline">
                  {heroPost.title}
                </Link>
              </h3>
              <div className="mb-4 md:mb-0 text-lg text-gray-600">
                {heroPost.createdAt ? new Date(heroPost.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                }) : ''}
              </div>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-gray-700">
                {heroPost.excerpt}
              </p>
            </div>
          </div>
        </div>
      </div>

      {morePosts.length > 0 && (
        <section>
          <h2 className="mb-8 text-6xl md:text-7xl font-bold tracking-tighter leading-tight">
            More Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-32 gap-y-20 md:gap-y-32 mb-32">
            {morePosts.map((post) => (
              <PostPreview key={post.slug} post={post} basePath={basePath} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export const PostDetail = ({ post }: { post: Post }) => {
  return (
    <article className="mb-32">
      <div className="flex justify-center md:justify-start">
        <CategoryBadge category={post.category} />
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight md:leading-none mb-12 text-center md:text-left">
        {post.title}
      </h1>
      <div className="mb-8 md:mb-16 sm:mx-0">
        {post.coverImage && (
          <Image
            src={post.coverImage}
            alt={post.title}
            width={1024}
            height={512}
            unoptimized
            className="w-full shadow-md"
          />
        )}
      </div>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 text-lg text-gray-600">
          {post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          }) : ''}
        </div>

        <div
          className="prose prose-lg lg:prose-xl max-w-none text-gray-900 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.backlinks && post.backlinks.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold mb-4">Recommended Reading</h3>
            <ul className="list-disc list-inside text-blue-600 space-y-2">
              {post.backlinks.map((link: string, i: number) => (
                <li key={i}>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
};
