import { Link } from "react-router";
import type { PostMeta } from "~/type";
import Reveal from "./reveal";

type LatestPostProps = {
  posts: PostMeta[];
  limit?: number;
};

export default function LatestPost({ posts, limit = 3 }: LatestPostProps) {
  const latest = [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

  if (latest.length === 0) return null;

  return (
    <section
      aria-labelledby="latest-heading"
      className="mx-auto max-w-6xl px-6 py-12"
    >
      <Reveal>
        <h2
          id="latest-heading"
          className="mb-6 text-2xl font-bold tracking-tight text-zinc-50"
        >
          Latest posts
        </h2>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((post, i) => (
          <Reveal key={post.id} delay={i * 100} className="h-full">
            <Link
              to={`/blogs/${post.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5
                         transition duration-300 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/10
                         motion-safe:hover:-translate-y-1
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              <h3 className="mb-2 text-lg font-semibold text-zinc-50 transition-colors group-hover:text-indigo-300">
                {post.title}
              </h3>
              <p className="mb-4 line-clamp-3 text-sm text-zinc-400">
                {post.excerpt}
              </p>
              <span className="mt-auto text-xs text-zinc-400">
                {new Date(post.date).toDateString()}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
