import { Link } from "react-router";
import Reveal from "./reveal";

type HeroProps = {
  name?: string;
  text?: string;
};

export default function Hero({
  name = "Blessing",
  text = "I build friendly web experiences and help others become confident, modern developers.",
}: HeroProps) {
  return (
    <section className="relative mb-6 overflow-hidden bg-zinc-900 px-4 py-24 text-center">
      {/* soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-64 w-[36rem] max-w-full rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div className="relative">
        <Reveal>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Hey, I&rsquo;m {name} <span aria-hidden="true">👋</span>
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-zinc-400">{text}</p>
        </Reveal>

        <Reveal delay={200} className="flex flex-wrap justify-center gap-4">
          <Link
            to="/projects"
            className="rounded-lg bg-indigo-400 px-6 py-2.5 text-sm font-semibold text-zinc-950
                       transition duration-200 hover:bg-indigo-300 motion-safe:hover:-translate-y-0.5
                       focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
          >
            View projects
          </Link>
          <Link
            to="/contact"
            className="rounded-lg border border-zinc-700 px-6 py-2.5 text-sm font-semibold text-zinc-200
                       transition duration-200 hover:border-indigo-400 hover:text-indigo-300
                       motion-safe:hover:-translate-y-0.5
                       focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
          >
            Contact me
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
