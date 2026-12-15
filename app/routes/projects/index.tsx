import type { ProjectType, StrapiResponseDataType } from "~/type";
import type { Route } from "./+types/index";
import ProjectCard from "~/components/projectCard";
import { useState } from "react";
import PaginationComp from "~/components/pagination";
import { AnimatePresence, motion } from "framer-motion";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CabashDev | Projects" },
    { name: "description", content: "Welcome to my website Project Portfolio" },
  ];
}
const API_URL = import.meta.env.VITE_API_URL;

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: StrapiResponseDataType[] }> {
  const res = await fetch(`${API_URL}/projects?populate=*`);
  const json = await res.json();
  const projects = json.data.map((item: StrapiResponseDataType) => ({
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
  }));
  //create your structure of data of data from the data received
  return { projects };
}

export default function Projects({ loaderData }: Route.ComponentProps) {
  const [currentPage, setcurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { projects } = loaderData;

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredCategory =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => selectedCategory === project.category);

  const projectPerPage = 10;
  const totalPages = Math.ceil(filteredCategory.length / projectPerPage);
  // get other pages project
  const indexOfLast = currentPage * projectPerPage;
  const indexOfFirst = indexOfLast - projectPerPage;

  const currentProjects = filteredCategory.slice(indexOfFirst, indexOfLast);

  return (
    <section>
      <h2 className="text-3xl font-bold text-white mb-4">
        Hello, Je suis Benediction 👋
      </h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setcurrentPage(1);
            }}
            className={`px-2 py-1 rounded text-sm cursor-pointer ${selectedCategory === category ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {currentProjects.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      {totalPages > 1 && (
        <PaginationComp
          currentPage={currentPage}
          onPageChange={setcurrentPage}
          totalPages={totalPages}
        />
      )}
    </section>
  );
}
