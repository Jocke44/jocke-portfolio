import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    index: "01",
    title: "The Record Vault",
    description:
      "A vinyl collection manager where you can catalogue your records, search by artist, and filter by format. Built with Next.js, TypeScript, and Supabase.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    href: "https://the-record-vault.vercel.app",
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Selected Work
          </h2>
          <span className="hidden text-sm uppercase tracking-[0.2em] text-muted-foreground sm:block">
            01 Project
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.index}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/60"
            >
              <div>
                <div className="mb-6 flex items-start justify-between">
                  <span className="font-mono text-sm text-muted-foreground">
                    {project.index}
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-card-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
