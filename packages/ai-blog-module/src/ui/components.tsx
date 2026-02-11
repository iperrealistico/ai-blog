import React from 'react';

export const BlogLayout = ({ children, config }: { children: React.ReactNode, config: any }) => {
  return (
    <div className="ai-blog-container max-w-4xl mx-auto px-4 py-8" style={{
      '--primary-color': config.blog.branding?.primaryColor || '#3b82f6',
    } as any}>
      <header className="mb-12 border-b pb-6">
        <h1 className="text-4xl font-bold text-gray-900">{config.blog.siteName}</h1>
        {config.blog.branding?.logoUrl && <img src={config.blog.branding.logoUrl} alt={config.blog.siteName} className="h-12 mt-4" />}
      </header>
      <main>{children}</main>
      <footer className="mt-16 pt-8 border-t text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} {config.blog.siteName}. Powered by AI Blog Module.
      </footer>
    </div>
  );
};

export const PostList = ({ posts, basePath }: { posts: any[], basePath: string }) => {
  return (
    <div className="space-y-12">
      {posts.map((post) => (
        <article key={post.slug} className="group">
          <header>
            <div className="text-sm text-blue-600 font-semibold mb-2 uppercase tracking-wide">
              {post.category}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              <a href={`${basePath}/${post.slug}`}>{post.title}</a>
            </h2>
            <div className="text-gray-500 text-sm mt-2">
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </header>
          <p className="mt-4 text-gray-600 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="mt-4">
            <a href={`${basePath}/${post.slug}`} className="text-blue-600 font-medium hover:underline">
              Read more &rarr;
            </a>
          </div>
        </article>
      ))}
    </div>
  );
};

export const PostDetail = ({ post }: { post: any }) => {
  return (
    <article>
      <header className="mb-8">
        <div className="text-sm text-blue-600 font-semibold mb-2 uppercase tracking-wide">
          {post.category}
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
          {post.title}
        </h1>
        <div className="text-gray-500 mt-4">
          Published on {new Date(post.createdAt).toLocaleDateString()} by {post.author || 'AI Assistant'}
        </div>
      </header>
      {post.coverImage && (
        <img src={post.coverImage} alt={post.title} className="w-full h-96 object-cover rounded-xl mb-8 shadow-sm" />
      )}
      <div 
        className="prose prose-lg max-w-none text-gray-800 leading-relaxed space-y-4"
        dangerouslySetInnerHTML={{ __html: post.content }} // Assuming content is rendered HTML
      />
      {post.backlinks && post.backlinks.length > 0 && (
        <div className="mt-12 pt-8 border-t">
          <h3 className="text-lg font-semibold mb-2">Recommended Reading</h3>
          <ul className="list-disc list-inside text-blue-600">
            {post.backlinks.map((link: string, i: number) => (
              <li key={i}><a href={link} target="_blank" rel="noopener noreferrer">{link}</a></li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};
