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
            tutorial: 'Tutorial'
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
            tutorial: 1000
        }
    },
    scheduling: {
        schedules: []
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

async function testGenerator() {
    console.log('Testing Generator...');
    const ai = new MockAIProvider();
    const storage = new MockStorageAdapter();
    const generator = new Generator(mockConfig, ai, storage);

    const post = await generator.generate('news');
    console.log('Generated Post:', post.title);

    if (post.title === 'Mock Final Title' && post.category === 'news') {
        console.log('✅ Generator test passed!');
    } else {
        console.error('❌ Generator test failed!');
        process.exit(1);
    }
}

testGenerator().catch(err => {
    console.error(err);
    process.exit(1);
});
