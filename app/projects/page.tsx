import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

export const metadata = {
    title: "Projects | William Opio",
    description: "Projects built by William Opio.",
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-50">
            <div className="container mx-auto max-w-5xl px-6 py-12">
                <Link
                    href="/"
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                    ← Back home
                </Link>
                <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Projects
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
                    A selection of things I have built. Each links to a live demo,
                    source code, or is coming soon.
                </p>

                <div className="mt-8 space-y-8">
                    {PROJECTS.map((project) => (
                        <article
                            key={project.slug}
                            className="grid gap-5 sm:grid-cols-[220px_minmax(0,1fr)]"
                        >
                            <Link
                                href={`/projects/${project.slug}`}
                                className="relative aspect-16/10 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950"
                            >
                                <Image
                                    src={project.image}
                                    alt={`${project.title} project preview`}
                                    fill
                                    sizes="220px"
                                    className="object-cover"
                                />
                            </Link>
                            <div className="min-w-0">
                                <h2 className="text-base font-semibold text-zinc-100">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="transition-colors hover:text-white"
                                    >
                                        {project.title}
                                    </Link>
                                </h2>
                                <p className="mt-1 text-sm leading-6 text-zinc-400">
                                    {project.description}
                                </p>
                                <p className="mt-1 text-xs text-zinc-500">
                                    {project.outcome}
                                </p>
                                <p className="mt-2 text-xs text-zinc-500">
                                    {project.technologies.join(" · ")}
                                </p>
                                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                                    {project.comingSoon ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                                            <span
                                                aria-hidden="true"
                                                className="h-1.5 w-1.5 rounded-full bg-amber-300"
                                            />
                                            Coming soon
                                        </span>
                                    ) : project.inProgress ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-300">
                                            <span
                                                aria-hidden="true"
                                                className="h-1.5 w-1.5 rounded-full bg-blue-300"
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
                                                    className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                                                >
                                                    Live demo
                                                    <ArrowUpRight size={14} />
                                                </a>
                                            )}
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                                            >
                                                Source code
                                                <ArrowUpRight size={14} />
                                            </a>
                                        </>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
