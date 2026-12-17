import { EXPERIENCE, EDUCATION } from "@/lib/experience";
import { ExperienceItem } from "./ExperienceItem";

export function ExperienceTImeline() {
    return (
        <section
            id="experience"
            aria-labelledby="experience-heading"
            className="scroll-mt-8"
        >
            <div className="container mx-auto max-w-5xl px-6 mt-10">
                <h2
                    id="experience-heading"
                    className="text-lg font-semibold tracking-tight text-white"
                >
                    Experience
                </h2>
                <div className="mt-5">
                    <ol>
                        {EXPERIENCE.map((experience) => (
                            <ExperienceItem
                                key={`${experience.period}-${experience.title}`}
                                experience={experience}
                            />
                        ))}
                    </ol>
                </div>
                <p className="mt-6 text-sm text-zinc-500">
                    Education: {EDUCATION.degree}, {EDUCATION.school} ({EDUCATION.year})
                </p>
                <div
                    aria-hidden="true"
                    className="mt-10 h-px w-full bg-zinc-800"
                ></div>
            </div>
        </section>
    );
}
