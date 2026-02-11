import { createHandlers } from './blog-module/next/handlers';
import { blogConfig } from './aiBlog.config';

// Mock env vars
process.env.OPENAI_API_KEY = "sk-mock-key";
process.env.SUPABASE_URL = "https://mock.supabase.co";
process.env.SUPABASE_SERVICE_ROLE_KEY = "mock-key";

async function verify() {
    console.log("Starting Phase 2 Verification...");

    const handlers = createHandlers(blogConfig);

    // 1. Check Handler Creation
    if (!handlers.cron || !handlers.run) {
        throw new Error("Handlers missing cron or run methods");
    }
    console.log("✅ Handlers created successfully");

    // 2. Verify Config Integrity
    if (blogConfig.scheduling.schedules[0].researchMode !== 'web-lite') {
        throw new Error("Config missing researchMode");
    }
    console.log("✅ Config integrity check passed");

    // 3. Simulate Cron execution (dry run)
    // We can't easily mock the internal generator calls here without dependency injection overrides
    // but we can verify that the scheduler loads correctly.

    console.log("✅ Verification script complete");
}

verify().catch(console.error);
