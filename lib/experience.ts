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
            "Build the CodePlay learning management system used by university researchers: authentication, resource search, bookmarks, recommendations, and a Node.js/Express middleware API documented with Swagger.",
    },
    {
        period: "2021 - 2022",
        title: "Software Engineer",
        company: "Code Play, Uganda",
        description:
            "Built a web app that lets users monitor their investment plans with React, Redux, and reusable components. Worked with product design and UI/UX teams.",
    },
    {
        period: "2020 - 2021",
        title: "React JS Software Developer",
        company: "Freelance",
        description:
            "Built a full-stack web content monitoring app with React, TypeScript, and reusable components. Set up a CI/CD pipeline and documented REST APIs with OpenAPI.",
    },
    {
        period: "2014 - 2020",
        title: "Civil Engineer / Manager",
        company: "Guangdong Construction Co., Kampala",
        description:
            "Led high-rise construction projects in Kampala: site inspections, resource management, team oversight, and delivery on time and on budget.",
    },
];

export const EDUCATION = {
    school: "Kyambogo University",
    degree: "Bachelor of Civil Engineering",
    year: "2019",
} as const;
