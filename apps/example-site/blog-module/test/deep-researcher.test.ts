
import { DeepResearcher } from '../core/deep-researcher';
import { AIProvider } from '../core/types';
import { FirecrawlAdapter } from '../adapters/sources/firecrawl';

// --- Mocks ---

class MockAI implements AIProvider {
    async generateText(prompt: string): Promise<string> {
        return "Final Report Content";
    }

    async generateObject<T>(prompt: string, options?: any): Promise<T> {
        // Mock Query Generation
        if (prompt.includes('Generate') && prompt.includes('search queries')) {
            return {
                queries: [
                    { query: "Query A", researchGoal: "Goal A" },
                    { query: "Query B", researchGoal: "Goal B" }
                ]
            } as any;
        }

        // Mock Analysis
        if (prompt.includes('Extract 3-5 key learnings')) {
            return {
                learnings: ["Learning 1", "Learning 2"],
                followUpQuestions: ["Follow up Q1"]
            } as any;
        }

        return {} as any;
    }
}

class MockFirecrawl extends FirecrawlAdapter {
    constructor() {
        super("mock-key");
    }

    async searchAndScrape(query: string, limit: number): Promise<string> {
        return `Mock Content for ${query}`;
    }
}

// --- Tests ---

async function runTests() {
    console.log("Running DeepResearcher Tests...");

    const ai = new MockAI();
    const firecrawl = new MockFirecrawl();
    const researcher = new DeepResearcher(ai, firecrawl);

    console.log("Test 1: Basic Recursion (Depth 2, Breadth 2)");
    const result = await researcher.research("Test Topic", 2, 2, [], [], (progress) => {
        console.log(`  Progress: Depth ${progress.currentDepth}/${progress.totalDepth}, Queries ${progress.completedQueries}/${progress.totalQueries}`);
    });

    // Verification
    // Depth 2 (Initial) -> 2 queries
    // Depth 1 (Recurse) -> 2 queries * 1 follow up each = 2 new branches. 
    // Wait, my logic in DeepResearcher takes the FIRST follow up question.
    // So distinct branches = Breadth. 
    // Initial: 2 queries. 
    // Recurse: Each of the 2 queries triggers a recursion.
    // Recursion Depth 1: 1 query per branch (if breadth reduces to 1)?
    // Logic: newBreadth = Math.ceil(breadth / 2). 2/2 = 1.
    // So Depth 1 will have breadth 1.

    console.log("  Learnings:", result.learnings.length);

    if (result.learnings.length > 0) {
        console.log("✅ Test 1 Passed: Learnings returned");
    } else {
        console.error("❌ Test 1 Failed: No learnings");
    }

    // Verify recursion happened
    // We expect at least some logs or we can spy on the mock if we used a framework like Jest.
    // Since we are running this with ts-node potentially, we rely on console logs.
}

// Check if running directly
if (require.main === module) {
    runTests().catch(console.error);
}
