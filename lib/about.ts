export interface AboutData {
    readonly paragraphs: readonly string[];
    readonly skills: readonly string[];
}

export const ABOUT: AboutData = {
    paragraphs: [
        "I am a full-stack software engineer with 5+ years of experience building web and mobile applications, APIs, and cloud systems.",
        "I started in civil engineering, leading high-rise construction projects in Kampala. That work shaped how I build software: plan the system, ship in steps, and hold to quality.",
        "I work with React, Next.js, TypeScript, Node.js, Python, and AWS. I also read and write in English (C2) and German (A2).",
        "Based in Kampala, Uganda. Open to remote roles in Europe and North America.",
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
};
