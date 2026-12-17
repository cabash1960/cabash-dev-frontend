import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { ProjectType, StrapiResponseDataType } from "~/type";
import type { Route } from "./+types/index";
import ProjectCard from "~/components/projectCard";
import PaginationComp from "~/components/pagination";
import Reveal from "~/components/reveal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CabashDev | Projects" },
    { name: "description", content: "Welcome to my website Project Portfolio" },
  ];
}

const API_URL = import.meta.env.VITE_API_URL;
const PROJECTS_PER_PAGE = 10;

export async function loader(): Promise<{ projects: ProjectType[] }> {
  const res = await fetch(`${API_URL}/projects?populate=*`);
  if (!res.ok) throw new Error(`Failed to fetch projects (${res.status})`);

  const json = await res.json();
  const projects: ProjectType[] = json.data.map(
    (item: StrapiResponseDataType) => ({
      id: item.id,
      documentId: item.documentId,
      title: item.title,
      description: item.description,
      image: {
        url: item?.image?.url ? `${item.image.url}` : `/images/no-image.png`,
      },
      url: item.url,
      date: item.date,
      category: item.category,
      featured: item.featured,
    }),
  );

  return { projects };
}

export default function Projects({ loaderData }: Route.ComponentProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { projects } = loaderData;

  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category).filter(Boolean)),
  ];

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const totalPages = Math.ceil(filtered.length / PROJECTS_PER_PAGE);
  const last = currentPage * PROJECTS_PER_PAGE;
  const currentProjects = filtered.slice(last - PROJECTS_PER_PAGE, last);

  return (
    <section>
      <Reveal>
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-50">
          My projects
        </h1>
      </Reveal>

      <Reveal delay={100} className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentPage(1);
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200
                          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300
                          ${
                            active
                              ? "bg-indigo-400 text-zinc-950"
                              : "border border-zinc-700 text-zinc-300 hover:border-indigo-400 hover:text-indigo-300"
                          }`}
            >
              {category}
            </button>
          );
        })}
      </Reveal>

      {/* reducedMotion="user" turns off movement for people who prefer less motion */}
      <MotionConfig reducedMotion="user">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </MotionConfig>

      {currentProjects.length === 0 && (
        <p className="py-10 text-center text-zinc-400">No projects found</p>
      )}

      {totalPages > 1 && (
        <PaginationComp
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          totalPages={totalPages}
        />
      )}
    </section>
  );
}
