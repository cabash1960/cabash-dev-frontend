import { Link } from "react-router";
import type { ProjectType } from "~/type";

export default function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <Link
      to={`/projects/${project.documentId}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900
                 transition duration-300 hover:border-indigo-400/50 hover:shadow-lg hover:shadow-indigo-500/10
                 motion-safe:hover:-translate-y-1
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
    >
      <div className="h-44 overflow-hidden bg-zinc-800">
        {project.image?.url && (
          <img
            src={project.image.url}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-1 text-xl font-semibold text-zinc-50 transition-colors group-hover:text-indigo-300">
          {project.title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm text-zinc-400">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 text-xs text-zinc-400">
          <span className="rounded-full border border-zinc-700 px-2.5 py-1">
            {project.category}
          </span>
          <time dateTime={String(project.date)}>
            {new Date(project.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
        </div>
      </div>
    </Link>
  );
}
