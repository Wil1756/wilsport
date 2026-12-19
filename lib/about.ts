export interface AboutData {
    readonly paragraphs: readonly string[];
    readonly skills: readonly string[];
    readonly aiSkills: readonly string[];
    readonly learning: readonly string[];
}

export const ABOUT: AboutData = {
    paragraphs: [
        "Full-stack software engineer with 5+ years building web and mobile apps, APIs, and cloud systems.",
        "Started in civil engineering, leading high-rise projects in Kampala. That shaped how I build software: plan, ship in steps, hold to quality.",
        "I apply AI to real products: RAG search, NL recommendations, sentiment analysis, and AI drafting. Every project ships a working AI feature.",
    ],
    skills: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "React Native",
        "Vue.js",
        "Node.js",
        "Python",
        "AWS",
        "Docker",
        "PostgreSQL",
        "MongoDB",
    ],
    aiSkills: [
        "Retrieval-Augmented Generation (RAG)",
        "BM25 and keyword retrieval",
        "Prompt design and grounding",
        "Citation and confidence scoring",
        "Retrieval evaluation",
        "Natural-language recommendation",
        "Rule-based NLP and sentiment analysis",
        "AI reply generation",
        "Safe use of LLM APIs",
    ],
    learning: [
        "Vector databases and semantic search",
        "LLM evaluation and guardrails",
        "Embeddings and hybrid retrieval",
        "AI agents and tool calling",
    ],
};
