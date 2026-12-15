import { Link } from "react-router";
import type { Route } from "./+types/details";
import type {
  ProjectType,
  StrapiResponse,
  StrapiResponseDataType,
} from "~/type";
import { FaArrowLeft } from "react-icons/fa6";

const API_URL = import.meta.env.VITE_API_URL;
const STRAPI_API_URL = import.meta.env.VITE_STRAPI_URL;

export async function loader({ params, request }: Route.LoaderArgs) {
  const res = await fetch(
    `${API_URL}/projects?filters[documentId][$eq]=${params.id}&populate=*`,
  );

  if (!res.ok) throw new Response("Project not found ", { status: 404 });

  const json: StrapiResponse<StrapiResponseDataType> = await res.json();
  const item = json.data[0];

  const project: ProjectType = {
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: {
      url: item?.image?.url
        ? `${STRAPI_API_URL}${item.image.url}`
        : `/images/no-image.png`,
    },

    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  };

  return { project };
}

export default function ProjectDetails({ loaderData }: Route.ComponentProps) {
  const { project } = loaderData;

  return (
    <>
      <Link
        to="/projects"
        className="flex items-center text-blue-400 hover:text-blue-500 mb-6 transition"
      >
        <FaArrowLeft className="mr-2" /> Back to Projects
      </Link>
      <div className="grid gap-8 md:grid-cols-2 items-start">
        <div>
          <img
            src={project.image?.url}
            alt={project.title}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-blue-400 mb-4">
            {project?.title}
          </h1>
          <p className="text-gray-300 text-sm mb-4">
            {new Date(project?.date).toLocaleDateString()}. {project?.category}
          </p>
          <p className="text-gray-200 mb-6">{project?.description}</p>
          <a
            href={project?.url}
            target="_blank"
            className="inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
          >
            View Live Site →
          </a>
        </div>
      </div>
    </>
  );
}
