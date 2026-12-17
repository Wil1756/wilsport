export interface Project {
    title: string;
    description: string;
    technologies: readonly string[];
    image: string;
    githubUrl: string;
    liveUrl?: string;
    slug: string;
    outcome: string;
}

export const PROJECTS: readonly Project[] = [
    {
        title: "Flex Living",
        slug: "flex-living",
        description:
            "A property review management dashboard for managing guest reviews, monitoring property performance, and showcasing selected reviews across properties.",
        outcome:
            "Helps property managers read, filter, and publish guest reviews from one place, and track property performance over time.",
        technologies: [
            "React",
            "TypeScript",
            "React Router",
            "Context API",
            "Hostaway API",
            "Lucide React",
        ],
        image: "/images/flex-living.png",
        githubUrl: "https://github.com/Wil1756/flex-living",
        liveUrl: "https://flex-living-fawn.vercel.app/",
    },
    {
        title: "Enterprise Knowledge Assistant",
        slug: "enterprise-knowledge-assistant",
        description:
            "A RAG-based assistant that answers questions from an organization's documents and shows the sources behind each answer.",
        outcome:
            "Cuts the time staff spend searching internal documents by returning cited answers in seconds.",
        technologies: [
            "Python",
            "RAG",
            "AI",
            "Document Retrieval",
            "Jupyter",
        ],
        image: "/images/enterprise-knowledge-assistant.png",
        githubUrl:
            "https://github.com/Wil1756/enterprise-knowledge-assistant",
    },
    {
        title: "Mobile Food App",
        slug: "mobile-food-app",
        description:
            "A mobile food app built with React Native and Expo for browsing food items and placing orders.",
        outcome:
            "Gives users a fast, focused way to browse menus and order food on their phone.",
        technologies: ["React Native", "Expo", "JavaScript"],
        image: "/images/mobile-food-app.png",
        githubUrl: "https://github.com/Wil1756/mobile-food-app",
    },
];
