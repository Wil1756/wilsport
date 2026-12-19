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
            "Guest intelligence dashboard for short-stay properties in Uganda.",
        outcome:
            "Tracks sentiment and infrastructure by district; faster guest replies.",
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
            "Space showcase: auto-playing photo reel of rooms and spaces with slow zoom and crossfade",
            "AI guest copilot: plain-language questions answered from reviews",
            "Local sentiment analysis (positive, neutral, negative)",
            "Risk alerts for weak infrastructure scores",
            "AI reply writer (warm, professional, short)",
            "Guest intelligence summary across properties, regions, and 6-week trend",
        ],
    },
    {
        title: "Enterprise Knowledge Assistant",
        slug: "enterprise-knowledge-assistant",
        description:
            "RAG workspace for company knowledge: search, cited answers, action briefs.",
        outcome:
            "Cuts policy search time with cited answers and open questions.",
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
            "RAG answers grounded in 9 company documents",
            "BM25 ranking with synonym expansion and title boosts",
            "Confidence score, follow-ups, and a clear 'I do not know'",
            "Extractive summaries and passage search",
            "'Do this next' action brief with owner and last update",
            "Knowledge gaps list for missing documents",
            "Eval dashboard: 15 questions, accuracy and speed",
        ],
    },
    {
        title: "Njala",
        slug: "mobile-food-app",
        description:
            "Food discovery app for top-rated kitchens and dishes across Uganda.",
        outcome:
            "Find food in any district; dish picks from a craving.",
        technologies: ["React Native", "Expo", "JavaScript", "AI Recommender", "Mobile Web"],
        image: "/images/mobile-food-app.png",
        githubUrl: "https://github.com/Wil1756/mobile-food-app",
        liveUrl: "https://mobile-food-app.vercel.app/",
        aiFeatures: [
            "Hero photo reel of dishes and people serving food",
            "All districts picker grouped by region with kitchen counts",
            "AI craving finder: type a craving, get matched dishes",
            "AI picks per region and district",
            "AI kitchen profiles",
            "Curated top-rated kitchens (4.6+) across 19 districts",
        ],
    },
    {
        title: "Conya",
        slug: "conya",
        description:
            "AI assistant for civil and construction site teams: photo reports, checklists, RFI drafts, project hub.",
        outcome:
            "Turns site evidence into signed-off paperwork for supervisors.",
        technologies: ["Next.js", "React", "TypeScript", "PDF.js"],
        image: "/images/conya.png",
        githubUrl: "https://github.com/Wil1756/conya",
        liveUrl: "https://conya.vercel.app/",
        aiFeatures: [
            "Photo report: notes and photos into a clean daily log",
            "Civil checklist with evidence and statuses",
            "RFI and variation drafter from PDFs",
            "Project hub for records and timeline",
        ],
    },
];
