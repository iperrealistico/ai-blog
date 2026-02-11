import { AIProvider } from './types';
import { FirecrawlAdapter } from '../adapters/sources/firecrawl';

export interface ResearchProgress {
    currentDepth: number;
    totalDepth: number;
    currentBreadth: number;
    totalBreadth: number;
    currentQuery?: string;
    totalQueries: number;
    completedQueries: number;
}

export interface ResearchResult {
    learnings: string[];
    visitedUrls: string[];
}

export class DeepResearcher {
    private ai: AIProvider;
    private firecrawl: FirecrawlAdapter;
    private progressCallback?: (progress: ResearchProgress) => void;

    constructor(ai: AIProvider, firecrawl: FirecrawlAdapter) {
        this.ai = ai;
        this.firecrawl = firecrawl;
    }

    public async research(
        query: string,
        breadth: number = 2,
        depth: number = 2,
        learnings: string[] = [],
        visitedUrls: string[] = [],
        onProgress?: (progress: ResearchProgress) => void
    ): Promise<ResearchResult> {
        this.progressCallback = onProgress;

        const progress: ResearchProgress = {
            currentDepth: depth,
            totalDepth: depth,
            currentBreadth: breadth,
            totalBreadth: breadth,
            totalQueries: 0,
            completedQueries: 0,
        };

        this.reportProgress(progress);

        return this.runResearchLoop(query, breadth, depth, learnings, visitedUrls, progress);
    }

    private reportProgress(progress: ResearchProgress) {
        if (this.progressCallback) {
            this.progressCallback(progress);
        }
    }

    private async runResearchLoop(
        query: string,
        breadth: number,
        depth: number,
        learnings: string[],
        visitedUrls: string[],
        progress: ResearchProgress
    ): Promise<ResearchResult> {

        // 1. Generate Queries
        console.log(`[DeepResearch] Generating queries for: ${query} (Depth: ${depth})`);
        const serpQueries = await this.generateSerpQueries(query, breadth, learnings);

        progress.totalQueries += serpQueries.length;
        this.reportProgress({ ...progress, currentQuery: serpQueries[0]?.query });

        // 2. Process Queries Concurrently (Limited to breadth)
        const results = await Promise.all(serpQueries.map(async (serpQuery) => {
            try {
                // Search
                console.log(`[DeepResearch] Searching: ${serpQuery.query}`);
                const searchResultContext = await this.firecrawl.searchAndScrape(serpQuery.query, 3);

                // Process Results -> Learnings
                const processingResult = await this.processSerpResult(serpQuery.query, searchResultContext);

                // Accumulate results from this branch
                const currentBranchLearnings = [...learnings, ...processingResult.learnings];
                const currentBranchUrls = [...visitedUrls]; // Placeholder as we don't get URLs yet

                const newDepth = depth - 1;
                const newBreadth = Math.ceil(breadth / 2);

                if (newDepth > 0) {
                    console.log(`[DeepResearch] Recursing... New Depth: ${newDepth}, New Breadth: ${newBreadth}`);

                    // Construct next query based on follow-up questions
                    // We take the first follow-up or combine them
                    const nextQuery = processingResult.followUpQuestions[0] || serpQuery.researchGoal;

                    const recursiveResult = await this.runResearchLoop(nextQuery, newBreadth, newDepth, currentBranchLearnings, currentBranchUrls, {
                        ...progress,
                        currentDepth: newDepth,
                        completedQueries: progress.completedQueries + 1
                    });

                    return recursiveResult;
                } else {
                    return {
                        learnings: currentBranchLearnings,
                        visitedUrls: currentBranchUrls
                    };
                }

            } catch (e) {
                console.error(`Error researching query: ${serpQuery.query}`, e);
                return { learnings: [], visitedUrls: [] };
            }
        }));

        // Flatten and deduplicate
        const uniqueLearnings = [...new Set(results.flatMap(r => r.learnings))];
        const uniqueUrls = [...new Set(results.flatMap(r => r.visitedUrls))];

        return {
            learnings: uniqueLearnings,
            visitedUrls: uniqueUrls,
        };
    }

    private async generateSerpQueries(query: string, numQueries: number, previousLearnings: string[]): Promise<Array<{ query: string, researchGoal: string }>> {
        const prompt = `
        You are a research assistant.
        Goal: Generate ${numQueries} specific search queries to research the topic: "${query}".
        
        ${previousLearnings.length > 0 ? `Previous Learnings:\n${previousLearnings.join('\n')}\n` : ''}

        Return a JSON object with:
        - queries: Array of objects with "query" (string) and "researchGoal" (string)
        `;

        // Note: Simplified schema for AIProvider compatibility
        const res = await this.ai.generateObject<any>(prompt, {
            type: 'object',
            properties: {
                queries: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            query: { type: 'string' },
                            researchGoal: { type: 'string' }
                        }
                    }
                }
            }
        });

        return (res.queries || []).slice(0, numQueries);
    }

    private async processSerpResult(query: string, context: string): Promise<{ learnings: string[], followUpQuestions: string[] }> {
        const prompt = `
        You are analyzing search results for query: "${query}".
        
        Context:
        ${context.substring(0, 10000)} 

        Task:
        1. Extract 3-5 key learnings/facts.
        2. Generate 3 follow-up questions.

        Return structured JSON with "learnings" and "followUpQuestions".
        `;

        const res = await this.ai.generateObject<any>(prompt, {
            type: 'object',
            properties: {
                learnings: { type: 'array', items: { type: 'string' } },
                followUpQuestions: { type: 'array', items: { type: 'string' } }
            }
        });

        return {
            learnings: res.learnings || [],
            followUpQuestions: res.followUpQuestions || []
        };
    }

    public async writeFinalReport(topic: string, learnings: string[], style?: string): Promise<string> {
        const prompt = `
        You are writing a comprehensive research report on: "${topic}".
        
        All Gathered Learnings:
        ${learnings.map(l => `- ${l}`).join('\n')}

        Style Instructions: ${style || 'Professional, detailed, and structured.'}

        Task:
        Write a full markdown report consolidating these learnings. 
        Structure it logically with Introduction, Key Findings, Deep Dive sections, and Conclusion.
        Focus on accuracy and depth.
        `;

        return this.ai.generateText(prompt);
    }
}
