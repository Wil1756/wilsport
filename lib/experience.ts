export interface Experience {
    readonly period: string;
    readonly title: string;
    readonly company?: string;
    readonly description: string;
}

export const EXPERIENCE: readonly Experience[] = [
    {
        period: "Feb 2022 - Present",
        title: "Software Developer (Frontend & Mobile)",
        company: "Tunga, Kampala",
        description:
            "Built 10+ React Native apps; led frontend for multi-platform mobile. Responsive UI with React, Vue, Tailwind. Scrum with Jira.",
    },
    {
        period: "Nov 2024 - Oct 2025",
        title: "Software Engineer",
        company: "Zimba Technologies, Kampala",
        description:
            "Zimba Core Banking Platform for SACCOs and microfinance lenders: loans, savings, accounting, reports, and a client mobile app. Built with React, React Native, and a Python backend. KYC and biometric flows, mobile money (MTN and Airtel), SMS notifications, and AWS."
    },
    {
        period: "Mar 2022 - Oct 2024",
        title: "Full-Stack JavaScript Developer",
        company: "CodePlay, Kampala",
        description:
            "E-learning platform for 1,000+ daily users with React, Next.js, Tailwind, TypeScript. REST APIs with Express and PostgreSQL. Jest tests in CI/CD.",
    },
    {
        period: "Apr 2021 - Feb 2022",
        title: "Frontend Developer",
        company: "CodePlay, Kampala",
        description:
            "Investment monitoring app and patient portal. Responsive UIs with CSS Grid/Flexbox. AWS and Firebase deploys with CI/CD.",
    },
    {
        period: "Nov 2020 - Apr 2021",
        title: "React.js Developer",
        company: "Freelance",
        description:
            "Web content monitoring app with React, Next.js, TypeScript. Auth via REST APIs. Figma prototypes and DB integrations.",
    },
];

export const EDUCATION = {
    school: "Kyambogo University",
    degree: "B.Eng. Civil and Building Engineering",
    year: "2020",
} as const;
