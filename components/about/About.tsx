import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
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

                <div className="mt-7 flex items-center gap-5">
                    <Link
                        href="https://github.com/Wil1756"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Github"
                        className="text-zinc-400 transition-colors hover:text-white"
                    >
                        <FaGithub size={18} />
                    </Link>
                    <Link
                        href="https://www.linkedin.com/in/william-opio"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-zinc-400 transition-colors hover:text-white"
                    >
                        <FaLinkedin size={18} />
                    </Link>
                    <Link
                        href="mailto:johnwilliams1756@gmail.com"
                        aria-label="Email"
                        className="text-zinc-400 transition-colors hover:text-white"
                    >
                        <IoIosMail size={18} />
                    </Link>
                </div>
                <div className="mt-12" />
            </div>
        </section>
    );
}
