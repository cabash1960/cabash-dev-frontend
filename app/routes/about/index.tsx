import Reveal from "~/components/reveal";

const TECH = [
  "React",
  "Next.js",
  "Vue",
  "Tailwind CSS",
  "Node.js",
  "React Router",
  "TanStack Query",
  "GSAP",
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Intro */}
      <section className="mb-14 flex flex-col items-center gap-10 md:flex-row md:items-start">
        <Reveal className="shrink-0">
          <img
            src="/images/profile.jpg"
            alt="Profile picture of Akinlabi Blessing"
            width={160}
            height={160}
            className="h-40 w-40 rounded-full object-cover ring-4 ring-indigo-400/40 ring-offset-4 ring-offset-zinc-950
                       transition-transform duration-300 motion-safe:hover:scale-105"
          />
        </Reveal>
        <Reveal delay={150} className="text-center md:text-left">
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-50">
            Hello, Je suis Benediction <span aria-hidden="true">👋</span>
          </h1>
          <p className="text-lg text-zinc-400">
            I&rsquo;m a passionate web developer and content creator who loves
            building friendly digital experiences and helping others grow into
            confident, modern developers.
          </p>
        </Reveal>
      </section>

      {/* Mission */}
      <Reveal
        as="section"
        className="mb-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8"
      >
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-zinc-50">
          My mission
        </h2>
        <p className="leading-relaxed text-zinc-400">
          After turning my life around, I made it my mission to share what
          I&rsquo;ve learned with others, not just about code, but about
          building a life you&rsquo;re proud of. Through tutorials, courses and
          real-world projects, I aim to make development accessible, friendly,
          and something you look forward to each day.
        </p>
      </Reveal>

      {/* Tech stack */}
      <section aria-labelledby="tech-heading">
        <Reveal>
          <h2
            id="tech-heading"
            className="mb-4 text-2xl font-semibold tracking-tight text-zinc-50"
          >
            Tech I use <span aria-hidden="true">🚀</span>
          </h2>
        </Reveal>
        <ul className="flex flex-wrap gap-3 text-sm">
          {TECH.map((tech, i) => (
            <Reveal as="li" key={tech} delay={Math.min(i, 8) * 60}>
              <span
                className="inline-block rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-zinc-300
                           transition duration-200 hover:border-indigo-400 hover:text-indigo-300
                           motion-safe:hover:-translate-y-0.5"
              >
                {tech}
              </span>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
