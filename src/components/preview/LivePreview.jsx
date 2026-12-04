import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { PERSONAL_DATA } from "../../data/personalData";
import ProjectModal from "../views/ProjectModal";

export default function LivePreview({
  onExitPreview,
  isDark,
  onToggleTheme,
  isAiOpen,
  onToggleAi,
}) {
  const { profile, projects = [], techStack = {}, education = [] } = PERSONAL_DATA;
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [inspectedProject, setInspectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !inspectedProject) {
        onExitPreview();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inspectedProject, onExitPreview]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0B0B0D] dark:text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-[#0B0B0D]/85">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {profile.handle}
            </span>
            <nav className="hidden items-center gap-5 text-xs text-zinc-500 sm:flex dark:text-zinc-400">
              <a href="#projects" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Projects
              </a>
              <a href="#stack" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Stack
              </a>
              <a href="#education" className="transition hover:text-zinc-900 dark:hover:text-zinc-100">
                Education
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExitPreview}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
            >
              <Code2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>IDE View</span>
            </button>

            <button
              type="button"
              onClick={onToggleAi}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                isAiOpen
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {profile.status}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {profile.avatar && !imgError ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                onError={() => setImgError(true)}
                className="h-20 w-20 shrink-0 rounded-2xl border border-zinc-200 object-cover dark:border-zinc-800"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 font-mono text-lg font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
            )}

            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {profile.name}
              </h1>
              <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
                {profile.role}
              </p>
            </div>
          </div>

          <p className="max-w-2xl text-base font-medium text-zinc-800 dark:text-zinc-200">
            {profile.headline}
          </p>

          <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Copied {profile.socials.email}
                  </span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5" />
                  <span>{profile.socials.email}</span>
                </>
              )}
            </button>
          </div>
        </section>

        <section id="projects" className="space-y-6 border-t border-zinc-200 pt-14 dark:border-zinc-800">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Selected Projects</h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Click any project card to inspect problem details and architecture.
              </p>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              {projects.length} builds
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => {
              const hasGithub = project.githubUrl && project.githubUrl !== "#";
              const hasLive = project.liveUrl && project.liveUrl !== "#";

              return (
                <div
                  key={project.id}
                  onClick={() => setInspectedProject(project)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-zinc-600"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        <Layers className="h-3 w-3" />
                        <span>Details</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-semibold group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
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
        </section>

        <section id="stack" className="space-y-6 border-t border-zinc-200 pt-14 dark:border-zinc-800">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Tools &amp; Technologies</h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Languages, frameworks, and tools I work with.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Object.entries(techStack).map(([category, items]) => (
              <div
                key={category}
                className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 dark:border-zinc-800 dark:bg-[#121215]"
              >
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="space-y-6 border-t border-zinc-200 pt-14 dark:border-zinc-800">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Academic background and specialization.
            </p>
          </div>

          <div className="space-y-3">
            {education.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-[#121215]"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{item.level}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold">{item.school}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{item.program}</p>
                </div>

                <span className="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {profile.name} • Built with React &amp; Tailwind CSS
      </footer>

      {/* Shared Project Inspector Modal */}
      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}