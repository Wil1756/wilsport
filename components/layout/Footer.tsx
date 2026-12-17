export function Footer() {
    return (
      <footer className="border-t border-zinc-800">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="flex flex-col gap-3 py-7 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} William Opio. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:johnwilliams1756@gmail.com"
                className="transition-colors hover:text-white"
              >
                johnwilliams1756@gmail.com
              </a>
              <p>
                Designed &amp; Built with{" "}
                <span aria-label="love" role="img">
                  ❤️
                </span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    );
  }
