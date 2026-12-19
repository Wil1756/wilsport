export interface Experience {
    readonly period: string;
    readonly title: string;
    readonly company?: string;
    readonly description: string;
}

export const EXPERIENCE: readonly Experience[] = [
    {
        period: "2022 - Present",
        title: "Full-Stack JavaScript Developer",
        company: "Code Play, Uganda",
        description:
            "Built the CodePlay LMS for university researchers: auth, search, bookmarks, recommendations, and a documented Node/Express API.",
    },
    {
        period: "2021 - 2022",
        title: "Software Engineer",
        company: "Code Play, Uganda",
        description:
            "Built an investment monitoring web app with React and Redux, alongside product and UI/UX teams.",
    },
    {
        period: "2020 - 2021",
        title: "React JS Software Developer",
        company: "Freelance",
        description:
            "Built a content monitoring app with React and TypeScript. Set up CI/CD and documented REST APIs with OpenAPI.",
    },
    {
        period: "2014 - 2020",
        title: "Civil Engineer / Manager",
        company: "Guangdong Construction Co., Kampala",
        description:
            "Led high-rise construction in Kampala: inspections, resources, teams, on-time delivery."
    },
];

export const EDUCATION = {
    school: "Kyambogo University",
    degree: "Bachelor of Civil Engineering",
    year: "2019",
} as const;
