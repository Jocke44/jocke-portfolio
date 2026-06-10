import { Mail, ArrowUpRight } from "lucide-react"

function GithubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">
          Contact
        </p>
        <h2 className="mt-4 max-w-3xl text-balance font-heading text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Got a project in mind? Let&apos;s build it.
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:j.svan76@gmail.com"
            className="group flex items-center justify-between rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/60"
          >
            <div className="flex items-center gap-4">
              <Mail className="size-6 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Email
                </p>
                <p className="font-heading text-lg font-medium text-card-foreground">
                  j.svan76@gmail.com
                </p>
              </div>
            </div>
            <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </a>

          <a
            href="https://github.com/Jocke44"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/60"
          >
            <div className="flex items-center gap-4">
              <GithubMark className="size-6 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  GitHub
                </p>
                <p className="font-heading text-lg font-medium text-card-foreground">
                  @Jocke44
                </p>
              </div>
            </div>
            <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </a>
        </div>
      </div>
    </section>
  )
}
