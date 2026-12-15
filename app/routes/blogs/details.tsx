import ReactMarkdown from "react-markdown";
import type { Route } from "./+types";
import type { PostMeta, StrapiPostDataType, StrapiResponse } from "~/type";
import { Link } from "react-router";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;

  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=image`,
  );

  if (!res.ok) new Error("Failed to Fetch Data");

  //   const index = await res.json();
  //
  //   const postMeta = index.find((post: PostMeta) => post.slug === slug);
  //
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

  // //Dynamic import
  // const markdown = await import(`../../posts/${slug}.md?raw`);

  // return { postMeta, markdown: markdown.default };
  return { post };
}
type BlogDetailsProp = {
  loaderData: { post: PostMeta };
};
export default function BlogDetailsPage({ loaderData }: BlogDetailsProp) {
  const { post } = loaderData;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 bg-gray-900">
      <h1 className="text-3xl font-bold text-blue-400 mb-2">{post.title}</h1>
      <p className="text-sm text-gray-400 mb-6">
        {new Date(post.date).toDateString()}
      </p>
      <div className="max-w-none mb-12 prose prose-invert">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover rounded mb-4"
        />
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>
      <Link
        to="/blogs"
        className="inline-block bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700 transition "
      >
        ← Back to Post
      </Link>
    </div>
  );
}
