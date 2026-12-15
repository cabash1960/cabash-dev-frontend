import { img } from "framer-motion/m";
import { Link } from "react-router";
import type { PostMeta, StrapiPostDataType } from "~/type";

export default function PostCard({ post }: { post: StrapiPostDataType }) {
  return (
    <article className="bg-gray-800 p-6 rounded-lg shadow mb-4 flex flex-col gap-2">
      <h3 className="text-2xl font-semibold text-blue-400">{post.title}</h3>
      <p className="text-sm text-gray-400">
        {new Date(post.date).toDateString()}
      </p>
      {post.image && (
        <img
          src={post.image.url}
          alt={post.title}
          className="w-full h-48 object-cover rounded mb-4"
        />
      )}
      <p className="text-gray-300 mb-4">{post.excerpt}</p>
      <Link
        to={`/blogs/${post.slug}`}
        className="text-blue-300 text-sm hover:underline"
      >
        Read More →
      </Link>
    </article>
  );
}
