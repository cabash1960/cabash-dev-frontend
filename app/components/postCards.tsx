import { Link } from "react-router";
import type { StrapiPostDataType } from "~/type";

export default function PostCard({ post }: { post: StrapiPostDataType }) {
  return (
    <article
      className="group mb-4 flex flex-col gap-3 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-6
                 transition duration-300 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/10"
    >
      <h3 className="text-2xl font-semibold tracking-tight text-zinc-50">
        {post.title}
      </h3>

      <time dateTime={String(post.date)} className="text-sm text-zinc-400">
        {new Date(post.date).toDateString()}
      </time>

      {post.image && (
        <div className="overflow-hidden rounded-xl">
          <img
            src={post.image.url}
            alt={post.title}
            loading="lazy"
            className="h-48 w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </div>
      )}

      <p className="text-zinc-300">{post.excerpt}</p>

      <Link
        to={`/blogs/${post.slug}`}
        className="group/link inline-flex items-center gap-1.5 self-start text-sm font-medium text-indigo-300
                   hover:text-indigo-200
                   focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
      >
        Read more
        <span
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:group-hover/link:translate-x-1"
        >
          →
        </span>
      </Link>
    </article>
  );
}
