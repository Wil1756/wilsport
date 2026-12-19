export interface Project {
    title: string;
    description: string;
    technologies: readonly string[];
    image: string;
    githubUrl: string;
    liveUrl?: string;
    slug: string;
    outcome: string;
    aiFeatures: readonly string[];
}

export const PROJECTS: readonly Project[] = [
    {
        title: "Flex Living",
        slug: "flex-living",
        description:
            "A guest intelligence and review management dashboard for top-rated short-stay properties across Uganda, with AI summaries, risk alerts, reply drafting, and natural-language questions over guest reviews.",
        outcome:
            "Helps property managers track guest sentiment and infrastructure readiness district by district, publish the best reviews, and answer guest issues faster with AI-drafted replies.",
        technologies: [
            "React",
            "TypeScript",
            "React Router",
            "Context API",
            "Hostaway API",
            "AI/NLP",
            "Lucide React",
        ],
        image: "/images/flex-living.png",
        githubUrl: "https://github.com/Wil1756/flex-living",
        liveUrl: "https://flex-living-fawn.vercel.app/",
        aiFeatures: [
            "AI guest copilot: ask questions in plain language and get answers quoted from real reviews",
            "Local sentiment analysis with positive, neutral, and negative breakdown",
            "Risk alerts that flag weak infrastructure scores (power backup, Wi-Fi, water, road access)",
            "AI reply writer with warm, professional, and short tones",
            "Guest intelligence summary across properties, regions, and 6-week rating trend",
        ],
    },
    {
        title: "Enterprise Knowledge Assistant",
        slug: "enterprise-knowledge-assistant",
        description:
            "A full RAG workspace for company knowledge: multi-document search, cited answers with confidence scores, source inspection, AI document summaries, and a retrieval evaluation dashboard.",
        outcome:
            "Cuts the time staff spend searching policies and handbooks. Every answer cites the exact passage, and the built-in evaluation shows where retrieval needs more documents.",
        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Python",
            "RAG",
            "BM25 Retrieval",
            "LLM (optional)",
            "Jupyter",
        ],
        image: "/images/enterprise-knowledge-assistant.png",
        githubUrl: "https://github.com/Wil1756/enterprise-knowledge-assistant",
        aiFeatures: [
            "Retrieval-augmented answers grounded in 9 company documents",
            "BM25 ranking with synonym expansion, title boosts, and relevance scores",
            "Confidence score, follow-up questions, and a clear 'I do not know' when evidence is missing",
            "Extractive AI document summaries and passage-level search across the knowledge base",
            "Evaluation dashboard: 15 test questions measure retrieval accuracy, coverage, and answer speed",
        ],
    },
    {
        title: "Mobile Food App",
        slug: "mobile-food-app",
        description:
            "Ugandan Eats: a cross-platform food discovery app that showcases top-rated kitchens and signature dishes from districts across Uganda, with an AI craving finder and UGX menus.",
        outcome:
            "Lets people find what to eat in any region of Uganda, from rolex in Jinja to malewa in Mbale and eshabwe in Mbarara, and get dish picks from a natural-language craving.",
        technologies: ["React Native", "Expo", "JavaScript", "AI Recommender", "Mobile Web"],
        image: "/images/mobile-food-app.png",
        githubUrl: "https://github.com/Wil1756/mobile-food-app",
        aiFeatures: [
            "AI craving finder: type 'spicy dinner under 15k in Gulu' and get matched dishes with reasons",
            "AI picks for you: top dishes per region and district",
            "AI kitchen profiles that explain what each kitchen is known for",
            "Curated top-rated kitchens (4.6+) across 18 districts and 4 regions of Uganda",
        ],
    },
];
