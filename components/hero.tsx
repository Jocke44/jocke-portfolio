import { ArrowUpRight, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-28 pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          Available for freelance — 2026
        </p>

        <h1 className="font-heading text-[15vw] font-bold leading-[0.85] tracking-tight text-foreground sm:text-[12vw] lg:text-[10rem]">
          Joakim Svan
          <span className="text-primary">.</span>
        </h1>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Building cool things on the web — one project at a time.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View Projects
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground md:block"
      >
        <ArrowDown className="size-6 animate-bounce" />
      </a>
    </section>
  )
}
