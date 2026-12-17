import { useState } from "react";
import type { StrapiPostDataType, StrapiResponse } from "~/type";
import type { Route } from "./+types/index";

import PostCard from "~/components/postCards";
import PaginationComp from "~/components/pagination";
import SearchFilter from "~/components/searchFilter";
import Reveal from "~/components/reveal";

export async function loader() {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?populate=image&sort=date:desc`,
  );

  if (!res.ok) throw new Error(`Failed to fetch posts (${res.status})`);

  const json: StrapiResponse<StrapiPostDataType> = await res.json();

  const posts = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: {
      url: item?.image?.url ? `${item.image.url}` : `/images/no-image.png`,
    },
  }));

  return { posts };
}

const POSTS_PER_PAGE = 4;

export default function Blogs({ loaderData }: Route.ComponentProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");
  const { posts } = loaderData;

  const term = query.trim().toLowerCase();
  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) ||
      (post.excerpt ?? "").toLowerCase().includes(term),
  );

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const lastIndex = POSTS_PER_PAGE * currentPage;
  const paginatedPosts = filteredPosts.slice(
    lastIndex - POSTS_PER_PAGE,
    lastIndex,
  );

  return (
    <div className="mx-auto mt-10 max-w-3xl p-6">
      <Reveal>
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-50">
          My blog <span aria-hidden="true">📝</span>
        </h1>
      </Reveal>

      <SearchFilter
        query={query}
        onChangeQuery={setQuery}
        onChangecurrentPage={setCurrentPage}
      />

      {filteredPosts.length === 0 ? (
        <p className="py-10 text-center text-zinc-400">No posts found</p>
      ) : (
        paginatedPosts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 80}>
            <PostCard post={post} />
          </Reveal>
        ))
      )}

      <PaginationComp
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
}
