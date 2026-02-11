-- Enable the pgvector extension to work with embedding vectors
create extension if not exists vector;

-- Create a table to store your documents
create table if not exists article_embeddings (
  id bigserial primary key,
  slug text not null unique,
  title text not null,
  content text,
  embedding vector(1536), -- OpenAI text-embedding-3-small dimension
  created_at timestamptz default now()
);

-- Create a function to search for similar articles
create or replace function match_articles (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
returns table (
  id bigint,
  slug text,
  title text,
  content text,
  similarity float
)
language plpgsql
as $$
begin
  return query
  select
    article_embeddings.id,
    article_embeddings.slug,
    article_embeddings.title,
    article_embeddings.content,
    1 - (article_embeddings.embedding <=> query_embedding) as similarity
  from article_embeddings
  where 1 - (article_embeddings.embedding <=> query_embedding) > match_threshold
  order by article_embeddings.embedding <=> query_embedding
  limit match_count;
end;
$$;

-- Create an index for faster queries (optional, good for large datasets)
create index on article_embeddings using ivfflat (embedding vector_cosine_ops)
with (lists = 100);
