import { Scheduler } from '../core/scheduler';
import { Generator } from '../core/generator';
import { MockAIProvider, MockStorageAdapter } from './mocks';
import { AiBlogConfig } from '../config/schema';

const mockConfig: AiBlogConfig = {
    blog: {
        basePath: '/blog',
        siteName: 'Test Blog',
        baseUrl: 'https://test.com',
        branding: {
            primaryColor: '#000000',
        },
        categories: {
            news: 'News',
        }
    },
    ai: {
        provider: 'openai',
        apiKeyEnvVar: 'OPENAI_API_KEY',
        models: { writing: 'gpt-4' },
        temperature: 0.7,
        topP: 1
    },
    storage: {
        adapter: 'file',
        connectionStringEnvVar: 'DATABASE_URL'
    },
    content: {
        imagePolicy: 'generate',
        slugStyle: 'hyphenated',
        language: 'en',
        lengthTargets: {
            news: 500,
        }
    },
    scheduling: {
        schedules: [
            { name: 'Morning News', cron: '0 9 * * *', typology: 'news', timezone: 'UTC', publishImmediately: true },
            { name: 'Afternoon News', cron: '0 15 * * *', typology: 'news', timezone: 'UTC', publishImmediately: true }
        ]
    },
    friendsEnemies: {
        friends: [],
        enemies: [],
        behavior: {
            dedupAggressiveness: 0.5,
            backlinkFrequency: 0.5,
            topicAvoidanceDays: 30,
            maxBacklinksPerPost: 2
        }
    },
    sources: {}
};

async function testScheduler() {
    console.log('Testing Scheduler...');
    const ai = new MockAIProvider();
    const storage = new MockStorageAdapter();
    const generator = new Generator(mockConfig, ai, storage);
    const scheduler = new Scheduler(mockConfig, generator);

    // We need to mock the Date to test the cron logic properly
    // Since we use new Date() inside the Scheduler, we can wrap it or just test the current hour
    const currentHour = new Date().getUTCHours();
    console.log('Current UTC Hour:', currentHour);

    await scheduler.runCron();

    const postCount = (await storage.listPosts()).length;
    console.log('Posts generated:', postCount);

    // Only one schedule should match if we are at hour 9 or 15
    // If we are at neither, 0 posts.
    const expectedMatching = mockConfig.scheduling.schedules.filter(s => {
        const hour = parseInt(s.cron.split(' ')[1]);
        return hour === currentHour;
    }).length;

    if (postCount === expectedMatching) {
        console.log('✅ Scheduler test passed!');
    } else {
        console.error(`❌ Scheduler test failed! Expected ${expectedMatching}, got ${postCount}`);
        process.exit(1);
    }
}

testScheduler().catch(err => {
    console.error(err);
    process.exit(1);
});
