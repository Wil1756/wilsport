import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import Image from "next/image";

export function Hero() {
    const cvUrl =
        "https://talents2germany.de/wp-content/uploads/2025/06/25-williamopio-CV.pdf";

    return (
        <section
            id="home"
            className="scroll-mt-8 pt-12 pb-12 sm:pt-14 sm:pb-14"
        >
            <div className="container mx-auto max-w-5xl px-6">
                <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_220px] md:gap-16">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                            William Opio
                        </h1>
                        <p className="mt-2 text-xl text-zinc-300">
                            Full-Stack Software Engineer
                        </p>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">
                            I build web and mobile applications, APIs, and cloud systems.
                            I have shipped products for university researchers, investors,
                            and content teams.
                        </p>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
                            React, Next.js, TypeScript, Node.js, Python, and AWS. Based in
                            Kampala, Uganda. Open to remote roles in Europe and North
                            America.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="#projects"
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-medium text-black"
                            >
                                View Projects
                                <ArrowDown size={16} />
                            </a>
                            <a
                                href={cvUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200"
                            >
                                Download CV
                                <Download size={16} />
                            </a>
                            <a
                                href="mailto:johnwilliams1756@gmail.com"
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200"
                            >
                                Contact Me
                                <Mail size={16} />
                            </a>
                        </div>
                    </div>

                    <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border border-zinc-800 md:mx-0 md:mt-2 md:h-52 md:w-52">
                        <Image
                            src="/images/William.png"
                            alt="William Opio"
                            fill
                            priority
                            sizes="(max-width: 768px) 176px, 208px"
                            className="object-cover"
                        />
                    </div>
                </div>
                <div className="mt-10 h-px w-full bg-zinc-800" />
            </div>
        </section>
    );
}
