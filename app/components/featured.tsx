import type { ProjectType } from "~/type";
import ProjectCard from "./projectCard";
import Reveal from "./reveal";

type FeaturedProps = {
  projects: ProjectType[];
  count?: number;
};

export default function Featured({ projects, count = 4 }: FeaturedProps) {
  if (projects.length === 0) return null;

  const featured = projects.slice(0, count);

  return (
    <section aria-labelledby="featured-heading" className="py-6">
      <Reveal>
        <h2
          id="featured-heading"
          className="mb-6 text-2xl font-bold tracking-tight text-zinc-100"
        >
          Featured projects
        </h2>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 100} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
