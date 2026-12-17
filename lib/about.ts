export interface AboutData {
    readonly paragraphs: readonly string[];
    readonly skills: readonly string[];
}

export const ABOUT: AboutData = {
    paragraphs: [
        "I am a full-stack software engineer with 5+ years of experience building web and mobile applications, APIs, and cloud systems.",
        "I started in civil engineering, leading high-rise construction projects in Kampala. That work shaped how I build software: plan the system, ship in steps, and hold to quality.",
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
