import { AiBlogConfig } from '@ai-blog/module';

export const blogConfig: AiBlogConfig = {
    blog: {
        siteName: 'My AI Tech Blog',
        baseUrl: 'http://localhost:3000',
        basePath: '/blog',
        defaultAuthor: 'Leonardo Fiori',
        branding: {
            primaryColor: '#6366f1',
        },
        categories: {
            news: 'Tech News',
            guide: 'How-To Guides',
            tutorial: 'Step-by-Step Tutorials',
            deep_dive: 'Deep Dives',
        },
        typologyDefinitions: [
            { id: 'news', title: 'Tech News', intent: 'Briefly summarize latest AI breakthroughs.' },
            { id: 'guide', title: 'How-To Guides', intent: 'Teach readers a specific technical skill.' },
            { id: 'deep_dive', title: 'Deep Dives', intent: 'Comprehensive analysis requiring deep research.' },
        ]
    },
    storage: {
        adapter: 'file',
        // adapter: 'supabase',
        // supabase: {
        //     urlEnvVar: 'SUPABASE_URL',
        //     keyEnvVar: 'SUPABASE_SERVICE_ROLE_KEY',
        // },
    },
    ai: {
        provider: 'openai',
        apiKeyEnvVar: 'OPENAI_API_KEY',
        models: {
            writing: 'gpt-4o',
        },
        temperature: 0.7,
        topP: 1,
    },
    content: {
        lengthTargets: {
            news: 400,
            guide: 800,
            tutorial: 1200,
            deep_dive: 2000,
        },
        imagePolicy: 'none',
        slugStyle: 'hyphenated',
        language: 'en',
    },
    sources: {
        typologyStrategies: {
            news: {
                rssFeeds: ['https://techcrunch.com/feed/'],
            },
        },
    },
    scheduling: {
        schedules: [
            {
                name: 'Daily Morning News',
                typology: 'news',
                cron: '0 9 * * *',
                timezone: 'UTC',
                publishImmediately: true,
                seoLevel: 3,
                researchMode: 'web-lite',
            },
            {
                name: 'Weekly Deep Dive',
                typology: 'AUTO',
                cron: '0 10 * * 1',
                timezone: 'UTC',
                publishImmediately: true,
                seoLevel: 9,
                researchMode: 'deep',
            },
        ],
    },
    friendsEnemies: {
        friends: [
            {
                name: 'AI Weekly',
                baseUrl: 'https://aiweekly.co',
                rssUrl: 'https://aiweekly.co/rss',
                friendshipLevel: 8,
            },
        ],
        enemies: [],
        behavior: {
            backlinkFrequency: 0.5,
            maxBacklinksPerPost: 1,
            dedupAggressiveness: 0.5,
            topicAvoidanceDays: 30,
        },
    },
};
