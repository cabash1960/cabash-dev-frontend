import type {
  PostMeta,
  StrapiPostDataType,
  StrapiResponse,
  StrapiResponseDataType,
} from "~/type";
import type { Route } from "./+types";

import PostCard from "~/components/postCards";
import PaginationComp from "~/components/pagination";
import { useState } from "react";
import SearchFilter from "~/components/searchFilter";

export async function loader({ request }: Route.LoaderArgs) {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/posts?populate=image&sort=date:desc`,
  );

  if (!res.ok) throw new Error("Failed to fetch data");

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

  // data.sort((a: PostMeta, b: PostMeta) => {
  //   return new Date(b.date).getTime() - new Date(a.date).getTime();
  // });

  return { posts };
}

export default function Blogs({ loaderData }: Route.ComponentProps) {
  const [currentPage, setcurrentPage] = useState(1);
  const [query, setquery] = useState("");
  const { posts } = loaderData;

  const filteredPost = posts.filter((post) => {
    const term = query.toLocaleLowerCase();
    return (
      post.title.toLocaleLowerCase().includes(query) ||
      post.excerpt.toLocaleLowerCase().includes(query)
    );
  });

  const postperPage = 4;
  const totalPages = Math.ceil(filteredPost.length / postperPage);

  const lastIndex = postperPage * currentPage;
  const firstIndex = lastIndex - postperPage;

  const paginatedPost = filteredPost.slice(firstIndex, lastIndex);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-gray-900">
      <h2 className="text-3xl font-bold text-white mb-6">My Blog 📝</h2>

      <SearchFilter
        query={query}
        onChangeQuery={setquery}
        onChangecurrentPage={setcurrentPage}
      />
      {filteredPost.length === 0 ? (
        <p className="text-center text-gray-400"> No post found</p>
      ) : (
        paginatedPost.map((post) => <PostCard key={post.slug} post={post} />)
      )}

      <PaginationComp
        currentPage={currentPage}
        onPageChange={setcurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
}
