import { ABOUT } from "@/lib/about";

export function About() {
    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-8">
            <div className="container mx-auto max-w-5xl px-6 mt-10">
                <h2
                    id="about-heading"
                    className="text-lg font-semibold tracking-tight text-white"
                >
                    About Me
                </h2>

                <div className="mt-5 max-w-2xl space-y-2">
                    {ABOUT.paragraphs.map((paragraph) => (
                        <p
                            key={paragraph}
                            className="text-sm leading-6 text-zinc-400"
                        >
                            {paragraph}
                        </p>
                    ))}
                </div>

                <div className="mt-6">
                    <h3 className="text-sm font-semibold text-zinc-200">
                        Skills
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                        {ABOUT.skills.map((skill) => (
                            <li
                                key={skill}
                                className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-xs text-zinc-300"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-200">
                            AI skills in my projects
                        </h3>
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {ABOUT.aiSkills.map((skill) => (
                                <li
                                    key={skill}
                                    className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-xs text-indigo-200"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-zinc-200">
                            Learning now
                        </h3>
                        <ul className="mt-2 space-y-1.5">
                            {ABOUT.learning.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2 text-sm leading-5 text-zinc-400"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12" />
            </div>
        </section>
    );
}
