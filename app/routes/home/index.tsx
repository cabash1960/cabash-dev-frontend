import Hero from "~/components/hero";
import type { Route } from "./+types/index";
import Featured from "~/components/featured";
import type {
  PostMeta,
  ProjectType,
  StrapiPostDataType,
  StrapiResponse,
  StrapiResponseDataType,
} from "~/type";
import AboutPreview from "~/components/aboutPreview";
import LatestPost from "~/components/latestPost";

const API_URL = import.meta.env.VITE_API_URL;

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CabashDev | Welcome" },
    { name: "description", content: "Welcome to my portfolio" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);

  const [projectRes, postRes] = await Promise.all([
    fetch(`${API_URL}/projects?filters[featured][$eq]=true&populate=*`),
    fetch(`${API_URL}/posts?sort[0]=date:desc&populate=*`),
  ]);

  if (!projectRes.ok || !postRes.ok) new Error("failed to Fetch");

  const projectsData: StrapiResponse<StrapiResponseDataType> =
    await projectRes.json();

  const postsData: StrapiResponse<StrapiPostDataType> = await postRes.json();

  const projects = projectsData.data.map((item: ProjectType) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: {
      url: item?.image?.url ? `${item.image.url}` : `/image/no-image.png`,
    },

    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }));

  const posts = postsData.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    date: item.date,
    body: item.body,
    image: item?.image?.url ? `${item.image.url}` : `/images/no-image.png`,
  }));

  return { projects, posts };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { projects, posts } = loaderData;
  return (
    <>
      <AboutPreview />
      <Featured projects={projects} count={2} />
      <LatestPost posts={posts} limit={3} />
    </>
  );
}
