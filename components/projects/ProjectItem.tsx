import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { Project } from "@/lib/projects";

interface ProjectItemProps {
  readonly project: Project;
}

export function ProjectItem({ project }: ProjectItemProps) {
  const unreleased = project.comingSoon || project.inProgress;
  const primaryHref = unreleased
    ? `/projects/${project.slug}`
    : (project.liveUrl ?? project.githubUrl);

  return (
    <article className="group border-b border-zinc-800 py-4 first:pt-0">
      <div className="grid grid-cols-[136px_minmax(0,1fr)_24px] items-center gap-5">
        <Link
          href={`/projects/${project.slug}`}
          className="relative aspect-16/10 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950"
        >
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="136px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="min-w-0">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-semibold text-zinc-100 transition-colors hover:text-white"
          >
            {project.title}
          </Link>

          <p className="mt-1 text-sm leading-5 text-zinc-400">
            {project.description}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{project.outcome}</p>

          <p className="mt-2 text-xs text-zinc-500">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            {project.comingSoon ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-medium text-amber-300">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-amber-300"
                />
                Coming soon
              </span>
            ) : project.inProgress ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-400/10 px-2.5 py-1 font-medium text-blue-300">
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
                    className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
                  >
                    Live demo
                    <ArrowUpRight size={12} />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
                >
                  <FaGithub size={12} />
                  Source
                </a>
              </>
            )}
          </div>
        </div>

        <Link
          href={primaryHref}
          target={unreleased ? undefined : "_blank"}
          rel={unreleased ? undefined : "noopener noreferrer"}
          aria-label={`View ${project.title}`}
          className="text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
        >
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}
