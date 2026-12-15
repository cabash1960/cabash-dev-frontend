import type { ProjectType } from "~/type";
import ProjectCard from "./projectCard";

export default function Featured({
  projects,
  count = 4,
}: {
  projects: ProjectType[];
  count: number;
}) {
  if (projects.length === 0) return;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 mt-6 text-gray-200">
        Featured Projects
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
