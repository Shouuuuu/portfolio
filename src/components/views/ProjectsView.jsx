import { useState } from "react";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { PERSONAL_DATA } from "../../data/personalData";
import ProjectModal from "./ProjectModal";

export default function ProjectsView() {
  const projects = PERSONAL_DATA.projects || [];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [inspectedProject, setInspectedProject] = useState(null);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center dark:border-zinc-800">
        <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span className="text-zinc-800 dark:text-zinc-200">"projects"</span>:{" "}
          <span>[{filteredProjects.length} items]</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredProjects.map((project) => {
          const hasGithub = project.githubUrl && project.githubUrl !== "#";
          const hasLive = project.liveUrl && project.liveUrl !== "#";

          return (
            <div
              key={project.id}
              onClick={() => setInspectedProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 transition duration-150 hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#141417] dark:hover:border-zinc-600"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {project.category}
                    </span>
                    {project.year && (
                      <span className="font-mono text-[11px] text-zinc-400">
                        {project.year}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    <Layers className="h-3 w-3" />
                    <span>Inspect</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.tagline || project.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(hasGithub || hasLive) && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-4 border-t border-zinc-200 pt-3 font-mono text-xs dark:border-zinc-800"
                  >
                    {hasGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}