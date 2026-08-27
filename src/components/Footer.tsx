export function Footer() {
  return (
    <footer className="flex flex-col gap-8 md:gap-12 px-6 md:px-10 lg:px-16 2xl:px-24 py-10 md:py-12">
      <div className="h-px w-full bg-border-ink"></div>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <span className="font-body text-sm font-light tracking-[3px]">
              Elienai Soares
            </span>
          </div>
          <p className="font-body text-xs font-light text-stone">
            Fullstack Developer
          </p>
        </div>
        <div className="flex items-center gap-6 md:gap-8">
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
            href="https://github.com/NaySoares"
          >
            <span className="text-[8px] text-muted">
              ◆
            </span>
            <span className="font-body text-xs font-light text-stone transition-colors hover:text-washi">
              GitHub
            </span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
            data-umami-event="linkedin_clicked"
            href="https://www.linkedin.com/in/elienai-soares/"
          >
            <span className="text-[8px] text-muted">
              ◆
            </span>
            <span className="font-body text-xs font-light text-stone transition-colors hover:text-washi">
              LinkedIn
            </span>
          </a>
        </div>
        <span className="font-body text-xs font-light text-muted">
          © {new Date().getFullYear()} - Todos os direitos reservados.
        </span>
      </div>
    </footer>
  );
}