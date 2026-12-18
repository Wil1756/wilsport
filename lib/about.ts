export interface AboutData {
    readonly paragraphs: readonly string[];
    readonly skills: readonly string[];
    readonly aiSkills: readonly string[];
    readonly learning: readonly string[];
}

export const ABOUT: AboutData = {
    paragraphs: [
        "I am a full-stack software engineer with 5+ years of experience building web and mobile applications, APIs, and cloud systems.",
        "I started in civil engineering, leading high-rise construction projects in Kampala. That work shaped how I build software: plan the system, ship in steps, and hold to quality.",
        "I am now applying AI to real products: retrieval-augmented search, natural-language recommendations, sentiment analysis, and AI-assisted drafting. Each portfolio project ships a working AI feature, not a slide.",
    ],
    skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express",
        "Python",
        "AWS",
        "Docker",
        "PostgreSQL",
        "MongoDB",
        "React Native",
        "CI/CD",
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
