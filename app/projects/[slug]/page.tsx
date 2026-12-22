import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = PROJECTS.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-50">
            <div className="container mx-auto max-w-3xl px-6 py-12">
                <Link
                    href="/projects"
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                    ← All projects
                </Link>
                <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {project.title}
                </h1>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {project.description}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                    {project.outcome}
                </p>

                <div className="relative mt-6 aspect-16/10 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950">
                    <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover"
                    />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                    {project.comingSoon ? (
                        <span className="inline-flex items-center gap-2 rounded-md border border-amber-400/30 bg-amber-400/10 px-4 py-2 font-medium text-amber-300">
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-amber-300"
                            />
                            Coming soon
                        </span>
                    ) : project.inProgress ? (
                        <span className="inline-flex items-center gap-2 rounded-md border border-blue-400/30 bg-blue-400/10 px-4 py-2 font-medium text-blue-300">
                            <span
                                aria-hidden="true"
                                className="h-2 w-2 rounded-full bg-blue-300"
                            />
                            In progress
                        </span>
                    ) : (
                        <>
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-md bg-white px-4 py-2 font-medium text-black"
                                >
                                    Live demo
                                    <ArrowUpRight size={14} />
                                </a>
                            )}
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 font-medium text-zinc-200"
                            >
                                Source code
                                <ArrowUpRight size={14} />
                            </a>
                        </>
                    )}
                </div>

                <div className="mt-8">
                    <h2 className="text-sm font-semibold text-zinc-200">
                        Tech stack
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                        {project.technologies.join(" · ")}
                    </p>
                </div>

                <div className="mt-8">
                    <h2 className="text-sm font-semibold text-zinc-200">
                        AI features
                    </h2>
                    <ul className="mt-3 space-y-2">
                        {project.aiFeatures.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-start gap-2 text-sm leading-6 text-zinc-400"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                                />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </main>
    );
}
