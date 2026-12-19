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
            "A guest intelligence and review management dashboard for top-rated short-stay properties across Uganda, with a SpaceX-style space showcase, AI summaries, risk alerts, reply drafting, and natural-language questions over guest reviews.",
        outcome:
            "Helps property managers show the rooms, beds, bathrooms, and flex spaces guests care about, track guest sentiment and infrastructure readiness district by district, publish the best reviews, and answer guest issues faster with AI-drafted replies.",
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
            "Space showcase: a calm auto-playing photo reel of living rooms, bedrooms, bathrooms, and flex spaces with slow zoom and crossfade motion",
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
            "A decision-ready RAG workspace for company knowledge: multi-document search, cited answers with confidence scores, a 'Do this next' action brief, a knowledge-gaps list, source inspection, AI document summaries, and a retrieval evaluation dashboard.",
        outcome:
            "Cuts the time staff spend searching policies and handbooks. Every answer cites the exact passage, names the team that owns the policy, turns the policy into short action steps, and lists the questions the documents still cannot answer.",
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
        liveUrl: "https://enterprise-knowledge-assistant-beryl.vercel.app/",
        aiFeatures: [
            "Retrieval-augmented answers grounded in 9 company documents",
            "BM25 ranking with synonym expansion, title boosts, and relevance scores",
            "Confidence score, follow-up questions, and a clear 'I do not know' when evidence is missing",
            "Extractive AI document summaries and passage-level search across the knowledge base",
            "'Do this next' action brief: each answer turns policy text into short steps with the owning team and last update date",
            "Knowledge gaps list: unanswered and low-confidence questions show the team which document to write next",
            "Evaluation dashboard: 15 test questions measure retrieval accuracy, coverage, and answer speed",
        ],
    },
    {
        title: "Njala",
        slug: "mobile-food-app",
        description:
            "Njala (Luganda for 'I eat'): a cross-platform food discovery app that showcases top-rated kitchens and signature dishes from districts across Uganda, with a quick photo motion reel, an AI craving finder, an all-districts picker, and UGX menus.",
        outcome:
            "Lets people find what to eat anywhere in Uganda, from rolex in Jinja to malewa in Mbale and eshabwe in Mbarara, explore every district in one tap, and get dish picks from a natural-language craving.",
        technologies: ["React Native", "Expo", "JavaScript", "AI Recommender", "Mobile Web"],
        image: "/images/mobile-food-app.png",
        githubUrl: "https://github.com/Wil1756/mobile-food-app",
        liveUrl: "https://mobile-food-app.vercel.app/",
        aiFeatures: [
            "Quick hero photo reel of dishes and people serving food, with fast reveal motion that never drags",
            "All districts picker: 'Explore all districts' opens every district grouped by region, with kitchen counts",
            "AI craving finder: type 'spicy dinner under 15k in Gulu' and get matched dishes with reasons",
            "AI picks for you: top dishes per region and district",
            "AI kitchen profiles that explain what each kitchen is known for",
            "Curated top-rated kitchens (4.6+) across 19 districts and 4 regions of Uganda",
        ],
    },
];
