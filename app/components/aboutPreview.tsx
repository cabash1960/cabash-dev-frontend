import { Link } from "react-router";

const STACK = ["React", "Next.js", "Vue", "TypeScript"];

export default function AboutPreview() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-10"
    >
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
        <img
          src="/images/profile.jpg"
          alt="Profile picture of Blessing Akinlabi"
          width={128}
          height={128}
          loading="lazy"
          className="h-32 w-32 shrink-0 rounded-full object-cover
                     ring-4 ring-indigo-400/40 ring-offset-4 ring-offset-zinc-900"
        />

        <div className="min-w-0">
          <h2
            id="about-heading"
            className="mb-2 text-2xl font-bold tracking-tight text-zinc-50"
          >
            About me
          </h2>

          <p className="mb-5 max-w-2xl text-zinc-400">
            I&rsquo;m Blessing Akinlabi, a frontend developer and educator. I
            enjoy building friendly digital experiences and helping others grow
            into modern developers.
          </p>

          <ul className="mb-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {STACK.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="group inline-flex items-center gap-2 rounded-lg bg-indigo-400 px-4 py-2.5
                       text-sm font-semibold text-zinc-950 transition-colors hover:bg-indigo-300
                       focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
          >
            Learn more about me
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 0 1 .75-.75h10.64l-3.2-3.22a.75.75 0 1 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.2-3.22H3.75A.75.75 0 0 1 3 10Z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
