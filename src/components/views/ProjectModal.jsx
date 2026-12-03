import { useEffect } from "react";
import { ArrowUpRight, FolderGit2, Layers, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = project.githubUrl && project.githubUrl !== "#";
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const architectureItems = Array.isArray(project.architecture)
    ? project.architecture
    : project.architecture
      ? [project.architecture]
      : [];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-[#111114]"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-emerald-500" />
            <span>inspector://{project.id}.json</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="rounded-lg p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[80vh] space-y-6 overflow-y-auto p-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                {project.category}
              </span>
              {project.year && (
                <span className="font-mono text-xs text-zinc-400">
                  {project.year}
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {project.title}
            </h2>

            {project.tagline && (
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                {project.tagline}
              </p>
            )}

            <p className="pt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
          </div>

          {project.problem && (
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h3 className="mb-1.5 font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                // Problem
              </h3>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.problem}
              </p>
            </div>
          )}

          {architectureItems.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                // Architecture &amp; Implementation
              </h3>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                {architectureItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-emerald-500">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              // Dependencies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {(hasGithub || hasLive) && (
            <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800">
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 font-mono text-xs font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}