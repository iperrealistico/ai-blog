import { NextRequest, NextResponse } from 'next/server';
import { AiBlogConfig } from '../config/schema';
import { Post, AIProvider, StorageAdapter } from '../core/types';
import { Generator } from '../core/generator';
import { Scheduler } from '../core/scheduler';
import { Director } from '../core/director'; // New
import { OpenAIProvider } from '../adapters/ai/openai';
import { AnthropicProvider } from '../adapters/ai/anthropic';
import { GeminiProvider } from '../adapters/ai/gemini';
import { FileStorageAdapter } from '../adapters/storage/file';
import { SupabaseStorageAdapter } from '../adapters/storage/supabase'; // New
import { SEOManager } from '../features/seo';

export function createHandlers(config: AiBlogConfig) {
  // 1. Instantiate Storage Adapter (Static)
  const getStorage = (): StorageAdapter => {
    if (config.storage.adapter === 'supabase') {
      return new SupabaseStorageAdapter(config);
    }
    return new FileStorageAdapter(config.storage.connectionStringEnvVar || './data/blog');
  };
  const storage = getStorage();
  const seo = new SEOManager(config, storage);

  // 2. Lazy Getters for AI-dependent services
  const getAI = (): AIProvider => {
    switch (config.ai.provider) {
      case 'openai':
        return new OpenAIProvider(config); // Assuming updated signature
      case 'anthropic':
        return new AnthropicProvider(config);
      case 'google':
        return new GeminiProvider(config);
      default:
        throw new Error(`Unsupported AI provider: ${(config.ai as any).provider}`);
    }
  };

  const getGenerator = () => new Generator(config, getAI(), storage);
  const getDirector = () => new Director(config, getAI(), storage);
  const getScheduler = () => new Scheduler(config, getGenerator(), getDirector());

  return {
    cron: async (req: any) => {
      await getScheduler().runCron();
      return new Response('Cron executed', { status: 200 });
    },
    run: async (req: any) => {
      const { searchParams } = new URL(req.url);
      const typology = searchParams.get('typology') || 'news';
      const post = await getGenerator().generate(typology);
      return Response.json(post);
    },
    sitemap: async (req: any) => {
      const xml = await seo.generateSitemap();
      return new Response(xml, {
        headers: { 'Content-Type': 'application/xml' },
      });
    },
    rss: async (req: any) => {
      const xml = await seo.generateRSS();
      return new Response(xml, {
        headers: { 'Content-Type': 'application/xml' },
      });
    }
  };
}
