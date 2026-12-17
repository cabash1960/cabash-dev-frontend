import { Link } from "react-router";
import { FaArrowLeft } from "react-icons/fa6";
import type {
  ProjectType,
  StrapiResponse,
  StrapiResponseDataType,
} from "~/type";
import type { Route } from "./+types/details";
import Reveal from "~/components/reveal";

const API_URL = import.meta.env.VITE_API_URL;
const STRAPI_API_URL = import.meta.env.VITE_STRAPI_URL;

export async function loader({ params }: Route.LoaderArgs) {
  const res = await fetch(
    `${API_URL}/projects?filters[documentId][$eq]=${encodeURIComponent(params.id)}&populate=*`,
  );

  if (!res.ok) throw new Response("Project not found", { status: 404 });

  const json: StrapiResponse<StrapiResponseDataType> = await res.json();
  const item = json.data[0];

  // Strapi returns 200 with an empty list when nothing matches
  if (!item) throw new Response("Project not found", { status: 404 });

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
    <article className="py-6">
      <Link
        to="/projects"
        className="group mb-6 inline-flex items-center gap-2 text-indigo-300 transition-colors hover:text-indigo-200
                   focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
      >
        <FaArrowLeft
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
        />
        Back to projects
      </Link>

      <div className="grid items-start gap-8 md:grid-cols-2">
        <Reveal>
          <img
            src={project.image?.url}
            alt={project.title}
            className="w-full rounded-2xl border border-zinc-800 shadow-lg shadow-black/30"
          />
        </Reveal>

        <Reveal delay={150}>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-50">
            {project.title}
          </h1>

          <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="rounded-full border border-zinc-700 px-2.5 py-1">
              {project.category}
            </span>
            <time dateTime={String(project.date)}>
              {new Date(project.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>

          <p className="mb-8 text-zinc-300">{project.description}</p>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg bg-indigo-400 px-6 py-2.5 font-semibold text-zinc-950
                         transition-colors hover:bg-indigo-300
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              View live site
              <span
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          )}
        </Reveal>
      </div>
    </article>
  );
}
