import Link from "next/link";
import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-8">
            <div className="container mx-auto max-w-5xl px-6 mt-10">
                <h2
                    id="contact-heading"
                    className="text-lg font-semibold tracking-tight text-white"
                >
                    Contact
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
                    I am open to remote software engineering roles and freelance
                    work. The fastest way to reach me is email.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                        href="mailto:johnwilliams1756@gmail.com"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-medium text-black"
                    >
                        <Mail size={16} />
                        Email me
                    </a>
                    <Link
                        href="https://www.linkedin.com/in/william-opio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200"
                    >
                        <FaLinkedin size={16} />
                        LinkedIn
                    </Link>
                    <Link
                        href="https://github.com/Wil1756"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200"
                    >
                        <FaGithub size={16} />
                        GitHub
                    </Link>
                </div>
                <div className="mt-12" />
            </div>
        </section>
    );
}
