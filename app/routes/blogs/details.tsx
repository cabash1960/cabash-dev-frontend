import ReactMarkdown from "react-markdown";
import { Link } from "react-router";
import type { StrapiPostDataType, StrapiResponse } from "~/type";
import type { Route } from "./+types/details";
import Reveal from "~/components/reveal";

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=image`,
  );

  if (!res.ok) throw new Error(`Failed to fetch post (${res.status})`);

  const json: StrapiResponse<StrapiPostDataType> = await res.json();

  if (!json.data.length) throw new Response("Not found", { status: 404 });

  const item = json.data[0];

  const post = {
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item?.image?.url ? `${item.image.url}` : `/images/no-image.png`,
  };

  return { post };
}

export default function BlogDetailsPage({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <Reveal>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {post.title}
        </h1>
        <time
          dateTime={String(post.date)}
          className="mb-8 block text-sm text-zinc-400"
        >
          {new Date(post.date).toDateString()}
        </time>
      </Reveal>

      <Reveal delay={100}>
        <img
          src={post.image}
          alt={post.title}
          className="mb-8 h-64 w-full rounded-2xl border border-zinc-800 object-cover"
        />
      </Reveal>

      <Reveal delay={150} className="prose prose-invert mb-12 max-w-none">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </Reveal>

      <Link
        to="/blogs"
        className="group inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200
                   transition duration-200 hover:border-indigo-400 hover:text-indigo-300
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
      >
        <span
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
        >
          ←
        </span>
        Back to posts
      </Link>
    </article>
  );
}
