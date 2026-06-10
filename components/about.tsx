const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "GraphQL",
  "Framer Motion",
  "Accessibility",
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">
            About
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Designing &amp; building for the web.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-pretty text-lg leading-relaxed text-foreground">
            I&apos;m a self-taught web developer currently learning through
            Zero to Mastery&apos;s web development bootcamp.
          </p>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            I build real projects as I learn — including The Record Vault, a
            vinyl collection manager built with Next.js and Supabase.
          </p>

          <div className="pt-4">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Toolkit
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm text-card-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
